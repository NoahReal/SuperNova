---
id: algorithms-data-structur-1
title: Big O, Binary search and 6 more
unit: algorithms-data-structur
visuals: cmap:Big O ; Binary search ; Sorting ; Hash table ; Linked list vs array ; Stack and queue ; Tree ; Graph traversal | links
---

## Why it matters

Core ideas behind all software: algorithms, data structures, complexity, databases, networks and how a computer actually runs code.

## The basic idea

What does O(n log n) describe? Running time that grows slightly faster than linear as input grows.

Why is binary search fast? It halves the search space each step, taking about log n steps.

What is the trade-off between quicksort and mergesort? Quicksort is usually faster in practice but has a bad worst case; mergesort is steady but needs extra memory.

Why are hash tables fast on average? A hash function maps keys to slots, giving near constant-time lookup.

When is a linked list better than an array? When inserting or deleting in the middle often.

What is the difference between a stack and a queue? A stack is last in, first out; a queue is first in, first out.

Why use a balanced binary search tree? It keeps search, insert and delete near log n.

How do BFS and DFS differ? Breadth-first explores level by level; depth-first goes deep before backtracking.

## How it works

Big O: Typical for good sorting algorithms.

Binary search: Needs sorted data.

Sorting: Both average n log n.

Hash table: Collisions are handled by chaining or probing.

Linked list vs array: Arrays give fast random access.

Stack and queue: Stacks track function calls.

Tree: Unbalanced trees degrade to lists.

Graph traversal: BFS finds shortest paths in unweighted graphs.

## Watch out for

Big O: Constant factors matter in practice.

Binary search: Sorting first costs time.

Sorting: Stability differs.

Hash table: Worst case is slow and order is lost.

Linked list vs array: Linked lists have poor cache behaviour.

Stack and queue: Choice follows access pattern.

Tree: Balancing adds complexity.

Graph traversal: DFS uses less memory on wide graphs.

## Questions

Type: recall
Q: What does O(n log n) describe?
A: Running time that grows slightly faster than linear as input grows.
Choices: It picks a pivot, partitions elements around it and recurses on each side, average time is O(n log n). ; When you need fast random access by index, since an array reads element i in constant time.
Why: Typical for good sorting algorithms. Constant factors matter in practice.

Type: recall
Q: Why is binary search fast?
A: It halves the search space each step, taking about log n steps.
Choices: Caching a function's results so repeated calls with the same input return instantly. ; Shortest paths from a source to all nodes in a graph with non-negative edge weights.
Why: Needs sorted data. Sorting first costs time.

Type: recall
Q: What is the trade-off between quicksort and mergesort?
A: Quicksort is usually faster in practice but has a bad worst case, mergesort is steady but needs extra memory.
Choices: For every node, left descendants are smaller and right descendants are larger. ; It is in NP and every NP problem reduces to it, so a fast solution to one would solve all.
Why: Both average n log n. Stability differs.

Type: recall
Q: Why are hash tables fast on average?
A: A hash function maps keys to slots, giving near constant-time lookup.
Choices: Find the middle, compare, discard half, repeat. ; They keep height near log n so search, insert and delete stay O(log n).
Why: Collisions are handled by chaining or probing. Worst case is slow and order is lost.

Type: recall
Q: When is a linked list better than an array?
A: When inserting or deleting in the middle often.
Choices: Quicksort is usually faster in practice but has a bad worst case, mergesort is steady but needs extra memory. ; A sorted collection, it runs in O(log n) by halving the search range each step.
Why: Arrays give fast random access. Linked lists have poor cache behaviour.

Type: recall
Q: What is the difference between a stack and a queue?
A: A stack is last in, first out, a queue is first in, first out.
Choices: For every node, left descendants are smaller and right descendants are larger. ; It is in NP and every NP problem reduces to it, so a fast solution to one would solve all.
Why: Stacks track function calls. Choice follows access pattern.

Type: recall
Q: Why use a balanced binary search tree?
A: It keeps search, insert and delete near log n.
Choices: A sorted collection, it runs in O(log n) by halving the search range each step. ; It halves the search space each step, taking about log n steps.
Why: Unbalanced trees degrade to lists. Balancing adds complexity.

Type: recall
Q: How do BFS and DFS differ?
A: Breadth-first explores level by level, depth-first goes deep before backtracking.
Choices: Whether every problem whose solution is easy to check is also easy to solve. ; It halves the search space each step, taking about log n steps.
Why: BFS finds shortest paths in unweighted graphs. DFS uses less memory on wide graphs.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Big O, Binary search, Sorting, Hash table).
Model: What does O(n log n) describe? Running time that grows slightly faster than linear as input grows. Why is binary search fast? It halves the search space each step, taking about log n steps. What is the trade-off between quicksort and mergesort? Quicksort is usually faster in practice but has a bad worst case, mergesort is steady but needs extra memory.
