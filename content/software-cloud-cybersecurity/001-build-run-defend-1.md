---
id: build-run-defend-1
title: Big-O in practice, Database indexing and 5 more
unit: build-run-defend
visuals: cmap:Big-O in practice ; Database indexing ; SQL vs NoSQL ; ACID ; CAP theorem ; Load balancer ; Caching | links
---

## Why it matters

How software is built, deployed and attacked.

## The basic idea

Why does algorithm complexity matter? Slow algorithms break at scale even if fine on small data.

What does a database index do? It speeds lookups by keeping a sorted structure of key values.

When pick SQL over NoSQL? When data is structured with relationships and needs transactions.

What does ACID guarantee? Atomicity, consistency, isolation and durability for transactions.

What does the CAP theorem say? A distributed system facing a partition must choose between consistency and availability.

What does a load balancer do? Distributes requests across servers to improve capacity and resilience.

Why use caching? Storing results near the user avoids repeated expensive work.

## How it works

Big-O in practice: O(n squared) becomes unusable for millions of items.

Database indexing: Avoids scanning every row.

SQL vs NoSQL: Schemas enforce consistency.

ACID: A transfer either fully happens or not.

CAP theorem: Network failures force trade-offs.

Load balancer: Failed servers are skipped.

Caching: Speed and cost fall.

## Watch out for

Big-O in practice: Constants and caches matter for small inputs.

Database indexing: Indexes slow writes and use space.

SQL vs NoSQL: NoSQL scales horizontally for flexible data.

ACID: Strict guarantees limit scale.

CAP theorem: Real systems tune per use.

Load balancer: The balancer itself can be a single point of failure.

Caching: Stale data and invalidation are hard.

## Questions

Type: recall
Q: Why does algorithm complexity matter?
A: Slow algorithms break at scale even if fine on small data.
Choices: Shortcuts that speed delivery now but add future cost. ; Overwhelming a service with traffic from many sources.
Why: O(n squared) becomes unusable for millions of items. Constants and caches matter for small inputs.

Type: recall
Q: What does a database index do?
A: It speeds lookups by keeping a sorted structure of key values.
Choices: They let work proceed in parallel and merge later. ; As salted slow hashes like bcrypt, never plain text.
Why: Avoids scanning every row. Indexes slow writes and use space.

Type: recall
Q: When pick SQL over NoSQL?
A: When data is structured with relationships and needs transactions.
Choices: At rest protects stored data, in transit protects data moving over networks. ; Prepare, detect, contain, eradicate, recover and review.
Why: Schemas enforce consistency. NoSQL scales horizontally for flexible data.

Type: recall
Q: What does ACID guarantee?
A: Atomicity, consistency, isolation and durability for transactions.
Choices: Independent deployable services scale teams but add network and operational complexity. ; It speeds lookups by keeping a sorted structure of key values.
Why: A transfer either fully happens or not. Strict guarantees limit scale.

Type: recall
Q: What does the CAP theorem say?
A: A distributed system facing a partition must choose between consistency and availability.
Choices: Lightweight packaged environments that run the same everywhere. ; Storing results near the user avoids repeated expensive work.
Why: Network failures force trade-offs. Real systems tune per use.

Type: recall
Q: What does a load balancer do?
A: Distributes requests across servers to improve capacity and resilience.
Choices: Shortcuts that speed delivery now but add future cost. ; Catches bugs, spreads knowledge and keeps standards.
Why: Failed servers are skipped. The balancer itself can be a single point of failure.

Type: recall
Q: Why use caching?
A: Storing results near the user avoids repeated expensive work.
Choices: It encrypts files and demands payment for the key. ; Lightweight packaged environments that run the same everywhere.
Why: Speed and cost fall. Stale data and invalidation are hard.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Big-O in practice, Database indexing, SQL vs NoSQL, ACID).
Model: Why does algorithm complexity matter? Slow algorithms break at scale even if fine on small data. What does a database index do? It speeds lookups by keeping a sorted structure of key values. When pick SQL over NoSQL? When data is structured with relationships and needs transactions.
