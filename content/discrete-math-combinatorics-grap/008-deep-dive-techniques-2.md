---
id: deep-dive-techniques-2
title: Degree, Euler paths, trees and shortest paths
unit: deep-dive-techniques
visuals: photo:Shortest path problem | links
builds_on: deep-dive-techniques-1
sources: Dijkstra's algorithm, Wikipedia => https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm ;; A Good Brew, NYU Computer Science (Dennis Shasha) => https://cs.nyu.edu/~shasha/outofmind/dijkstracafe.html ;; Handshaking lemma, Wikipedia => https://en.wikipedia.org/wiki/Handshaking_lemma
---

## Why it matters

In this lesson: vertex degree, Euler paths, trees and shortest paths.

Every map app, delivery route and network cable plan rests on these ideas. Degree tells you how connected a point is, Euler paths tell a snowplough or mail carrier whether a route can cover every street once, trees give the cheapest way to connect everything, and shortest-path algorithms get you home.

## The basic idea

The **degree** of a vertex is the number of edges attached to it. Adding all the degrees gives twice the number of edges, since each edge has two ends.

An **Euler path** uses every edge exactly once. Degree decides it: a connected graph has an Euler circuit if every vertex has even degree, and an Euler path (not a circuit) if exactly two vertices have odd degree, in which case the path must start at one and end at the other.

A **tree** is connected and has no cycles. It is the leanest possible connection: n vertices need exactly n − 1 edges, remove any edge and it falls apart, add any edge and a cycle appears. Family trees and file folders are trees.

**Dijkstra's algorithm** finds shortest routes from a starting vertex when edge weights (distances, times, costs) are not negative. It keeps a tentative distance for each vertex, repeatedly fixes the closest unfinished vertex, and updates its neighbours.

## How it works

Example: Edsger Dijkstra designed his algorithm in 1956 while working as a programmer at the Mathematical Centre in Amsterdam. He wanted a problem non-specialists could follow to demonstrate the new ARMAC computer, and chose the shortest route between Dutch cities, such as Rotterdam to Groningen. He later said he worked it out in about twenty minutes at a café, without pencil and paper, and published it in 1959. Here is the method on a small map. Start at A. Roads: A to B is 4 km, A to C is 1 km, C to B is 2 km, B to D is 1 km, C to D is 6 km. Fix A at 0. The nearest is C at 1, so fix C, which updates B to 1 + 2 = 3 and D to 1 + 6 = 7. Next fix B at 3, which updates D to 3 + 1 = 4. Fix D at 4. The shortest route to D is A to C to B to D, 4 km, beating the direct-looking A to C to D at 7 km.

## Watch out for

Dijkstra's algorithm can give wrong answers if any edge weight is negative, because it assumes a fixed vertex can never get cheaper later. For graphs with negative weights, such as some financial models, use the Bellman-Ford algorithm instead.

## Questions

Type: short
Q: A vertex has 4 edges attached. What is its degree?
A: 4
Choices: 2 ; 8 ; 16
Why: Degree is the number of edges touching a vertex.

Type: short
Q: A graph's degrees add up to 18. How many edges does it have?
A: 9
Choices: 18 ; 36 ; 6
Why: The degree sum is twice the number of edges.

Type: short
Q: A connected graph has exactly two odd-degree vertices, P and Q. Where must an Euler path start and end?
A: At P and Q
Also: at the two odd vertices
Choices: At the same vertex ; At any two even vertices ; It cannot exist
Why: Only the endpoints of an Euler path can have odd degree.

Type: short
Q: How many edges does a tree with 25 vertices have?
A: 24
Choices: 25 ; 26 ; 50
Why: A tree on n vertices has n − 1 edges.

Type: short
Q: In what year did Edsger Dijkstra design his shortest-path algorithm?
A: 1956
Choices: 1936 ; 1976 ; 1989
Why: He designed it in 1956 in Amsterdam and published it in 1959.

Type: short
Q: In the lesson's example, what is the shortest distance from A to D?
A: 4 km
Also: 4
Choices: 5 km ; 7 km ; 6 km
Why: A to C (1) to B (2) to D (1) totals 4 km.

Type: short
Q: When can Dijkstra's algorithm fail?
A: When some edge weights are negative
Also: negative weights
Choices: When the graph has cycles ; When the graph has more than 64 vertices ; When two roads have the same length
Why: It assumes a finished vertex can never get cheaper later.

Type: explain
Q: Why does adding any new edge to a tree always create a cycle?
Model: A tree already has exactly one path between every pair of vertices. A new edge between two vertices gives a second route between them, and the old path plus the new edge form a loop. That is why a tree is the minimum set of edges that keeps everything connected.
Why: Trees are connected with no spare edges.
