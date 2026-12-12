---
id: systems-databases-networ-1
title: CPU cycle, Memory hierarchy and Operating system
unit: systems-databases-networ
visuals: cmap:CPU cycle ; Memory hierarchy ; Operating system ; Process vs thread ; Compiler vs interpreter ; Relational database ; ACID ; CAP theorem | links
---

## Why it matters

In this lesson: CPU cycle, Memory hierarchy, Operating system, Process vs thread, Compiler vs interpreter, Relational database, ACID and CAP theorem.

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
Choices: Manages hardware, memory, processes and files for programs. ; A process has its own memory space, threads share the memory of their process.
Why: Clock speed sets the pace. Pipelining overlaps steps.

Type: recall
Q: Why do computers have caches?
A: Fast small memory near the CPU hides the slowness of main memory.
Choices: One that stores data in tables with rows and columns linked by keys. ; Small fast memory near the CPU holds recently used data to avoid slow trips to main memory.
Why: Locality makes it work. Cache misses are costly.

Type: recall
Q: What does an operating system do?
A: Manages hardware, memory, processes and files for programs.
Choices: Fast small memory near the CPU hides the slowness of main memory. ; The system that translates domain names into IP addresses.
Why: Provides abstractions. Bugs affect everything.

Type: recall
Q: How do processes and threads differ?
A: Processes have separate memory, threads share memory within a process.
Choices: Small fast memory near the CPU holds recently used data to avoid slow trips to main memory. ; Two or more tasks each wait for a resource the other holds, so none can continue.
Why: Threads are lighter. Shared memory risks race conditions.

Type: recall
Q: How do compilers and interpreters differ?
A: A compiler translates a program ahead of time, an interpreter executes it step by step.
Choices: It identifies a device on a network so data can be routed to it. ; Data in tables with rows and columns linked by keys.
Why: Compiled code is usually faster. Interpreted code is more flexible.

Type: recall
Q: What does a relational database store?
A: Data in tables with rows and columns linked by keys.
Choices: It delivers data reliably and in order over an unreliable network. ; A primary key uniquely identifies a row, a foreign key references a primary key in another table.
Why: SQL queries it. Scaling horizontally is harder.

Type: recall
Q: What does ACID guarantee in databases?
A: Atomicity, consistency, isolation and durability of transactions.
Choices: Processes have separate memory, threads share memory within a process. ; RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power.
Why: Protects against partial updates. Costs performance.

Type: recall
Q: What does the CAP theorem say?
A: A distributed system cannot guarantee consistency, availability and partition tolerance all at once.
Choices: The system that translates domain names into IP addresses. ; Latency is time for one operation, throughput is operations completed per unit of time.
Why: Partitions force a choice. Real systems tune trade-offs.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (CPU cycle, Memory hierarchy, Operating system, Process vs thread).
Model: What is the fetch-decode-execute cycle? The CPU fetches an instruction, decodes it and executes it, repeatedly. Why do computers have caches? Fast small memory near the CPU hides the slowness of main memory. What does an operating system do? Manages hardware, memory, processes and files for programs.

Type: explain
Q: Compare CPU cycle and Memory hierarchy. What is each one, and what is the key difference between them?
Model: What is the fetch-decode-execute cycle? The CPU fetches an instruction, decodes it and executes it, repeatedly. Why do computers have caches? Fast small memory near the CPU hides the slowness of main memory.

Type: explain
Q: Compare Operating system and Process vs thread. What is each one, and what is the key difference between them?
Model: What does an operating system do? Manages hardware, memory, processes and files for programs. How do processes and threads differ? Processes have separate memory, threads share memory within a process.
