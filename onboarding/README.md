# Onboarding: your first day in the mentorship

Welcome in. Do sections 1 to 5 in your first day or two. They take about an hour, and most of it is setup you'd need for a job search anyway. Section 6 starts your first course. Section 7 is reading for before our first session.

Why it matters: from today, everyone in this Slack (me, the other mentees, anyone I introduce you to) sees your name, photo and title before they read a word you write. A blank grey avatar called "user123" is the minion version of a first impression.

## 1. Set up your Slack profile

Click your photo (bottom left) → **Profile** → **Edit profile**.

- **Full name:** your real first and last name, the same as on LinkedIn and your resume.
- **Photo:** a clear photo of your face. Use the same one as your LinkedIn and GitHub so people recognise you everywhere.
- **Title:** the role you're going for, not "student". For example `Analytics Engineer (target) | Junior @ <your school>`. If you don't know your target role yet, put your best guess and we'll fix it together.
- **Time zone:** set it right, so I don't message you at 3 AM.

Checklist:
- [ ] Real full name
- [ ] Real photo, same as LinkedIn
- [ ] Target role in your title
- [ ] Correct time zone

## 2. Turn your notifications on

If you miss my messages, you miss the feedback. Make sure Slack can reach you.

Click your photo → **Notifications** → **Edit your working hours**.

![The Notifications menu with "Edit your working hours"](images/01-edit-working-hours.png)

Set **Allow notifications** to **Every day**, **12:00 AM** to **Midnight**, so notifications are never paused.

![Working hours set to every day, 12:00 AM to Midnight](images/02-working-hours.png)

Then install the Slack app on your phone and sign in to this workspace.

Checklist:
- [ ] Working hours: every day, 12:00 AM to Midnight
- [ ] Slack installed on your phone and signed in

## 3. Create a GitHub account (or clean up the one you have)

Your GitHub is where you prove what your resume claims. Spotter, the bot in this workspace, also reads it: it posts a weekly commit summary in #all-mentee and DMs you if you go 3 days without one.

- **Username:** your name or close to it (`firstnamelastname`, not `xXcoder2003Xx`). You'll put it on your resume.
- **Photo:** the same one as Slack and LinkedIn.
- **Contributions:** in Settings → Public profile, tick **Include private contributions on my profile**, so private work still counts.

Then read the [GitHub profile guide](../github/README.md). Don't try to finish it on day one.

Checklist:
- [ ] GitHub account with a professional username
- [ ] Same photo as Slack and LinkedIn
- [ ] Private contributions shown on your profile

## 4. Introduce yourself

Send me a **direct message** telling me about you. Anything goes, for example:

- **Your goal:** the role you want, and by when.
- **Where you are now:** school, year, job, what you've built so far.
- **Your hobbies:** what you do when you're not job hunting.
- **Anything else:** what you're obsessed with, where you're from, what worries you about the job search.

This isn't small talk. Half of these answers end up being your [competitive advantage](../mentality/4-competitive-advantage/README.md).

## 5. Send me your details (DM, not the channel)

In the same DM, send me:

- [ ] Your LinkedIn profile URL (and send me a connection request)
- [ ] Your GitHub username
- [ ] Your email
- [ ] Your resume as a PDF, as it is today. Don't polish it first; I want to see the starting point.

Your email and resume go to me only. Never post them in a channel.

I keep your name, GitHub username, Slack ID and LinkedIn URL in a private roster so Spotter can send you reminders. Nothing about you is published without asking you first. You can ask me to remove you at any time.

## 6. Accept your GitHub invite, then start course 1

Once I have your GitHub username, I send you one invite, to the [marks-mentorships](https://github.com/marks-mentorships) organisation on GitHub. It opens every course, private ones such as dbt, Airflow and Spark included. When a course page says "Ask Mark for access", this invite is it.

- **Accept it within 7 days, or it expires.** Use the link in GitHub's email, or open [the invite page](https://github.com/orgs/marks-mentorships/invitation) signed in as the username you sent me. No invite, or too late? DM me and I'll send it again.
- **Start course 1 today.** It's the [Terminal course](https://marklearndata.com/courses/terminal/?utm_source=github&utm_medium=readme&utm_campaign=mentorships-playbook). It's public, so don't wait for the invite.

On Windows, or don't have `git` and `uv` yet? Follow [Before you start](https://github.com/marks-mentorships/learn_terminal#before-you-start) in the course README. It takes you all the way, from opening a terminal to starting the course. On a Mac with both installed, this is the whole install:

```bash
cd ~
git clone https://github.com/marks-mentorships/learn_terminal.git
cd learn_terminal
uv venv
source .venv/bin/activate
uv pip install -e .
terminal-learn
```

The course shows you which keys to press and remembers where you stopped. To open it again tomorrow, see [Coming back later](https://github.com/marks-mentorships/learn_terminal#coming-back-later). Finished it? The [courses page](https://marklearndata.com/courses/?utm_source=github&utm_medium=readme&utm_campaign=mentorships-playbook) lists the rest in the order to take them.

Checklist:
- [ ] GitHub invite accepted
- [ ] Course 1 installed, first exercise passed

## 7. Read before our first session

- [ ] **Mentality:** [the whole guide](../mentality/README.md). It's the mindset everything else builds on.
- [ ] **The analytics stack, as a comic:** [48 pages](https://marklearndata.com/comics/analytics-stack/?utm_source=github&utm_medium=readme&utm_campaign=mentorships-playbook). The same ideas as the Guidebook below, told as a story. Read it first.
- [ ] **The Analytics Stack Guidebook:** [the PDF](https://cdn.holistics.io/guidebook/the-analytics-stack-guidebook.pdf). How a modern data stack fits together, end to end.
- [ ] **My guides:** skim the [main README](../README.md) so you know which guides exist. Don't read them all yet.
- [ ] **Starter kit:** [three files to copy](../starter/README.md). Start the brag document now. The application tracker and the resume can wait until you apply.

## More from Mark

- **Free courses, comics and cheat sheets:** [marklearndata.com](https://marklearndata.com/?utm_source=github&utm_medium=readme&utm_campaign=mentorships-playbook)
- **1:1 mentorship:** [markmentorship.com](https://markmentorship.com/?utm_source=github&utm_medium=readme&utm_campaign=mentorships-playbook)

— Mark Pham
