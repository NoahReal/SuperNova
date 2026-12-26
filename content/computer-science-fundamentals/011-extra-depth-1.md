---
id: extra-depth-1
title: The call stack, the heap and graph traversal
unit: extra-depth
visuals: photo:Hash collision | links
sources: Call stack, Wikipedia => https://en.wikipedia.org/wiki/Call_stack ;; Breadth-first search, Wikipedia => https://en.wikipedia.org/wiki/Breadth-first_search ;; Concurrency (computer science), Wikipedia => https://en.wikipedia.org/wiki/Concurrency_(computer_science) ;; sys.getrecursionlimit, Python documentation => https://docs.python.org/3/library/sys.html#sys.getrecursionlimit
---

## Why it matters

In this lesson: recursion and the call stack, stack vs heap memory, breadth-first and depth-first search, and concurrency.

"Stack overflow" is not just a website name; it is a real crash you will cause the first time a recursive function goes wrong. And the way a social network suggests "people you may know" is a graph search you can write in 20 lines.

## The basic idea

A program uses two main areas of memory. The **call stack** keeps track of function calls. Each call gets a **frame** holding its local variables and where to return to; when the function finishes, the frame is popped off. The stack is fast and tidy but small. The **heap** is a larger pool for data that must outlive a single call, such as a list you build and hand back. In Python and JavaScript, objects live on the heap and a **garbage collector** frees them once nothing refers to them.

**Recursion** stacks up frames: a function calling itself 10,000 levels deep needs 10,000 frames at once. Python stops this by default at a recursion depth of 1,000 and raises a `RecursionError` rather than crashing the whole program.

Graphs are searched in two classic ways. **Breadth-first search** (BFS) visits everything one step away, then two steps, then three, using a queue. In a graph without weights it finds the shortest path. **Depth-first search** (DFS) follows one path as far as it can, then backs up and tries the next, using a stack or recursion. It is handy for exploring mazes, finding cycles and ordering tasks with dependencies.

**Concurrency** means a program juggles several tasks that overlap in time, such as downloading files while keeping the screen responsive. It needs care, because tasks that share data can step on each other.

## How it works

Example: Find how many friend-of-a-friend steps separate Ava from Fay.

```python
from collections import deque

friends = {
    "Ava": ["Ben", "Chloe"],
    "Ben": ["Ava", "Dev"],
    "Chloe": ["Ava", "Dev", "Eli"],
    "Dev": ["Ben", "Chloe", "Fay"],
    "Eli": ["Chloe"],
    "Fay": ["Dev"],
}

def steps_between(start, goal):
    seen = {start}
    queue = deque([(start, 0)])
    while queue:
        person, d = queue.popleft()
        if person == goal:
            return d
        for f in friends[person]:
            if f not in seen:
                seen.add(f)
                queue.append((f, d + 1))

print(steps_between("Ava", "Fay"))
```

It prints 3: Ava to Ben to Dev to Fay. Because BFS works outward one ring at a time, the first time it reaches Fay is guaranteed to be by a shortest route. The `seen` set stops it from going around in circles.

## Watch out for

Forgetting to mark visited nodes is the classic graph bug. Friendships go both ways, so without `seen` the search would bounce between Ava and Ben forever. DFS has the same trap.

## Questions

Type: short
Q: What does the call stack keep track of?
A: Function calls and their local variables
Also: function calls ; active functions
Choices: Files on the disk ; Objects that outlive a function call ; Network connections
Why: Each call pushes a frame, and returning pops it off.

Type: short
Q: Where does data live that must outlast the function that created it?
A: On the heap
Also: heap
Choices: In the call stack frame ; In the CPU clock ; In the recursion limit
Why: Stack frames vanish when a function returns; the heap holds longer-lived data.

Type: short
Q: What is Python's default recursion depth limit?
A: 1,000
Also: 1000 ; about 1,000
Choices: 100 ; 10,000 ; There is no limit
Why: Past that depth, Python raises a RecursionError.

Type: short
Q: Which data structure does breadth-first search use to decide what to visit next?
A: A queue
Also: queue ; FIFO
Choices: A stack ; A hash function ; A heap sorted by name
Why: First in, first out keeps BFS working one ring at a time.

Type: short
Q: In a graph without weights, which search finds a shortest path?
A: Breadth-first search
Also: BFS ; breadth first
Choices: Depth-first search ; Binary search ; Linear search
Why: It reaches every node by the fewest possible steps first.

Type: short
Q: In the example, how many steps separate Ava from Fay?
A: 3
Also: three
Choices: 1 ; 2 ; 5
Why: Ava to Ben to Dev to Fay is the shortest chain.

Type: short
Q: What goes wrong if a graph search forgets to mark visited nodes?
A: It can loop forever
Also: infinite loop ; goes in circles
Choices: It finds paths too quickly ; It skips the start node ; It runs out of edges
Why: Two-way edges let it bounce back and forth without end.
