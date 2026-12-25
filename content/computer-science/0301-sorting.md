---
id: sorting
title: Algorithms and sorting
unit: algorithms
visuals: photo:Algorithm | cmap:Algorithm ; Sorting ; Bubble sort ; Merge sort ; Divide and conquer
photo_from: pre-course-computer-science/extended-core-6
builds_on: debugging
sources: Bubble sort, Wikipedia => https://en.wikipedia.org/wiki/Bubble_sort ;; Merge sort, Wikipedia => https://en.wikipedia.org/wiki/Merge_sort ;; Timsort, Wikipedia => https://en.wikipedia.org/wiki/Timsort
---

## Why it matters

In this lesson: what an algorithm is, bubble sort, merge sort and divide and conquer, counting steps, and built-in sorts.

An algorithm is a precise recipe for solving a problem. Sorting, putting things in order, is the classic first example, and comparing ways to do it shows why some algorithms are thousands of times faster than others.

## The basic idea

An **algorithm** is a finite sequence of clear steps that solves a problem, like a recipe a computer can follow. The same problem can have many algorithms.

**Bubble sort** is the simplest sorting idea: walk through the list comparing neighbours and swapping any that are out of order, and repeat until no swaps are needed. It works, but for a list of n items it makes about n × n ÷ 2 comparisons.

**Merge sort** uses **divide and conquer**: split the list in half, sort each half by the same method, then merge the two sorted halves by repeatedly taking the smaller front item. Because the list can only be halved about log₂ n times, it needs only about n × log₂ n comparisons.

## How it works

Example: Sort the same 2,000 random numbers both ways and count the comparisons.

```python
import random

def bubble_sort(items):
    items, comparisons = items[:], 0
    for end in range(len(items) - 1, 0, -1):
        for i in range(end):
            comparisons += 1
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
    return items, comparisons

def merge_sort(items):
    if len(items) <= 1:
        return items, 0
    mid = len(items) // 2
    left, c1 = merge_sort(items[:mid])
    right, c2 = merge_sort(items[mid:])
    merged, comparisons, i, j = [], c1 + c2, 0, 0
    while i < len(left) and j < len(right):
        comparisons += 1
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:], comparisons

data = random.sample(range(100_000), 2_000)
b, bc = bubble_sort(data)
m, mc = merge_sort(data)
print(b == m == sorted(data))
print("bubble:", bc, "comparisons")
print("merge: ", mc, "comparisons")
```

It prints `True` (both agree with Python's own sort), then `bubble: 1999000 comparisons` and about 19,400 for merge sort (it varies a little with the random data). That's 2,000 × 1,999 ÷ 2 against roughly 2,000 × 11, about 100 times fewer. The gap explodes as lists grow. For a million items, n² is a trillion while n log₂ n is about 20 million, around 50,000 times fewer.

A fast algorithm on an old laptop beats a slow one on a supercomputer once the data is big enough.

Python's built-in sort was **Timsort**, a merge-sort hybrid designed by Tim Peters in 2002 and later adopted by Java and others. Since Python 3.11 it uses Powersort, a refined version of the same idea.

## Watch out for

In practice you rarely write a sort yourself; you call the language's built-in `sorted()` or `.sort()`. Understanding why it's fast is what matters, so you can spot slow code you write elsewhere.

## Questions

Type: short
Q: What is an algorithm?
A: A finite sequence of clear steps that solves a problem
Also: a recipe for solving a problem
Choices: A type of computer chip ; A programming language ; A list of numbers
Why: The same problem can have many algorithms, some far faster than others.

Type: short
Q: How does bubble sort work?
A: It compares neighbours and swaps any out of order, repeating until none are
Also: swapping neighbours
Choices: It splits the list in half each time ; It picks random positions ; It sorts only the first and last items
Why: Large values "bubble" to the end on each pass.

Type: short
Q: Which strategy does merge sort use?
A: Divide and conquer
Choices: Trial and error ; Brute force ; Random guessing
Why: Split, sort each half, then merge.

Type: short
Q: About how many comparisons does bubble sort make on 2,000 items?
A: About 2 million
Also: 1,999,000 ; 2,000,000
Choices: About 2,000 ; About 20,000 ; About 2 billion
Why: 2,000 × 1,999 ÷ 2 = 1,999,000.

Type: short
Q: For a million items, about how many times fewer steps does n log n need than n²?
A: About 50,000 times fewer
Also: 50,000 ; 50000
Choices: About 2 times fewer ; About 100 times fewer ; About a billion times fewer
Why: A trillion divided by about 20 million is about 50,000.

Type: short
Q: Who designed Timsort, Python's long-time built-in sort?
A: Tim Peters
Choices: Guido van Rossum ; Grace Hopper ; Linus Torvalds
Why: He created it in 2002; Java and others adopted it too.

Type: explain
Q: Why can a fast algorithm on an old laptop beat a slow one on a supercomputer?
Model: The difference between n log n and n² steps grows enormously as the data grows, reaching thousands or millions of times. A supercomputer might be a few thousand times faster, but for big enough inputs the better algorithm saves far more work than faster hardware can make up.
Why: Algorithm choice scales with the data; hardware speed is a fixed multiplier.
