---
id: algorithms-data-structur-2
title: Dynamic programming, Recursion and 6 more
unit: algorithms-data-structur
visuals: cmap:Dynamic programming ; Recursion ; P vs NP ; Array vs linked list ; Hash table ; Binary search ; Big O meaning ; Time vs space | links
builds_on: algorithms-data-structur-1
---

## The basic idea

What is dynamic programming? Solving problems by storing answers to overlapping subproblems.

Why does recursion need a base case? Without it the calls never stop.

What does P versus NP ask? Whether every problem whose solution is easy to check is also easy to solve.

When is an array better than a linked list? When you need fast random access by index, since an array reads element i in constant time.

How does a hash table give near-constant lookup? A hash function maps each key to a bucket index, so lookup jumps straight to the slot.

What does binary search require and how fast is it? A sorted collection; it runs in O(log n) by halving the search range each step.

What does Big O notation describe? How an algorithm's cost grows as input size grows, ignoring constants.

What is the time-space trade-off? You can often make an algorithm faster by using more memory, such as caching results.

## How it works

Dynamic programming: Avoids repeated work.

Recursion: Each call reduces the problem.

P vs NP: Most believe not.

Array vs linked list: Elements sit in contiguous memory, which also helps CPU caching.

Hash table: Good hash functions spread keys evenly, keeping buckets short.

Binary search: Compare with the middle element and discard the half that cannot contain the target.

Big O meaning: It keeps the dominant term, so 3n^2 + 10n becomes O(n^2).

Time vs space: Stored results replace repeated computation.

## Watch out for

Dynamic programming: Needs optimal substructure.

Recursion: Deep recursion can overflow the stack.

P vs NP: A proof would reshape cryptography.

Array vs linked list: Inserting or deleting in the middle costs linear time because elements must shift.

Hash table: Collisions and resizing add cost, and worst case degrades to linear time.

Binary search: Sorting first may cost more than a single linear scan if you search only once.

Big O meaning: It hides constant factors, so an O(n log n) algorithm can lose to an O(n^2) one on small inputs.

Time vs space: Extra memory can cause cache misses or exceed device limits.

## Questions

Type: recall
Q: What is dynamic programming?
A: Solving problems by storing answers to overlapping subproblems.
Choices: They keep height near log n so search, insert and delete stay O(log n). ; A set of nodes connected by edges, used to model networks and relationships.
Why: Avoids repeated work. Needs optimal substructure.

Type: short
Q: Why does recursion need a base case?
A: Without it the calls never stop.
Choices: Binary search, about 20 steps. ; Merge sort, quicksort and heap sort.
Why: Each call reduces the problem. Deep recursion can overflow the stack.

Type: recall
Q: What does P versus NP ask?
A: Whether every problem whose solution is easy to check is also easy to solve.
Choices: Running time that grows slightly faster than linear as input grows. ; You can often make an algorithm faster by using more memory, such as caching results.
Why: Most believe not. A proof would reshape cryptography.

Type: recall
Q: When is an array better than a linked list?
A: When you need fast random access by index, since an array reads element i in constant time.
Choices: A stack is last in, first out, a queue is first in, first out. ; Occasional expensive resizes average out so each append costs constant time over many operations.
Why: Elements sit in contiguous memory, which also helps CPU caching. Inserting or deleting in the middle costs linear time because elements must shift.

Type: recall
Q: How does a hash table give near-constant lookup?
A: A hash function maps each key to a bucket index, so lookup jumps straight to the slot.
Choices: They give average constant lookup, use hash functions and must handle collisions. ; Find the middle, compare, discard half, repeat.
Why: Good hash functions spread keys evenly, keeping buckets short. Collisions and resizing add cost, and worst case degrades to linear time.

Type: recall
Q: What does binary search require and how fast is it?
A: A sorted collection, it runs in O(log n) by halving the search range each step.
Choices: Occasional expensive resizes average out so each append costs constant time over many operations. ; You can often make an algorithm faster by using more memory, such as caching results.
Why: Compare with the middle element and discard the half that cannot contain the target. Sorting first may cost more than a single linear scan if you search only once.

Type: recall
Q: What does Big O notation describe?
A: How an algorithm's cost grows as input size grows, ignoring constants.
Choices: A base case that stops the recursion and a recursive case that moves toward it. ; Quicksort is usually faster in practice but has a bad worst case, mergesort is steady but needs extra memory.
Why: It keeps the dominant term, so 3n^2 + 10n becomes O(n^2). It hides constant factors, so an O(n log n) algorithm can lose to an O(n^2) one on small inputs.

Type: recall
Q: What is the time-space trade-off?
A: You can often make an algorithm faster by using more memory, such as caching results.
Choices: Whether every problem whose solution can be quickly verified can also be quickly solved. ; A hash function maps keys to slots, giving near constant-time lookup.
Why: Stored results replace repeated computation. Extra memory can cause cache misses or exceed device limits.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Dynamic programming, Recursion, P vs NP, Array vs linked list).
Model: What is dynamic programming? Solving problems by storing answers to overlapping subproblems. Why does recursion need a base case? Without it the calls never stop. What does P versus NP ask? Whether every problem whose solution is easy to check is also easy to solve.
