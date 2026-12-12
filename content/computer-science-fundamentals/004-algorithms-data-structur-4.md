---
id: algorithms-data-structur-4
title: Heap, Graph basics and Dijkstra
unit: algorithms-data-structur
visuals: cmap:Heap ; Graph basics ; Dijkstra ; NP-complete ; P vs NP ; Abstraction ; Amortized cost ; Memoization | links
builds_on: algorithms-data-structur-3
---

## Why it matters

In this lesson: Heap, Graph basics, Dijkstra, NP-complete, P vs NP, Abstraction, Amortized cost and Memoization.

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
Choices: A sorted collection, it runs in O(log n) by halving the search range each step. ; Shortest paths from a source to all nodes in a graph with non-negative edge weights.
Why: A binary heap stores a complete tree in an array where each parent beats its children. It is not sorted overall, so searching for an arbitrary item is slow.

Type: recall
Q: What is a graph in computer science?
A: A set of nodes connected by edges, used to model networks and relationships.
Choices: Occasional expensive resizes average out so each append costs constant time over many operations. ; One that makes the locally best choice at each step hoping to reach a global optimum.
Why: Adjacency lists or matrices store connections. Adjacency matrices use O(V^2) space, wasteful for sparse graphs.

Type: recall
Q: What does Dijkstra's algorithm compute and what limitation does it have?
A: Shortest paths from a source to all nodes in a graph with non-negative edge weights.
Choices: Find the middle, compare, discard half, repeat. ; A hash function maps each key to a bucket index, so lookup jumps straight to the slot.
Why: It repeatedly settles the closest unvisited node using a priority queue. Negative edge weights break its correctness.

Type: recall
Q: What does it mean for a problem to be NP-complete?
A: It is in NP and every NP problem reduces to it, so a fast solution to one would solve all.
Choices: A set of nodes connected by edges, used to model networks and relationships. ; Whether every problem whose solution can be quickly verified can also be quickly solved.
Why: Solutions are quick to verify but no fast method to find them is known. Practical work uses heuristics or approximations instead of exact answers.

Type: recall
Q: What is the P vs NP question?
A: Whether every problem whose solution can be quickly verified can also be quickly solved.
Choices: For every node, left descendants are smaller and right descendants are larger. ; A sorted collection, it runs in O(log n) by halving the search range each step.
Why: Most experts believe the answer is no, but it is unproven. A proof either way would reshape cryptography and optimization.

Type: recall
Q: Why are abstractions important in software?
A: They hide detail behind simple interfaces so complexity can be managed.
Choices: Overlapping subproblems with optimal substructure, so each subproblem is solved once and stored. ; For every node, left descendants are smaller and right descendants are larger.
Why: Layers let you use a component without knowing how it works. Leaky abstractions expose underlying behaviour when performance or failures matter.

Type: recall
Q: What does amortized O(1) mean for appending to a dynamic array?
A: Occasional expensive resizes average out so each append costs constant time over many operations.
Choices: One that makes the locally best choice at each step hoping to reach a global optimum. ; A set of nodes connected by edges, used to model networks and relationships.
Why: Doubling capacity spreads the cost of copying. A single append can still be slow when a resize happens, which matters for real-time systems.

Type: recall
Q: What is memoization?
A: Caching a function's results so repeated calls with the same input return instantly.
Choices: They give average constant lookup, use hash functions and must handle collisions. ; Running time that grows slightly faster than linear as input grows.
Why: It trades memory for time. Cached values can go stale or grow unbounded without limits.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Heap, Graph basics, Dijkstra, NP-complete).
Model: What is a heap used for? Efficiently getting the minimum or maximum element, as in priority queues. What is a graph in computer science? A set of nodes connected by edges, used to model networks and relationships. What does Dijkstra's algorithm compute and what limitation does it have? Shortest paths from a source to all nodes in a graph with non-negative edge weights.

Type: explain
Q: Compare Heap and Graph basics. What is each one, and what is the key difference between them?
Model: What is a heap used for? Efficiently getting the minimum or maximum element, as in priority queues. What is a graph in computer science? A set of nodes connected by edges, used to model networks and relationships.

Type: explain
Q: Compare Dijkstra and NP-complete. What is each one, and what is the key difference between them?
Model: What does Dijkstra's algorithm compute and what limitation does it have? Shortest paths from a source to all nodes in a graph with non-negative edge weights. What does it mean for a problem to be NP-complete? It is in NP and every NP problem reduces to it, so a fast solution to one would solve all.
