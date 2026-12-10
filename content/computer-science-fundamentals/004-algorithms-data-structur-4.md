---
id: algorithms-data-structur-4
title: Heap, Graph basics and 6 more
unit: algorithms-data-structur
visuals: cmap:Heap ; Graph basics ; Dijkstra ; NP-complete ; P vs NP ; Abstraction ; Amortized cost ; Memoization | links
builds_on: algorithms-data-structur-3
---

## The basic idea

What is a heap used for? Efficiently getting the minimum or maximum element, as in priority queues.

What is a graph in computer science? A set of nodes connected by edges, used to model networks and relationships.

What does Dijkstra's algorithm compute and what limitation does it have? Shortest paths from a source to all nodes in a graph with non-negative edge weights.

What does it mean for a problem to be NP-complete? It is in NP and every NP problem reduces to it, so a fast solution to one would solve all.

What is the P vs NP question? Whether every problem whose solution can be quickly verified can also be quickly solved.

Why are abstractions important in software? They hide detail behind simple interfaces so complexity can be managed.

What does amortized O(1) mean for appending to a dynamic array? Occasional expensive resizes average out so each append costs constant time over many operations.

What is memoization? Caching a function's results so repeated calls with the same input return instantly.

## How it works

Heap: A binary heap stores a complete tree in an array where each parent beats its children.

Graph basics: Adjacency lists or matrices store connections.

Dijkstra: It repeatedly settles the closest unvisited node using a priority queue.

NP-complete: Solutions are quick to verify but no fast method to find them is known.

P vs NP: Most experts believe the answer is no, but it is unproven.

Abstraction: Layers let you use a component without knowing how it works.

Amortized cost: Doubling capacity spreads the cost of copying.

Memoization: It trades memory for time.

## Watch out for

Heap: It is not sorted overall, so searching for an arbitrary item is slow.

Graph basics: Adjacency matrices use O(V^2) space, wasteful for sparse graphs.

Dijkstra: Negative edge weights break its correctness.

NP-complete: Practical work uses heuristics or approximations instead of exact answers.

P vs NP: A proof either way would reshape cryptography and optimization.

Abstraction: Leaky abstractions expose underlying behaviour when performance or failures matter.

Amortized cost: A single append can still be slow when a resize happens, which matters for real-time systems.

Memoization: Cached values can go stale or grow unbounded without limits.

## Questions

Type: recall
Q: What is a heap used for?
A: Efficiently getting the minimum or maximum element, as in priority queues.
Choices: It picks a pivot, partitions elements around it and recurses on each side, average time is O(n log n). ; Find the middle, compare, discard half, repeat.
Why: A binary heap stores a complete tree in an array where each parent beats its children. It is not sorted overall, so searching for an arbitrary item is slow.

Type: recall
Q: What is a graph in computer science?
A: A set of nodes connected by edges, used to model networks and relationships.
Choices: Merge sort runs in O(n log n) while bubble sort runs in O(n^2). ; A hash set, because lookups and inserts are about constant time.
Why: Adjacency lists or matrices store connections. Adjacency matrices use O(V^2) space, wasteful for sparse graphs.

Type: recall
Q: What does Dijkstra's algorithm compute and what limitation does it have?
A: Shortest paths from a source to all nodes in a graph with non-negative edge weights.
Choices: Caching a function's results so repeated calls with the same input return instantly. ; A hash function maps each key to a bucket index, so lookup jumps straight to the slot.
Why: It repeatedly settles the closest unvisited node using a priority queue. Negative edge weights break its correctness.

Type: recall
Q: What does it mean for a problem to be NP-complete?
A: It is in NP and every NP problem reduces to it, so a fast solution to one would solve all.
Choices: A stack is last in, first out, a queue is first in, first out. ; Find the middle, compare, discard half, repeat.
Why: Solutions are quick to verify but no fast method to find them is known. Practical work uses heuristics or approximations instead of exact answers.

Type: recall
Q: What is the P vs NP question?
A: Whether every problem whose solution can be quickly verified can also be quickly solved.
Choices: One that makes the locally best choice at each step hoping to reach a global optimum. ; Find the middle, compare, discard half, repeat.
Why: Most experts believe the answer is no, but it is unproven. A proof either way would reshape cryptography and optimization.

Type: recall
Q: Why are abstractions important in software?
A: They hide detail behind simple interfaces so complexity can be managed.
Choices: Equal elements keep their original relative order. ; A hash function maps keys to slots, giving near constant-time lookup.
Why: Layers let you use a component without knowing how it works. Leaky abstractions expose underlying behaviour when performance or failures matter.

Type: recall
Q: What does amortized O(1) mean for appending to a dynamic array?
A: Occasional expensive resizes average out so each append costs constant time over many operations.
Choices: You can often make an algorithm faster by using more memory, such as caching results. ; Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored.
Why: Doubling capacity spreads the cost of copying. A single append can still be slow when a resize happens, which matters for real-time systems.

Type: recall
Q: What is memoization?
A: Caching a function's results so repeated calls with the same input return instantly.
Choices: You can often make an algorithm faster by using more memory, such as caching results. ; How an algorithm's cost grows as input size grows, ignoring constants.
Why: It trades memory for time. Cached values can go stale or grow unbounded without limits.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Heap, Graph basics, Dijkstra, NP-complete).
Model: What is a heap used for? Efficiently getting the minimum or maximum element, as in priority queues. What is a graph in computer science? A set of nodes connected by edges, used to model networks and relationships. What does Dijkstra's algorithm compute and what limitation does it have? Shortest paths from a source to all nodes in a graph with non-negative edge weights.
