---
id: graph-theory-1
title: Graph basics, Degree sum and 4 more
unit: graph-theory
visuals: cmap:Graph basics ; Degree sum ; Euler path ; Tree ; Spanning tree ; Shortest path | links
---

## Why it matters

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
Choices: A graph whose vertices split into two sets with edges only between sets. ; When it is connected and every vertex has even degree.
Why: Graphs model networks. Directed edges add direction.

Type: recall
Q: What is the handshake lemma?
A: The sum of vertex degrees equals twice the number of edges.
Choices: A tree connecting all vertices with the smallest total edge weight. ; Vertices are nodes and edges are connections between them.
Why: Each edge touches two vertices. So the count of odd-degree vertices is even.

Type: recall
Q: When does a graph have an Euler circuit?
A: When it is connected and every vertex has even degree.
Choices: A tree connecting all vertices with the smallest total edge weight. ; The maximum flow equals the capacity of the minimum cut.
Why: Euler solved the Konigsberg bridges. Hamiltonian paths have no simple test.

Type: short
Q: What is a tree in graph theory?
A: A connected graph with no cycles.
Why: It has n minus 1 edges. Adding any edge creates a cycle.

Type: recall
Q: What is a minimum spanning tree?
A: A tree connecting all vertices with the smallest total edge weight.
Choices: Vertices are nodes and edges are connections between them. ; A graph whose vertices split into two sets with edges only between sets.
Why: Kruskal and Prim find it. It may not give shortest paths.

Type: recall
Q: What does Dijkstra's algorithm find?
A: The shortest paths from a source to all nodes with non-negative weights.
Choices: When it is connected and every vertex has even degree. ; Any planar map can be colored with four colors so neighbors differ.
Why: It greedily expands the nearest node. Fails with negative edges.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Graph basics, Degree sum, Euler path, Tree).
Model: What are vertices and edges? Vertices are nodes and edges are connections between them. What is the handshake lemma? The sum of vertex degrees equals twice the number of edges. When does a graph have an Euler circuit? When it is connected and every vertex has even degree.
