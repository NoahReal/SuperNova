---
id: extra-depth-ii-2
title: Perfect numbers, endless primes, clock arithmetic, RSA and solving quadratics
unit: extra-depth-ii
visuals: cmap:Perfect number ; Infinite primes ; Modular ; Fermat little ; RSA ; Quadratic formula ; Discriminant ; Factoring | links
builds_on: extra-depth-ii-1
sources: Perfect number, Wikipedia => https://en.wikipedia.org/wiki/Perfect_number ;; Fermat's little theorem, Wikipedia => https://en.wikipedia.org/wiki/Fermat%27s_little_theorem ;; Discriminant, Wikipedia => https://en.wikipedia.org/wiki/Discriminant ;; Difference of two squares, Wikipedia => https://en.wikipedia.org/wiki/Difference_of_two_squares
---

## Why it matters

In this lesson: perfect numbers, the infinitude of primes, modular arithmetic, Fermat's little theorem, RSA, the quadratic formula, the discriminant and factoring.

This lesson pairs number theory with algebra. You will see how a single theorem lets you compute enormous powers by hand, and how factoring and the quadratic formula are two routes to the same answers.

## The basic idea

A **perfect number** equals the sum of its proper divisors: 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14. Only about fifty are known, all of them even.

Euclid proved there are **infinitely many primes**: multiply any finite list of primes and add 1, and the result has a prime factor not on the list.

**Modular arithmetic** works with remainders, like a clock. **Fermat's little theorem**: if p is prime and a is not a multiple of p, then a^(p-1) is 1 mod p. It works only for prime moduli.

**RSA** encryption is secure because factoring a huge number made from two large primes, a semiprime, is extremely hard, while multiplying them is easy. Encryption follows fixed rules; it is not random.

The **quadratic formula**, x = (-b ± √(b² - 4ac)) / 2a, solves any quadratic. The **discriminant** b² - 4ac tells you the number and type of roots.

Some quadratics **factor** neatly. x² - 9 is a difference of squares: (x - 3)(x + 3).

## How it works

Fermat's theorem lets you shrink huge exponents. Since a^(p-1) is 1 mod p, you can remove any multiple of p - 1 from the exponent.

Example: Find 7^100 mod 13. Since 13 is prime, 7^12 is 1 mod 13. 100 = 8 x 12 + 4, so 7^100 = (7^12)^8 x 7^4, which is 1 x 7^4 mod 13. 7^4 = 2,401, and 2,401 = 184 x 13 + 9. So 7^100 mod 13 = 9, found without ever computing an 85-digit number. For algebra: 2x² + x - 6 = 0 has discriminant 1 + 48 = 49, a perfect square, so it factors: (2x - 3)(x + 2) = 0, giving x = 1.5 or x = -2.

## Watch out for

x² - 9 factors as (x - 3)(x + 3), not (x - 3)². Expanding (x - 3)² gives x² - 6x + 9, which has a middle term. And a perfect-square discriminant is a useful clue: it means the quadratic factors with rational numbers.

## Questions

Type: short
Q: Which is the next perfect number after 6?
A: 28
Choices: 12 ; 24 ; 496
Why: 1 + 2 + 4 + 7 + 14 = 28.

Type: short
Q: For which moduli does Fermat's little theorem apply?
A: Prime moduli
Also: primes
Choices: All whole numbers ; Only even numbers ; Only powers of 10
Why: It needs p to be prime and a not divisible by p.

Type: short
Q: What is 7^100 mod 13?
A: 9
Choices: 1 ; 7 ; 0
Why: 7^12 is 1 mod 13, so 7^100 reduces to 7^4 = 2,401, which is 9 mod 13.

Type: short
Q: How does x² - 9 factor?
A: (x - 3)(x + 3)
Choices: (x - 3)² ; (x - 9)(x + 1) ; (x + 3)²
Why: It is a difference of squares, a² - b² = (a - b)(a + b).

Type: short
Q: What is the discriminant of 2x² + x - 6?
A: 49
Choices: -47 ; 13 ; 25
Why: 1² - 4 x 2 x (-6) = 1 + 48 = 49.

Type: short
Q: What are the roots of 2x² + x - 6 = 0?
A: 1.5 and -2
Also: 3/2 and -2
Choices: 3 and -2 ; -1.5 and 2 ; 6 and -1
Why: (2x - 3)(x + 2) = 0 gives x = 3/2 or x = -2.

Type: explain
Q: Why is it easy to create an RSA key but hard to break one?
Model: Creating a key means picking two large primes and multiplying them, which computers do almost instantly. Breaking it means recovering those primes from the product, and no known method on ordinary computers can factor a number of hundreds of digits in any reasonable time. The security rests on this one-way gap between multiplying and factoring.
Why: RSA relies on an operation that is easy forward and hard backward.
