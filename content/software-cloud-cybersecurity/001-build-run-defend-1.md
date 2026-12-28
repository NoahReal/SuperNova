---
id: build-run-defend-1
title: Speed and scale: Big-O, indexes, databases and caching
unit: build-run-defend
visuals: photo:CAP theorem | links
sources: Analysis of algorithms, Wikipedia => https://en.wikipedia.org/wiki/Analysis_of_algorithms ;; Binary search complexity, Baeldung on Computer Science => https://www.baeldung.com/cs/binary-search-complexity ;; CAP theorem, Wikipedia => https://en.wikipedia.org/wiki/CAP_theorem
---

## Why it matters

In this lesson: Big-O in practice, database indexing, SQL vs NoSQL, ACID, the CAP theorem, load balancers and caching.

An app that feels instant with 100 users can grind to a halt with a million. The ideas in this lesson are how engineers keep websites, banking apps and games fast as they grow, and they come up in nearly every software job interview.

## The basic idea

Software that works on small data can break at scale, so you plan for growth from the start.

**Big-O notation** describes how the work an algorithm does grows as the input grows. O(n) means the work grows in step with the data: checking every item in a list. O(log n) grows very slowly: each step cuts the problem in half. O(n squared) explodes: comparing every item with every other item.

A **database index** works like the index at the back of a book. The database keeps a sorted structure of key values, so it can jump to the right rows instead of scanning the whole table. The cost: extra storage, and slightly slower writes, because every insert must update the index too.

## How it works

**SQL** (relational) databases store data in tables with fixed columns and relationships, and support **ACID** transactions: atomicity (all or nothing), consistency (rules always hold), isolation (transactions do not interfere) and durability (saved data survives a crash). Banks use them. **NoSQL** databases, such as document or key-value stores, trade some of that structure for flexible formats and easy spreading across many machines.

When data is spread over machines, the **CAP theorem** applies: if the network splits (a partition), the system must choose between consistency (every reader sees the latest write) and availability (every request gets an answer). A **load balancer** spreads requests across servers, so no single server is swamped and one can fail without an outage. A **cache** keeps recent results in fast memory, closer to the user, so repeated requests skip the slow work.

Example: A table holds 1,000,000 customer records. Without an index, finding one customer can mean checking up to 1,000,000 rows, which is O(n). With a sorted index, the database can use a binary-search style lookup: each step halves the remaining rows. Since 2 to the power 20 is 1,048,576, about 20 steps are enough, which is O(log n). Double the table to 2 million rows and the scan doubles, but the indexed lookup needs only one more step.

## Watch out for

More indexes are not always better. Each one speeds certain reads but slows every write and uses storage. Index the columns you actually search and join on, and leave the rest alone.

## Questions

Type: short
Q: Which Big-O class describes checking every item in a list once?
A: O(n)
Choices: O(1) ; O(log n) ; O(n squared)
Why: The work grows in direct proportion to the number of items.

Type: short
Q: About how many halving steps does a binary search need for 1,000,000 sorted items?
A: About 20
Also: 20
Choices: About 1,000 ; About 500,000 ; About 2
Why: 2 to the power 20 is about a million, so 20 halvings reach one item.

Type: short
Q: What is the main cost of adding a database index?
A: Slower writes and extra storage
Also: slower inserts ; more storage
Choices: Slower reads ; Lost data ; Weaker security
Why: Every insert or update must also update the index.

Type: short
Q: Which kind of database best fits bank transfers that must never half-complete?
A: A SQL database with ACID transactions
Also: relational database ; SQL
Choices: A plain text file ; A cache ; A content delivery network
Why: Atomicity guarantees a transfer happens completely or not at all.

Type: short
Q: What does the A in ACID stand for?
A: Atomicity
Choices: Availability ; Accuracy ; Authentication
Why: Atomicity means a transaction is all or nothing; Availability belongs to CAP.

Type: short
Q: During a network partition, what must a distributed system choose between under the CAP theorem?
A: Consistency and availability
Choices: Speed and cost ; Security and privacy ; Storage and memory
Why: It can either refuse some requests or risk serving stale data.

Type: short
Q: What does a load balancer do?
A: Spreads requests across several servers
Also: distributes traffic
Choices: Stores passwords ; Encrypts files at rest ; Compresses images
Why: Sharing the load adds capacity and lets one server fail safely.
