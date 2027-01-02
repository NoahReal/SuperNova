---
id: first-job
title: "Finding work in Canada: jobs, co-ops and freelancing"
unit: work
visuals: cmap:Job Bank ; Co-op ; Application ; Freelancer ; GST/HST | links
builds_on: interviews
sources: Job outlooks for Web developers and programmers, Job Bank => https://www.jobbank.gc.ca/outlookreport/occupation/296123 ;; Find student work placements, Government of Canada => https://www.canada.ca/en/employment-social-development/services/student-work-placements-stem-business.html ;; Federal Student Work Experience Program, Government of Canada => https://www.canada.ca/en/government/publicservice/workforce/staffing/mobility/student-employment-programs-federal-government/federal-student-work-experience-program.html ;; When to register for and start charging the GST/HST, Canada Revenue Agency => https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html
---

## Why it matters

In this lesson: Job Bank research, co-op and student programs, applying well and the GST/HST rule for freelancers.

A first developer job can take many applications, and no course can promise one. You can improve your odds by knowing where to look and by showing evidence. This is general information as of January 2027, not legal or tax advice.

## The basic idea

Use more than one door: job postings, school co-op, student programs, people you know and small paid projects. Check official sources, because program rules and hiring conditions change.

## How it works

The Government of Canada's **Job Bank** lists postings, wages and outlooks by region. It files web developers and programmers under occupation code **NOC 21234**. Search related titles too, such as software developer, and read local postings to see which skills repeat.

If you study, ask your **co-op** office first. The **Student Work Placement Program** helps employers pay for placements for post-secondary students. The **Federal Student Work Experience Program** (FSWEP) is a way into paid federal government student jobs. Check each program's page for who qualifies.

For each application, match your top lines to the posting, link one working project and write two specific sentences about why this team. Keep a list and follow up politely.

**Freelancing** means you find the clients, agree the work in writing and report the income at tax time. Most small suppliers need not register for GST/HST until taxable revenue passes $30,000, counted over a single calendar quarter or the last four in a row. After that you must register and charge it. The date you must start depends on which test you crossed.

```js
const quarters = [4000, 7000, 9000, 12000];
const lastFour = quarters.slice(-4).reduce((sum, q) => sum + q, 0);
console.log(lastFour > 30000);
```

Example: A freelancer bills a tour company and others $4,000, $7,000, $9,000 and $12,000 over four quarters. The code adds them to $32,000 and prints `true`. The total passed $30,000 even though no single quarter came close, so it is time to read the CRA page and register.

## Watch out for

Thinking "under $30,000" means tax-free. The GST/HST threshold is about sales tax. Freelance income still belongs on your income tax return. Count all your taxable business revenue, not one client's.

Be wary of any "job" that asks you to pay a fee, buy equipment through them or send money back. And agree on scope, price, payment dates and who owns the code before you start.

## Questions

Type: short
Q: Under which occupation code does Job Bank list web developers and programmers?
A: NOC 21234
Also: 21234
Choices: NOC 10010 ; NOC 31102 ; NOC 72310
Why: Searching by code helps you find the matching wage and outlook pages.

Type: short
Q: Which program is a way into paid student jobs in the federal government?
A: FSWEP
Also: Federal Student Work Experience Program
Choices: Job Bank ; GST/HST ; NOC
Why: The Federal Student Work Experience Program is the government's student hiring program.

Type: short
Q: What is the GST/HST small supplier threshold for most businesses?
A: $30,000
Also: 30,000 ; 30000
Choices: $3,000 ; $100,000 ; $500,000
Why: Past that much taxable revenue in the counting period, you are no longer a small supplier.

Type: short
Q: A freelancer's last four quarters are $6,000, $8,000, $9,000 and $10,000. Are they over the threshold?
A: Yes, the total is $33,000
Also: yes
Choices: No, no quarter is over $30,000 ; No, only the last quarter counts ; No, the total is $23,000
Why: Crossing $30,000 over four consecutive quarters counts, not only in one quarter.

Type: short
Q: You earn $5,000 freelancing and are not registered for GST/HST. What is true about income tax?
A: The income still goes on your tax return
Also: you still report it
Choices: It need not be reported ; Only amounts over $30,000 are reported ; The client reports it instead
Why: The sales tax threshold does not change what counts as income.

Type: short
Q: A recruiter asks you to pay a fee before you can start. What is that?
A: A warning sign of a scam
Also: a scam
Choices: A normal co-op step ; A GST/HST rule ; Part of every interview
Why: A real employer pays you, not the other way round.

Type: explain
Q: You have no paid developer experience. What would you put in front of an employer, and where would you look?
Model: Show one or two working projects with clear READMEs and say plainly what you built. Look through co-op, student programs, Job Bank, people you know and a small paid project with written terms.
Why: Several routes and real evidence give you more chances than one job board and a skills list.
