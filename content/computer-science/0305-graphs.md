---
id: graphs
title: Graphs and shortest paths
unit: algorithms
visuals: cmap:Graphs ; Nodes and edges ; Breadth-first search ; Dijkstra's algorithm ; Networks
builds_on: dynamic-programming
---

## Why it matters

Road maps, social networks, the internet and airline routes are all graphs: things connected to other things. Graph algorithms find routes, friends of friends and the fastest way across a city.

## The basic idea

A graph is a set of nodes (also called vertices) connected by edges. Edges can be one-way or two-way, and can carry weights such as distance, time or cost.

Breadth-first search explores a graph in rings: first all neighbours of the start, then their neighbours, and so on. On an unweighted graph it finds the path with the fewest steps, like the fewest connections between two people on a social network.

## How it works

When edges have weights, Dijkstra's algorithm, published by Edsger Dijkstra in 1959, finds the cheapest path. It repeatedly picks the closest node not yet finalised and updates its neighbours' best-known distances.

Map apps use refined versions, such as A* search, which uses an estimate of the remaining distance to explore promising directions first, plus precomputed shortcuts, to route across whole continents in milliseconds.

## A closer look

Google's original PageRank algorithm treated the web as a graph of pages linked to pages: a page is important if important pages link to it. That idea, from Larry Page and Sergey Brin in 1998, made Google's search results far better than its rivals' and built one of the world's biggest companies.

## Watch out for

Dijkstra's algorithm does not work correctly if some edge weights are negative; other algorithms handle that case.
## Questions

Type: recall
Q: What are the two parts of a graph?
A: Nodes (vertices) and edges.
Why: Edges may have weights.

Type: recall
Q: What does breadth-first search find on an unweighted graph?
A: The path with the fewest edges between two nodes.
Why: It explores in rings outward.

Type: recall
Q: What problem does Dijkstra's algorithm solve?
A: Finding the cheapest or shortest path in a graph with weighted edges.
Why: Published in 1959.

Type: recall
Q: What was the key idea of PageRank?
A: A web page is important if important pages link to it.
Why: The web as a graph.

Type: explain
Q: In two to four sentences of your own, explain graphs and shortest paths, with one specific example.
Model: A graph is a set of nodes (also called vertices) connected by edges. Edges can be one-way or two-way, and can carry weights such as distance, time or cost.
