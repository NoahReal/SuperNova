---
id: number-sequences-1
title: Number sequences, from doubling to Fibonacci
unit: number-sequences
visuals: photo:Square | links
photo_from: logic-iq-training/number-sequences-1
sources: Fibonacci sequence, Wikipedia => https://en.wikipedia.org/wiki/Fibonacci_sequence ;; Liber Abaci, Wikipedia => https://en.wikipedia.org/wiki/Liber_Abaci ;; Triangular number, Wikipedia => https://en.wikipedia.org/wiki/Triangular_number ;; Pronic number, Wikipedia => https://en.wikipedia.org/wiki/Pronic_number
---

## Why it matters

In this lesson: doubling and dividing, adding a constant, squares, the Fibonacci sequence, growing gaps and triangular numbers, and primes.

"What comes next?" questions appear on aptitude tests, job assessments and puzzle apps. They reward a calm, systematic method more than flashes of genius, and the patterns behind them show up in nature, finance and computing.

## The basic idea

Most number sequences follow one of a few rules, and you find the rule by looking at how each term relates to the one before.

Start with the **gaps** (differences). In 3, 6, 9, 12, the gap is always 3, so the next term is 15. If the gaps aren't constant, try **ratios**. In 2, 4, 8, 16, each term doubles, so 32 comes next. In 81, 27, 9, 3, each term is divided by three, so the next is 1.

If neither works, look at the gaps themselves. In 1, 3, 6, 10, 15, the gaps are 2, 3, 4, 5, so the next gap is 6, giving 21. These are **triangular numbers**: the number of dots in a triangle with 1, 2, 3 and more rows. In 2, 6, 12, 20, 30, the gaps are 4, 6, 8, 10, so the next is 30 + 12 = 42. Each term is n times (n + 1): 1 × 2, 2 × 3, 3 × 4 and so on.

Some sequences are famous on their own. **Squares**: 1, 4, 9, 16, 25, then 36, which is 6 × 6. **Primes**, numbers with exactly two divisors: 2, 3, 5, 7, 11, 13, then 17. 15 is tempting but divisible by 3 and 5.

## How it works

Example: In his book *Liber Abaci* (1202), the Italian mathematician Leonardo of Pisa, later called Fibonacci, posed a puzzle. A pair of rabbits produces a new pair every month, starting in their second month. How many pairs will there be after a year? Each month's count is the sum of the previous two, because every pair alive last month is still there and every pair alive two months ago has just bred: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377. So after 8 comes 5 + 8 = 13. The rabbits are unrealistic, but the sequence turns up in the spirals of sunflower seeds and pine cones, and the ratio of neighbouring terms approaches about 1.618, the golden ratio.

## Watch out for

Don't jump to the first pattern that fits two terms. In 1, 4, 9, 16, 25, the last gap is 9, and adding 9 again gives 34, which is wrong. The gaps are 3, 5, 7, 9, growing by 2, so the next gap is 11 and the answer is 36. Always check your rule against every term, not just the last two.

## Questions

Type: short
Q: What comes next: 2, 4, 8, 16, ?
A: 32
Choices: 24 ; 20 ; 30
Why: Each term doubles: 16 × 2 = 32.

Type: short
Q: What comes next: 1, 1, 2, 3, 5, 8, ?
A: 13
Choices: 11 ; 12 ; 16
Why: Each term is the sum of the previous two: 5 + 8 = 13.

Type: short
Q: What comes next: 1, 3, 6, 10, 15, ?
A: 21
Choices: 20 ; 18 ; 25
Why: The gaps grow by one each time (2, 3, 4, 5), so add 6.

Type: short
Q: What comes next: 2, 6, 12, 20, 30, ?
A: 42
Choices: 40 ; 36 ; 44
Why: The gaps are 4, 6, 8, 10, so the next gap is 12.

Type: short
Q: What comes next: 2, 3, 5, 7, 11, 13, ?
A: 17
Choices: 15 ; 19 ; 16
Why: These are the primes; 15 is divisible by 3 and 5, so the next prime is 17.

Type: short
Q: In which book did Fibonacci pose his rabbit puzzle in 1202?
A: Liber Abaci
Choices: Elements ; Principia ; Almagest
Why: Liber Abaci also helped bring Hindu-Arabic numerals to Europe.

Type: explain
Q: In 1, 4, 9, 16, 25, why is the next term 36 and not 34?
Model: The gaps are 3, 5, 7 and 9, increasing by 2 each time, so the next gap is 11 and 25 + 11 = 36. You can also see that the terms are the squares 1², 2², 3², 4², 5², so the next is 6², which is 36. Adding 9 again ignores how the gaps themselves are changing.
Why: Checking the pattern of the gaps, not just the last gap, prevents this mistake.
