---
id: algorithms-data-structur-5
title: O(n log n) sorts, Hash table facts and 3 more
unit: algorithms-data-structur
visuals: cmap:O(n log n) sorts ; Hash table facts ; Binary search steps ; Searching a contact list ; Duplicate check | links
builds_on: algorithms-data-structur-4
---

## The basic idea

Which sorts have O(n log n) average time? Merge sort, quicksort and heap sort.

Which statements about hash tables are true? They give average constant lookup, use hash functions and must handle collisions.

What is the order of one binary search step? Find the middle, compare, discard half, repeat.

You have a million sorted contacts and search often. What approach is best and how many steps does it take at most? Binary search, about 20 steps.

You must check a list of 100,000 items for duplicates quickly. Which data structure helps and why? A hash set, because lookups and inserts are about constant time.

## How it works

O(n log n) sorts: They divide the problem or use a heap to avoid comparing every pair.

Hash table facts: Keys map to bucket indices.

Binary search steps: Each step halves the range.

Searching a contact list: Halving a million repeatedly reaches one item in about 20 steps since 2 to the 20th is about a million.

Duplicate check: Each item is checked against the set in O(1) on average, giving O(n) overall.

## Watch out for

O(n log n) sorts: Quicksort can degrade to O(n^2) on bad pivots.

Hash table facts: Worst-case lookup can be linear.

Binary search steps: The list must be sorted.

Searching a contact list: Scanning every entry.

Duplicate check: Comparing every pair, which takes O(n squared).

## Questions

Type: short
Q: Which sorts have O(n log n) average time?
A: Merge sort, quicksort and heap sort.
Choices: Binary search, about 20 steps. ; Without it the calls never stop.
Why: They divide the problem or use a heap to avoid comparing every pair. Quicksort can degrade to O(n^2) on bad pivots.

Type: recall
Q: Which statements about hash tables are true?
A: They give average constant lookup, use hash functions and must handle collisions.
Choices: Breadth-first explores level by level, depth-first goes deep before backtracking. ; It halves the search space each step, taking about log n steps.
Why: Keys map to bucket indices. Worst-case lookup can be linear.

Type: recall
Q: What is the order of one binary search step?
A: Find the middle, compare, discard half, repeat.
Choices: Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored. ; Occasional expensive resizes average out so each append costs constant time over many operations.
Why: Each step halves the range. The list must be sorted.

Type: short
Q: You have a million sorted contacts and search often. What approach is best and how many steps does it take at most?
A: Binary search, about 20 steps.
Choices: Without it the calls never stop. ; Merge sort, quicksort and heap sort.
Why: Halving a million repeatedly reaches one item in about 20 steps since 2 to the 20th is about a million. Scanning every entry.

Type: recall
Q: You must check a list of 100,000 items for duplicates quickly. Which data structure helps and why?
A: A hash set, because lookups and inserts are about constant time.
Choices: Caching a function's results so repeated calls with the same input return instantly. ; Whether every problem whose solution can be quickly verified can also be quickly solved.
Why: Each item is checked against the set in O(1) on average, giving O(n) overall. Comparing every pair, which takes O(n squared).

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (O(n log n) sorts, Hash table facts, Binary search steps, Searching a contact list).
Model: Which sorts have O(n log n) average time? Merge sort, quicksort and heap sort. Which statements about hash tables are true? They give average constant lookup, use hash functions and must handle collisions. What is the order of one binary search step? Find the middle, compare, discard half, repeat.
