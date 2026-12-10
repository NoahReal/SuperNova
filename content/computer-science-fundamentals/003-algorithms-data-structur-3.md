---
id: algorithms-data-structur-3
title: Recursion, Dynamic programming and 6 more
unit: algorithms-data-structur
visuals: cmap:Recursion ; Dynamic programming ; Greedy algorithm ; Bubble vs merge sort ; Quicksort ; Stable sort ; Binary tree ; Balanced trees | links
builds_on: algorithms-data-structur-2
---

## The basic idea

What two parts must a recursive function have? A base case that stops the recursion and a recursive case that moves toward it.

What problem property makes dynamic programming useful? Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored.

What is a greedy algorithm? One that makes the locally best choice at each step hoping to reach a global optimum.

Why is merge sort preferred over bubble sort for large inputs? Merge sort runs in O(n log n) while bubble sort runs in O(n^2).

How does quicksort work and what is its weakness? It picks a pivot, partitions elements around it and recurses on each side; average time is O(n log n).

What does it mean for a sort to be stable? Equal elements keep their original relative order.

What is a binary search tree property? For every node, left descendants are smaller and right descendants are larger.

Why use balanced trees like AVL or red-black trees? They keep height near log n so search, insert and delete stay O(log n).

## How it works

Recursion: Each call solves a smaller version of the same problem.

Dynamic programming: Memoization or a table replaces exponential recomputation with polynomial work.

Greedy algorithm: It never reconsiders earlier choices.

Bubble vs merge sort: Merge sort splits the list, sorts halves and merges them.

Quicksort: Partitioning places the pivot in its final position each pass.

Stable sort: Merge sort preserves order when merging ties from the left first.

Binary tree: This lets search discard half the remaining tree at each step.

Balanced trees: Rotations restore balance after changes.

## Watch out for

Recursion: Without a reachable base case it overflows the call stack.

Dynamic programming: It needs memory for the table, and not every problem has this structure.

Greedy algorithm: It is only correct for problems with the right structure, like interval scheduling, and fails on coin change with odd denominations.

Bubble vs merge sort: Merge sort needs O(n) extra memory.

Quicksort: Bad pivots on sorted data give O(n^2) worst case unless pivots are chosen carefully.

Stable sort: Faster in-place sorts like quicksort are usually not stable.

Binary tree: An unbalanced tree degenerates into a list with O(n) operations.

Balanced trees: Rebalancing adds implementation complexity and some overhead.

## Questions

Type: recall
Q: What two parts must a recursive function have?
A: A base case that stops the recursion and a recursive case that moves toward it.
Choices: Whether every problem whose solution can be quickly verified can also be quickly solved. ; When you need fast random access by index, since an array reads element i in constant time.
Why: Each call solves a smaller version of the same problem. Without a reachable base case it overflows the call stack.

Type: recall
Q: What problem property makes dynamic programming useful?
A: Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored.
Choices: They keep height near log n so search, insert and delete stay O(log n). ; Merge sort runs in O(n log n) while bubble sort runs in O(n^2).
Why: Memoization or a table replaces exponential recomputation with polynomial work. It needs memory for the table, and not every problem has this structure.

Type: recall
Q: What is a greedy algorithm?
A: One that makes the locally best choice at each step hoping to reach a global optimum.
Choices: When inserting or deleting in the middle often. ; A base case that stops the recursion and a recursive case that moves toward it.
Why: It never reconsiders earlier choices. It is only correct for problems with the right structure, like interval scheduling, and fails on coin change with odd denominations.

Type: recall
Q: Why is merge sort preferred over bubble sort for large inputs?
A: Merge sort runs in O(n log n) while bubble sort runs in O(n^2).
Choices: Whether every problem whose solution is easy to check is also easy to solve. ; Efficiently getting the minimum or maximum element, as in priority queues.
Why: Merge sort splits the list, sorts halves and merges them. Merge sort needs O(n) extra memory.

Type: recall
Q: How does quicksort work and what is its weakness?
A: It picks a pivot, partitions elements around it and recurses on each side, average time is O(n log n).
Choices: A hash function maps keys to slots, giving near constant-time lookup. ; Merge sort runs in O(n log n) while bubble sort runs in O(n^2).
Why: Partitioning places the pivot in its final position each pass. Bad pivots on sorted data give O(n^2) worst case unless pivots are chosen carefully.

Type: recall
Q: What does it mean for a sort to be stable?
A: Equal elements keep their original relative order.
Choices: A hash set, because lookups and inserts are about constant time. ; For every node, left descendants are smaller and right descendants are larger.
Why: Merge sort preserves order when merging ties from the left first. Faster in-place sorts like quicksort are usually not stable.

Type: recall
Q: What is a binary search tree property?
A: For every node, left descendants are smaller and right descendants are larger.
Choices: Find the middle, compare, discard half, repeat. ; How an algorithm's cost grows as input size grows, ignoring constants.
Why: This lets search discard half the remaining tree at each step. An unbalanced tree degenerates into a list with O(n) operations.

Type: recall
Q: Why use balanced trees like AVL or red-black trees?
A: They keep height near log n so search, insert and delete stay O(log n).
Choices: For every node, left descendants are smaller and right descendants are larger. ; Solving problems by storing answers to overlapping subproblems.
Why: Rotations restore balance after changes. Rebalancing adds implementation complexity and some overhead.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Recursion, Dynamic programming, Greedy algorithm, Bubble vs merge sort).
Model: What two parts must a recursive function have? A base case that stops the recursion and a recursive case that moves toward it. What problem property makes dynamic programming useful? Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored. What is a greedy algorithm? One that makes the locally best choice at each step hoping to reach a global optimum.
