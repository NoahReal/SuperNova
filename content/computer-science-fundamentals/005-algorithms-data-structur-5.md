---
id: algorithms-data-structur-5
title: O(n log n) sorts, Hash table facts and Binary search steps
unit: algorithms-data-structur
visuals: cmap:O(n log n) sorts ; Hash table facts ; Binary search steps ; Searching a contact list ; Duplicate check | links
builds_on: algorithms-data-structur-4
---

## Why it matters

In this lesson: O(n log n) sorts, Hash table facts, Binary search steps, Searching a contact list and Duplicate check.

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
Choices: Whether every problem whose solution is easy to check is also easy to solve. ; Find the middle, compare, discard half, repeat.
Why: Keys map to bucket indices. Worst-case lookup can be linear.

Type: recall
Q: What is the order of one binary search step?
A: Find the middle, compare, discard half, repeat.
Choices: A hash set, because lookups and inserts are about constant time. ; Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored.
Why: Each step halves the range. The list must be sorted.

Type: short
Q: You have a million sorted contacts and search often. What approach is best and how many steps does it take at most?
A: Binary search, about 20 steps.
Choices: Merge sort, quicksort and heap sort. ; Without it the calls never stop.
Why: Halving a million repeatedly reaches one item in about 20 steps since 2 to the 20th is about a million. Scanning every entry.

Type: recall
Q: You must check a list of 100,000 items for duplicates quickly. Which data structure helps and why?
A: A hash set, because lookups and inserts are about constant time.
Choices: You can often make an algorithm faster by using more memory, such as caching results. ; A hash function maps keys to slots, giving near constant-time lookup.
Why: Each item is checked against the set in O(1) on average, giving O(n) overall. Comparing every pair, which takes O(n squared).

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (O(n log n) sorts, Hash table facts, Binary search steps, Searching a contact list).
Model: Which sorts have O(n log n) average time? Merge sort, quicksort and heap sort. Which statements about hash tables are true? They give average constant lookup, use hash functions and must handle collisions. What is the order of one binary search step? Find the middle, compare, discard half, repeat.

Type: explain
Q: Compare O(n log n) sorts and Hash table facts. What is each one, and what is the key difference between them?
Model: Which sorts have O(n log n) average time? Merge sort, quicksort and heap sort. Which statements about hash tables are true? They give average constant lookup, use hash functions and must handle collisions.

Type: explain
Q: Compare Binary search steps and Searching a contact list. What is each one, and what is the key difference between them?
Model: What is the order of one binary search step? Find the middle, compare, discard half, repeat. You have a million sorted contacts and search often. What approach is best and how many steps does it take at most? Binary search, about 20 steps.
