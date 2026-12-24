"""Post mentees' GitHub activity to Slack.

`python tracker.py daily`  : schedule the 9 PM Central channel reminder to commit, and a DM to anyone gone quiet
                             (3, 5 and 7 days with no contribution, then once a week).
`python tracker.py weekly` : per-mentee summary of the last 7 days.
`python tracker.py roster` : the mentees.json roster as a table in the channel.
`python tracker.py payment`: DM every mentee a payment reminder (runs on the 15th).
`python tracker.py welcome <Slack ID>`: DM one mentee on the roster what Spotter reads and when it nudges.

Roster, payment and welcome are skipped (and what would go out is printed) when SLACK_BOT_TOKEN is unset, so it's a dry run.
"""
import json
import os
import sys
import urllib.request
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

QUERY = """
query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      totalCommitContributions
      totalPullRequestContributions
      totalPullRequestReviewContributions
      totalIssueContributions
      restrictedContributionsCount
      commitContributionsByRepository(maxRepositories: 3) {
        repository { nameWithOwner }
        contributions { totalCount }
      }
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}
"""


def fetch(login, since, until, token):
    """GitHub contributions for `login` in the window, or None if the user doesn't exist."""
    body = {"query": QUERY, "variables": {"login": login, "from": since.isoformat(), "to": until.isoformat()}}
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        json.dumps(body).encode(),
        {"Authorization": f"bearer {token}", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req) as r:
        user = json.load(r)["data"]["user"]
    return user and user["contributionsCollection"]


def commits(c):
    # restricted = private-repo contributions, only visible if the mentee enabled it on their profile
    return c["totalCommitContributions"] + c["restrictedContributionsCount"]


def other_work(c):
    """Pull requests opened, reviews given and issues opened: work on the profile that isn't a commit."""
    return c["totalPullRequestContributions"], c["totalPullRequestReviewContributions"], c["totalIssueContributions"]


# One per day, rotating, so the reminder doesn't turn into wallpaper.
DAILY_REMINDERS = [
    "Commit today. The market is congested and nobody is coming to save you. "
    "Your GitHub is the only proof you've got.",
    "Ten comfortable reps never got anyone in shape. One small commit, every day. Push it.",
    "The kid who gets your internship is committing tonight. Are you?",
    "If you slept 8 hours and had time for TikTok, you're not burnt out. Commit something.",
    "Recruiters don't read promises, they read green squares. Prove, don't beg. Push today.",
    "Everyone says they're learning SQL. Your commits are what make you not a minion.",
    "No commit, no proof. No proof, no interview. Push something before you sleep.",
    "There's no \"weekends\" when you don't achieve what you want. "
    "Saturday is just another day. Commit something.",
]
NUDGE = (
    "{silent} with nothing on <https://github.com/{github}|github.com/{github}>. "
    "That's how people end up graduating with no internship and a dead GitHub. "
    "Push something tonight, even one line. Consistency beats talent you don't show.\n\n"
    "Not true? I only see commits on a default branch, pull requests, reviews and issues. "
    "For private repos, tick *Include private contributions on my profile* in GitHub Settings → Public profile. "
    "Wrong account? Tell Mark."
)
WINDOW = 364  # days of contribution calendar the daily check reads; GitHub allows one year at most


def silent_days(m, c, today):
    """Days since the mentee's last contribution of any kind: commit, pull request, review or issue.

    Counted from the day they joined when that is later, so a new mentee gets 3 days before the first nudge.
    None when the whole window is empty and there is no join date.
    """
    dates = [d["date"] for w in c["contributionCalendar"]["weeks"] for d in w["contributionDays"] if d["contributionCount"]]
    if m.get("joined"):
        dates.append(m["joined"])
    return (today - date.fromisoformat(max(dates))).days if dates else None


def to_nudge(results, today):
    """(mentee, silent days) for everyone due a nudge today: days 3, 5 and 7 of silence, then once a week.

    The count is read off the calendar on every run, so nothing is stored. Unknown GitHub users (None) are skipped.
    """
    due = []
    for m, c in results:
        if not c:
            continue
        days = silent_days(m, c, today)
        # an empty window has no last day to count from, so those nudges go out on Mondays
        weekly = today.weekday() == 0 if days is None else days >= 7 and days % 7 == 0
        if weekly or days in (3, 5):
            due.append((m, days))
    return due


def nudge_message(m, days):
    return NUDGE.format(silent="A year" if days is None else f"{days} days", github=m["github"])


WELCOME = (
    "Welcome. I'm Spotter, the bot that watches your reps on GitHub.\n\n"
    "• *What I read:* {reads}\n"
    "• *Private repos:* in GitHub Settings → Public profile, tick *Include private contributions on my profile*, "
    "or that work is invisible to me.\n"
    "• *Every evening, 9 PM Central:* a reminder in #all-mentee to commit.\n"
    "• *Go 3 days with nothing* and I DM you. Again on day 5 and day 7, then once a week until you push.\n"
    "• *Sundays:* everyone's week in #all-mentee."
)


def welcome_message(m):
    """A new mentee's first DM: what Spotter reads and when it speaks up."""
    gh = m.get("github")
    if not gh:  # the daily and weekly runs skip a mentee without a handle
        return WELCOME.format(reads="nothing yet. Send Mark your GitHub username so your work counts.")
    return WELCOME.format(
        reads=f"the contribution graph on <https://github.com/{gh}|github.com/{gh}>. "
        "Commits on a default branch, pull requests, reviews and issues all count. Wrong account? Tell Mark."
    )


def mention(m):
    """Slack @-mention, or the roster name when there's no ID or it's not a member ID (D/C/G).

    A DM channel ID still works as a DM target, but Slack won't resolve it inside `<@...>`.
    """
    sid = m.get("slack") or ""
    return f"<@{sid}>" if sid.startswith(("U", "W")) else m["name"]


def weekly_message(results, since, until):
    lines = [f"*Weekly GitHub summary* ({since:%b %d} to {until:%b %d})"]
    found = [(m, c) for m, c in results if c]
    for m, c in sorted(found, key=lambda mc: (-commits(mc[1]), -sum(other_work(mc[1])))):
        n = commits(c)
        days = {
            d["date"]
            for w in c["contributionCalendar"]["weeks"]
            for d in w["contributionDays"]
            if d["contributionCount"] and d["date"] >= f"{since:%Y-%m-%d}"
        }
        active = min(len(days), 7)
        if not (n or any(other_work(c)) or active):
            lines.append(f"• {mention(m)}: :x: 0 commits, PRs or reviews this week")
            continue
        # A week of pull requests and reviews is a working week, even before a commit lands on the default branch.
        icon = ":white_check_mark:" if active >= 5 else ":large_yellow_circle:"
        counts = [f"{n} commit{'' if n == 1 else 's'}"] + [
            f"{k} {word}{'' if k == 1 else 's'}" for k, word in zip(other_work(c), ("PR", "review", "issue")) if k
        ]
        repos = ", ".join(
            f"{r['repository']['nameWithOwner']} ({r['contributions']['totalCount']})"
            for r in c["commitContributionsByRepository"]
        )
        top = f" Top repos: {repos or 'private'}" if n else ""
        lines.append(f"• {mention(m)}: {icon} {', '.join(counts)}, active {active}/7 days.{top}")
    unknown = [m["github"] for m, c in results if c is None]
    if unknown:
        lines.append(f":warning: GitHub user not found: {', '.join(unknown)}")
    return "\n".join(lines)


def _plain(text):
    return {"type": "raw_text", "text": text}


def _link(label, url):
    # Table cells render mrkdwn only through rich_text, so build the link by hand.
    return {
        "type": "rich_text",
        "elements": [
            {"type": "rich_text_section", "elements": [{"type": "link", "url": url, "text": label}]},
        ],
    }


def roster_message(mentees):
    """`text` plus Block Kit `blocks` showing the roster as a native Slack table.

    Columns are name, GitHub and LinkedIn. The header row is the first row of the table.
    """
    rows = [[_plain("Name"), _plain("GitHub"), _plain("LinkedIn")]]
    for m in mentees:
        name = m.get("name") or m.get("github") or "—"
        gh = m.get("github")
        li = m.get("linkedin")
        display = li.split("linkedin.com/in/")[-1].rstrip("/") if li else None
        rows.append(
            [
                _plain(name),
                _link(gh, f"https://github.com/{gh}") if gh else _plain("—"),
                _link(f"in/{display}", li) if li else _plain("—"),
            ]
        )
    blocks = [
        {"type": "section", "text": {"type": "mrkdwn", "text": f"*Mentee roster*: {len(mentees)} mentees"}},
        {"type": "table", "column_settings": [{"is_wrapped": True}] * 3, "rows": rows},
    ]
    return f"Mentee roster: {len(mentees)} mentees", blocks


PAYMENT_REMINDER = (
    "Friendly reminder: your mentorship payment is due. "
    "If anything looks off or you need to talk about timing, message Mark directly."
)


def payment_targets(mentees):
    """Mentees with a Slack user or DM ID. Anyone without one is printed so the roster can be fixed."""
    targets = []
    for m in mentees:
        if (m.get("slack") or "").startswith(("U", "W", "D")):
            targets.append(m)
        else:
            print(f"no Slack ID for {m['name']}, skipping payment reminder")
    return targets


def slack(method, **payload):
    req = urllib.request.Request(
        f"https://slack.com/api/{method}",
        json.dumps(payload).encode(),
        {"Authorization": f"Bearer {os.environ['SLACK_BOT_TOKEN']}", "Content-Type": "application/json; charset=utf-8"},
    )
    with urllib.request.urlopen(req) as r:
        resp = json.load(r)
    if not resp["ok"]:  # Slack returns HTTP 200 even on errors
        raise SystemExit(f"Slack error: {resp['error']}")
    return resp


def post(channel, text, blocks=None, at=None):
    """Send now, or leave it with Slack to send at Unix time `at`."""
    payload = {"channel": channel, "text": text}
    if blocks:
        payload["blocks"] = blocks
    if at:
        payload["post_at"] = at
    slack("chat.scheduleMessage" if at else "chat.postMessage", **payload)


def next_9pm(now):
    """The next 21:00 in Chicago that is more than 10 minutes away.

    GitHub starts a scheduled run hours late, so the daily run only schedules and Slack delivers on time.
    The margin is there because Slack can't delete a scheduled message in its last minute.
    """
    local = (now + timedelta(minutes=10)).astimezone(ZoneInfo("America/Chicago"))
    slot = local.replace(hour=21, minute=0, second=0, microsecond=0)
    return slot if slot > local else slot + timedelta(days=1)


def pending():
    """Every message this token has scheduled that Slack hasn't sent yet."""
    found, args = [], {}
    while True:
        page = slack("chat.scheduledMessages.list", **args)
        found += page["scheduled_messages"]
        cursor = (page.get("response_metadata") or {}).get("next_cursor")
        if not cursor:
            return found
        args = {"cursor": cursor}


def schedule_daily(results, now):
    """Leave tonight's channel reminder and nudges with Slack, replacing what an earlier run left there.

    The workflow runs this several times a day, so what goes out at 9 PM comes from the latest look at GitHub.
    """
    slot = next_9pm(now)
    at = int(slot.timestamp())
    # Worked out before Slack is touched, so a bad roster entry can't cost the evening its messages.
    channel, due = os.environ["SLACK_CHANNEL"], to_nudge(results, slot.date())
    # Only this mode schedules, so every pending message is an earlier daily run's.
    # A delete that fails stops the run: better last run's messages tonight than two of each.
    dropped = []
    try:
        for s in pending():
            if int(s["post_at"]) >= at:  # an earlier one goes out within minutes: leave it
                slack("chat.deleteScheduledMessage", channel=s["channel_id"], scheduled_message_id=s["id"])
                dropped.append(s)
    except (Exception, SystemExit):
        for s in dropped:  # put back what this run already deleted, so the evening still has one of each
            try:
                post(s["channel_id"], s["text"], at=int(s["post_at"]))
            except (Exception, SystemExit) as e:
                print(f"could not put back a message for {s['channel_id']}: {e}")
        raise
    print(f"sending at {slot:%a %b %d %I:%M %p %Z}")
    post(channel, DAILY_REMINDERS[slot.toordinal() % len(DAILY_REMINDERS)], at=at)
    for m, days in due:
        if not m.get("slack"):
            print(f"no Slack ID for {m['github']}, skipping nudge")
            continue
        print(f"nudging {m['github']} via {m['slack']}, silent days: {f'{WINDOW}+' if days is None else days}")
        try:
            post(m["slack"], nudge_message(m, days), at=at)  # a user ID (or a DM channel ID) = DM from the app
        except (Exception, SystemExit) as e:
            print(f"nudge to {m['github']} failed: {e}")  # one bad channel shouldn't stop the rest


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "daily"
    if mode == "roster":
        with open(os.path.join(os.path.dirname(__file__), "mentees.json")) as f:
            mentees = json.load(f)
        text, blocks = roster_message(mentees)
        payload = json.dumps({"channel": os.environ.get("SLACK_CHANNEL", "#all-mentee"), "text": text, "blocks": blocks}, indent=2)
        if not os.environ.get("SLACK_BOT_TOKEN"):
            print(payload)
            print("\n(dry run: SLACK_BOT_TOKEN not set, nothing posted)")
            return
        post(os.environ["SLACK_CHANNEL"], text, blocks)
        print(text)
        return

    if mode == "payment":
        with open(os.path.join(os.path.dirname(__file__), "mentees.json")) as f:
            mentees = json.load(f)
        targets = payment_targets(mentees)
        if not os.environ.get("SLACK_BOT_TOKEN"):
            for m in targets:
                print(f"would DM {m['name']} ({m['slack']})")
            print("(dry run: SLACK_BOT_TOKEN not set, nothing sent)")
            return
        for m in targets:
            try:
                post(m["slack"], PAYMENT_REMINDER)
                print(f"reminded {m['name']}")
            except (Exception, SystemExit) as e:
                print(f"payment reminder to {m['name']} failed: {e}")  # keep going for the rest
        return

    if mode == "welcome":
        sid = sys.argv[2] if len(sys.argv) > 2 else ""
        with open(os.path.join(os.path.dirname(__file__), "mentees.json")) as f:
            # Only someone on the roster can be welcomed, so a mistyped ID never DMs a stranger.
            m = next((m for m in json.load(f) if sid and m.get("slack") == sid), None)
        if not m:
            raise SystemExit(f"welcome needs the Slack ID of someone in mentees.json, got {sid!r}")
        text = welcome_message(m)
        print(text)
        if not os.environ.get("SLACK_BOT_TOKEN"):
            print("\n(dry run: SLACK_BOT_TOKEN not set, nothing sent)")
            return
        post(sid, text)
        return

    with open(os.path.join(os.path.dirname(__file__), "mentees.json")) as f:
        # Slack is only needed to DM someone; a missing ID still gets them into the weekly summary.
        mentees = [m for m in json.load(f) if m.get("github")]
    until = datetime.now(timezone.utc)
    since = until - timedelta(days=7 if mode == "weekly" else WINDOW)
    token = os.environ["GITHUB_TOKEN"]
    results = [(m, fetch(m["github"], since, until, token)) for m in mentees]

    if mode == "weekly":
        text = weekly_message(results, since, until)
        print(text)
        post(os.environ["SLACK_CHANNEL"], text)
        return

    schedule_daily(results, datetime.now(timezone.utc))


if __name__ == "__main__":
    main()
