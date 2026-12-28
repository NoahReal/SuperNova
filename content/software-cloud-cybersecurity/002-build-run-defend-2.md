---
id: build-run-defend-2
title: How software ships: microservices, CI/CD, containers and Git
unit: build-run-defend
visuals: photo:Container | links
builds_on: build-run-defend-1
sources: Completing the Netflix Cloud Migration, Netflix => https://about.netflix.com/en/news/completing-the-netflix-cloud-migration ;; Netflix Cloud Migration, InfoQ => https://www.infoq.com/news/2016/03/Netflix-Cloud-Migration ;; SEC Charges Knight Capital With Violations of Market Access Rule, US SEC => https://www.sec.gov/news/press-release/2013-222
---

## Why it matters

In this lesson: microservices, CI/CD, containers, Git branching, code review, technical debt and phishing.

Modern apps change daily, sometimes hundreds of times a day, without going down. The practices in this lesson are how teams ship that fast without breaking things, and how one forgotten step can cost a company dearly.

## The basic idea

Teams split big systems into small pieces and automate every step from code to customer.

A **microservices** design breaks an application into small services, each doing one job (payments, search, recommendations) and deployable on its own. Separate teams can move fast and scale only the busy parts. The trade-off is more network calls, more things to monitor and harder debugging than in one big program, a **monolith**.

**CI/CD**, continuous integration and continuous delivery or deployment, automatically builds and tests every change and pushes it toward production. **Containers**, such as Docker, package an app with everything it needs, so it runs the same on a laptop and in the cloud.

## How it works

Developers use **Git branches** to work on features in parallel and merge them when ready. Before merging, teammates do **code review**: reading each other's changes to catch bugs, share knowledge and keep standards. **Technical debt** is the future cost of shortcuts taken today, like skipping tests to hit a deadline. Like money debt, it grows if you never pay it down.

People remain a weak point. **Phishing** emails pretend to come from a trusted source to trick a developer into typing a password or running malware, which can hand an attacker the keys to the code and the pipeline.

Example: In August 2008 a database corruption stopped Netflix from shipping DVDs for three days. The company decided to move off its own data centres onto Amazon Web Services and rebuild its monolith as hundreds of microservices. The move took about seven years and was finished in January 2016. By contrast, on 1 August 2012, Knight Capital deployed new trading code by hand to eight servers and missed one. Old code on that eighth server fired off unintended orders, and the firm lost more than $460 million, by the US Securities and Exchange Commission's count, in about 45 minutes: roughly $10 million a minute (460 / 45 is about 10.2). An automated, checked deployment is designed to catch exactly that kind of gap.

## Watch out for

Microservices are not automatically better. For a small team or a young product, one well-organized monolith is usually simpler, cheaper and faster to change. Many companies, Netflix included, started as monoliths and split later, once scale demanded it.

## Questions

Type: short
Q: What is the main trade-off of microservices?
A: Independent scaling and deployment, but more operational complexity
Also: more complexity ; harder to operate
Choices: Cheaper hardware but slower code ; Better security but no scaling ; Fewer servers but more bugs
Why: Many small services mean more network calls and monitoring.

Type: short
Q: What does CI/CD automate?
A: Building, testing and deploying each change
Also: build, test and deploy
Choices: Writing the code ; Hiring developers ; Designing the user interface
Why: Automation catches problems early and makes releases routine.

Type: short
Q: Why do teams package apps in containers?
A: So they run the same everywhere
Also: consistent environments ; portability
Choices: To encrypt the source code ; To make apps run without an operating system ; To replace databases
Why: The container carries the app's dependencies with it.

Type: short
Q: How long did Netflix's move to Amazon Web Services take?
A: About seven years
Also: seven years ; 2008 to 2016
Choices: About six months ; About two years ; About fifteen years
Why: It began after the 2008 outage and finished in January 2016.

Type: short
Q: What went wrong in Knight Capital's 2012 deployment?
A: New code was not installed on one of eight servers
Also: one server was missed ; a manual deployment missed a server
Choices: A hacker stole its passwords ; Its database was deleted ; Its website crashed under traffic
Why: Old code on the missed server sent unintended orders.

Type: short
Q: What is technical debt?
A: The future cost of shortcuts taken now
Also: shortcuts that add future cost
Choices: Money owed for cloud servers ; Unpaid developer salaries ; Licence fees for software
Why: Quick fixes save time today but make later changes harder.

Type: short
Q: Why is code review useful?
A: It catches bugs and spreads knowledge
Also: catches bugs ; shares knowledge
Choices: It makes code run faster automatically ; It replaces testing ; It encrypts the code
Why: A second reader spots mistakes and learns the codebase.
