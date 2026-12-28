---
id: deep-dive-more-discrete-1
title: Counting tools, induction and Euler vs Hamiltonian paths
unit: deep-dive-more-discrete
visuals: photo:Permutation | links
sources: Pigeonhole principle, Wikipedia => https://en.wikipedia.org/wiki/Pigeonhole_principle ;; The World's Simplest Theorem Shows That 8,000 People Globally Have the Same Number of Hairs on Their Head, Scientific American => https://www.scientificamerican.com/article/the-worlds-simplest-theorem-shows-that-8-000-people-globally-have-the-same-number-of-hairs-on-their-head/ ;; Seven Bridges of Königsberg, Wikipedia => https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg
---

## Why it matters

In this lesson: permutations, combinations, the pigeonhole principle, inclusion-exclusion, induction, graphs, Euler paths and Hamiltonian paths.

These tools let you answer "how many?" and "is it possible?" without listing every case. That matters because the cases grow explosively: 20 items can be ordered in more than 2 quintillion ways, far too many for any computer to check one at a time.

## The basic idea

Each tool replaces brute-force listing with a rule.

**Permutations** count ordered arrangements: 4 items can be ordered in 4! = 24 ways. **Combinations** count selections with order ignored: choosing 2 from 5 gives C(5, 2) = 10, because each pair was counted twice as an ordered pair (20 ÷ 2). The **pigeonhole principle** says n + 1 items in n boxes forces a box with two; it proves something exists without telling you where. **Inclusion-exclusion** counts a union by adding sets, subtracting pairwise overlaps, adding back triple overlaps, and so on.

**Induction** proves a statement for every whole number: a base case, then a step showing each case implies the next. A **graph** is vertices joined by edges. An **Euler path** uses every edge once and has a simple test: zero or two vertices of odd degree. A **Hamiltonian path** visits every vertex once and has no known quick test.

## How it works

Inclusion-exclusion and the pigeonhole principle both turn a hard count into simple arithmetic.

Example: How many whole numbers from 1 to 100 are divisible by 3 or by 5? Multiples of 3: 100 ÷ 3 rounded down is 33. Multiples of 5: 20. But multiples of 15 were counted in both lists: 100 ÷ 15 rounded down is 6. So the answer is 33 + 20 − 6 = 47. A pigeonhole example works on a much larger scale. A human head has at most about 1 million hairs, and London has around 9 million people. With more people than possible hair counts, at least two Londoners must have exactly the same number of hairs, and in fact many must share, even though no one could ever find them.

## Watch out for

The pigeonhole principle guarantees a collision exists, but it does not say which box or which pair. Likewise, inclusion-exclusion fails if you forget an overlap. With three sets the formula is |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|; leaving off the last term undercounts.

## Questions

Type: short
Q: How many ways can 4 distinct items be ordered?
A: 24
Choices: 16 ; 12 ; 256
Why: 4! = 4 × 3 × 2 × 1 = 24.

Type: short
Q: There are 20 ordered pairs you can pick from 5 people. Why does C(5, 2) equal 10, not 20?
A: Each pair is counted twice in the ordered count
Also: order is ignored ; divide by 2
Choices: Two people are always excluded ; Pairs with the same person are removed ; Only adjacent people count
Why: AB and BA are the same pair, so divide 20 by 2! = 2.

Type: short
Q: How many numbers from 1 to 100 are divisible by 3 or by 5?
A: 47
Choices: 53 ; 41 ; 33
Why: 33 + 20 − 6 = 47, subtracting the multiples of 15 counted twice.

Type: short
Q: What does the pigeonhole principle guarantee about two Londoners' hair counts?
A: At least two people have the same number of hairs
Choices: Everyone has a different number ; Exactly two people match ; Most people have about 1 million hairs
Why: There are more people than possible hair counts, so some must share.

Type: short
Q: Which part of an induction proof shows that case n implies case n + 1?
A: The inductive step
Also: inductive step
Choices: The base case ; The contradiction ; The conclusion
Why: The step links each domino to the next.

Type: short
Q: A connected graph has exactly two vertices of odd degree. What must it have?
A: An Euler path
Also: Euler path starting and ending at the odd vertices
Choices: An Euler circuit ; A Hamiltonian cycle ; No path at all
Why: An Euler path starts at one odd vertex and ends at the other.

Type: short
Q: Which kind of path has no known quick test for whether it exists?
A: A Hamiltonian path
Also: Hamiltonian
Choices: An Euler path ; An Euler circuit ; A shortest path
Why: Euler paths have a degree test; Hamiltonian paths do not.

Type: explain
Q: Why can the pigeonhole principle prove two Londoners have the same number of hairs without anyone counting a single head?
Model: The number of possible hair counts is limited to about a million, but London has about 9 million people. If every person had a different count, you would need more distinct counts than exist. So at least two people must share a count, even though the argument cannot say who.
Why: Pigeonhole arguments prove existence from counting alone.
