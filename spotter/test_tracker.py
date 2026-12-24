"""Run with `python3 spotter/test_tracker.py` (prints ok) or `python -m pytest spotter/`."""
from contextlib import redirect_stdout
from datetime import date, datetime, timedelta, timezone
from unittest.mock import patch

import io
import json
import os
import sys

import tracker
from tracker import (
    DAILY_REMINDERS,
    mention,
    next_9pm,
    nudge_message,
    payment_targets,
    roster_message,
    to_nudge,
    weekly_message,
    welcome_message,
)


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


def utc(*args):
    return datetime(*args, tzinfo=timezone.utc)


def test_next_9pm_central():
    # winter: 9 PM CST is 03:00 UTC
    assert next_9pm(utc(2026, 12, 23, 9, 43)) == utc(2026, 12, 24, 3), "a 3:43 AM run sends that evening"
    assert next_9pm(utc(2026, 12, 24, 3, 30)) == utc(2026, 12, 25, 3), "a 9:30 PM run sends the next evening"
    # summer: 9 PM CDT is 02:00 UTC
    assert next_9pm(utc(2026, 7, 1, 12)) == utc(2026, 7, 2, 2)
    assert f"{next_9pm(utc(2026, 7, 1, 12)):%a %I:%M %p %Z}" == "Wed 09:00 PM CDT"
    # the clocks go forward on Sunday Mar 8 2026
    assert next_9pm(utc(2026, 3, 7, 18)) == utc(2026, 3, 8, 3), "Saturday noon CST: Saturday 9 PM CST"
    assert next_9pm(utc(2026, 3, 8, 4)) == utc(2026, 3, 9, 2), "Saturday 10 PM CST: Sunday 9 PM CDT, 23 hours on"
    assert next_9pm(utc(2026, 3, 8, 18)) == utc(2026, 3, 9, 2), "Sunday 1 PM CDT: Sunday 9 PM CDT"
    # and back on Sunday Nov 1 2026
    assert next_9pm(utc(2026, 10, 31, 18)) == utc(2026, 11, 1, 2), "Saturday 1 PM CDT: Saturday 9 PM CDT"
    assert next_9pm(utc(2026, 11, 1, 3)) == utc(2026, 11, 2, 3), "Saturday 10 PM CDT: Sunday 9 PM CST, 24 hours on"
    assert next_9pm(utc(2026, 11, 1, 18)) == utc(2026, 11, 2, 3), "Sunday noon CST: Sunday 9 PM CST"
    # in the last 10 minutes tonight's messages are left alone, so the run aims for tomorrow
    assert next_9pm(utc(2026, 12, 24, 2, 49)) == utc(2026, 12, 24, 3)
    assert next_9pm(utc(2026, 12, 24, 2, 51)) == utc(2026, 12, 25, 3)


def run_daily(results, now, pages, refuse=None, calls=None):
    """schedule_daily against a fake Slack that holds `pages` of pending messages: (calls it made, what it printed).

    The list calls are left out of `calls`. Deleting the ID `refuse` fails the way Slack fails.
    """
    calls, out = [] if calls is None else calls, io.StringIO()

    def fake_slack(method, **payload):
        if method == "chat.scheduledMessages.list":
            return pages[payload.get("cursor")]
        calls.append((method, payload))
        if refuse and payload.get("scheduled_message_id") == refuse:
            raise SystemExit("Slack error: invalid_scheduled_message_id")

    with patch.object(tracker, "slack", fake_slack), patch.dict(os.environ, {"SLACK_CHANNEL": "C1"}), redirect_stdout(out):
        tracker.schedule_daily(results, now)
    return calls, out.getvalue()


def test_daily_run_schedules_for_9pm_and_replaces_pending():
    tonight = int(utc(2026, 11, 6, 3).timestamp())  # Thu Nov 5, 9 PM CST
    results = [(a, contrib(0, days=[ago(1)])), (b, contrib(0, days=[ago(3)])), (c, None)]
    pages = {  # an earlier run today left a reminder and a nudge, on two pages of Slack's list
        None: {"scheduled_messages": [{"id": "Q1", "channel_id": "C1", "post_at": tonight, "text": "old reminder"}], "response_metadata": {"next_cursor": "p2"}},
        "p2": {"scheduled_messages": [{"id": "Q2", "channel_id": "D9", "post_at": tonight, "text": "old nudge"}], "response_metadata": {"next_cursor": ""}},
    }
    calls, out = run_daily(results, utc(2026, 11, 5, 9, 43), pages)  # GitHub started the 03:00 UTC run at 3:43 AM Central
    assert calls[:2] == [
        ("chat.deleteScheduledMessage", {"channel": "C1", "scheduled_message_id": "Q1"}),
        ("chat.deleteScheduledMessage", {"channel": "D9", "scheduled_message_id": "Q2"}),
    ], "the earlier run's messages are dropped first"
    assert [method for method, _ in calls[2:]] == ["chat.scheduleMessage"] * 2, "nothing is sent on the spot"
    assert all(payload["post_at"] == tonight for _, payload in calls[2:])
    reminder, nudge = calls[2][1], calls[3][1]
    assert reminder["channel"] == "C1" and reminder["text"] in DAILY_REMINDERS
    assert nudge["channel"] == "U2" and nudge["text"].startswith("3 days with nothing on "), "only the mentee on day 3"
    assert "sending at Thu Nov 05 09:00 PM CST" in out

    # a second run the same day picks the same reminder line, the next day's run another
    empty = {None: {"scheduled_messages": []}}
    assert run_daily(results, utc(2026, 11, 5, 20), empty)[0][0][1] == reminder
    assert run_daily(results, utc(2026, 11, 6, 20), empty)[0][0][1]["text"] != reminder["text"]

    # 7 PM Central is already tomorrow in UTC: the days are counted to the Chicago evening, not the UTC date
    calls, out = run_daily(results, utc(2026, 11, 6, 1), empty)
    assert calls[0][1]["post_at"] == tonight and "sending at Thu Nov 05" in out
    assert [p["channel"] for _, p in calls[1:]] == ["U2"] and calls[1][1]["text"].startswith("3 days with ")

    # Slack refuses a delete: the run fails and puts back what it had deleted, so the evening gets one of each
    calls = []
    try:
        run_daily(results, utc(2026, 11, 5, 9, 43), pages, refuse="Q2", calls=calls)
    except SystemExit:
        pass
    else:
        raise AssertionError("a refused delete should fail the run")
    assert calls[2:] == [("chat.scheduleMessage", {"channel": "C1", "text": "old reminder", "post_at": tonight})]

    # a roster entry that can't be read fails the run before anything in Slack is touched
    bad, calls = [({"github": "x", "slack": "U8", "joined": "last week"}, contrib(0))], []
    try:
        run_daily(bad, utc(2026, 11, 5, 9, 43), pages, calls=calls)
    except ValueError:
        pass
    else:
        raise AssertionError("a joined date that isn't YYYY-MM-DD should fail the run")
    assert calls == []

    # 2 minutes before 9 PM: tonight's messages stay and the new ones are for tomorrow
    calls, out = run_daily(results, utc(2026, 11, 6, 2, 58), {None: pages[None] | {"response_metadata": {}}})
    assert [method for method, _ in calls] == ["chat.scheduleMessage"], "nothing deleted, and nobody is on a nudge day tomorrow"
    assert calls[0][1]["post_at"] == tonight + 24 * 3600
    assert "sending at Fri Nov 06 09:00 PM CST" in out


def run_main(*argv, token=None):
    """tracker.main() from the command line with a fake Slack: (calls it made, what it printed)."""
    calls, out = [], io.StringIO()
    env = {"SLACK_BOT_TOKEN": token} if token else {}
    with patch.object(tracker, "slack", lambda method, **payload: calls.append((method, payload))), \
            patch.object(sys, "argv", ["tracker.py", *argv]), patch.dict(os.environ, env), redirect_stdout(out):
        if not token:
            os.environ.pop("SLACK_BOT_TOKEN", None)
        tracker.main()
    return calls, out.getvalue()


def test_welcome():
    text = welcome_message({"github": "new", "slack": "U9"})
    assert "<https://github.com/new|github.com/new>" in text, "names the account it reads"
    assert "Include private contributions on my profile" in text and "Go 3 days with nothing" in text
    assert "Send Mark your GitHub username" in welcome_message({"github": None, "slack": "U9"})

    with open(os.path.join(os.path.dirname(__file__), "mentees.json")) as f:
        on_roster = next(m for m in json.load(f) if m.get("slack"))
    # without a token it prints the text and sends nothing
    calls, out = run_main("welcome", on_roster["slack"])
    assert calls == [] and out.startswith("Welcome. I'm Spotter") and "nothing sent" in out
    # with one it DMs that mentee right away
    calls, out = run_main("welcome", on_roster["slack"], token="fake")
    assert calls == [("chat.postMessage", {"channel": on_roster["slack"], "text": welcome_message(on_roster)})]
    # a Slack ID that isn't on the roster is refused, and so is a missing one
    for argv in (["welcome", "U123"], ["welcome", ""], ["welcome"]):
        try:
            run_main(*argv, token="fake")
        except SystemExit as e:
            assert "mentees.json" in str(e)
        else:
            raise AssertionError(f"{argv} should be refused")


def test_weekly_and_payment_still_post_right_away():
    calls = []
    with patch.object(tracker, "slack", lambda method, **payload: calls.append((method, payload))):
        tracker.post("C1", "hi")
    assert calls == [("chat.postMessage", {"channel": "C1", "text": "hi"})]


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
    assert all(date.fromisoformat(m["joined"]) for m in real if m.get("joined")), "joined is a YYYY-MM-DD date"


def test_payment():
    # payment reminders go to user and DM IDs only; a blank or channel ID is skipped
    pay = [{"name": "A", "slack": "U1"}, {"name": "B", "slack": "D2"}, {"name": "C", "slack": ""}, {"name": "E", "slack": "C3"}]
    assert [m["name"] for m in payment_targets(pay)] == ["A", "B"]


if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
    print("ok")
