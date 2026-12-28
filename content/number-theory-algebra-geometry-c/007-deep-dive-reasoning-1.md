---
id: deep-dive-reasoning-1
title: Reasoning with numbers: primes, factorization, gcd, remainders and quadratics
unit: deep-dive-reasoning
visuals: cmap:Prime numbers ; Fundamental theorem ; GCD ; Modular arithmetic ; Quadratic formula | links
sources: Prime number, Wikipedia => https://en.wikipedia.org/wiki/Prime_number ;; Greatest common divisor, Wikipedia => https://en.wikipedia.org/wiki/Greatest_common_divisor ;; Modular arithmetic, Wikipedia => https://en.wikipedia.org/wiki/Modular_arithmetic ;; Quadratic formula, Wikipedia => https://en.wikipedia.org/wiki/Quadratic_formula
---

## Why it matters

In this lesson: prime numbers, the fundamental theorem of arithmetic, the gcd, modular arithmetic and the quadratic formula.

These tools solve practical problems: simplifying fractions, finding what day of the week a date falls on, and solving equations that model motion and profit. Each one also has a common slip that costs marks on tests.

## The basic idea

A **prime number** is a whole number greater than 1 with exactly two divisors, 1 and itself. 1 is not prime, because it has only one divisor.

The **fundamental theorem of arithmetic**: every whole number greater than 1 factors into primes in exactly one way, apart from order. 2 x 3 x 5 and 5 x 3 x 2 count as the same factorization of 30.

The **greatest common divisor** (gcd) is found efficiently with the **Euclidean algorithm**: divide, keep the remainder, repeat until the remainder is zero. Listing all factors works for small numbers but becomes hopeless for large ones.

**Modular arithmetic** works with remainders. 17 mod 5 equals 2, the remainder when 17 is divided by 5, not the quotient 3.

The **quadratic formula** solves ax² + bx + c = 0: x = (-b ± √(b² - 4ac)) / 2a. The ± gives the two solutions.

## How it works

The gcd simplifies fractions in one step: divide top and bottom by it.

Example: Simplify 84/126. Euclid: 126 = 1 x 84 + 42, then 84 = 2 x 42 + 0, so gcd = 42. Dividing, 84/126 = 2/3. Modular arithmetic finds weekdays: December 27, 2026 is a Sunday. What day is 100 days later? A week is 7 days and 100 mod 7 = 2, so it is two days after Sunday, a Tuesday.

## Watch out for

Forgetting the ± in the quadratic formula loses half the answer. For x² - x - 6 = 0, a = 1, b = -1 and c = -6. The discriminant is 1 + 24 = 25, so x = (1 ± 5) / 2, giving 3 and -2. Using only the plus sign would miss x = -2. Also note b is -1 here, so -b is +1; sign errors with b are the other classic mistake.

## Questions

Type: short
Q: Why is 1 not a prime number?
A: It has only one divisor
Also: it has only one factor
Choices: It is even ; It is too small to matter ; It is divisible by 2
Why: Primes have exactly two divisors, 1 and themselves.

Type: short
Q: What is gcd(84, 126)?
A: 42
Choices: 14 ; 21 ; 6
Why: 126 = 1 x 84 + 42 and 84 = 2 x 42, so the gcd is 42.

Type: short
Q: What is 23 mod 6?
A: 5
Choices: 3 ; 6 ; 1
Why: 23 = 3 x 6 + 5; the remainder is 5, not the quotient 3.

Type: short
Q: December 27, 2026 is a Sunday. What day is 100 days later?
A: Tuesday
Choices: Monday ; Wednesday ; Sunday
Why: 100 mod 7 = 2, so it is two days after Sunday.

Type: short
Q: What are the solutions of x² - x - 6 = 0?
A: 3 and -2
Also: x = 3 and x = -2
Choices: 3 only ; -3 and 2 ; 6 and -1
Why: x = (1 ± 5) / 2 gives 3 and -2.

Type: short
Q: Are 2 x 3 x 5 and 5 x 3 x 2 different factorizations of 30?
A: No, order does not matter
Also: no
Choices: Yes, they are different ; Only in modular arithmetic ; Only if written in a different base
Why: The fundamental theorem counts factorizations as equal apart from order.

Type: explain
Q: Why is the Euclidean algorithm better than listing factors for large numbers?
Model: Listing factors means testing many possible divisors, which grows enormously as numbers get large. The Euclidean algorithm replaces the pair with a smaller pair at every step using a single division, and the numbers shrink very fast. Even for numbers with hundreds of digits it finishes in a few hundred steps, which is why it is used in cryptography.
Why: Each step cuts the problem down quickly.
