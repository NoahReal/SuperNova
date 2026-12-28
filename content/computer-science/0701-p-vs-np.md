---
id: p-vs-np
title: P versus NP: easy to check, hard to solve
unit: limits
visuals: photo:NP-completeness | cmap:P ; NP ; NP-complete ; Travelling salesman ; Heuristics
photo_from: computer-science-fundamentals/algorithms-data-structur-4
builds_on: defence
sources: P versus NP problem, Wikipedia => https://en.wikipedia.org/wiki/P_versus_NP_problem ;; Stephen Cook, Wikipedia => https://en.wikipedia.org/wiki/Stephen_Cook ;; Travelling salesman problem, Wikipedia => https://en.wikipedia.org/wiki/Travelling_salesman_problem ;; Millennium Prize Problems, Wikipedia => https://en.wikipedia.org/wiki/Millennium_Prize_Problems
---

## Why it matters

In this lesson: the class P, the class NP, NP-complete problems, the travelling salesman problem, the Millennium Prize and how businesses cope with hard problems.

Some problems seem to need impossibly long searches, yet checking a proposed answer is quick. Whether those problems are secretly easy is the most famous open question in computer science, with a million-dollar prize attached. The answer matters for delivery routes, scheduling and the security of online banking.

## The basic idea

**P** is the class of problems a computer can solve in polynomial time, which roughly means efficiently: the work grows like n, n² or n³ as the input grows, not explosively. Sorting, shortest paths and searching are in P. **NP** is the class of problems where a proposed answer can be checked efficiently, even if finding one seems hard. Sudoku is a good picture: checking a filled grid is quick, but solving huge versions seems to require trying enormous numbers of possibilities.

**NP-complete** problems are the hardest problems in NP: if any one of them could be solved efficiently, all NP problems could. The idea was introduced in 1971 by Stephen Cook, then at the University of Toronto. Examples include the **travelling salesman problem**, finding the shortest route that visits every city once, plus scheduling, packing and many puzzles.

Nobody has proved whether P equals NP, though most experts believe it does not. It is one of the Clay Mathematics Institute's seven **Millennium Prize Problems**, each worth US$1 million.

## How it works

Example: Try solving the travelling salesman problem by checking every route. With n cities, the number of distinct round trips is (n − 1)! ÷ 2. For 10 cities that is 9! ÷ 2 = 181,440 routes, easy for a computer. For 20 cities it is 19! ÷ 2, about 61 quadrillion (6.1 × 10¹⁶). At a billion routes a second, checking them all would take about 61 million seconds, nearly two years. For 30 cities it would take far longer than the age of the universe. Yet checking whether one given route is shorter than, say, 5,000 km takes just 30 additions.

In practice, businesses solve such problems every day, planning delivery routes and airline crew schedules, using heuristics and approximation algorithms that find very good, though not provably perfect, answers quickly.

## Watch out for

NP does not stand for "not polynomial." It stands for "nondeterministic polynomial time." Every problem in P is also in NP, since if you can solve a problem quickly, you can certainly check an answer quickly.

## Questions

Type: short
Q: What defines a problem in NP?
A: A proposed answer can be checked efficiently
Also: solutions can be verified quickly ; easy to check
Choices: It can never be solved ; It is always solved instantly ; It has no answer
Why: Finding an answer may be hard, but verifying one is quick.

Type: short
Q: What does NP stand for?
A: Nondeterministic polynomial time
Also: nondeterministic polynomial
Choices: Not polynomial ; New problem ; Network protocol
Why: The name comes from a theoretical machine that could guess answers.

Type: short
Q: Which Toronto researcher introduced NP-completeness in 1971?
A: Stephen Cook
Also: Cook
Choices: Alan Turing ; Geoffrey Hinton ; Donald Knuth
Why: The Cook-Levin theorem showed the first NP-complete problem.

Type: short
Q: How many distinct round trips are there through 10 cities?
A: 181,440
Also: 181440 ; 9!/2
Choices: 3,628,800 ; 100 ; 1,024
Why: (10 − 1)! ÷ 2 = 362,880 ÷ 2 = 181,440.

Type: short
Q: How much is the Millennium Prize for solving P versus NP?
A: One million US dollars
Also: $1 million ; 1 million dollars
Choices: $10,000 ; $100,000 ; $10 million
Why: It is one of seven problems the Clay Institute named in 2000.

Type: short
Q: How do companies handle NP-complete problems like delivery routing in practice?
A: With heuristics that find very good answers quickly
Also: approximation algorithms ; heuristics
Choices: They wait for P versus NP to be solved ; They check every possible route ; They give up on routing
Why: A near-perfect route found in seconds beats a perfect one found in years.

Type: explain
Q: Why would proving P equals NP threaten much of online security?
Model: Encryption relies on problems that are easy to check but believed hard to solve, such as recovering a key from encrypted data. If every problem that is easy to check were also easy to solve, attackers could, in principle, find keys efficiently. Most experts doubt this is true, which is part of why the question matters so much.
Why: Security assumes some problems are hard, which is exactly what P versus NP asks.
