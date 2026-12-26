---
id: build-run-defend-2
title: Microservices, CI/CD and containers
unit: build-run-defend
visuals: photo:Container | links
builds_on: build-run-defend-1
photo_from: software-cloud-cybersecurity/build-run-defend-2
sources: Microservices, Wikipedia => https://en.wikipedia.org/wiki/Microservices ;; CI/CD, Wikipedia => https://en.wikipedia.org/wiki/CI/CD ;; Docker (software), Wikipedia => https://en.wikipedia.org/wiki/Docker_(software) ;; Knight Capital Group, Wikipedia => https://en.wikipedia.org/wiki/Knight_Capital_Group
---

## Why it matters

In this lesson: microservices, CI/CD, containers, Git branching, code review and technical debt.

Big apps change many times a day without going down. That is not luck; it comes from a set of habits for building, testing and shipping code safely. When those habits slip, the results can be expensive within minutes.

## The basic idea

A **monolith** is one large program that does everything. **Microservices** split an app into small services, such as payments, search and accounts, each run and deployed on its own and talking over APIs. Teams can change one service without redeploying the rest, and a busy service can be scaled up alone. The cost is more moving parts and more network calls that can fail.

**Containers** package a program with everything it needs to run, so it behaves the same on a laptop and on a server. **Docker**, released in 2013, made them popular. Containers share the host's operating system kernel, so they start in seconds and are much lighter than full virtual machines. **Kubernetes**, which Google released as open source in 2014, runs and restarts large numbers of containers across many machines.

**Git**, written by Linus Torvalds in 2005, tracks every change to the code. Developers work on **branches**, then open a pull request so a teammate can **review** the change before it joins the main branch. **CI/CD** automates what follows: **continuous integration** builds the code and runs the tests on every change, and **continuous delivery or deployment** ships changes that pass, in small steps.

**Technical debt** is the future cost of shortcuts taken today. Like money debt, a little can be sensible, but the interest builds: every later change takes longer and is riskier.

## How it works

Example: On August 1, 2012, Knight Capital, a major US stock-trading firm, deployed new trading code by hand to its eight servers. One server was missed. The new code reused an old configuration flag, and on the forgotten server that flag switched on dead code left over from years before. In about 45 minutes that server sent millions of unintended orders, and Knight lost about US$440 million. The firm needed a rescue and was taken over within a year. An automated, identical deployment to every server, and deleting the old code instead of leaving it in place, would likely have prevented it. That is the case for CI/CD and for paying down technical debt.

## Watch out for

Microservices are not automatically better. For a small team or a new product, a well-organized monolith is usually simpler, cheaper and easier to debug. Many companies split into services only once a single codebase has become a bottleneck for many teams.

## Questions

Type: short
Q: What is a microservices architecture?
A: An app split into small services that are deployed separately
Also: small independent services
Choices: One large program that does everything ; A program with no network calls ; A database with many tables
Why: Each service can change and scale on its own.

Type: short
Q: Which tool, released in 2013, made software containers popular?
A: Docker
Also: Docker Engine
Choices: Git ; Jenkins ; Kubernetes
Why: Kubernetes came later, in 2014, to manage many containers.

Type: short
Q: Why do containers start faster than full virtual machines?
A: They share the host's operating system kernel
Also: they share the kernel ; no full OS to boot
Choices: They have no files ; They run only on fast hardware ; They skip all security checks
Why: A virtual machine boots its own complete operating system.

Type: short
Q: Who wrote Git in 2005?
A: Linus Torvalds
Also: Torvalds
Choices: Bill Gates ; Guido van Rossum ; Tim Berners-Lee
Why: He built it to manage development of the Linux kernel.

Type: short
Q: What does continuous integration do on every change?
A: Builds the code and runs the automated tests
Also: builds and tests ; runs tests
Choices: Deletes old branches ; Sends the code to customers by email ; Rewrites the code in another language
Why: Problems are caught minutes after they are introduced.

Type: short
Q: About how much did Knight Capital lose in 45 minutes in 2012?
A: About US$440 million
Also: 440 million ; $440 million
Choices: About US$4 million ; About US$44 billion ; About US$4,400
Why: A server missed in a manual deployment ran old code and sent millions of bad orders.

Type: explain
Q: Why might a five-person startup be better off with a monolith than with microservices?
Model: Microservices add network calls, separate deployments and more things to monitor, and that overhead pays off mostly when many teams need to work independently. A small team can change and debug one well-organized codebase faster and more cheaply.
Why: Architecture should fit the size of the team and the product.
