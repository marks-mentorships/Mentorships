# Brag document

Add a line the day you ship something, while you still know the number. Your resume is a selection from this file, not something you write from memory. Forgot what you did? Look through your tickets, pull requests and messages.

**Everything below is an invented sample.** Read it once, delete it and write your own. Keep your copy private.

## 1. Everything I shipped

A plain list for each job, newest first. One line each: what you did, the number, and where the proof is.

**Sample Ferry Co., Data Analyst Intern**

- **14 Aug 2026:** rebuilt the daily ticket report as 6 dbt models. The morning run went from 3 hours to 12 minutes, and 11 spreadsheets are gone. Proof: pull request 41, run times before and after.
- **22 Jul 2026:** found out why refunds were 18% too high: a join on route instead of ticket ID. Fixed it and added a uniqueness test. Proof: message thread with finance.
- **9 Jul 2026:** the operations manager moved 2 sailings by 15 minutes because of my delay page. 120 hours less waiting a month, projected. Proof: his email.

## 2. One table per project

For the bigger things. Write it long. You cut it down when you write the resume.

| Project | Daily ticket report for a ferry company: tickets sold, refunds and revenue by route |
|---|---|
| **Duration** | June 2026 to August 2026 |
| **Team size** | 3 (1 data engineer, 1 operations manager, me) |
| **Role** | Data Analyst Intern |
| **Description** | Every morning someone copied 11 spreadsheets into one. It took 3 hours, and finance and operations still had different refund numbers. I moved it into the warehouse. |
| **Responsibilities** | Modelled tickets and refunds in 6 dbt models, with one row per ticket.<br>Traced the refund difference to one wrong join, and wrote the test that catches it next time.<br>Showed 2 people in operations how to read and rerun the report. |
| **Technologies** | BigQuery, dbt, SQL, Power BI, Git |

**On the resume, this table became the first bullet:** Rebuilt the daily ticket report as **6 dbt models** on **BigQuery**, replacing **11 hand-kept spreadsheets** and cutting the morning run from **3 hours to 12 minutes**.
