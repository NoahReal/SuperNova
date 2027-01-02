---
id: system-design
title: Designing a whole system
unit: work
visuals: cmap:Requirements ; Data model ; API ; Bottleneck ; Trade-off | links
builds_on: watching
sources: The Twelve-Factor App => https://12factor.net/ ;; Frequently asked questions, C4 model => https://c4model.com/faq ;; Solution architect's fundamentals, Microsoft Learn => https://learn.microsoft.com/nb-no/azure/well-architected/architect-role/fundamentals
---

## Why it matters

In this lesson: requirements, the data model, the API, failure planning and trade-offs.

Code is cheap to change compared with a wrong plan. An hour of design before you type can show that two guests could buy the same last seat, or that nobody decided what happens when the payment service is down. It is also what interviewers probe when they say "how would you build this?"

## The basic idea

**System design** is deciding what the parts are, what each one is responsible for and how they talk. Start from what people need to do, not from tools. Pick the simplest design that meets the need, and write down what you are giving up. Every choice is a **trade-off**: a cache buys speed and costs freshness.

## How it works

Work in this order:

1. **Requirements.** What must it do, for how many people, and what must never happen?
2. **Data.** What things exist, and which rules protect them?
3. **Interface.** Which requests can the front end make?
4. **Parts.** Browser, API server, database, and outside services such as payments and email.
5. **Failure.** Take each arrow between parts and ask what happens if it is slow or broken.

For the walking tour company, a short design note is enough:

```
Goal: guests book a tour online and pay by card
Never: sell more spots than a departure has
Data: tours, departures (spots_left), bookings (status)
API:  GET /departures   POST /bookings   POST /webhooks/payment
Parts: React site -> API -> PostgreSQL, payment service, email queue
If email fails: keep the booking, retry the email later
```

Then draw it as boxes and arrows. The **C4 model** is one tidy way: first the system and the people around it, then the apps and databases inside it.

Example: Suppose 3,000 guests visit on a busy day and each makes 10 requests. That is 30,000 requests over 86,400 seconds, about 0.35 a second. Even if the busiest hour runs 20 times hotter, it is about 7 a second. One well-built server and one database can usually handle that, so splitting the app into many services would add work and solve nothing.

The number that matters here is not speed. It is two people booking the last spot together, so the database must check and take the spot in one step, inside a transaction.

## Watch out for

Designing for millions of users you do not have. Queues, many services and several databases each add something that can break at night. Add them when a measurement says so.

The other mistake is drawing only the happy path. A payment can succeed while your reply to the guest is lost, so your design needs a way to recognise a repeated request and not charge twice.

## Questions

Type: short
Q: What should a system design start from?
A: What people need to do
Also: the requirements ; requirements
Choices: The newest database ; The number of servers ; The colour of the site
Why: Tools only make sense once you know what they have to achieve.

Type: short
Q: A tour departure has one spot left and two guests press Book together. Where should the rule be enforced?
A: In the database, inside a transaction
Also: in the database ; a database transaction
Choices: In each guest's browser ; In the confirmation email ; In the page's CSS
Why: The database is the one place both requests pass through, so it can let only one of them take the spot.

Type: short
Q: 8,640 requests spread evenly over a day of 86,400 seconds is how many a second?
A: 0.1
Also: 0.1 a second ; 0.1 per second
Choices: 10 ; 1 ; 100
Why: Divide requests by seconds, and a number that sounds big turns out to be small.

Type: short
Q: The email service is down when a guest pays. What does the sample design do?
A: Keeps the booking and retries the email later
Also: keep the booking and retry the email
Choices: Cancels the booking ; Charges the card again ; Deletes the departure
Why: A side task failing should not undo the thing the guest paid for.

Type: short
Q: What does adding a cache usually trade away for speed?
A: Freshness
Also: up to date data ; fresh data
Choices: Passwords ; The database schema ; The ability to use HTTPS
Why: A cached copy can be older than the real record.

Type: order
Q: Put these design steps in the order this lesson gives.
Items: Requirements ; Data ; Interface ; Parts ; Failure
Why: Each step rests on the one before, and you can only test for failure once the parts exist.

Type: explain
Q: A friend wants to build the tour booking site as six separate services from the first day. What would you tell them, and what would you check first?
Model: Start with one app and one database, because the expected traffic is small and every extra service adds things to deploy and watch. Check the real request rate and the rules that must never break, then split a part off only when a measured problem calls for it.
Why: Good design matches the size of the need and protects the rules that matter.
