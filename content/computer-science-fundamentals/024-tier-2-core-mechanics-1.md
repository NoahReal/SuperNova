---
id: tier-2-core-mechanics-1
title: Big-O, Recursion and Array vs linked list
unit: tier-2-core-mechanics
visuals: cmap:Big-O ; Recursion ; Array vs linked list ; Hash table ; Stack and queue ; Pass by value vs reference | links
photo_from: pre-course-computer-science/tier-2-core-mechanics-1
---

## Why it matters

In this lesson: Big-O, Recursion, Array vs linked list, Hash table, Stack and queue and Pass by value vs reference.

Algorithm comparison. Trees and divide and conquer.

## The basic idea

What does O(n) vs O(n squared) tell you? How running time grows with input size.

What two parts must a recursive function have? A base case and a recursive step that moves toward it.

When is a linked list better than an array? For frequent insertions and deletions in the middle; arrays give fast random access.

Why are hash table lookups fast on average? A hash function maps keys directly to positions, giving O(1) average access.

How do stacks and queues order removal? Stack is last in first out; queue is first in first out.

What happens when you modify a list passed to a function in many languages? The original can change because the reference is shared.

## How it works

Big-O: Algorithm comparison.

Recursion: Trees and divide and conquer.

Array vs linked list: Data structure choice.

Hash table: Dictionaries and sets.

Stack and queue: Used in parsing and scheduling.

Pass by value vs reference: Debugging side effects.

## Watch out for

Big-O: Thinking Big-O gives exact time.

Recursion: Forgetting the base case.

Array vs linked list: Assuming linked lists are always faster.

Hash table: Ignoring collisions.

Stack and queue: Mixing them up.

Pass by value vs reference: Assuming a copy is made.

## Questions

Type: recall
Q: What does O(n) vs O(n squared) tell you?
A: How running time grows with input size.
Choices: A base case and a recursive step that moves toward it. ; A hash function maps keys directly to positions, giving O(1) average access.
Why: Algorithm comparison. Thinking Big-O gives exact time.

Type: recall
Q: What two parts must a recursive function have?
A: A base case and a recursive step that moves toward it.
Choices: For frequent insertions and deletions in the middle, arrays give fast random access. ; The original can change because the reference is shared.
Why: Trees and divide and conquer. Forgetting the base case.

Type: recall
Q: When is a linked list better than an array?
A: For frequent insertions and deletions in the middle, arrays give fast random access.
Choices: Stack is last in first out, queue is first in first out. ; The original can change because the reference is shared.
Why: Data structure choice. Assuming linked lists are always faster.

Type: recall
Q: Why are hash table lookups fast on average?
A: A hash function maps keys directly to positions, giving O(1) average access.
Choices: How running time grows with input size. ; Stack is last in first out, queue is first in first out.
Why: Dictionaries and sets. Ignoring collisions.

Type: recall
Q: How do stacks and queues order removal?
A: Stack is last in first out, queue is first in first out.
Choices: For frequent insertions and deletions in the middle, arrays give fast random access. ; A hash function maps keys directly to positions, giving O(1) average access.
Why: Used in parsing and scheduling. Mixing them up.

Type: recall
Q: What happens when you modify a list passed to a function in many languages?
A: The original can change because the reference is shared.
Choices: Stack is last in first out, queue is first in first out. ; How running time grows with input size.
Why: Debugging side effects. Assuming a copy is made.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Big-O, Recursion, Array vs linked list, Hash table).
Model: What does O(n) vs O(n squared) tell you? How running time grows with input size. What two parts must a recursive function have? A base case and a recursive step that moves toward it. When is a linked list better than an array? For frequent insertions and deletions in the middle, arrays give fast random access.

Type: explain
Q: Compare Big-O and Recursion. What is each one, and what is the key difference between them?
Model: What does O(n) vs O(n squared) tell you? How running time grows with input size. What two parts must a recursive function have? A base case and a recursive step that moves toward it.

Type: explain
Q: Compare Array vs linked list and Hash table. What is each one, and what is the key difference between them?
Model: When is a linked list better than an array? For frequent insertions and deletions in the middle, arrays give fast random access. Why are hash table lookups fast on average? A hash function maps keys directly to positions, giving O(1) average access.
