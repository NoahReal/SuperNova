---
id: graphs
title: Graphs and shortest paths
unit: algorithms
visuals: cmap:Graphs ; Nodes and edges ; Breadth-first search ; Dijkstra's algorithm ; Networks
builds_on: dynamic-programming
sources: Dijkstra's algorithm, Wikipedia => https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm ;; Breadth-first search, Wikipedia => https://en.wikipedia.org/wiki/Breadth-first_search ;; PageRank, Wikipedia => https://en.wikipedia.org/wiki/PageRank ;; A* search algorithm, Wikipedia => https://en.wikipedia.org/wiki/A*_search_algorithm
---

## Why it matters

In this lesson: nodes and edges, weighted graphs, breadth-first search, Dijkstra's algorithm, A* search and PageRank.

Road maps, social networks, the internet and airline routes are all graphs: things connected to other things. Graph algorithms find your driving route, suggest "people you may know" and decide which web pages appear first in a search.

## The basic idea

A **graph** is a set of **nodes** (also called vertices) joined by **edges**. Edges can be one-way, like a follow on social media, or two-way, like a friendship. They can also carry **weights** such as distance, time or cost.

**Breadth-first search** explores a graph in rings: first every neighbour of the start, then all of their neighbours, and so on, using a queue to remember what to visit next. On a graph with no weights, it finds the path with the fewest steps, such as the shortest chain of friends between two people.

When edges have weights, the fewest steps is not always the cheapest route. **Dijkstra's algorithm** handles that. It keeps a best-known distance to every node, repeatedly picks the closest node it has not finished, and updates that node's neighbours if going through it is shorter.

## How it works

Example: The Dutch computer scientist Edsger Dijkstra worked out his algorithm in about 20 minutes at a café in Amsterdam in 1956, to show off a new computer by finding the shortest route between Dutch cities. He published it in 1959. Try it on rough road distances in the Maritimes: Halifax to Truro is about 100 km, Truro to Amherst about 105 km, Amherst to Moncton about 60 km, and suppose another road runs straight from Truro to Moncton in 190 km. Starting at Halifax, Truro is finalised at 100. From Truro, Amherst gets 100 + 105 = 205 and Moncton gets 100 + 190 = 290. Amherst is closer, so it is finalised next, and it improves Moncton to 205 + 60 = 265. The best route is Halifax, Truro, Amherst, Moncton: 265 km.

Map apps use refined versions. **A\* search** adds an estimate of the remaining straight-line distance so it explores promising directions first, and precomputed shortcuts let it route across a whole continent in milliseconds.

Google's original **PageRank**, from Larry Page and Sergey Brin in 1998, treated the web as a graph of linked pages: a page is important if important pages link to it.

## Watch out for

Dijkstra's algorithm can give wrong answers if any edge has a negative weight, because it assumes a finished node can never get cheaper. Algorithms such as Bellman-Ford handle negative weights, at the cost of more time.

## Questions

Type: short
Q: What are the two basic parts of a graph?
A: Nodes and edges
Also: vertices and edges
Choices: Rows and columns ; Keys and values ; Roots and leaves
Why: Nodes are the things; edges are the connections between them.

Type: short
Q: Which data structure does breadth-first search use to decide what to visit next?
A: A queue
Also: queue
Choices: A stack ; A hash table ; A sorted array
Why: First in, first out makes it explore in rings outward from the start.

Type: short
Q: What does breadth-first search find on an unweighted graph?
A: The path with the fewest steps
Also: shortest path by number of edges ; fewest hops
Choices: The cheapest weighted path ; The longest path ; A random path
Why: Exploring in rings reaches each node by its smallest number of steps.

Type: short
Q: In the Maritimes example, what is the shortest distance from Halifax to Moncton?
A: 265 km
Also: 265
Choices: 290 km ; 205 km ; 355 km
Why: Halifax to Truro to Amherst to Moncton is 100 + 105 + 60 = 265 km.

Type: short
Q: Who published the classic shortest-path algorithm in 1959?
A: Edsger Dijkstra
Also: Dijkstra
Choices: Alan Turing ; Larry Page ; Richard Bellman
Why: He first worked it out in 1956 to find routes between Dutch cities.

Type: short
Q: What does A* search add to Dijkstra's approach?
A: An estimate of the remaining distance
Also: a heuristic ; a guess of the distance left
Choices: Negative edge weights ; Random restarts ; A second graph
Why: The estimate steers the search toward the goal.

Type: explain
Q: Why can breadth-first search give the wrong answer for driving routes?
Model: Breadth-first search counts the number of road segments, not their lengths. A route with two very long highway stretches could have fewer steps but more kilometres than a route with four short ones. For weighted edges you need an algorithm like Dijkstra's that adds up distances.
Why: Fewest steps and lowest total cost are different goals.
