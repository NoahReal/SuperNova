---
id: extra-depth-ii-2
title: Factorials, repeated letters, Pascal's triangle and stars and bars
unit: extra-depth-ii
visuals: photo:Star | links
builds_on: extra-depth-ii-1
sources: Stars and bars (combinatorics), Wikipedia => https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics) ;; Stars and bars, Art of Problem Solving => https://artofproblemsolving.com/wiki/index.php/Stars_and_bars ;; stars and bars, Brilliant => https://brilliant.org/wiki/stars-and-bars/
---

## Why it matters

In this lesson: factorials, permutations with repeats, combinations, the binomial theorem, Pascal's triangle, stars and bars, recurrences and Fibonacci.

These are the tools for messier counting: words with repeated letters, sharing out identical items, and sequences built step by step. They appear in probability, chemistry (arranging identical atoms), computer science (counting data structures) and any problem where "how many ways" is not a simple product.

## The basic idea

Start from the **factorial**: n! = n × (n − 1) × ... × 1 counts the orders of n distinct items, so 5! = 120. When some items are identical, swapping them changes nothing, so divide by the factorial of each group's size. The word LEVEL has 5 letters with two Ls and two Es: 5! ÷ (2! × 2!) = 30 arrangements.

**Combinations** C(n, k) = n! ÷ (k!(n − k)!) count selections. They are also the coefficients in the **binomial theorem**: (a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ. So (a + b)³ = a³ + 3a²b + 3ab² + b³. **Pascal's triangle** lists these numbers row by row, each the sum of the two above it, because C(n, k) = C(n − 1, k − 1) + C(n − 1, k).

**Stars and bars** counts ways to split n identical items into k groups: line up n stars and k − 1 bars, then choose where the bars go, giving C(n + k − 1, k − 1). A **recurrence** defines each term from earlier ones; the **Fibonacci** rule is Fₙ = Fₙ₋₁ + Fₙ₋₂, giving 1, 1, 2, 3, 5, 8, 13, 21.

## How it works

Example: How many distinct ways can you arrange the letters of MISSISSIPPI? It has 11 letters: one M, four Is, four Ss and two Ps. If all were different there would be 11! = 39,916,800 orders. Divide out the swaps of identical letters: 11! ÷ (1! × 4! × 4! × 2!) = 39,916,800 ÷ 1,152 = 34,650. For a stars and bars example, suppose a coach hands out 10 identical pucks to 4 players, and a player may get none. Represent it as 10 stars and 3 bars in a row of 13 symbols; choosing the bar positions gives C(13, 3) = 286 ways. If every player must get at least one puck, hand out one each first, leaving 6 pucks for 4 players: C(9, 3) = 84.

## Watch out for

Stars and bars is for identical items going into distinct groups. If the items are different (10 different prizes to 4 people), each item independently picks a person, giving 4¹⁰ = 1,048,576 ways, not 286. Check whether the items can be told apart before choosing a formula.

## Questions

Type: short
Q: What is 6!?
A: 720
Choices: 120 ; 36 ; 5,040
Why: 6 × 5 × 4 × 3 × 2 × 1 = 720.

Type: short
Q: How many distinct arrangements of the letters in LEVEL are there?
A: 30
Choices: 120 ; 60 ; 20
Why: 5! ÷ (2! × 2!) = 120 ÷ 4 = 30.

Type: short
Q: How many distinct arrangements of MISSISSIPPI are there?
A: 34,650
Also: 34650
Choices: 39,916,800 ; 69,300 ; 11,880
Why: 11! ÷ (4! × 4! × 2!) = 34,650.

Type: short
Q: What is the coefficient of a²b in the expansion of (a + b)³?
A: 3
Choices: 1 ; 2 ; 6
Why: It is C(3, 1) = 3, from row 3 of Pascal's triangle: 1, 3, 3, 1.

Type: short
Q: Which row of Pascal's triangle comes after 1, 4, 6, 4, 1?
A: 1, 5, 10, 10, 5, 1
Choices: 1, 5, 6, 6, 5, 1 ; 1, 4, 10, 10, 4, 1 ; 1, 6, 15, 15, 6, 1
Why: Each entry is the sum of the two above: 1+4, 4+6, 6+4, 4+1.

Type: short
Q: In how many ways can 10 identical pucks go to 4 players if some may get none?
A: 286
Choices: 84 ; 210 ; 1,048,576
Why: Stars and bars: C(10 + 4 − 1, 3) = C(13, 3) = 286.

Type: short
Q: What is the next term after 8, 13, 21 in the Fibonacci sequence?
A: 34
Choices: 29 ; 42 ; 35
Why: Each term is the sum of the previous two: 13 + 21 = 34.

Type: explain
Q: Why does dividing by 4! × 4! × 2! give the right count for MISSISSIPPI?
Model: The 11! count treats every letter as different, so it counts each real arrangement many times over. Within any arrangement, the four Is can be swapped in 4! ways, the four Ss in 4! ways and the two Ps in 2! ways without changing the word. Dividing by 4! × 4! × 2! = 1,152 removes exactly those duplicates.
Why: Permutations with repeats divide out swaps of identical items.
