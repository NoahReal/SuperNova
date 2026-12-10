---
id: systems-databases-networ-1
title: CPU cycle, Memory hierarchy and 6 more
unit: systems-databases-networ
visuals: cmap:CPU cycle ; Memory hierarchy ; Operating system ; Process vs thread ; Compiler vs interpreter ; Relational database ; ACID ; CAP theorem | links
---

## Why it matters

Core ideas behind all software: algorithms, data structures, complexity, databases, networks and how a computer actually runs code.

## The basic idea

What is the fetch-decode-execute cycle? The CPU fetches an instruction, decodes it and executes it, repeatedly.

Why do computers have caches? Fast small memory near the CPU hides the slowness of main memory.

What does an operating system do? Manages hardware, memory, processes and files for programs.

How do processes and threads differ? Processes have separate memory; threads share memory within a process.

How do compilers and interpreters differ? A compiler translates a program ahead of time; an interpreter executes it step by step.

What does a relational database store? Data in tables with rows and columns linked by keys.

What does ACID guarantee in databases? Atomicity, consistency, isolation and durability of transactions.

What does the CAP theorem say? A distributed system cannot guarantee consistency, availability and partition tolerance all at once.

## How it works

CPU cycle: Clock speed sets the pace.

Memory hierarchy: Locality makes it work.

Operating system: Provides abstractions.

Process vs thread: Threads are lighter.

Compiler vs interpreter: Compiled code is usually faster.

Relational database: SQL queries it.

ACID: Protects against partial updates.

CAP theorem: Partitions force a choice.

## Watch out for

CPU cycle: Pipelining overlaps steps.

Memory hierarchy: Cache misses are costly.

Operating system: Bugs affect everything.

Process vs thread: Shared memory risks race conditions.

Compiler vs interpreter: Interpreted code is more flexible.

Relational database: Scaling horizontally is harder.

ACID: Costs performance.

CAP theorem: Real systems tune trade-offs.

## Questions

Type: recall
Q: What is the fetch-decode-execute cycle?
A: The CPU fetches an instruction, decodes it and executes it, repeatedly.
Choices: Fast small memory near the CPU hides the slowness of main memory. ; One that stores data in tables with rows and columns linked by keys.
Why: Clock speed sets the pace. Pipelining overlaps steps.

Type: recall
Q: Why do computers have caches?
A: Fast small memory near the CPU hides the slowness of main memory.
Choices: It removes redundant data by splitting tables, reducing update anomalies. ; The request-response protocol browsers and servers use to exchange web content.
Why: Locality makes it work. Cache misses are costly.

Type: recall
Q: What does an operating system do?
A: Manages hardware, memory, processes and files for programs.
Choices: It identifies a device on a network so data can be routed to it. ; A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step.
Why: Provides abstractions. Bugs affect everything.

Type: recall
Q: How do processes and threads differ?
A: Processes have separate memory, threads share memory within a process.
Choices: Latency is time for one operation, throughput is operations completed per unit of time. ; The CPU fetches an instruction, decodes it and executes it, repeatedly.
Why: Threads are lighter. Shared memory risks race conditions.

Type: recall
Q: How do compilers and interpreters differ?
A: A compiler translates a program ahead of time, an interpreter executes it step by step.
Choices: A distributed system cannot guarantee consistency, availability and partition tolerance all at once. ; Data encrypted with a public key can only be decrypted with the matching private key.
Why: Compiled code is usually faster. Interpreted code is more flexible.

Type: recall
Q: What does a relational database store?
A: Data in tables with rows and columns linked by keys.
Choices: The request-response protocol browsers and servers use to exchange web content. ; It spreads incoming requests across multiple servers.
Why: SQL queries it. Scaling horizontally is harder.

Type: recall
Q: What does ACID guarantee in databases?
A: Atomicity, consistency, isolation and durability of transactions.
Choices: The request-response protocol browsers and servers use to exchange web content. ; A distributed system cannot guarantee consistency, availability and partition tolerance all at once.
Why: Protects against partial updates. Costs performance.

Type: recall
Q: What does the CAP theorem say?
A: A distributed system cannot guarantee consistency, availability and partition tolerance all at once.
Choices: A primary key uniquely identifies a row, a foreign key references a primary key in another table. ; Small fast memory near the CPU holds recently used data to avoid slow trips to main memory.
Why: Partitions force a choice. Real systems tune trade-offs.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (CPU cycle, Memory hierarchy, Operating system, Process vs thread).
Model: What is the fetch-decode-execute cycle? The CPU fetches an instruction, decodes it and executes it, repeatedly. Why do computers have caches? Fast small memory near the CPU hides the slowness of main memory. What does an operating system do? Manages hardware, memory, processes and files for programs.
