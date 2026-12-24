"""Run with `python3 spotter/test_tracker.py` (prints ok) or `python -m pytest spotter/`."""
from datetime import date, datetime, timedelta

import json
import os

from tracker import mention, nudge_message, payment_targets, roster_message, to_nudge, weekly_message


def contrib(n, repos=(), days=(), prs=0, reviews=0, issues=0):
    return {
        "totalCommitContributions": n,
        "totalPullRequestContributions": prs,
        "totalPullRequestReviewContributions": reviews,
        "totalIssueContributions": issues,
        "restrictedContributionsCount": 0,
        "commitContributionsByRepository": [
            {"repository": {"nameWithOwner": r}, "contributions": {"totalCount": k}} for r, k in repos
        ],
        "contributionCalendar": {"weeks": [{"contributionDays": [{"date": d, "contributionCount": 1} for d in days]}]},
    }


a = {"github": "a", "slack": "U1"}
b = {"github": "b", "slack": "U2"}
c = {"github": "ghost", "slack": "U3"}
since, until = datetime(2026, 10, 29), datetime(2026, 11, 5)
week = ["2026-10-30", "2026-10-31", "2026-11-01", "2026-11-02", "2026-11-03"]  # 5 active days in that window


today = date(2026, 11, 5)  # a Thursday


def ago(n, on=today):
    return f"{on - timedelta(days=n)}"


def nudged(*active, mentee=b, on=today, **work):
    """The silent days a nudge would state for a mentee active `active` days ago, or "no" when none is due."""
    due = to_nudge([(mentee, contrib(0, days=[ago(n, on) for n in active], **work))], on)
    return due[0][1] if due else "no"


def test_nudge_states_the_silent_days_and_backs_off():
    assert nudged(3) == 3, "silent 3 days: a DM that says 3"
    assert nudged(4) == "no", "silent 4 days: nothing"
    assert nudged(21) == 21, "silent 21 days: a DM that says 21"
    assert nudged(40, 3) == 3, "counted from the latest active day"
    assert [n for n in range(45) if nudged(n) != "no"] == [3, 5, 7, 14, 21, 28, 35, 42], "8 DMs in 44 days, not 44"
    # nothing in the whole calendar: no day to count from, so one nudge a week, on Mondays
    assert nudged(on=date(2026, 11, 2)) is None
    assert [nudged(on=date(2026, 11, 2) + timedelta(days=n)) for n in range(1, 7)] == ["no"] * 6
    assert to_nudge([(c, None)], today) == [], "unknown GitHub user"


def test_pull_requests_and_reviews_stop_the_nudge():
    # 0 commits, 10 reviews, 4 PRs in the last 3 days: the calendar counts them, so no nudge
    assert nudged(0, 1, 2, prs=4, reviews=10) == "no"
    assert nudged(1, prs=1) == "no"


def test_new_mentee_gets_three_days():
    def new(days_in):
        return {"github": "new", "slack": "U9", "joined": ago(days_in)}

    assert nudged(mentee=new(0)) == "no", "joined today with an empty GitHub"
    assert nudged(30, mentee=new(2)) == "no", "last commit a month ago, joined 2 days ago"
    assert nudged(30, mentee=new(3)) == 3, "first nudge on day 3 after joining"
    assert nudged(mentee=new(4)) == "no"
    assert nudged(mentee=new(5)) == 5
    assert nudged(1, mentee=new(5)) == "no", "active since joining"


def test_nudge_names_the_account_and_the_days():
    text = nudge_message({"github": "Khoadoanduy"}, 5)
    assert text.startswith("5 days with nothing on <https://github.com/Khoadoanduy|github.com/Khoadoanduy>.")
    assert "Include private contributions on my profile" in text
    assert nudge_message({"github": "x"}, None).startswith("A year with nothing on ")


def test_weekly():
    msg = weekly_message(
        [(b, contrib(0)), (a, contrib(5, [("a/x", 4), ("a/y", 1)], ["2026-10-28", "2026-10-30", "2026-11-01"])), (c, None)],
        since,
        until,
    )
    assert msg.index("<@U1>") < msg.index("<@U2>"), "sorted by commits"
    assert "5 commits, active 2/7 days" in msg, "day before window ignored"
    assert "a/x (4), a/y (1)" in msg
    assert "<@U2>: :x: 0 commits" in msg
    assert "<@U1>: :large_yellow_circle: 5 commits" in msg, "1-4 active days get yellow"
    assert ":white_check_mark:" not in msg, "green needs 5+ active days"
    assert "not found: ghost" in msg

    # mentee with a GitHub handle but no Slack ID still shows up, by name
    d = {"name": "Mia Tran", "github": "mia", "slack": None}
    msg = weekly_message([(d, contrib(4, [("mia/x", 4)], ["2026-11-02"]))], since, until)
    assert "• Mia Tran: :large_yellow_circle: 4 commits, active 1/7 days. Top repos: mia/x (4)" in msg

    # a single commit reads "1 commit", not "1 commits"
    msg = weekly_message([(a, contrib(1, [("a/x", 1)], ["2026-11-01"]))], since, until)
    assert ":large_yellow_circle: 1 commit, active" in msg
    assert "1 commits" not in msg

    # 5+ active days get a green check
    assert "<@U1>: :white_check_mark: 6 commits, active 5/7" in weekly_message([(a, contrib(6, [("a/x", 6)], week))], since, until)


def test_weekly_counts_prs_and_reviews():
    # a week of pull requests and reviews with no commit on a default branch yet is not an empty week
    busy = contrib(0, days=week, prs=4, reviews=10, issues=1)
    msg = weekly_message([(b, contrib(0)), (a, busy)], since, until)
    assert "<@U1>: :white_check_mark: 0 commits, 4 PRs, 10 reviews, 1 issue, active 5/7 days." in msg
    assert "Top repos" not in msg, "no repo list without commits"
    assert msg.count(":x:") == 1 and "<@U2>: :x: 0 commits, PRs or reviews this week" in msg, "only the empty week gets the X"
    assert msg.index("<@U1>") < msg.index("<@U2>"), "work without commits still sorts above an empty week"
    # commits and pull requests together
    msg = weekly_message([(a, contrib(8, [("a/x", 8)], week[:2], prs=1))], since, until)
    assert "<@U1>: :large_yellow_circle: 8 commits, 1 PR, active 2/7 days. Top repos: a/x (8)" in msg


def test_mention():
    # a DM channel ID is a valid DM target but not a mentionable member ID
    dm = {"name": "Mia Tran", "github": "mia", "slack": "D0CF7S9JS4A"}
    assert mention(dm) == "Mia Tran"
    assert mention({"name": "A", "slack": "U1"}) == "<@U1>"


def test_roster():
    # roster table: header row, one row per mentee, GitHub and LinkedIn as links
    roster = [
        {"name": "Gwen Nguyen", "github": "gwenniehub", "linkedin": "https://www.linkedin.com/in/gwennienguyen/"},
        {"name": "No Links", "github": None, "linkedin": None},
    ]
    text, blocks = roster_message(roster)
    table = blocks[1]
    assert table["type"] == "table"
    assert [c["text"] for c in table["rows"][0]] == ["Name", "GitHub", "LinkedIn"], "first row is the header"
    assert all(len(row) == 3 for row in table["rows"]), "every row has three cells"
    assert table["rows"][1][1]["elements"][0]["elements"][0]["url"] == "https://github.com/gwenniehub"
    assert table["rows"][1][2]["elements"][0]["elements"][0]["text"] == "in/gwennienguyen"
    assert table["rows"][2][1] == {"type": "raw_text", "text": "—"}, "missing links render as a dash"
    assert text == "Mentee roster: 2 mentees"

    # the real roster gets exactly one row each
    with open(os.path.join(os.path.dirname(__file__), "mentees.json")) as f:
        real = json.load(f)
    assert len(roster_message(real)[1][1]["rows"]) == len(real) + 1


def test_payment():
    # payment reminders go to user and DM IDs only; a blank or channel ID is skipped
    pay = [{"name": "A", "slack": "U1"}, {"name": "B", "slack": "D2"}, {"name": "C", "slack": ""}, {"name": "E", "slack": "C3"}]
    assert [m["name"] for m in payment_targets(pay)] == ["A", "B"]


if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
    print("ok")
