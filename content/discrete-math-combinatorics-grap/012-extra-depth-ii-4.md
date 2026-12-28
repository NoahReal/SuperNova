---
id: extra-depth-ii-4
title: Complete graphs, planar graphs and minimum spanning trees
unit: extra-depth-ii
visuals: photo:Complete graph | links
builds_on: extra-depth-ii-3
sources: Borůvka's algorithm, Wikipedia => https://en.wikipedia.org/wiki/Bor%C5%AFvka%27s_algorithm ;; Minimum spanning tree, Wikipedia => https://en.wikipedia.org/wiki/Minimum_spanning_tree ;; Four color theorem, Wikipedia => https://en.wikipedia.org/wiki/Four_color_theorem ;; Handshaking lemma, Wikipedia => https://en.wikipedia.org/wiki/Handshaking_lemma
---

## Why it matters

In this lesson: the handshake lemma, complete graphs, bipartite graphs, planar graphs, the four colour theorem, spanning trees and minimum spanning trees.

Engineers use these ideas to lay out circuit boards without crossing wires and to connect towns with the least cable or pipe. A minimum spanning tree is often the first step in designing any physical network, from power lines to fibre-optic routes.

## The basic idea

The **handshake lemma** says the degrees add up to twice the number of edges, so odd-degree vertices come in pairs. A **complete graph** Kₙ joins every pair of its n vertices, so it has C(n, 2) = n(n − 1)/2 edges: K₅ has 10. A **bipartite graph** splits vertices into two groups with edges only between groups; K₃,₃ joins each of 3 vertices to each of 3 others, for 9 edges.

A **planar graph** can be drawn on paper with no edges crossing. For a simple connected planar graph with V ≥ 3 vertices, Euler's formula leads to the limit E ≤ 3V − 6. Every map is a planar graph, and the **four colour theorem** says any planar graph can be coloured with four colours. A **spanning tree** uses V − 1 edges to connect all V vertices with no cycles; a **minimum spanning tree** has the smallest total weight. **Kruskal's algorithm** builds one by adding the cheapest edges in turn, skipping any that would form a cycle.

## How it works

The planar limit gives a fast proof that some graphs cannot be drawn flat. K₅ has V = 5 and E = 10, but 3V − 6 = 9, and 10 is more than 9, so K₅ is not planar. For K₃,₃ there are no triangles, which tightens the limit to E ≤ 2V − 4 = 8, and it has 9 edges, so it is not planar either. In 1930 Kazimierz Kuratowski proved that every non-planar graph contains a version of one of these two.

Example: The minimum spanning tree problem was first solved for a real grid. In 1926 the Czech mathematician Otakar Borůvka published a method for building an efficient electricity network for Moravia. Here is Kruskal's method on a small version. Four villages, with cable costs in thousands of dollars: A to B 3, B to C 1, C to D 4, A to D 2, A to C 5. Sort the edges: BC 1, AD 2, AB 3, CD 4, AC 5. Add BC, then AD, then AB. Now all four villages are connected with 3 = V − 1 edges, so stop. CD and AC would only create cycles. Total cost: 1 + 2 + 3 = 6 thousand dollars.

## Watch out for

A minimum spanning tree is not a set of shortest paths. In the example, the tree route from C to D goes C to B to A to D for 1 + 3 + 2 = 6, while the direct C to D cable costs 4. The tree minimizes the total cost of connecting everyone, not the distance between any particular pair.

## Questions

Type: short
Q: How many edges does the complete graph K₆ have?
A: 15
Choices: 36 ; 30 ; 12
Why: C(6, 2) = 6 × 5 ÷ 2 = 15.

Type: short
Q: A graph has 7 vertices with odd degree. What does the handshake lemma tell you?
A: That graph cannot exist
Also: impossible
Choices: It must have 7 edges ; It must be planar ; It must be bipartite
Why: Odd-degree vertices always come in pairs, so their count must be even.

Type: short
Q: How many edges does K₃,₃ have?
A: 9
Choices: 6 ; 15 ; 3
Why: Each of 3 vertices joins each of the other 3: 3 × 3 = 9.

Type: short
Q: Why is K₅ not planar?
A: Its 10 edges exceed the planar limit of 3V − 6 = 9
Also: 10 > 9
Choices: It has an odd number of vertices ; It has no cycles ; It is bipartite
Why: A simple planar graph with V vertices has at most 3V − 6 edges.

Type: short
Q: For what real network did Otakar Borůvka design his 1926 spanning-tree method?
A: An electricity network for Moravia
Also: Moravian power grid ; electricity network
Choices: The Paris metro ; A telephone network for Vienna ; The Trans-Siberian Railway
Why: Borůvka's method was the first published solution to the minimum spanning tree problem.

Type: short
Q: In the lesson's four-village example, what is the minimum spanning tree's total cost?
A: 6 thousand dollars
Also: 6 ; $6,000
Choices: 7 thousand dollars ; 10 thousand dollars ; 15 thousand dollars
Why: Kruskal's method picks BC (1), AD (2) and AB (3).

Type: short
Q: What does Kruskal's algorithm do with an edge that would form a cycle?
A: It skips it
Also: skip ; rejects it
Choices: It adds it anyway ; It removes the cheapest edge ; It restarts the algorithm
Why: A spanning tree must have no cycles.

Type: explain
Q: Why doesn't a minimum spanning tree give the shortest route between every pair of vertices?
Model: The tree minimizes the total weight needed to connect all vertices, so it drops some edges even if they are short cuts for a particular pair. In the example, the direct C to D cable (4) is left out because the other edges already connect D more cheaply overall, so the tree path from C to D costs 6. Shortest routes between pairs need a different tool, such as Dijkstra's algorithm.
Why: Minimum total cost and shortest individual paths are different goals.
