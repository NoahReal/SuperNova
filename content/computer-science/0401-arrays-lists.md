---
id: arrays-lists
title: Arrays, linked lists, stacks and queues
unit: data
visuals: cmap:Arrays ; Linked lists ; Stacks ; Queues ; Trade-offs
builds_on: graphs
---

## Why it matters

The way you store data decides which operations are fast and which are slow. A few basic structures appear inside almost every program.

## The basic idea

An array stores items side by side in memory, so any item can be found instantly by its index: O(1). But inserting in the middle means shifting everything after it: O(n). Python lists and JavaScript arrays are dynamic arrays that grow as needed.

A linked list stores each item with a pointer to the next. Inserting or removing an item, once you are at the spot, is O(1), but reaching the 500th item means following 500 pointers.

## How it works

A stack is last in, first out (LIFO), like a pile of plates: you push onto the top and pop from the top. The undo button is a stack of actions; so is the call stack that tracks which function called which.

A queue is first in, first out (FIFO), like a line at a coffee shop: add at the back, remove from the front. Print jobs, messages between servers and breadth-first search all use queues.

## A closer look

Your browser's back button is a stack of pages: each new page is pushed, back pops the most recent. Forward is a second stack. When you visit a new page after going back, the forward stack is cleared, which is exactly why you can lose your forward history.

## Watch out for

In Python, removing from the front of a list is slow, O(n); use collections.deque for a fast queue.
## Questions

Type: recall
Q: What is the difference between a stack and a queue?
A: A stack is last in, first out; a queue is first in, first out.
Why: Plates versus a line-up.

Type: recall
Q: Why is reading the 1,000th item of an array fast but slow in a linked list?
A: An array finds any item directly by index; a linked list must follow pointers one by one from the start.
Why: O(1) versus O(n).

Type: short
Q: Which data structure does an undo feature use?
A: A stack.
Also: a stack ; stack
Why: The most recent action is undone first.

Type: short
Q: Which structure suits a printer handling jobs in the order they arrive?
A: A queue.
Also: a queue ; queue
Why: First in, first out.

Type: explain
Q: In two to four sentences of your own, explain arrays, linked lists, stacks and queues, with one specific example.
Model: An array stores items side by side in memory, so any item can be found instantly by its index: O(1). But inserting in the middle means shifting everything after it: O(n). Python lists and JavaScript arrays are dynamic arrays that grow as needed.
