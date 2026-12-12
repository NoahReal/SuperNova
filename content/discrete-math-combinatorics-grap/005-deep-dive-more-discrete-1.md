---
id: deep-dive-more-discrete-1
title: Permutations, Combinations and Pigeonhole principle
unit: deep-dive-more-discrete
visuals: cmap:Permutations ; Combinations ; Pigeonhole principle ; Inclusion-exclusion ; Induction ; Graph ; Euler path ; Hamiltonian path | links
---

## Why it matters

In this lesson: Permutations, Combinations, Pigeonhole principle, Inclusion-exclusion, Induction, Graph, Euler path and Hamiltonian path.

Counting, logic, networks and proofs: the math behind computing, cryptography and optimization.

## The basic idea

How many ways can 4 distinct items be ordered? 24, which is 4 factorial.

How many ways can you choose 2 items from 5? 10.

What does the pigeonhole principle say? If more items than boxes, some box holds at least two.

Why use inclusion-exclusion when counting a union? Adding sets double counts overlaps, so you subtract them.

How does mathematical induction work? Prove a base case, then show that if it holds for n it holds for n plus 1.

What is a graph in discrete math? A set of vertices joined by edges.

When does an Euler circuit exist in a connected graph? When every vertex has even degree.

How does a Hamiltonian path differ from an Euler path? It visits each vertex exactly once.

## How it works

Permutations: Order matters in permutations.

Combinations: Order does not matter, so divide by repeated arrangements.

Pigeonhole principle: Guarantees but does not find which.

Inclusion-exclusion: Alternates adding and subtracting.

Induction: Like a row of falling dominoes.

Graph: Models networks.

Euler path: Euler solved the Konigsberg bridges.

Hamiltonian path: No simple test exists.

## Watch out for

Permutations: Grows extremely quickly.

Combinations: Confusing with permutations overcounts.

Pigeonhole principle: Counterintuitive results, like shared birthdays.

Inclusion-exclusion: Gets messy with many sets.

Induction: Failing the step breaks the chain.

Graph: Directed graphs add direction.

Euler path: Visits edges once, not vertices.

Hamiltonian path: Finding one is computationally hard.

## Questions

Type: short
Q: How many ways can 4 distinct items be ordered?
A: 24, which is 4 factorial.
Choices: It is reflexive, symmetric and transitive. ; One in 36.
Why: Order matters in permutations. Grows extremely quickly.

Type: short
Q: How many ways can you choose 2 items from 5?
A: 10.
Choices: One in 36. ; When every vertex has even degree.
Why: Order does not matter, so divide by repeated arrangements. Confusing with permutations overcounts.

Type: recall
Q: What does the pigeonhole principle say?
A: If more items than boxes, some box holds at least two.
Choices: Prove a base case, then show that if it holds for n it holds for n plus 1. ; A rule defining each term from earlier ones.
Why: Guarantees but does not find which. Counterintuitive results, like shared birthdays.

Type: recall
Q: Why use inclusion-exclusion when counting a union?
A: Adding sets double counts overlaps, so you subtract them.
Choices: Any planar map can be colored with four colors so neighbors differ. ; Small changes give very different outputs and it is hard to reverse.
Why: Alternates adding and subtracting. Gets messy with many sets.

Type: recall
Q: How does mathematical induction work?
A: Prove a base case, then show that if it holds for n it holds for n plus 1.
Choices: If more items than boxes, some box holds at least two. ; Small changes give very different outputs and it is hard to reverse.
Why: Like a row of falling dominoes. Failing the step breaks the chain.

Type: recall
Q: What is a graph in discrete math?
A: A set of vertices joined by edges.
Choices: Adding sets double counts overlaps, so you subtract them. ; Prove a base case, then show that if it holds for n it holds for n plus 1.
Why: Models networks. Directed graphs add direction.

Type: short
Q: When does an Euler circuit exist in a connected graph?
A: When every vertex has even degree.
Choices: It visits each vertex exactly once. ; One in 36.
Why: Euler solved the Konigsberg bridges. Visits edges once, not vertices.

Type: short
Q: How does a Hamiltonian path differ from an Euler path?
A: It visits each vertex exactly once.
Choices: One in 36. ; 10.
Why: No simple test exists. Finding one is computationally hard.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Permutations, Combinations, Pigeonhole principle, Inclusion-exclusion).
Model: How many ways can 4 distinct items be ordered? 24, which is 4 factorial. How many ways can you choose 2 items from 5? 10. What does the pigeonhole principle say? If more items than boxes, some box holds at least two.

Type: explain
Q: Compare Permutations and Combinations. What is each one, and what is the key difference between them?
Model: How many ways can 4 distinct items be ordered? 24, which is 4 factorial. How many ways can you choose 2 items from 5? 10.

Type: explain
Q: Compare Pigeonhole principle and Inclusion-exclusion. What is each one, and what is the key difference between them?
Model: What does the pigeonhole principle say? If more items than boxes, some box holds at least two. Why use inclusion-exclusion when counting a union? Adding sets double counts overlaps, so you subtract them.
