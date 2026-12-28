---
id: graph-theory-1
title: Graph basics, the degree sum and Euler paths
unit: graph-theory
visuals: photo:Eulerian path | links
sources: Seven Bridges of Königsberg, Wikipedia => https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg ;; Handshaking lemma, Wikipedia => https://en.wikipedia.org/wiki/Handshaking_lemma ;; Dijkstra's algorithm, Wikipedia => https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm
---

## Why it matters

In this lesson: graph basics, the degree sum, Euler paths, trees, spanning trees and shortest paths.

Road maps, airline routes, social networks, power grids and the web are all graphs. The same handful of ideas tells a GPS how to find your fastest route, a utility how to wire a town cheaply, and a snowplough driver whether a route can cover every street exactly once.

## The basic idea

A **graph** is a set of **vertices** (dots) joined by **edges** (lines). It is not a chart of data; it is a picture of connections. The **degree** of a vertex is the number of edges touching it.

The **handshake lemma** says the degrees always add up to twice the number of edges, because every edge has two ends. A consequence: the number of vertices with odd degree is always even.

An **Euler path** uses every edge exactly once. A connected graph has an **Euler circuit** (a path that ends where it started) when every vertex has even degree, and an Euler path when exactly zero or two vertices have odd degree.

A **tree** is a connected graph with no cycles; a tree with n vertices always has n − 1 edges. A **spanning tree** connects every vertex of a graph using some of its edges, and a **minimum spanning tree** does it with the smallest total edge weight. **Dijkstra's algorithm** finds the shortest paths from one starting vertex to all others, as long as no edge weight is negative.

## How it works

Count degrees first: they tell you at once whether an Euler path can exist, without trying every route.

Example: In 1736 Leonhard Euler studied the city of Königsberg in Prussia (now Kaliningrad, Russia), where seven bridges linked four land masses: two river banks, an island called the Kneiphof, and a second island. Locals asked whether you could walk across every bridge exactly once. Euler treated each land mass as a vertex and each bridge as an edge. The Kneiphof had 5 bridges and the other three areas had 3 each, so the degrees were 5, 3, 3 and 3. Their sum is 14, twice the 7 bridges, as the handshake lemma says. All four degrees are odd, but an Euler path allows at most two odd vertices, so no such walk exists. Euler's answer is usually counted as the first theorem of graph theory.

## Watch out for

Do not confuse an Euler path with a **Hamiltonian path**. An Euler path uses every edge once; a Hamiltonian path visits every vertex once. Euler paths have the simple degree test above. Hamiltonian paths have no known quick test, and finding one in a large graph can take enormous computing time.

## Questions

Type: short
Q: In graph theory, what are the dots and lines called?
A: Vertices and edges
Also: nodes and edges
Choices: Points and axes ; Bars and lines ; Rows and columns
Why: A graph is a set of vertices joined by edges.

Type: short
Q: A graph has 6 edges. What is the sum of the degrees of all its vertices?
A: 12
Choices: 6 ; 3 ; 36
Why: The handshake lemma: the degree sum is twice the number of edges.

Type: short
Q: When does a connected graph have an Euler circuit?
A: When every vertex has even degree
Choices: When every vertex has odd degree ; When it has no cycles ; When it has more vertices than edges
Why: Each visit to a vertex uses one edge in and one out, so degrees must be even.

Type: short
Q: What were the degrees of the four land masses in the Königsberg bridge problem?
A: 5, 3, 3 and 3
Also: 5 3 3 3
Choices: 2, 2, 2 and 1 ; 4, 4, 3 and 3 ; 7, 7, 0 and 0
Why: All four are odd, so no walk can cross each bridge exactly once.

Type: short
Q: How many edges does a tree with 10 vertices have?
A: 9
Choices: 10 ; 11 ; 45
Why: A tree on n vertices has n − 1 edges.

Type: short
Q: What does Dijkstra's algorithm find?
A: Shortest paths from one vertex to all others
Also: shortest paths
Choices: A minimum spanning tree ; An Euler circuit ; A colouring of the graph
Why: It works outward from the start, as long as edge weights are not negative.

Type: short
Q: What does a Hamiltonian path visit exactly once?
A: Every vertex
Also: each vertex
Choices: Every edge ; Every cycle ; Every odd vertex
Why: Euler paths cover edges; Hamiltonian paths cover vertices.
