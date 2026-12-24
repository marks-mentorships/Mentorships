"""Run with `python3 spotter/test_tracker.py` (prints ok) or `python -m pytest spotter/`."""
from datetime import datetime

import json
import os

from tracker import mention, payment_targets, roster_message, to_nudge, weekly_message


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


def test_daily():
    assert to_nudge([(a, contrib(3)), (b, contrib(0)), (c, None)]) == [b]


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
