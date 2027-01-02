---
id: teamwork
title: Tickets, estimates and code review
unit: work
visuals: cmap:Ticket ; Acceptance criteria ; Estimate ; Pull request ; Review | links
builds_on: ai-coding
sources: The Standard of Code Review, Google Engineering Practices => https://google.github.io/eng-practices/review/reviewer/standard.html ;; Small CLs, Google Engineering Practices => https://google.github.io/eng-practices/review/developer/small-cls.html
---

## Why it matters

In this lesson: writing a clear ticket, estimating honestly, small pull requests and useful reviews.

Most developer work is done with other people. Code that does the wrong thing, arrives two weeks late without warning or cannot be reviewed causes trouble however clever it is.

## The basic idea

Agree what "done" means, break the work into small pieces and tell people early when the picture changes. A **ticket** is a written piece of work. A **code review** is another person reading your change before it joins the shared code. Both exist so that surprises happen while they are still cheap.

## How it works

A good ticket says who needs what, and lists **acceptance criteria**: statements you can check as true or false.

```
Title: Guests can cancel a booking
Why:   Guides waste time on calls about cancellations
Done when:
- a guest can cancel up to 24 hours before the start
- later than that, the page says to phone instead
- the spots go back on sale once
- the guest gets one confirmation email
Not in this ticket: refunds
```

An **estimate** is a forecast, not a promise. Split the ticket into tasks, guess each, and give a range that names the unknown. Then send a **pull request** that does one thing, with a short note on what changed, why and how you tested it. Google's review guide favours small changes because they are reviewed faster and more thoroughly.

When you review, look first at whether it does the job, then at bugs, security, tests and readability. Say what must change and what is only a suggestion. Comment on the code, not the person. The goal is to leave the codebase healthier, not perfect.

Example: You guess the cancel button at half a day, the time rule at half a day, returning the spots at one day and the email at half a day. That is 2.5 days. You have never used the email service, so you say "three to four days, and I will know more after trying the email on Tuesday."

## Watch out for

Going quiet when you are stuck. Set yourself a limit, perhaps an hour, then ask with what you tried, what you expected and what happened.

Also write down what you agreed. A decision made in a hallway or a call is easy to forget, so add two lines to the ticket saying what changed and why.

The other trap is a huge pull request at the end of the week. A reviewer facing 40 changed files is likely to skim, and skimmed code hides bugs. Split it while you work.

## Questions

Type: short
Q: What are acceptance criteria?
A: Checkable statements of what done means
Also: the conditions for done
Choices: The developer's job requirements ; The list of team members ; The colours used on the page
Why: If each one can be checked true or false, there is little room to argue about whether the work is finished.

Type: short
Q: Which is the better acceptance criterion?
A: Guests can cancel up to 24 hours before the start
Choices: Cancelling should feel nice ; The code should be good ; Make the booking page better
Why: It names a person, an action and a limit you can test.

Type: short
Q: Your estimate depends on a service you have never used. What do you give?
A: A range, and say what is unknown
Also: a range
Choices: The shortest number you can ; No answer at all ; An exact time to the minute
Why: A range with its reason lets others plan around the risk.

Type: short
Q: Why send several small pull requests instead of one huge one?
A: They are reviewed faster and more carefully
Also: easier to review
Choices: They need no tests ; They skip review ; They use less disk space
Why: A reviewer can hold a small change in their head.

Type: short
Q: Which review comment is most useful?
A: This lets a guest cancel twice, so the spots return twice
Choices: You always rush ; I would never write this ; Bad code
Why: It describes a problem in the code and its effect, so the author can fix it.

Type: short
Q: You have been stuck for an hour. What should your message include?
A: What you tried, expected and saw
Also: what you tried and what happened
Choices: Only the word help ; Your password ; A promise to finish today
Why: The detail lets someone help in minutes instead of asking you for it first.

Type: explain
Q: Halfway through a three-day ticket you find it will take six. Why tell your team now and not on day three?
Model: Others plan around your date, so early news lets them move work, cut scope or help. Waiting leaves them no time to react and makes your next estimate harder to trust.
Why: An estimate is useful only if it is updated when the facts change.
