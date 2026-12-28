---
id: graph-theory-2
title: Graph colouring, bipartite graphs and BFS vs DFS
unit: graph-theory
visuals: photo:Graph coloring | links
builds_on: graph-theory-1
sources: Four color theorem, Wikipedia => https://en.wikipedia.org/wiki/Four_color_theorem ;; Birthday problem, Wikipedia => https://en.wikipedia.org/wiki/Birthday_problem ;; The four colour theorem, MacTutor History of Mathematics => https://mathshistory.st-andrews.ac.uk/HistTopics/The_four_colour_theorem/
---

## Why it matters

In this lesson: graph colouring, bipartite graphs, breadth-first and depth-first search, network flow and hash collisions.

These ideas run everyday systems. Colouring schedules exams so no student has two at once, search methods power web crawlers and maze solvers, flow models move oil and data, and hash functions store your passwords. Each one is a graph or counting idea in disguise.

## The basic idea

**Graph colouring** gives each vertex a colour so that no edge joins two vertices of the same colour. The **four colour theorem** says any map drawn on a flat surface can be coloured with at most four colours so that neighbouring regions differ. Finding the fewest colours for a general graph is very hard for computers.

A **bipartite graph** splits its vertices into two groups with edges only between the groups, never inside one, like job applicants and jobs. A graph is bipartite exactly when it has no cycle of odd length.

**Breadth-first search (BFS)** explores a graph level by level: all neighbours first, then their neighbours. It finds the shortest path when edges have no weights. **Depth-first search (DFS)** goes as deep as it can along one branch, then backtracks; it is natural for mazes and for finding cycles.

The **max-flow min-cut theorem** says the most that can flow through a network equals the capacity of its narrowest bottleneck. A **hash collision** happens when two different inputs give the same hash value.

## How it works

Collisions are more likely than intuition suggests, for the same reason as the birthday problem.

Example: In a room of 23 people, the chance that two share a birthday is about 50.7%, even though there are 365 possible days. The chance that all 23 differ is (365 ÷ 365) × (364 ÷ 365) × ... × (343 ÷ 365), which works out to about 0.493, so a shared birthday has probability 1 − 0.493 = 0.507. The reason is that 23 people form C(23, 2) = 253 pairs, and each pair is a chance to match. With 70 people the chance passes 99.9%. Hash functions face the same arithmetic, which is why security hashes use outputs with hundreds of bits.

The four colour theorem was proved in 1976 by Kenneth Appel and Wolfgang Haken, who used a computer to check over a thousand cases, the first major proof to rely on one.

## Watch out for

BFS and DFS visit the same vertices but in a different order, and only BFS guarantees the shortest path in an unweighted graph. DFS may find a long winding route first. If edges have different weights, such as kilometres between towns, neither is enough; use Dijkstra's algorithm.

## Questions

Type: short
Q: What is the most colours any flat map needs so that neighbouring regions differ?
A: Four
Also: 4
Choices: Three ; Five ; Six
Why: The four colour theorem, proved in 1976, guarantees four are enough.

Type: short
Q: Who proved the four colour theorem in 1976 with the help of a computer?
A: Kenneth Appel and Wolfgang Haken
Also: Appel and Haken
Choices: Leonhard Euler and Carl Gauss ; Alan Turing and John von Neumann ; Paul Erdős and Alfréd Rényi
Why: Their proof checked over a thousand configurations by computer.

Type: short
Q: Which kind of cycle can a bipartite graph never contain?
A: An odd-length cycle
Also: odd cycle
Choices: An even-length cycle ; A cycle of length 4 ; Any cycle at all
Why: Going around a cycle alternates between the two groups, so it must have even length.

Type: short
Q: Which search explores a graph level by level?
A: Breadth-first search
Also: BFS
Choices: Depth-first search ; Binary search ; Dijkstra's algorithm
Why: BFS visits all neighbours before going deeper.

Type: short
Q: In an unweighted graph, which search is guaranteed to find a shortest path?
A: Breadth-first search
Also: BFS
Choices: Depth-first search ; Random walk ; Backtracking only
Why: BFS reaches each vertex first by the fewest edges.

Type: short
Q: About how likely is it that 2 of 23 people share a birthday?
A: About 50%
Also: 50.7% ; about half
Choices: About 6% ; About 23% ; About 90%
Why: 23 people form 253 pairs, so a match is about as likely as not.

Type: short
Q: What does the max-flow min-cut theorem say?
A: The largest flow equals the capacity of the smallest cut
Choices: The largest flow equals the total of all capacities ; Flow is always zero at the source ; The smallest cut equals the number of edges
Why: The narrowest bottleneck limits how much can pass through the network.
