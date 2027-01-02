---
id: concepts-that-unlock-eve-4
title: Golden ratio, variables, probability and binary
unit: concepts-that-unlock-eve
visuals: photo:Golden ratio | links
builds_on: concepts-that-unlock-eve-3
sources: Golden ratio, Wikipedia => https://en.wikipedia.org/wiki/Golden_ratio ;; Independence (probability theory), Wikipedia => https://en.wikipedia.org/wiki/Independence_(probability_theory) ;; Gambler's fallacy, Wikipedia => https://en.wikipedia.org/wiki/Gambler%27s_fallacy ;; Binary number, Wikipedia => https://en.wikipedia.org/wiki/Binary_number
---

## Why it matters

In this lesson: the Fibonacci sequence and the golden ratio, algebra and variables, the probability of independent events, and binary numbers.

Every digital device counts in binary, and every spreadsheet runs on variables. Lotteries and weather forecasts are about probability, and people lose money when they get that one wrong.

## The basic idea

A few simple rules, such as adding the last two numbers, letting a letter stand for any number, multiplying chances or counting in twos, unlock surprisingly large areas of maths.

The **Fibonacci sequence** (1, 1, 2, 3, 5, 8, 13, 21, ...) adds the two previous numbers each time. The ratio of neighbours approaches the **golden ratio**, φ = (1 + √5) ÷ 2 ≈ 1.618. Sunflower seeds and pine cone scales often grow in spirals whose counts are Fibonacci numbers, such as 34 and 55.

**Algebra** uses **variables**, letters that stand for numbers, so one rule covers every case. The rule "cost = 2.50 + 0.30 × km" prices every taxi trip at once; set it equal to a fare and you can solve for the distance.

Two events are **independent** if one doesn't affect the other, like two coin flips. The chance both happen is the product of their chances: P(A and B) = P(A) × P(B).

**Binary** counts in base 2, using only 0 and 1. Each place is worth double the one to its right: 1, 2, 4, 8, 16, and so on. So 1011 in binary is 8 + 0 + 2 + 1 = 11. Computers use binary because a circuit switch is either off or on.

## How it works

Multiplying probabilities makes "all of them" unlikely quickly, and "at least one" is easiest to find by working out the chance of none.

Example: What is the chance of rolling at least one six in four rolls of a fair die? The chance of not rolling a six on one roll is 5/6. The rolls are independent, so the chance of no six in four rolls is (5/6)⁴ = 625 ÷ 1,296 ≈ 0.482. The chance of at least one six is 1 − 0.482 = 0.518, or about 52%, a little better than even. In the 1600s gamblers bet on exactly this, and Blaise Pascal and Pierre de Fermat worked out the mathematics. By contrast, the chance of four sixes in a row is (1/6)⁴ = 1 ÷ 1,296, less than 0.1%.

## Watch out for

Independent events have no memory. After five heads in a row, the chance of heads on the next fair flip is still exactly 1/2. Believing a result is "due" is called the gambler's fallacy. The chance of six heads in a row, worked out before you start, is (1/2)⁶ = 1/64, but once five have happened, only the last flip is left to decide.

## Questions

Type: short
Q: What is the golden ratio, to three decimal places?
A: 1.618
Also: about 1.618 ; phi
Choices: 3.142 ; 2.718 ; 1.414
Why: φ = (1 + √5) ÷ 2 ≈ 1.618; the other choices are π, e and √2.

Type: short
Q: A taxi charges $2.50 plus $0.30 per km. How far did you go if the fare was $8.50?
A: 20 km
Also: 20
Choices: 28 km ; 10 km ; 36 km
Why: 2.50 + 0.30x = 8.50, so 0.30x = 6.00 and x = 20.

Type: short
Q: What is the chance of flipping three heads in a row with a fair coin?
A: 1/8
Also: 0.125 ; 12.5% ; one in eight
Choices: 1/3 ; 1/6 ; 1/2
Why: The flips are independent: 1/2 × 1/2 × 1/2 = 1/8.

Type: short
Q: About what is the chance of rolling at least one six in four rolls of a fair die?
A: About 52%
Also: 52% ; 0.518 ; about 0.52
Choices: About 67% ; About 17% ; About 100%
Why: 1 − (5/6)⁴ ≈ 1 − 0.482 = 0.518.

Type: short
Q: A fair coin has landed heads five times in a row. What is the chance the next flip is heads?
A: 1/2
Also: 50% ; 0.5 ; one half
Choices: 1/64 ; 1/32 ; Less than 1/2, since tails is due
Why: Each flip is independent; the coin has no memory.

Type: short
Q: What is the binary number 1101 in decimal?
A: 13
Choices: 11 ; 1,101 ; 9
Why: 8 + 4 + 0 + 1 = 13.

Type: order
Q: Put these Fibonacci numbers in the order they appear in the sequence.
Items: 5 ; 8 ; 13 ; 21 ; 34
Why: Each number is the sum of the two before it: 5 + 8 = 13, 8 + 13 = 21, 13 + 21 = 34.

Type: explain
Q: Why is it easier to find the chance of "at least one six in four rolls" by first finding the chance of "no sixes"?
Model: "At least one" covers many cases (one six, two sixes and so on), but "none" is a single case you can find by multiplying 5/6 four times. Since the two outcomes together cover everything, the answer is 1 minus the chance of none.
Why: Using the complement turns many cases into one simple multiplication.
