---
name: onboard-mentee
description: Onboard a new mentee into Mark's mentorship. Use whenever the user says a new mentee joined, wants to add or onboard someone, or gives a name or Slack handle to add. Looks the person up in Slack to confirm their name and Slack ID, collects GitHub, LinkedIn and payment terms, adds them to spotter/mentees.json, stores their resume only in the git-ignored resume/mentee_resumes/ folder, and adds a row to mentorship-payments.csv. Does not commit or push.
---

# Onboard a mentee

Mark's mentorship repo is public. Anything written to `spotter/mentees.json` is public. Resumes and payment data are private. Keep those rules in mind at every step.

## Steps

1. **Find them in Slack.** Load the search tool with ToolSearch (`select:mcp__plugin_product-management_slack__slack_search_users`), then search by the name or handle the user gave. Show the match (display name, real name, title if present, Slack user ID). Continue only after the user confirms it is the right person. If there are several matches, ask which one.

2. **Collect the roster fields.** Ask for anything missing:
   - `github`: the GitHub login without `@`. Optional. The GitHub tracker skips mentees without it.
   - `linkedin`: the full profile URL.
   - `slack`: the Slack user ID from step 1.
   - `name`: the name as it appears in Slack.
   - `joined`: today's date as `YYYY-MM-DD`. Don't ask for it. Spotter counts a new mentee's quiet days from this date, so the first nudge comes no sooner than 3 days in.

3. **Store the resume locally, never in a tracked folder.**
   - Ask the user for the resume file path, or confirm the file is already in `resume/mentee_resumes/`.
   - Copy it to `resume/mentee_resumes/<First>_<Last>_Resume.pdf` with `mkdir -p resume/mentee_resumes && cp "<source>" "resume/mentee_resumes/<First>_<Last>_Resume.pdf"`. Keep the original extension.
   - Never read the resume into a tracked file, a commit or a Slack message.
   - Confirm `git check-ignore -v "resume/mentee_resumes/<First>_<Last>_Resume.pdf"` prints a match. If it does not, stop and tell the user.

4. **Add to `spotter/mentees.json`.**
   - Check that no existing entry has the same `name`, `slack` or `github`. If one does, stop and ask.
   - Append an object in the same style as the file: one object per line, keys in the order `name`, `github`, `slack`, `linkedin`, `joined`. Keep the array valid JSON. Use `null` only if the file already does. Older entries have no `joined`. Leave them as they are.

5. **Add a payment row to `mentorship-payments.csv`.** This file is git-ignored. Ask the user for:
   - the currency and monthly amount (USD, VND or equity), and
   - the first billing period the mentee is on.

   Columns are `group,mentee,currency,monthly_amount,start,<period columns>,total_paid,notes`. `group` is `current` (paying), `equity` or `ex` (no longer paying). Rows are sorted by group in that order, so insert a new mentee at the end of its group. Each period column is named `YYYY-MM-01 - YYYY-MM-01` and payment is due on the 15th of its first month. Each period cell has one meaning:
   - a number: the amount paid for that period
   - `-`: nothing due (before `start`, or a free mentee)
   - `equity`: equity mentee, no monthly payment
   - blank: due and not paid yet

   Fill `start` with the first period's start date (blank for equity). Put `-` in periods before `start`, and leave periods from `start` onward blank. Set `total_paid` to the sum of the numbers in the row. Do not change any other row. If the period columns don't cover the mentee's first period, ask before adding a column. Insert it before `total_paid` with the same header format, and fill every row with the right value.

6. **Verify.**
   - Run `python3 -c "import json; json.load(open('spotter/mentees.json'))"`.
   - Run `python3 -c "import csv; print({len(r) for r in csv.reader(open('mentorship-payments.csv'))})"`. Every line must have the same field count.
   - Run `python3 spotter/test_tracker.py`. It should print `ok`.

7. **Report.** Say what changed: the mentees.json entry, the payment row, and the resume path. Don't commit or push. Mark reviews changes before anything is published. Remind the user that `resume/mentee_resumes/` stays local.

8. **Offer Spotter's welcome DM.** It tells the mentee which GitHub account Spotter reads, what counts, and when it nudges.
   - Show Mark the text: `env -u SLACK_BOT_TOKEN python3 spotter/tracker.py welcome <Slack ID>` prints it and sends nothing.
   - The real DM is sent by the workflow, which reads the roster on `main`. So it works only after Mark has pushed the new entry.
   - Once the entry is on `main` and Mark says to send it, run `gh workflow run spotter.yml -R marks-mentorships/Mentorships -f mode=welcome -f slack=<Slack ID>` once. Never run it without Mark's go-ahead in this conversation.

## Rules

- Never commit, push or stage anything in this skill.
- Never write a resume, phone number or personal email into a tracked file.
- Never guess a Slack ID, GitHub login or LinkedIn URL. Ask.
- Never send a Slack message, or run a workflow that sends one, unless Mark asked for that message.
