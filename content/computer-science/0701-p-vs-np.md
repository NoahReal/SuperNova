---
id: p-vs-np
title: P versus NP: easy to check, hard to solve
unit: limits
visuals: photo:NP-completeness | cmap:P ; NP ; NP-complete ; Travelling salesman ; Heuristics
photo_from: computer-science-fundamentals/algorithms-data-structur-4
builds_on: defence
---

## Why it matters

Some problems seem to need impossibly long searches, yet checking a proposed answer is quick. Whether those problems are secretly easy is the most famous open question in computer science, with a million-dollar prize attached.

## The basic idea

P is the class of problems a computer can solve in polynomial time, roughly, efficiently: sorting, shortest paths, searching. NP is the class where a proposed solution can be checked efficiently, even if finding one seems hard.

Sudoku is a good example: checking a filled grid is quick, but solving large versions seems to need trying enormous numbers of possibilities.

## How it works

NP-complete problems are the hardest in NP: if any one of them could be solved efficiently, all NP problems could. Examples include the travelling salesman problem (the shortest route visiting every city once), scheduling, packing and many puzzles.

Nobody has proved that P differs from NP, though most experts believe it does. It is one of the Clay Mathematics Institute's seven Millennium Prize Problems, worth one million dollars.

## A closer look

In practice, businesses still solve NP-complete problems every day, such as planning delivery routes or airline crew schedules, using heuristics and approximation algorithms that find very good, not provably perfect, answers quickly. Much of modern cryptography also depends on some problems being hard, so a proof that P equals NP could upend online security.

## Watch out for

NP does not stand for not polynomial; it stands for nondeterministic polynomial time.
## Questions

Type: recall
Q: What does it mean for a problem to be in NP?
A: A proposed solution can be checked efficiently, even if finding one may be hard.
Why: Sudoku is an example.

Type: recall
Q: What is the travelling salesman problem?
A: Finding the shortest route that visits every city once and returns to the start.
Why: A classic NP-hard problem.

Type: recall
Q: How do companies handle NP-complete problems in practice?
A: With heuristics and approximation algorithms that find very good answers quickly, without guaranteeing the best.
Why: Good enough beats perfect.

Type: recall
Q: What would a proof that P equals NP mean for cryptography?
A: Many problems that protect encryption could become efficiently solvable, threatening online security.
Why: Crypto relies on hard problems.

Type: explain
Q: In two to four sentences of your own, explain p versus NP: easy to check, hard to solve, with one specific example.
Model: P is the class of problems a computer can solve in polynomial time, roughly, efficiently: sorting, shortest paths, searching. NP is the class where a proposed solution can be checked efficiently, even if finding one seems hard.
