---
id: extra-depth-1
title: Recursion, Stack vs heap and Big-O
unit: extra-depth
visuals: cmap:Recursion ; Stack vs heap ; Big-O ; Hash collision ; Graph traversal ; Dynamic programming ; Concurrency | links
---

## Why it matters

In this lesson: Recursion, Stack vs heap, Big-O, Hash collision, Graph traversal, Dynamic programming and Concurrency.

Core ideas behind all software: algorithms, data structures, complexity, databases, networks and how a computer actually runs code.

## The basic idea

What is a base case? The condition that stops a recursive function.

How do stack and heap memory differ? The stack stores function calls and locals; the heap stores dynamically allocated data.

What is the Big-O of binary search? O(log n).

What is a hash collision? Two keys hashing to the same location.

How do BFS and DFS differ? BFS explores level by level; DFS goes deep before backtracking.

What is dynamic programming? Solving a problem by storing solutions to overlapping subproblems.

What is a race condition? A bug where results depend on timing between threads.

## How it works

Recursion: It prevents infinite recursion.

Stack vs heap: Misuse causes bugs.

Big-O: It halves the range each step.

Hash collision: Tables handle it with chaining or probing.

Graph traversal: They suit different tasks.

Dynamic programming: It avoids repeated work.

Concurrency: It causes unpredictable behaviour.

## Watch out for

Recursion: Omitting it.

Stack vs heap: Calling them the same.

Big-O: Saying O(n).

Hash collision: Assuming they cannot happen.

Graph traversal: Mixing data structures used.

Dynamic programming: Using it without overlap.

Concurrency: Believing tests always catch it.

## Questions

Type: recall
Q: What is a base case?
A: The condition that stops a recursive function.
Choices: BFS explores level by level, DFS goes deep before backtracking. ; Solving a problem by storing solutions to overlapping subproblems.
Why: It prevents infinite recursion. Omitting it.

Type: recall
Q: How do stack and heap memory differ?
A: The stack stores function calls and locals, the heap stores dynamically allocated data.
Choices: The condition that stops a recursive function. ; Two keys hashing to the same location.
Why: Misuse causes bugs. Calling them the same.

Type: short
Q: What is the Big-O of binary search?
A: O(log n).
Why: It halves the range each step. Saying O(n).

Type: recall
Q: What is a hash collision?
A: Two keys hashing to the same location.
Choices: Solving a problem by storing solutions to overlapping subproblems. ; The condition that stops a recursive function.
Why: Tables handle it with chaining or probing. Assuming they cannot happen.

Type: recall
Q: How do BFS and DFS differ?
A: BFS explores level by level, DFS goes deep before backtracking.
Choices: The stack stores function calls and locals, the heap stores dynamically allocated data. ; Solving a problem by storing solutions to overlapping subproblems.
Why: They suit different tasks. Mixing data structures used.

Type: recall
Q: What is dynamic programming?
A: Solving a problem by storing solutions to overlapping subproblems.
Choices: The stack stores function calls and locals, the heap stores dynamically allocated data. ; BFS explores level by level, DFS goes deep before backtracking.
Why: It avoids repeated work. Using it without overlap.

Type: recall
Q: What is a race condition?
A: A bug where results depend on timing between threads.
Choices: Solving a problem by storing solutions to overlapping subproblems. ; The condition that stops a recursive function.
Why: It causes unpredictable behaviour. Believing tests always catch it.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Recursion, Stack vs heap, Big-O, Hash collision).
Model: What is a base case? The condition that stops a recursive function. How do stack and heap memory differ? The stack stores function calls and locals, the heap stores dynamically allocated data. What is the Big-O of binary search? O(log n).

Type: explain
Q: Compare Recursion and Stack vs heap. What is each one, and what is the key difference between them?
Model: What is a base case? The condition that stops a recursive function. How do stack and heap memory differ? The stack stores function calls and locals, the heap stores dynamically allocated data.

Type: explain
Q: Compare Big-O and Hash collision. What is each one, and what is the key difference between them?
Model: What is the Big-O of binary search? O(log n). What is a hash collision? Two keys hashing to the same location.
