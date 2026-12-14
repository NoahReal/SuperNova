---
id: sorting
title: Algorithms and sorting
unit: algorithms
visuals: photo:Algorithm | cmap:Algorithm ; Sorting ; Bubble sort ; Merge sort ; Divide and conquer
photo_from: pre-course-computer-science/extended-core-6
builds_on: debugging
---

## Why it matters

An algorithm is a precise recipe for solving a problem. Sorting, putting things in order, is the classic first example, and the different ways to do it show why some algorithms are thousands of times faster than others.

## The basic idea

An algorithm is a finite sequence of clear steps that solves a problem, like a recipe a computer can follow. The same problem can have many algorithms, some far faster than others.

Bubble sort is the simplest sorting idea: go through the list comparing neighbours and swapping any out of order, and repeat until no swaps are needed. It works, but for a list of n items it can take about n² comparisons.

## How it works

Merge sort uses divide and conquer: split the list in half, sort each half (by the same method, recursively), then merge the two sorted halves by repeatedly taking the smaller front item. It takes about n × log₂ n steps.

For a million items, n² is a trillion comparisons, while n log n is about 20 million, around 50,000 times fewer. Python's built-in sort uses Timsort, a merge-sort hybrid designed by Tim Peters in 2002, also adopted by Java and others.

## A closer look

Sorting matters far beyond lists of names. Search engines rank results, delivery companies order stops, databases sort records to find them quickly. Choosing a good algorithm often matters more than buying faster hardware: a fast algorithm on an old laptop beats a slow one on a supercomputer once the data is big enough.

## Watch out for

In practice you rarely write a sort yourself; you call the language's built-in, which is carefully optimised. Understanding why it is fast is what matters.
## Questions

Type: recall
Q: What is an algorithm?
A: A finite sequence of precise steps that solves a problem.
Why: Like a recipe a computer can follow.

Type: recall
Q: How does merge sort work?
A: Split the list in half, sort each half recursively, then merge the two sorted halves.
Why: Divide and conquer.

Type: short
Q: For a million items, roughly how much faster is an n log n sort than an n² sort?
A: About 50,000 times fewer steps.
Also: about 50,000 times ; 50,000
Why: A trillion versus about 20 million.

Type: short
Q: Which sorting algorithm does Python's built-in sort use?
A: Timsort, a hybrid of merge sort and insertion sort.
Also: Timsort
Why: Designed by Tim Peters.

Type: explain
Q: In two to four sentences of your own, explain algorithms and sorting, with one specific example.
Model: An algorithm is a finite sequence of clear steps that solves a problem, like a recipe a computer can follow. The same problem can have many algorithms, some far faster than others.
