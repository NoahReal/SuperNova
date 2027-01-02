---
id: portfolio
title: A portfolio that shows real work
unit: work
visuals: cmap:Portfolio ; README ; Live demo ; Pinned repositories ; Evidence | links
builds_on: teamwork
sources: Pinning items to your profile, GitHub Docs => https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile ;; Managing your profile README, GitHub Docs => https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme ;; About the repository README file, GitHub Docs => https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
---

## Why it matters

In this lesson: choosing projects, writing a README, showing a live demo and being honest about your part.

Anyone can list "React, Python, SQL" on a résumé. A portfolio lets someone see what you can do with them. It will not get you a job by itself, but it gives an interviewer something real to ask about.

## The basic idea

Show two or three finished projects that solve a problem for someone, not ten copied tutorials. A reviewer may give you only a few minutes, so make the good part easy to find and easy to try.

## How it works

Pick projects with a real shape: accounts, a database, rules that can be broken and a deployed address. A booking app for a walking tour company has all four. Then give each one a **README**, the front page of its repository:

```
# Tour bookings
Lets guests book a walking tour and stops a departure being oversold.
Live demo: (your address)    Demo login: (a test account)
Built with: React, FastAPI, PostgreSQL
Run it: copy .env.example to .env, then follow the steps below
Hard part: two people booking the last spot, solved with a transaction
Next: refunds are not built yet
My part: all code, design by a classmate
```

Each line answers a question a reviewer has: what is it, can I try it, how does it work and what did you do? Add a screenshot and a few tests. On GitHub you can **pin** your best repositories to your profile, and add a profile README that says who you are and what you are looking for.

Example: A student's repository is called "project-final-2", with no description. The student renames it "tour-bookings", writes the README above, deploys it, loads invented guests and pins it. The code has not changed much, but a stranger can now understand and try it in two minutes.

Before you share it, try it as a stranger would. Open the demo on your phone, sign in with the test account and follow your own run steps in an empty folder. Whatever confuses you will confuse a reviewer.

## Watch out for

Leaking secrets or real people. Keep keys out of the repository, including its history, and fill demos with invented data. If you built something for an employer or client, ask before showing any of it.

Do not claim work that is not yours. If you started from a tutorial or template, had teammates or leaned on an AI tool, say so, and be ready to explain any line. A demo that is down is also worse than none, so open your links before you apply.

## Questions

Type: short
Q: Which is the stronger portfolio?
A: Two finished apps you can try and explain
Also: a few finished projects
Choices: Twenty copied tutorials ; A list of languages with no code ; Ten empty repositories
Why: Finished work shows you can get past the first easy part.

Type: short
Q: What is a README for?
A: Explaining what the project is and how to run it
Also: explaining the project
Choices: Storing passwords ; Running the tests ; Hiding the code
Why: It is the first thing a visitor to the repository reads.

Type: short
Q: What should a public demo be filled with?
A: Invented data
Also: fake data ; test data
Choices: Real customers' bookings ; Your own card number ; A copy of the live database
Why: Nobody agreed to have their details shown to strangers.

Type: short
Q: On GitHub, how do you put your best repositories first on your profile?
A: Pin them
Also: pinning ; pin
Choices: Delete all the others ; Fork them twice ; Rename them with the letter A
Why: Pinned items sit near the top of your profile.

Type: short
Q: A teammate designed the screens and you wrote the code. What does your README say?
A: Who did what
Also: that a teammate did the design
Choices: That you did everything ; Nothing about either of you ; That a tool did it
Why: Clear credit is honest and shows you know how to work with others.

Type: short
Q: You deleted a file holding an API key in a later commit. Is the key safe?
A: No, it is still in the history, so replace it
Also: no ; no, replace the key
Choices: Yes, deleting removes it ; Yes, if the repository is small ; Yes, after a day
Why: Git keeps old versions, so a published key must be treated as known.

Type: explain
Q: Why can one deployed booking app tell an interviewer more than a long list of skills?
Model: It shows that you can join a front end, an API and a database, handle rules and put the result online. It also gives the interviewer real decisions to ask about, which a list cannot.
Why: Evidence you can open and discuss is stronger than a claim.
