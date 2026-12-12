---
id: graph-theory-2
title: Graph coloring, Bipartite graph and BFS vs DFS
unit: graph-theory
visuals: cmap:Graph coloring ; Bipartite graph ; BFS vs DFS ; Network flow ; Hash collision | links
builds_on: graph-theory-1
---

## Why it matters

In this lesson: Graph coloring, Bipartite graph, BFS vs DFS, Network flow and Hash collision.

## The basic idea

What does the four color theorem state? Any planar map can be colored with four colors so neighbors differ.

What is a bipartite graph? A graph whose vertices split into two sets with edges only between sets.

How does BFS differ from DFS? BFS explores level by level; DFS goes deep before backtracking.

What does max-flow min-cut say? The maximum flow equals the capacity of the minimum cut.

What is a hash collision? Two inputs mapping to the same hash value.

## How it works

Graph coloring: Proven with computer assistance in 1976.

Bipartite graph: It has no odd cycles.

BFS vs DFS: BFS finds shortest unweighted paths.

Network flow: Bottlenecks limit flow.

Hash collision: Birthday paradox makes them likelier than expected.

## Watch out for

Graph coloring: General coloring is NP-hard.

Bipartite graph: Used in matching problems.

BFS vs DFS: DFS uses less memory on wide graphs.

Network flow: Applies to pipelines and matching.

Hash collision: Good hashes make them rare.

## Questions

Type: recall
Q: What does the four color theorem state?
A: Any planar map can be colored with four colors so neighbors differ.
Choices: The sum of vertex degrees equals twice the number of edges. ; BFS explores level by level, DFS goes deep before backtracking.
Why: Proven with computer assistance in 1976. General coloring is NP-hard.

Type: recall
Q: What is a bipartite graph?
A: A graph whose vertices split into two sets with edges only between sets.
Choices: The sum of vertex degrees equals twice the number of edges. ; The maximum flow equals the capacity of the minimum cut.
Why: It has no odd cycles. Used in matching problems.

Type: recall
Q: How does BFS differ from DFS?
A: BFS explores level by level, DFS goes deep before backtracking.
Choices: Vertices are nodes and edges are connections between them. ; The maximum flow equals the capacity of the minimum cut.
Why: BFS finds shortest unweighted paths. DFS uses less memory on wide graphs.

Type: recall
Q: What does max-flow min-cut say?
A: The maximum flow equals the capacity of the minimum cut.
Choices: A tree connecting all vertices with the smallest total edge weight. ; A graph whose vertices split into two sets with edges only between sets.
Why: Bottlenecks limit flow. Applies to pipelines and matching.

Type: recall
Q: What is a hash collision?
A: Two inputs mapping to the same hash value.
Choices: A tree connecting all vertices with the smallest total edge weight. ; When it is connected and every vertex has even degree.
Why: Birthday paradox makes them likelier than expected. Good hashes make them rare.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Graph coloring, Bipartite graph, BFS vs DFS, Network flow).
Model: What does the four color theorem state? Any planar map can be colored with four colors so neighbors differ. What is a bipartite graph? A graph whose vertices split into two sets with edges only between sets. How does BFS differ from DFS? BFS explores level by level, DFS goes deep before backtracking.

Type: explain
Q: Compare Graph coloring and Bipartite graph. What is each one, and what is the key difference between them?
Model: What does the four color theorem state? Any planar map can be colored with four colors so neighbors differ. What is a bipartite graph? A graph whose vertices split into two sets with edges only between sets.

Type: explain
Q: Compare BFS vs DFS and Network flow. What is each one, and what is the key difference between them?
Model: How does BFS differ from DFS? BFS explores level by level, DFS goes deep before backtracking. What does max-flow min-cut say? The maximum flow equals the capacity of the minimum cut.
