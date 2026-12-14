---
id: dynamic-programming
title: Dynamic programming: remembering answers
unit: algorithms
visuals: photo:Dynamic programming | cmap:Overlapping subproblems ; Memoization ; Fibonacci ; Optimal substructure ; Caching
photo_from: computer-science-fundamentals/algorithms-data-structur-2
builds_on: big-o
---

## Why it matters

Some problems break into smaller pieces that repeat again and again. Dynamic programming solves each piece once and remembers the answer, turning impossibly slow programs into instant ones.

## The basic idea

The Fibonacci numbers, 1, 1, 2, 3, 5, 8, 13..., each the sum of the two before, show the problem. A naive recursive function computes fib(n) by calling fib(n-1) and fib(n-2), which call the same smaller values over and over. fib(50) this way takes billions of calls.

Memoization fixes it: store each answer the first time it is computed and look it up afterwards. Now each value is computed once, and fib(50) takes 50 steps. In Python, the decorator @functools.cache does this automatically.

## How it works

Dynamic programming applies when a problem has overlapping subproblems (the same pieces recur) and optimal substructure (the best answer is built from best answers to the pieces).

It powers spell-checkers measuring how many edits turn one word into another, DNA sequence comparison, route planning and the knapsack problem of choosing the most valuable items that fit a limit.

## A closer look

Your phone's autocorrect uses edit distance: the minimum number of insertions, deletions or substitutions to turn what you typed into a real word. Computing it for every pair of letter positions with a dynamic programming table takes a fraction of a millisecond, fast enough to run on every keystroke.

## Watch out for

Memoization trades memory for speed: you store answers, so very large problems can use a lot of memory.
## Questions

Type: recall
Q: Why is a naive recursive Fibonacci function so slow?
A: It recomputes the same smaller Fibonacci values over and over, so the number of calls grows exponentially.
Why: Overlapping subproblems.

Type: recall
Q: What is memoization?
A: Storing the result of each subproblem the first time it is computed and reusing it afterwards.
Why: Trades memory for speed.

Type: recall
Q: What two properties make a problem suitable for dynamic programming?
A: Overlapping subproblems and optimal substructure.
Why: Pieces recur, and best answers combine.

Type: recall
Q: What is edit distance used for?
A: Measuring how many insertions, deletions or substitutions turn one string into another, used in spell-checkers and autocorrect.
Why: Also DNA comparison.

Type: explain
Q: In two to four sentences of your own, explain dynamic programming: remembering answers, with one specific example.
Model: The Fibonacci numbers, 1, 1, 2, 3, 5, 8, 13..., each the sum of the two before, show the problem. A naive recursive function computes fib(n) by calling fib(n-1) and fib(n-2), which call the same smaller values over and over. fib(50) this way takes billions of calls.
