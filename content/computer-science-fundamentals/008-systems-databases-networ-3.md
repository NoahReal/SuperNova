---
id: systems-databases-networ-3
title: Deadlock, Virtual memory and Compiler vs interpreter
unit: systems-databases-networ
visuals: cmap:Deadlock ; Virtual memory ; Compiler vs interpreter ; Relational database ; Primary and foreign key ; Normalization ; Database index ; SQL vs NoSQL | links
builds_on: systems-databases-networ-2
---

## Why it matters

In this lesson: Deadlock, Virtual memory, Compiler vs interpreter, Relational database, Primary and foreign key, Normalization, Database index and SQL vs NoSQL.

## The basic idea

What is deadlock? Two or more tasks each wait for a resource the other holds, so none can continue.

What is virtual memory? A technique giving each process its own address space, mapped to physical RAM or disk by the OS.

How does a compiler differ from an interpreter? A compiler translates a whole program to machine code ahead of time; an interpreter runs it step by step.

What is a relational database? One that stores data in tables with rows and columns linked by keys.

What do primary and foreign keys do? A primary key uniquely identifies a row; a foreign key references a primary key in another table.

What problem does normalization solve? It removes redundant data by splitting tables, reducing update anomalies.

How does an index speed up queries? It stores sorted references to rows so lookups avoid scanning the whole table.

When might you choose NoSQL over SQL? When you need flexible schemas or huge horizontal scale for simple access patterns.

## How it works

Deadlock: It needs mutual exclusion, hold-and-wait, no preemption and circular wait.

Virtual memory: Page tables translate virtual addresses to physical frames.

Compiler vs interpreter: Compiled code runs fast; interpreted code is flexible and portable.

Relational database: SQL queries join tables on matching key values.

Primary and foreign key: They enforce relationships between tables.

Normalization: Each fact is stored once and referenced by key.

Database index: Typically a B-tree allows logarithmic search.

SQL vs NoSQL: Data is stored as documents, key-value pairs or graphs.

## Watch out for

Deadlock: Preventing it often means acquiring locks in a fixed order, which limits design.

Virtual memory: Heavy swapping to disk makes systems very slow, called thrashing.

Compiler vs interpreter: Compiled languages have slower development cycles, while interpreted ones run slower.

Relational database: Strict schemas make rapid structural change harder.

Primary and foreign key: Deleting referenced rows can break integrity unless handled.

Normalization: Highly normalized designs need more joins, which can slow reads.

Database index: Indexes use space and slow writes because they must be updated.

SQL vs NoSQL: You often lose joins and strong transactions.

## Questions

Type: recall
Q: What is deadlock?
A: Two or more tasks each wait for a resource the other holds, so none can continue.
Choices: When you need flexible schemas or huge horizontal scale for simple access patterns. ; A process has its own memory space, threads share the memory of their process.
Why: It needs mutual exclusion, hold-and-wait, no preemption and circular wait. Preventing it often means acquiring locks in a fixed order, which limits design.

Type: recall
Q: What is virtual memory?
A: A technique giving each process its own address space, mapped to physical RAM or disk by the OS.
Choices: Manages hardware, memory, processes and files for programs. ; TCP is reliable and ordered with handshakes, UDP is connectionless and faster with no guarantees.
Why: Page tables translate virtual addresses to physical frames. Heavy swapping to disk makes systems very slow, called thrashing.

Type: recall
Q: How does a compiler differ from an interpreter?
A: A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step.
Choices: RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power. ; Processes have separate memory, threads share memory within a process.
Why: Compiled code runs fast, interpreted code is flexible and portable. Compiled languages have slower development cycles, while interpreted ones run slower.

Type: recall
Q: What is a relational database?
A: One that stores data in tables with rows and columns linked by keys.
Choices: As salted hashes using a slow algorithm like bcrypt or Argon2. ; Processes have separate memory, threads share memory within a process.
Why: SQL queries join tables on matching key values. Strict schemas make rapid structural change harder.

Type: recall
Q: What do primary and foreign keys do?
A: A primary key uniquely identifies a row, a foreign key references a primary key in another table.
Choices: The CPU fetches an instruction, decodes it and executes it, repeatedly. ; Two or more tasks each wait for a resource the other holds, so none can continue.
Why: They enforce relationships between tables. Deleting referenced rows can break integrity unless handled.

Type: recall
Q: What problem does normalization solve?
A: It removes redundant data by splitting tables, reducing update anomalies.
Choices: It spreads incoming requests across multiple servers. ; Processes have separate memory, threads share memory within a process.
Why: Each fact is stored once and referenced by key. Highly normalized designs need more joins, which can slow reads.

Type: recall
Q: How does an index speed up queries?
A: It stores sorted references to rows so lookups avoid scanning the whole table.
Choices: RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power. ; Data in tables with rows and columns linked by keys.
Why: Typically a B-tree allows logarithmic search. Indexes use space and slow writes because they must be updated.

Type: recall
Q: When might you choose NoSQL over SQL?
A: When you need flexible schemas or huge horizontal scale for simple access patterns.
Choices: Small fast memory near the CPU holds recently used data to avoid slow trips to main memory. ; Atomicity, consistency, isolation and durability of transactions.
Why: Data is stored as documents, key-value pairs or graphs. You often lose joins and strong transactions.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Deadlock, Virtual memory, Compiler vs interpreter, Relational database).
Model: What is deadlock? Two or more tasks each wait for a resource the other holds, so none can continue. What is virtual memory? A technique giving each process its own address space, mapped to physical RAM or disk by the OS. How does a compiler differ from an interpreter? A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step.

Type: explain
Q: Compare Deadlock and Virtual memory. What is each one, and what is the key difference between them?
Model: What is deadlock? Two or more tasks each wait for a resource the other holds, so none can continue. What is virtual memory? A technique giving each process its own address space, mapped to physical RAM or disk by the OS.

Type: explain
Q: Compare Compiler vs interpreter and Relational database. What is each one, and what is the key difference between them?
Model: How does a compiler differ from an interpreter? A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step. What is a relational database? One that stores data in tables with rows and columns linked by keys.
