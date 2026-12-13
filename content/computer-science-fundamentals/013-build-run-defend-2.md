---
id: build-run-defend-2
title: Microservices, CI/CD and Containers
unit: build-run-defend
visuals: cmap:Microservices ; CI/CD ; Containers ; Git branching ; Code review ; Technical debt ; Phishing | links
builds_on: build-run-defend-1
photo_from: software-cloud-cybersecurity/build-run-defend-2
---

## Why it matters

In this lesson: Microservices, CI/CD, Containers, Git branching, Code review, Technical debt and Phishing.

## The basic idea

What is the trade-off of microservices? Independent deployable services scale teams but add network and operational complexity.

What is CI/CD? Automated build, test and deployment on each change.

What do containers provide? Lightweight packaged environments that run the same everywhere.

Why use branches in Git? They let work proceed in parallel and merge later.

Why do teams review code? Catches bugs, spreads knowledge and keeps standards.

What is technical debt? Shortcuts that speed delivery now but add future cost.

How does phishing work? Fraudulent messages trick people into giving credentials or running malware.

## How it works

Microservices: Boundaries follow business functions.

CI/CD: Frequent small releases cut risk.

Containers: Share the host kernel.

Git branching: Isolated changes reduce conflicts.

Code review: Fresh eyes spot issues.

Technical debt: Interest accrues as complexity.

Phishing: Urgency and imitation exploit trust.

## Watch out for

Microservices: Debugging distributed calls is hard.

CI/CD: Weak tests give false confidence.

Containers: Weaker isolation than virtual machines.

Git branching: Long-lived branches cause painful merges.

Code review: Slow reviews block delivery.

Technical debt: Some debt is rational if repaid.

Phishing: Technical filters miss targeted attacks.

## Questions

Type: recall
Q: What is the trade-off of microservices?
A: Independent deployable services scale teams but add network and operational complexity.
Choices: A distributed system facing a partition must choose between consistency and availability. ; Distributes requests across servers to improve capacity and resilience.
Why: Boundaries follow business functions. Debugging distributed calls is hard.

Type: recall
Q: What is CI/CD?
A: Automated build, test and deployment on each change.
Choices: Storing results near the user avoids repeated expensive work. ; Fraudulent messages trick people into giving credentials or running malware.
Why: Frequent small releases cut risk. Weak tests give false confidence.

Type: recall
Q: What do containers provide?
A: Lightweight packaged environments that run the same everywhere.
Choices: It speeds lookups by keeping a sorted structure of key values. ; They let work proceed in parallel and merge later.
Why: Share the host kernel. Weaker isolation than virtual machines.

Type: recall
Q: Why use branches in Git?
A: They let work proceed in parallel and merge later.
Choices: Shortcuts that speed delivery now but add future cost. ; Atomicity, consistency, isolation and durability for transactions.
Why: Isolated changes reduce conflicts. Long-lived branches cause painful merges.

Type: recall
Q: Why do teams review code?
A: Catches bugs, spreads knowledge and keeps standards.
Choices: Independent deployable services scale teams but add network and operational complexity. ; They let work proceed in parallel and merge later.
Why: Fresh eyes spot issues. Slow reviews block delivery.

Type: recall
Q: What is technical debt?
A: Shortcuts that speed delivery now but add future cost.
Choices: Distributes requests across servers to improve capacity and resilience. ; Prepare, detect, contain, eradicate, recover and review.
Why: Interest accrues as complexity. Some debt is rational if repaid.

Type: recall
Q: How does phishing work?
A: Fraudulent messages trick people into giving credentials or running malware.
Choices: Catches bugs, spreads knowledge and keeps standards. ; Atomicity, consistency, isolation and durability for transactions.
Why: Urgency and imitation exploit trust. Technical filters miss targeted attacks.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Microservices, CI/CD, Containers, Git branching).
Model: What is the trade-off of microservices? Independent deployable services scale teams but add network and operational complexity. What is CI/CD? Automated build, test and deployment on each change. What do containers provide? Lightweight packaged environments that run the same everywhere.

Type: explain
Q: Compare Microservices and CI/CD. What is each one, and what is the key difference between them?
Model: What is the trade-off of microservices? Independent deployable services scale teams but add network and operational complexity. What is CI/CD? Automated build, test and deployment on each change.

Type: explain
Q: Compare Containers and Git branching. What is each one, and what is the key difference between them?
Model: What do containers provide? Lightweight packaged environments that run the same everywhere. Why use branches in Git? They let work proceed in parallel and merge later.
