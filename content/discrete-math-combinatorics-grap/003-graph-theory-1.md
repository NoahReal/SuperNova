---
id: graph-theory-1
title: Graph basics, Degree sum and Euler path
unit: graph-theory
visuals: cmap:Graph basics ; Degree sum ; Euler path ; Tree ; Spanning tree ; Shortest path | links
---

## Why it matters

In this lesson: Graph basics, Degree sum, Euler path, Tree, Spanning tree and Shortest path.

Counting, logic, networks and proofs: the math behind computing, cryptography and optimization.

## The basic idea

What are vertices and edges? Vertices are nodes and edges are connections between them.

What is the handshake lemma? The sum of vertex degrees equals twice the number of edges.

When does a graph have an Euler circuit? When it is connected and every vertex has even degree.

What is a tree in graph theory? A connected graph with no cycles.

What is a minimum spanning tree? A tree connecting all vertices with the smallest total edge weight.

What does Dijkstra's algorithm find? The shortest paths from a source to all nodes with non-negative weights.

## How it works

Graph basics: Graphs model networks.

Degree sum: Each edge touches two vertices.

Euler path: Euler solved the Konigsberg bridges.

Tree: It has n minus 1 edges.

Spanning tree: Kruskal and Prim find it.

Shortest path: It greedily expands the nearest node.

## Watch out for

Graph basics: Directed edges add direction.

Degree sum: So the count of odd-degree vertices is even.

Euler path: Hamiltonian paths have no simple test.

Tree: Adding any edge creates a cycle.

Spanning tree: It may not give shortest paths.

Shortest path: Fails with negative edges.

## Questions

Type: recall
Q: What are vertices and edges?
A: Vertices are nodes and edges are connections between them.
Choices: The sum of vertex degrees equals twice the number of edges. ; When it is connected and every vertex has even degree.
Why: Graphs model networks. Directed edges add direction.

Type: recall
Q: What is the handshake lemma?
A: The sum of vertex degrees equals twice the number of edges.
Choices: The shortest paths from a source to all nodes with non-negative weights. ; Two inputs mapping to the same hash value.
Why: Each edge touches two vertices. So the count of odd-degree vertices is even.

Type: recall
Q: When does a graph have an Euler circuit?
A: When it is connected and every vertex has even degree.
Choices: BFS explores level by level, DFS goes deep before backtracking. ; The shortest paths from a source to all nodes with non-negative weights.
Why: Euler solved the Konigsberg bridges. Hamiltonian paths have no simple test.

Type: short
Q: What is a tree in graph theory?
A: A connected graph with no cycles.
Why: It has n minus 1 edges. Adding any edge creates a cycle.

Type: recall
Q: What is a minimum spanning tree?
A: A tree connecting all vertices with the smallest total edge weight.
Choices: The sum of vertex degrees equals twice the number of edges. ; The shortest paths from a source to all nodes with non-negative weights.
Why: Kruskal and Prim find it. It may not give shortest paths.

Type: recall
Q: What does Dijkstra's algorithm find?
A: The shortest paths from a source to all nodes with non-negative weights.
Choices: A tree connecting all vertices with the smallest total edge weight. ; BFS explores level by level, DFS goes deep before backtracking.
Why: It greedily expands the nearest node. Fails with negative edges.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Graph basics, Degree sum, Euler path, Tree).
Model: What are vertices and edges? Vertices are nodes and edges are connections between them. What is the handshake lemma? The sum of vertex degrees equals twice the number of edges. When does a graph have an Euler circuit? When it is connected and every vertex has even degree.

Type: explain
Q: Compare Graph basics and Degree sum. What is each one, and what is the key difference between them?
Model: What are vertices and edges? Vertices are nodes and edges are connections between them. What is the handshake lemma? The sum of vertex degrees equals twice the number of edges.

Type: explain
Q: Compare Euler path and Tree. What is each one, and what is the key difference between them?
Model: When does a graph have an Euler circuit? When it is connected and every vertex has even degree. What is a tree in graph theory? A connected graph with no cycles.
