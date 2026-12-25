---
id: number-sequences-2
title: Harder sequences, from cubes to factorials
unit: number-sequences
visuals: photo:Cube | links
builds_on: number-sequences-1
photo_from: logic-iq-training/number-sequences-2
sources: Tower of Hanoi, Wikipedia => https://en.wikipedia.org/wiki/Tower_of_Hanoi ;; Factorial, Wikipedia => https://en.wikipedia.org/wiki/Factorial ;; Generalizations of Fibonacci numbers, Wikipedia => https://en.wikipedia.org/wiki/Generalizations_of_Fibonacci_numbers ;; Cube (algebra), Wikipedia => https://en.wikipedia.org/wiki/Cube_(algebra)
---

## Why it matters

In this lesson: increasing gaps and powers-of-two gaps, double plus one and double minus one, cubes, interleaved sequences, the Tribonacci sequence and factorials.

Once the easy patterns are covered, test writers combine two operations or hide two sequences in one. Learning a handful of these "second-level" patterns turns the hardest-looking items into routine ones.

## The basic idea

When neither a constant gap nor a constant ratio works, try these, in roughly this order.

**Look at the gaps' pattern.** In 1, 2, 4, 7, 11, 16, the gaps are 1, 2, 3, 4, 5, so the next is 16 + 6 = 22. In 3, 5, 9, 17, 33, the gaps are 2, 4, 8, 16, doubling, so the next is 33 + 32 = 65.

**Try "multiply, then add".** In 2, 5, 11, 23, each term is double the last plus 1: 23 × 2 + 1 = 47. In 6, 11, 21, 41, 81, each is double minus 1: 81 × 2 − 1 = 161. A quick test: if the ratio is close to 2 but not exact, suspect this pattern.

**Recognize famous sequences.** Cubes: 1, 8, 27, 64, then 125, which is 5 × 5 × 5. **Factorials** multiply by the next whole number each time: 1, 2, 6, 24, 120, then 120 × 6 = 720. The **Tribonacci** sequence adds the previous three terms: in 0, 1, 1, 2, 4, 7, 13, the next is 4 + 7 + 13 = 24.

**Split the sequence.** In 1, 10, 2, 20, 3, 30, the odd positions read 1, 2, 3 and the even positions read 10, 20, 30. These are **interleaved** sequences, and the next term, in position 7, belongs to the first: 4.

## How it works

Example: In 1883, French mathematician Édouard Lucas sold a puzzle called the Tower of Hanoi: discs of different sizes stacked on one of three pegs, to be moved to another peg one at a time, never putting a larger disc on a smaller one. The fewest moves for 1, 2, 3, 4 and 5 discs are 1, 3, 7, 15 and 31: a double-plus-one sequence. That's because to move n discs, you move the top n − 1 out of the way, move the biggest disc, then move the n − 1 back on top: twice the previous count plus one. The formula is 2 to the power n, minus 1. Lucas's legend claimed priests were moving 64 golden discs. That would take 2^64 − 1, about 18 quintillion moves; at one move per second, roughly 585 billion years.

## Watch out for

Factorials start like doubling: 1, 2, 6 might tempt you to think "times 2, then times 3", and that's actually right. The multiplier grows by one each step. Don't stop at "doubling" after seeing 1, 2; check the third term.

## Questions

Type: short
Q: What comes next: 1, 2, 4, 7, 11, 16, ?
A: 22
Choices: 32 ; 21 ; 20
Why: The gaps are 1, 2, 3, 4, 5, so add 6.

Type: short
Q: What comes next: 2, 5, 11, 23, ?
A: 47
Choices: 46 ; 35 ; 44
Why: Each term is double the previous plus 1: 23 × 2 + 1 = 47.

Type: short
Q: What comes next: 1, 8, 27, 64, ?
A: 125
Choices: 81 ; 100 ; 128
Why: These are cubes: 5 × 5 × 5 = 125.

Type: short
Q: What comes next: 1, 10, 2, 20, 3, 30, ?
A: 4
Choices: 40 ; 31 ; 5
Why: Two sequences alternate; position 7 continues 1, 2, 3.

Type: short
Q: What comes next: 1, 2, 6, 24, 120, ?
A: 720
Choices: 240 ; 600 ; 144
Why: These are factorials: 120 × 6 = 720.

Type: short
Q: What is the fewest number of moves to solve the Tower of Hanoi with 6 discs?
A: 63
Choices: 62 ; 64 ; 36
Why: The rule is 2 to the power n minus 1, and 2⁶ − 1 = 63.

Type: explain
Q: Why does the Tower of Hanoi's move count follow the rule "double the previous count, plus one"?
Model: To move a stack of n discs, you first move the top n − 1 discs to the spare peg, then move the largest disc, then move the n − 1 discs back on top of it. That takes the n − 1 count twice, plus one move for the big disc. Starting from 1 move for one disc gives 1, 3, 7, 15, 31.
Why: Seeing the reason behind a pattern makes it easier to recognize elsewhere.
