---
id: systems-databases-networ-3
title: Deadlock, Virtual memory and 6 more
unit: systems-databases-networ
visuals: cmap:Deadlock ; Virtual memory ; Compiler vs interpreter ; Relational database ; Primary and foreign key ; Normalization ; Database index ; SQL vs NoSQL | links
builds_on: systems-databases-networ-2
---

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
Choices: A primary key uniquely identifies a row, a foreign key references a primary key in another table. ; It stores sorted references to rows so lookups avoid scanning the whole table.
Why: It needs mutual exclusion, hold-and-wait, no preemption and circular wait. Preventing it often means acquiring locks in a fixed order, which limits design.

Type: recall
Q: What is virtual memory?
A: A technique giving each process its own address space, mapped to physical RAM or disk by the OS.
Choices: Latency is time for one operation, throughput is operations completed per unit of time. ; A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step.
Why: Page tables translate virtual addresses to physical frames. Heavy swapping to disk makes systems very slow, called thrashing.

Type: recall
Q: How does a compiler differ from an interpreter?
A: A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step.
Choices: A bug where results depend on the timing of concurrent operations on shared data. ; The CPU fetches an instruction, decodes it and executes it, repeatedly.
Why: Compiled code runs fast, interpreted code is flexible and portable. Compiled languages have slower development cycles, while interpreted ones run slower.

Type: recall
Q: What is a relational database?
A: One that stores data in tables with rows and columns linked by keys.
Choices: It stores sorted references to rows so lookups avoid scanning the whole table. ; A primary key uniquely identifies a row, a foreign key references a primary key in another table.
Why: SQL queries join tables on matching key values. Strict schemas make rapid structural change harder.

Type: recall
Q: What do primary and foreign keys do?
A: A primary key uniquely identifies a row, a foreign key references a primary key in another table.
Choices: A public key encrypts and only the matching private key decrypts. ; It stores sorted references to rows so lookups avoid scanning the whole table.
Why: They enforce relationships between tables. Deleting referenced rows can break integrity unless handled.

Type: recall
Q: What problem does normalization solve?
A: It removes redundant data by splitting tables, reducing update anomalies.
Choices: One that stores data in tables with rows and columns linked by keys. ; A public key encrypts and only the matching private key decrypts.
Why: Each fact is stored once and referenced by key. Highly normalized designs need more joins, which can slow reads.

Type: recall
Q: How does an index speed up queries?
A: It stores sorted references to rows so lookups avoid scanning the whole table.
Choices: A process has its own memory space, threads share the memory of their process. ; Latency is time for one operation, throughput is operations completed per unit of time.
Why: Typically a B-tree allows logarithmic search. Indexes use space and slow writes because they must be updated.

Type: recall
Q: When might you choose NoSQL over SQL?
A: When you need flexible schemas or huge horizontal scale for simple access patterns.
Choices: One that stores data in tables with rows and columns linked by keys. ; A compiler translates a program ahead of time, an interpreter executes it step by step.
Why: Data is stored as documents, key-value pairs or graphs. You often lose joins and strong transactions.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Deadlock, Virtual memory, Compiler vs interpreter, Relational database).
Model: What is deadlock? Two or more tasks each wait for a resource the other holds, so none can continue. What is virtual memory? A technique giving each process its own address space, mapped to physical RAM or disk by the OS. How does a compiler differ from an interpreter? A compiler translates a whole program to machine code ahead of time, an interpreter runs it step by step.
