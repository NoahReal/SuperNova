---
id: number-sequences-2
title: Growing gaps, cubes and factorials
unit: number-sequences
visuals: photo:Cube | links
builds_on: number-sequences-1
sources: Generalizations of Fibonacci numbers, Wikipedia => https://en.wikipedia.org/wiki/Generalizations_of_Fibonacci_numbers ;; Factorial, Wikipedia => https://en.wikipedia.org/wiki/Factorial_number ;; Sequence, Wikipedia => https://en.wikipedia.org/wiki/Sequence
---

## Why it matters

In this lesson: increasing gaps, double plus one, cubes, interleaved sequences, Tribonacci and factorials.

Harder sequence puzzles combine two simple moves, like "double, then add one", or hide two sequences inside one. Test writers use these because they separate people who check systematically from people who guess. Once you know the handful of combined rules, most hard puzzles turn into easy ones.

## The basic idea

When neither the gaps nor the ratios are constant, look for a rule built from two steps or a rule that uses more than one earlier term.

Two-step rules multiply and then add. In 2, 5, 11, 23 each term is twice the one before plus one, so the next is 23 x 2 + 1 = 47. In 6, 11, 21, 41, 81 each term is twice the one before minus one, so the next is 161.

Growing-gap rules hide the pattern in the differences. In 1, 2, 4, 7, 11, 16 the gaps are 1, 2, 3, 4, 5, so the next is 22. In 3, 5, 9, 17, 33 the gaps are 2, 4, 8, 16, a doubling sequence, so the next gap is 32 and the answer is 65.

Named families still matter. The cubes are 1, 8, 27, 64, 125. The factorials multiply by the next whole number: 1, 2, 6, 24, 120, 720, where 5! means 5 x 4 x 3 x 2 x 1 = 120.

## How it works

Interleaved sequences alternate between two separate lists. In 1, 10, 2, 20, 3, 30 the odd positions count 1, 2, 3 and the even positions count 10, 20, 30. The seventh term belongs to the first list, so it is 4. A clue that you face an interleaved sequence is a series that jumps up and down.

Tribonacci works like Fibonacci but adds the last three terms instead of two. Starting 0, 1, 1, you get 2, 4, 7, 13, 24.

Example: Solve 1, 2, 6, 24, 120. The gaps are 1, 4, 18 and 96, which show no pattern. Try ratios: 2 / 1 = 2, 6 / 2 = 3, 24 / 6 = 4, 120 / 24 = 5. The multiplier grows by one each time, so the next is 120 x 6 = 720. These are the factorials 1! to 6!, which grow so fast that 10! is already 3,628,800.

## Watch out for

Treating an alternating list as one sequence. If the gaps swing wildly up and down (+9, -8, +18, -17), stop working with the whole list and split it into the odd and even positions. Also note which list the missing term belongs to: count the positions before you answer.

## Questions

Type: short
Q: What comes next: 1, 2, 4, 7, 11, 16, ?
A: 22
Choices: 21 ; 32 ; 23
Why: The gaps grow 1, 2, 3, 4, 5, so the next gap is 6.

Type: short
Q: What comes next: 2, 5, 11, 23, ?
A: 47
Choices: 46 ; 35 ; 45
Why: Each term is double the previous plus one: 23 x 2 + 1 = 47.

Type: short
Q: What comes next in the cubes 1, 8, 27, 64, ?
A: 125
Choices: 100 ; 81 ; 128
Why: These are 1, 2, 3 and 4 cubed, so the next is 5 x 5 x 5 = 125.

Type: short
Q: What comes next: 3, 5, 9, 17, 33, ?
A: 65
Choices: 49 ; 66 ; 64
Why: The gaps are 2, 4, 8, 16, so the next gap is 32 and 33 + 32 = 65.

Type: short
Q: What comes next: 1, 10, 2, 20, 3, 30, ?
A: 4
Choices: 40 ; 31 ; 33
Why: Two lists alternate, and the seventh term continues 1, 2, 3.

Type: short
Q: What comes next in the Tribonacci sequence 0, 1, 1, 2, 4, 7, 13, ?
A: 24
Choices: 20 ; 21 ; 26
Why: Each term adds the three before it: 4 + 7 + 13 = 24.

Type: short
Q: What comes next: 6, 11, 21, 41, 81, ?
A: 161
Choices: 162 ; 121 ; 160
Why: Each term is double the previous minus one: 81 x 2 - 1 = 161.

Type: short
Q: What comes next: 1, 2, 6, 24, 120, ?
A: 720
Choices: 240 ; 600 ; 144
Why: The multiplier grows by one each step, so 120 x 6 = 720, which is 6 factorial.
