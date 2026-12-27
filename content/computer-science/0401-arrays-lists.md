---
id: arrays-lists
title: Arrays, linked lists, stacks and queues
unit: data
visuals: cmap:Arrays ; Linked lists ; Stacks ; Queues ; Trade-offs
builds_on: graphs
sources: Array (data structure), Wikipedia => https://en.wikipedia.org/wiki/Array_(data_structure) ;; Linked list, Wikipedia => https://en.wikipedia.org/wiki/Linked_list ;; Stack (abstract data type), Wikipedia => https://en.wikipedia.org/wiki/Stack_(abstract_data_type) ;; collections — Container datatypes, Python documentation => https://docs.python.org/3/library/collections.html
---

## Why it matters

In this lesson: arrays, dynamic arrays, linked lists, stacks and queues.

The way you store data decides which operations are fast and which are slow. A handful of basic structures appear inside almost every program you use, from your browser's back button to the print queue at the library.

## The basic idea

An **array** stores items side by side in memory. Because every slot is the same size, the computer can jump straight to any item by its index: item 500 is at the start address plus 500 slots. That is O(1), constant time. But inserting in the middle means shifting every later item over by one, which is O(n). Python lists and JavaScript arrays are **dynamic arrays**: when they fill up, they copy themselves into a bigger block with spare room at the end, so adding to the end stays fast on average.

A **linked list** stores each item with a pointer to the next one. Once you are at the right spot, inserting or removing an item is O(1), since you only change two pointers. But reaching the 500th item means following 500 pointers, O(n).

## How it works

Two simple rules on top of these structures give two of the most useful tools in programming.

A **stack** is last in, first out (LIFO), like a pile of plates: you push onto the top and pop from the top. The undo button is a stack of actions, and the call stack tracks which function called which. A **queue** is first in, first out (FIFO), like a line at a coffee shop: add at the back, remove from the front. Print jobs, messages between servers and breadth-first search all use queues.

Example: Your browser's history is two stacks. Say you visit pages A, B and C. The back stack holds A and B, and you are on C. Press back twice: C is pushed onto the forward stack, then B, and you are on A. The forward stack holds C on the bottom and B on top. Now click a link to a new page, D. The browser pushes A onto the back stack and clears the forward stack, because it no longer makes sense to go "forward" to B or C. That is why you lose your forward history after clicking a new link: 2 pages gone in one step.

## Watch out for

In Python, removing from the front of a list with `pop(0)` is slow, O(n), because every remaining item shifts left. For a queue, use `collections.deque`, which adds and removes at both ends in O(1).

## Questions

Type: short
Q: Why can an array find item 500 instantly?
A: Items are side by side, so its position can be calculated
Also: index arithmetic ; direct access by index ; O(1) indexing
Choices: It searches from both ends at once ; It keeps the items sorted ; It follows pointers very quickly
Why: Start address plus index times slot size gives the exact location.

Type: short
Q: What is the time to insert an item in the middle of an array?
A: O(n)
Also: linear time
Choices: O(1) ; O(log n) ; O(n²)
Why: Every later item has to shift over by one slot.

Type: short
Q: What does each item in a linked list store besides its value?
A: A pointer to the next item
Also: a reference to the next node ; next pointer
Choices: Its index number ; A copy of the whole list ; A hash of its value
Why: The pointers chain the items together in order.

Type: short
Q: Which structure is last in, first out?
A: A stack
Also: stack
Choices: A queue ; A hash table ; A linked list
Why: Like a pile of plates, the last thing added is the first removed.

Type: short
Q: Which structure is first in, first out?
A: A queue
Also: queue
Choices: A stack ; An array ; A tree
Why: Like a line at a coffee shop, the first to arrive is served first.

Type: short
Q: In Python, what should you use for a fast queue?
A: collections.deque
Also: deque
Choices: A list with pop(0) ; A dictionary ; A tuple
Why: A deque adds and removes at both ends in constant time.

Type: explain
Q: Why does clicking a new link after pressing back erase your forward history?
Model: The browser keeps visited pages on a back stack and pages you backed out of on a forward stack. When you open a new page, your path splits from the old one, so the forward stack no longer leads anywhere sensible. The browser clears it, and those pages can only be reached through your full history.
Why: The forward stack only makes sense while you are retracing the same path.
