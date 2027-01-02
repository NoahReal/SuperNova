---
id: dashboards
title: Dashboards, Power BI and Tableau
unit: show
visuals: cmap:Dashboard ; Data source ; Refresh ; Filter ; Definition | links
builds_on: chart-honest
sources: Download Power BI Desktop, Microsoft Learn => https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop ;; Tableau Public FAQ, Tableau Help => https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm ;; Data Studio documentation, Google Cloud => https://docs.cloud.google.com/data-studio ;; Top tips for designing dashboards, Government Analysis Function => https://analysisfunction.civilservice.gov.uk/policy-store/top-tips-for-designing-dashboards/
---

## Why it matters

In this lesson: what a dashboard is for, the main tools, and how to design one people use.

Nobody wants to ask you for the same numbers every Monday. A dashboard answers routine questions by itself. Built badly, it becomes a wall of charts that no one opens.

## The basic idea

A **dashboard** is one screen of current measures that someone checks to decide what to do next. If no decision depends on a number, it doesn't belong there.

## How it works

Every dashboard tool does much the same four things. It connects to a **data source**, such as a spreadsheet or database. It lets you define measures. You drag fields onto charts. Then it **refreshes** the numbers on a schedule or on demand.

| Tool | Good to know, as of early 2027 |
| **Power BI** (Microsoft) | Power BI Desktop is a free Windows program. Sharing online generally needs a paid licence |
| **Tableau** (Salesforce) | Tableau Public is free, and what you publish there is public |
| **Data Studio** (Google) | Runs in the browser. It was called Looker Studio for a few years |

Plans and prices change, so check the maker's page before you choose. A spreadsheet with a few charts can be a fine dashboard for a small business.

Design for one reader. Put the most important figure at the top left, show each number beside something to compare it with, and keep to one screen. Add a filter only if the reader will use it.

Example: The owner of a walking tour company decides each Monday which departures to add or cancel. Her screen shows, using invented figures, guests next week (86, against 104 for the same week last year), each departure's seats filled, and a list of departures with fewer than 4 bookings. A line of small text says "Bookings data, updated Monday 07:00". Total website visits are left off, because they don't change what she does on Monday.

Before you call it finished, sit beside the reader while they use it on a real Monday. Notice what they look for and can't find, and what they never glance at. Then remove more than you add.

## Watch out for

Define every measure once and write the definition down. If "guests" includes cancellations on one chart and not on another, people stop trusting both.

A dashboard can go stale without looking broken. Always show when the data was last updated. And never put private customer details into a public tool: a file of guest names on Tableau Public can be seen by anyone.

## Questions

Type: short
Q: What is a dashboard for?
A: Checking current measures to decide what to do
Choices: Storing the only copy of the data ; Replacing every written report ; Showing all the charts you can make
Why: Each item should help its reader make a decision.

Type: short
Q: Which of these tools publishes your work for anyone to see when you use its free public service?
A: Tableau Public
Choices: A file saved on your own computer ; Power BI Desktop before you publish ; A private spreadsheet
Why: Work saved to Tableau Public is public, so it is no place for private data.

Type: short
Q: What is Google's browser-based dashboard tool called as of early 2027?
A: Data Studio
Also: Google Data Studio
Choices: Power BI ; Tableau ; Excel
Why: Google went back to the name Data Studio after calling it Looker Studio.

Type: short
Q: Why show a number beside something to compare it with?
A: So the reader can tell whether it is good or bad
Choices: So the screen looks full ; So the data refreshes faster ; So the file is smaller
Why: 86 guests means little until you know that the same week last year had 104.

Type: short
Q: What should every dashboard show about its data?
A: When it was last updated
Also: the last update time ; last updated
Choices: Which computer built it ; How many charts it has ; The password to the database
Why: Old numbers look just like new ones unless the date is visible.

Type: short
Q: A chart of website visits changes no decision for the reader. What should you do?
A: Leave it off
Also: remove it ; delete it
Choices: Make it bigger ; Put it at the top left ; Add three filters
Why: Every extra item competes with the ones that matter.

Type: explain
Q: Two charts on your dashboard show different guest totals for the same week. What is a likely cause, and how would you stop it happening again?
Model: The charts probably use different definitions, such as one counting cancelled bookings, or different refresh times. Define the measure once, use it in both charts and write the definition and update time on the screen.
Why: Shared definitions are what let people trust a dashboard.
