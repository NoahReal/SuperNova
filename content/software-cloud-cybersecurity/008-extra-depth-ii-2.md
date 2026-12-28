---
id: extra-depth-ii-2
title: From code to customer: APIs, pipelines and teams
unit: extra-depth-ii
visuals: photo:DevOps | links
builds_on: extra-depth-ii-1
sources: Knight Capital Group, Wikipedia => https://en.wikipedia.org/wiki/Knight_Capital_Group ;; Microservices, Wikipedia => https://en.wikipedia.org/wiki/Microservices ;; What is CI/CD?, AWS => https://aws.amazon.com/what-is/ci-cd/ ;; Agile software development, Wikipedia => https://en.wikipedia.org/wiki/Agile_software_development
---

## Why it matters

In this lesson: API, REST, Microservices, CI/CD, Version control, Agile, DevOps and Encryption.

Writing code is half the job. The other half is getting a change safely into the hands of users, again and again. In 2012 one company skipped a step in that second half and lost about US$440 million before lunch.

## The basic idea

Make changes small, test them automatically, and release them the same way every time. A small change is easy to check, and easy to undo.

Three habits support this. **Version control** (usually Git) records each change with its author and reason. **Agile** plans work in short cycles, with feedback after each. **DevOps** makes one team answerable for both building the software and keeping it running.

## How it works

**CI/CD** is the assembly line. *Continuous integration* merges everyone's work often and runs automatic tests on each merge. *Continuous delivery* keeps the result ready to release at any time, and the deployment itself is a script, not a person copying files.

The shape of the software matters too. In a **monolith**, everything is one program. With **microservices**, it's split into small services (payments, search, accounts), each released on its own and talking to the others through an **API**, often a **REST** one over HTTPS so the traffic is **encrypted**. Teams move independently, but calls now cross a network, which is slower and can fail.

Example: On August 1, 2012, the trading firm Knight Capital rolled out new code to its order-routing system, which ran on eight servers. A technician missed one. The new code reused an old on-off flag, and on the eighth server that flag still woke up a retired function that kept sending orders and never registered them as filled. In about 45 minutes it had traded some 397 million shares. The loss of roughly $440 million works out to almost $10 million a minute. An automated deployment that checks all eight servers match, or a quick rollback, could have stopped it.

## Watch out for

Microservices aren't automatically better. A three-person team with ten services spends its time on plumbing, and many good products are happy monoliths. Agile doesn't mean "no plan," and its 2001 manifesto says only that responding to change is valued *more* than following a plan. And a pipeline is only as good as its tests: automating a release with weak tests just delivers bugs faster.

## Questions

Type: short
Q: What does continuous integration do?
A: Merges work often and tests it automatically
Also: frequent merging with automatic tests
Choices: Keeps every server running at full speed ; Combines two companies' databases ; Lets customers edit the code
Why: Problems show up within minutes instead of at the end of a project.

Type: short
Q: What went wrong in Knight Capital's 2012 deployment?
A: New code was missing from one of eight servers
Also: one server was not updated
Choices: A hacker stole its passwords ; The stock exchange closed early ; Its internet provider failed
Why: An old function on that server woke up and flooded the market with orders.

Type: short
Q: What is a microservice?
A: A small service that handles one job and can be released on its own
Also: small independent service
Choices: A program that runs only on phones ; A shorter version of a monolith's manual ; A cheap web hosting plan
Why: Together, many of them form one application.

Type: short
Q: What is a cost of splitting a program into microservices?
A: More network calls and more to operate
Also: added complexity ; network delay
Choices: It can never be updated ; It can use only one language ; It must be closed source
Why: A call over a network is slower and can fail in ways a local one can't.

Type: short
Q: Which practice makes one team responsible for building and running the software?
A: DevOps
Choices: Encryption ; REST ; Open source
Why: Those who feel the outages have good reason to write reliable code.

Type: short
Q: Why do small, frequent releases lower risk?
A: Each change is easier to check and undo
Also: easier to test and roll back
Choices: Users don't notice bugs ; No testing is needed ; They use less electricity
Why: If something breaks, there are few places to look.

Type: explain
Q: Name two practices from this lesson that could have prevented or limited Knight Capital's loss, and say how.
Model: Automated deployment would have put the same code on all eight servers and confirmed that they matched. Automatic tests or monitoring with a quick rollback would have caught the flood of orders and restored the old version in minutes. Removing the retired code would also have taken away the danger.
Why: The error was human, but a good process expects human errors.
