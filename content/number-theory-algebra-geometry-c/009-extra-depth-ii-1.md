---
id: extra-depth-ii-1
title: Primes, composites, factorization, gcd and lcm, and divisibility tricks
unit: extra-depth-ii
visuals: photo:Prime number | links
sources: Composite number, Wikipedia => https://en.wikipedia.org/wiki/Composite_number ;; Least common multiple, Wikipedia => https://en.wikipedia.org/wiki/Least_common_multiple ;; Divisibility rule, Wikipedia => https://en.wikipedia.org/wiki/Divisibility_rule ;; Fundamental theorem of arithmetic, Wikipedia => https://en.wikipedia.org/wiki/Fundamental_theorem_of_arithmetic
---

## Why it matters

In this lesson: primes, composites, the fundamental theorem of arithmetic, gcd, lcm, the Euclidean algorithm, and divisibility by 3 and 9.

If one thing happens every few days and another on a different schedule, the lcm tells you when they'll next line up. And by adding up a number's digits, you can check divisibility in seconds without a calculator.

## The basic idea

A **prime** has exactly two factors, 1 and itself. A **composite** number has more than two: 9 = 3 x 3 is composite. 2 is the only even prime, and 1 is neither prime nor composite.

The **fundamental theorem of arithmetic**: every whole number above 1 has exactly one prime factorization, apart from order.

The **gcd** (greatest common divisor) is the largest number dividing both. The **lcm** (least common multiple) is the smallest number both divide into: lcm(4, 6) = 12. You can find either from prime factors, or find the gcd with the **Euclidean algorithm**, where the last nonzero remainder is the gcd. A handy link: gcd(a, b) x lcm(a, b) = a x b. Check with 4 and 6: 2 x 12 = 24 = 4 x 6.

A number is **divisible by 3** when its digits add to a multiple of 3, and **divisible by 9** when its digits add to a multiple of 9.

## How it works

The digit tests work because 10 leaves remainder 1 when divided by 3 or 9. So 100, 1,000 and every power of 10 also leave remainder 1, and a number leaves the same remainder as the sum of its digits.

Example: Is 4,527 divisible by 9? Its digits sum to 4 + 5 + 2 + 7 = 18, a multiple of 9, so yes: 4,527 / 9 = 503. For the lcm, suppose one bus leaves a terminal every 12 minutes and another every 18 minutes, both at 8:00. 12 = 2² x 3 and 18 = 2 x 3², so the lcm takes the highest power of each prime: 2² x 3² = 36. They leave together again at 8:36.

## Watch out for

The tests for 3 and 9 use the sum of all the digits, not the last digit. Checking the last digit works for 2, 5 and 10, because those depend only on the ones place. 4,527 ends in 7, but that says nothing about divisibility by 3 or 9.

## Questions

Type: short
Q: Is 51 prime or composite?
A: Composite
Choices: Prime ; Neither ; Both
Why: 51 = 3 x 17; its digits sum to 6, a multiple of 3.

Type: short
Q: What is lcm(4, 6)?
A: 12
Choices: 2 ; 24 ; 10
Why: 12 is the smallest number both 4 and 6 divide into.

Type: short
Q: gcd(8, 12) is 4. What is lcm(8, 12)?
A: 24
Choices: 96 ; 48 ; 4
Why: gcd x lcm = a x b, so lcm = 96 / 4 = 24.

Type: short
Q: Is 7,452 divisible by 9?
A: Yes
Choices: No ; Only by 3 ; Cannot tell without dividing
Why: 7 + 4 + 5 + 2 = 18, a multiple of 9.

Type: short
Q: Buses leave every 12 and 18 minutes, both at 8:00. When do they next leave together?
A: 8:36
Also: after 36 minutes
Choices: 8:30 ; 8:54 ; 9:12
Why: lcm(12, 18) = 2² x 3² = 36.

Type: short
Q: In the Euclidean algorithm, which number is the gcd?
A: The last nonzero remainder
Also: last non-zero remainder
Choices: The first quotient ; The sum of the remainders ; The final zero
Why: For 18 and 12: 18 = 1 x 12 + 6, 12 = 2 x 6 + 0, so the gcd is 6.

Type: explain
Q: Why does the digit-sum test for divisibility by 9 work?
Model: Every power of 10 is one more than a multiple of 9: 10 = 9 + 1, 100 = 99 + 1, and so on. So a number like 4,527 equals 4 x 1,000 + 5 x 100 + 2 x 10 + 7, which leaves the same remainder mod 9 as 4 + 5 + 2 + 7. If the digit sum is a multiple of 9, so is the number.
Why: Powers of 10 all leave remainder 1 when divided by 9.
