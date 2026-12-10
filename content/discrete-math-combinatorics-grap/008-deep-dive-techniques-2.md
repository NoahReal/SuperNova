---
id: deep-dive-techniques-2
title: Degree, Euler path and 2 more
unit: deep-dive-techniques
visuals: cmap:Degree ; Euler path ; Tree ; Shortest path | links
builds_on: deep-dive-techniques-1
---

## The basic idea

What is the degree of a vertex? The number of edges attached to it.

When does a connected graph have an Euler circuit? When every vertex has even degree.

What defines a tree? A connected graph with no cycles.

What does Dijkstra's algorithm find? The shortest paths from a start vertex in a graph with non-negative edge weights.

## How it works

Degree: The sum of degrees equals twice the number of edges.

Euler path: It solved the Konigsberg bridges puzzle.

Tree: Trees model hierarchies and give minimal connections.

Shortest path: It powers route finding.

## Watch out for

Degree: Counting vertices instead.

Euler path: Mixing it up with a Hamiltonian path.

Tree: Allowing loops.

Shortest path: Using it with negative weights.

## Questions

Type: recall
Q: What is the degree of a vertex?
A: The number of edges attached to it.
Choices: Prove the base case, then prove that if it holds for n it holds for n+1. ; If more than n items go into n boxes, some box holds at least two.
Why: The sum of degrees equals twice the number of edges. Counting vertices instead.

Type: short
Q: When does a connected graph have an Euler circuit?
A: When every vertex has even degree.
Choices: A connected graph with no cycles. ; 10, from 5 choose 2.
Why: It solved the Konigsberg bridges puzzle. Mixing it up with a Hamiltonian path.

Type: short
Q: What defines a tree?
A: A connected graph with no cycles.
Choices: 10, from 5 choose 2. ; 5 factorial, which is 120.
Why: Trees model hierarchies and give minimal connections. Allowing loops.

Type: recall
Q: What does Dijkstra's algorithm find?
A: The shortest paths from a start vertex in a graph with non-negative edge weights.
Choices: A set of vertices joined by edges. ; If more than n items go into n boxes, some box holds at least two.
Why: It powers route finding. Using it with negative weights.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Degree, Euler path, Tree, Shortest path).
Model: What is the degree of a vertex? The number of edges attached to it. When does a connected graph have an Euler circuit? When every vertex has even degree. What defines a tree? A connected graph with no cycles.
