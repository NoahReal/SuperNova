---
id: tier-3-pre-exam-readines-1
title: Binary search, Sorting trade-offs and Floating point
unit: tier-3-pre-exam-readines
visuals: cmap:Binary search ; Sorting trade-offs ; Floating point ; Off-by-one | links
photo_from: pre-course-computer-science/tier-3-pre-exam-readines-1
---

## Why it matters

In this lesson: Binary search, Sorting trade-offs, Floating point and Off-by-one.

Common exam algorithm. Algorithm trade-off questions.

## The basic idea

What does binary search require? A sorted collection; it halves the search space each step.

Why can quicksort beat mergesort in practice? Better cache behaviour and in-place operation despite a worse worst case.

Why does 0.1 + 0.2 not equal 0.3 exactly? Decimals cannot be represented exactly in binary floating point.

What is an off-by-one error? A loop or index that runs one too many or too few times.

## How it works

Binary search: Common exam algorithm.

Sorting trade-offs: Algorithm trade-off questions.

Floating point: Numerical bugs.

Off-by-one: Frequent cause of bugs.

## Watch out for

Binary search: Using it on unsorted data.

Sorting trade-offs: Judging only by worst-case Big-O.

Floating point: Comparing floats with equality.

Off-by-one: Mixing inclusive and exclusive bounds.

## Questions

Type: recall
Q: What does binary search require?
A: A sorted collection, it halves the search space each step.
Choices: Decimals cannot be represented exactly in binary floating point. ; Better cache behaviour and in-place operation despite a worse worst case.
Why: Common exam algorithm. Using it on unsorted data.

Type: recall
Q: Why can quicksort beat mergesort in practice?
A: Better cache behaviour and in-place operation despite a worse worst case.
Choices: A loop or index that runs one too many or too few times. ; A sorted collection, it halves the search space each step.
Why: Algorithm trade-off questions. Judging only by worst-case Big-O.

Type: recall
Q: Why does 0.1 + 0.2 not equal 0.3 exactly?
A: Decimals cannot be represented exactly in binary floating point.
Choices: A loop or index that runs one too many or too few times. ; A sorted collection, it halves the search space each step.
Why: Numerical bugs. Comparing floats with equality.

Type: recall
Q: What is an off-by-one error?
A: A loop or index that runs one too many or too few times.
Choices: Better cache behaviour and in-place operation despite a worse worst case. ; A sorted collection, it halves the search space each step.
Why: Frequent cause of bugs. Mixing inclusive and exclusive bounds.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Binary search, Sorting trade-offs, Floating point, Off-by-one).
Model: What does binary search require? A sorted collection, it halves the search space each step. Why can quicksort beat mergesort in practice? Better cache behaviour and in-place operation despite a worse worst case. Why does 0.1 + 0.2 not equal 0.3 exactly? Decimals cannot be represented exactly in binary floating point.

Type: explain
Q: Compare Binary search and Sorting trade-offs. What is each one, and what is the key difference between them?
Model: What does binary search require? A sorted collection, it halves the search space each step. Why can quicksort beat mergesort in practice? Better cache behaviour and in-place operation despite a worse worst case.

Type: explain
Q: Compare Floating point and Off-by-one. What is each one, and what is the key difference between them?
Model: Why does 0.1 + 0.2 not equal 0.3 exactly? Decimals cannot be represented exactly in binary floating point. What is an off-by-one error? A loop or index that runs one too many or too few times.
