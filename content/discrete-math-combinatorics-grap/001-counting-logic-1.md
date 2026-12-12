---
id: counting-logic-1
title: Multiplication principle, Permutations and Combinations
unit: counting-logic
visuals: cmap:Multiplication principle ; Permutations ; Combinations ; Pigeonhole principle ; Inclusion-exclusion ; Binomial theorem | links
---

## Why it matters

In this lesson: Multiplication principle, Permutations, Combinations, Pigeonhole principle, Inclusion-exclusion and Binomial theorem.

Counting, logic, networks and proofs: the math behind computing, cryptography and optimization.

## The basic idea

What is the multiplication principle? If tasks have m and n ways, doing both can be done in m times n ways.

How many ways can n distinct items be ordered? N factorial.

What is the combination formula nCr? N! divided by r!(n-r)!, selecting r from n without order.

What is the pigeonhole principle? If more items than boxes, some box holds at least two.

What does inclusion-exclusion do? It counts a union by adding sets and subtracting overlaps.

What do binomial coefficients give? The terms of (a+b)^n, found in Pascal's triangle.

## How it works

Multiplication principle: Independent choices multiply.

Permutations: Each position has fewer choices.

Combinations: Dividing removes order.

Pigeonhole principle: Simple but powerful for existence proofs.

Inclusion-exclusion: Overlaps would be double counted.

Binomial theorem: Each entry is the sum of two above it.

## Watch out for

Multiplication principle: Dependence changes counts.

Permutations: Repeated items reduce the count.

Combinations: Confusing it with permutations overcounts.

Pigeonhole principle: It shows existence, not which box.

Inclusion-exclusion: Gets complex with many sets.

Binomial theorem: Large n needs formulas.

## Questions

Type: recall
Q: What is the multiplication principle?
A: If tasks have m and n ways, doing both can be done in m times n ways.
Choices: Assume the opposite and derive an impossibility. ; Each term is the sum of the previous two.
Why: Independent choices multiply. Dependence changes counts.

Type: short
Q: How many ways can n distinct items be ordered?
A: n factorial.
Why: Each position has fewer choices. Repeated items reduce the count.

Type: recall
Q: What is the combination formula nCr?
A: n! divided by r!(n-r)!, selecting r from n without order.
Choices: Each term is the sum of the previous two. ; It counts a union by adding sets and subtracting overlaps.
Why: Dividing removes order. Confusing it with permutations overcounts.

Type: recall
Q: What is the pigeonhole principle?
A: If more items than boxes, some box holds at least two.
Choices: Assume the opposite and derive an impossibility. ; Only when P is true and Q is false.
Why: Simple but powerful for existence proofs. It shows existence, not which box.

Type: recall
Q: What does inclusion-exclusion do?
A: It counts a union by adding sets and subtracting overlaps.
Choices: Prove a base case, then show each case implies the next. ; If tasks have m and n ways, doing both can be done in m times n ways.
Why: Overlaps would be double counted. Gets complex with many sets.

Type: recall
Q: What do binomial coefficients give?
A: The terms of (a+b)^n, found in Pascal's triangle.
Choices: Prove a base case, then show each case implies the next. ; If tasks have m and n ways, doing both can be done in m times n ways.
Why: Each entry is the sum of two above it. Large n needs formulas.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Multiplication principle, Permutations, Combinations, Pigeonhole principle).
Model: What is the multiplication principle? If tasks have m and n ways, doing both can be done in m times n ways. How many ways can n distinct items be ordered? N factorial. What is the combination formula nCr? N! divided by r!(n-r)!, selecting r from n without order.

Type: explain
Q: Compare Multiplication principle and Permutations. What is each one, and what is the key difference between them?
Model: What is the multiplication principle? If tasks have m and n ways, doing both can be done in m times n ways. How many ways can n distinct items be ordered? N factorial.

Type: explain
Q: Compare Combinations and Pigeonhole principle. What is each one, and what is the key difference between them?
Model: What is the combination formula nCr? N! divided by r!(n-r)!, selecting r from n without order. What is the pigeonhole principle? If more items than boxes, some box holds at least two.
