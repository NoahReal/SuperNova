---
id: algorithms-data-structur-4
title: Heaps, graphs and Dijkstra's shortest path
unit: algorithms-data-structur
visuals: photo:NP-completeness | links
builds_on: algorithms-data-structur-3
sources: Dijkstra's algorithm, Wikipedia => https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm ;; Heap (data structure), Wikipedia => https://en.wikipedia.org/wiki/Heap_(data_structure) ;; NP-completeness, Wikipedia => https://en.wikipedia.org/wiki/NP-completeness ;; heapq, Python documentation => https://docs.python.org/3/library/heapq.html
---

## Why it matters

In this lesson: heaps, graphs, Dijkstra's algorithm, NP-complete problems and amortized cost.

Every time a map app finds you a route, it is running a shortest-path algorithm on a graph. The same ideas plan delivery trucks, route internet traffic and schedule tasks on your computer.

## The basic idea

A **graph** is a set of **nodes** joined by **edges**. Cities and roads, people and friendships, web pages and links are all graphs. Edges can carry **weights**, such as distance in kilometres.

A **heap** is a tree-shaped structure that always keeps the smallest (or largest) item at the top. Taking that item out or adding a new one costs O(log n). That makes a heap the natural **priority queue**: a to-do list where the most urgent item is always next.

**Dijkstra's algorithm**, designed by Edsger Dijkstra in 1956 and published in 1959, finds the shortest path from one starting node to every other node. It keeps a heap of places to visit, always expanding the closest one not yet settled, and updates its neighbours if it has found a shorter way to reach them. It requires that no edge has a negative weight.

Some graph problems have no known fast method. The **travelling salesperson problem**, finding the shortest tour that visits every city once, is **NP-hard**, and its yes-or-no version is **NP-complete**: if anyone found a fast algorithm for one NP-complete problem, every problem in NP would have one.

**Amortized cost** is the average cost per operation over a long run. Adding to a Python list is usually instant, but now and then the list must copy itself into a bigger block. Spread over many additions, the cost is still O(1) each.

## How it works

Example: Find the shortest drive from Halifax to Charlottetown using rounded distances in kilometres. One route crosses the Confederation Bridge via Moncton; the other takes the ferry from Caribou to Wood Islands.

```python
import heapq

roads = {
    "Halifax": {"Truro": 100},
    "Truro": {"Halifax": 100, "Moncton": 155, "Caribou": 70},
    "Moncton": {"Truro": 155, "Charlottetown": 170},
    "Caribou": {"Truro": 70, "Wood Islands": 22},
    "Wood Islands": {"Caribou": 22, "Charlottetown": 60},
    "Charlottetown": {"Moncton": 170, "Wood Islands": 60},
}

def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, town = heapq.heappop(heap)
        if d > dist[town]:
            continue
        for nxt, km in graph[town].items():
            if d + km < dist.get(nxt, float("inf")):
                dist[nxt] = d + km
                heapq.heappush(heap, (d + km, nxt))
    return dist

print(dijkstra(roads, "Halifax")["Charlottetown"])
```

It prints 252: 100 + 70 + 22 + 60 by ferry, against 100 + 155 + 170 = 425 by the bridge.

## Watch out for

Shortest is only as good as the weights. This graph counts kilometres, not the ferry's sailing time or its seasonal schedule. Real map apps weight edges by expected travel time, which is why they sometimes send you the long way.

## Questions

Type: short
Q: In a graph, what are the connections between nodes called?
A: Edges
Also: edge ; links
Choices: Leaves ; Keys ; Buckets
Why: Nodes are the things; edges are the connections, and they can carry weights.

Type: short
Q: What does a min-heap always keep at its top?
A: The smallest item
Also: the minimum ; smallest value
Choices: The newest item ; The largest item ; The middle item
Why: That makes it ideal as a priority queue.

Type: short
Q: What does Dijkstra's algorithm find?
A: The shortest paths from one starting node to all others
Also: shortest path ; shortest route
Choices: The longest path in a graph ; A route visiting every node once ; The number of edges in a graph
Why: It settles the closest unsettled node again and again until all are done.

Type: short
Q: What kind of edge weights does Dijkstra's algorithm not allow?
A: Negative weights
Also: negative ; negative edges
Choices: Weights over 100 ; Decimal weights ; Equal weights
Why: A negative edge could make a settled node's distance wrong after the fact.

Type: short
Q: In the example, how many kilometres is the shortest Halifax to Charlottetown route?
A: 252
Also: 252 km
Choices: 425 ; 170 ; 330
Why: 100 + 70 + 22 + 60 by way of the ferry beats 425 by the bridge.

Type: short
Q: Which famous routing problem is NP-hard?
A: The travelling salesperson problem
Also: travelling salesman ; TSP
Choices: Finding a shortest path ; Sorting a list ; Searching a sorted array
Why: No one knows a fast method for the shortest tour visiting every city once.

Type: short
Q: Adding to a Python list sometimes triggers a slow copy, yet each addition is called O(1). Why?
A: Its amortized cost averages out to constant time
Also: amortized ; amortised cost
Choices: The copies are free ; Python never copies lists ; Big O ignores memory
Why: The rare expensive copies, spread over many cheap additions, average to a constant.
