---
id: deep-dive-more-foundatio-1
title: The structure of whole numbers: Euclid, primes, clock arithmetic and RSA
unit: deep-dive-more-foundatio
visuals: photo:Euclidean algorithm | links
sources: Euclidean algorithm, Wikipedia => https://en.wikipedia.org/wiki/Euclidean_algorithm ;; Fermat's little theorem, Wikipedia => https://en.wikipedia.org/wiki/Fermat%27s_little_theorem ;; RSA (cryptosystem), Wikipedia => https://en.wikipedia.org/wiki/RSA_(cryptosystem) ;; Group (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Group_(mathematics)
---

## Why it matters

In this lesson: the Euclidean algorithm, the fundamental theorem of arithmetic, modular arithmetic, Fermat's little theorem, the RSA idea and groups.

Every time you buy something online, your browser relies on ideas in this lesson. Number theory, once seen as the purest and most useless branch of maths, now protects bank transfers, passwords and messages.

## The basic idea

The **Euclidean algorithm**, described by Euclid around 300 BCE, finds the greatest common divisor (gcd) of two numbers. Divide the larger by the smaller, keep the remainder, and repeat with the smaller number and the remainder until the remainder is zero. The last nonzero remainder is the gcd.

The **fundamental theorem of arithmetic** says every whole number above 1 factors into primes in exactly one way, apart from order: 60 = 2 x 2 x 3 x 5, and no other set of primes works.

**Modular arithmetic** is arithmetic with remainders, where numbers wrap around like a clock. 17 mod 5 is 2, because 17 = 3 x 5 + 2. Addition and multiplication work normally with remainders.

**Fermat's little theorem**: if p is prime and a is not a multiple of p, then a to the power p - 1 leaves remainder 1 when divided by p. For example, 2^6 = 64, and 64 mod 7 = 1.

**RSA** encryption rests on an imbalance: multiplying two large primes is easy, but factoring the product back is believed to be extremely hard.

A **group** is a set with an operation that is closed, associative, has an identity element and has inverses. The symmetries of a square form a group.

## How it works

Example: Find gcd(1071, 462). 1071 = 2 x 462 + 147. Then 462 = 3 x 147 + 21. Then 147 = 7 x 21 + 0. The last nonzero remainder is 21, so gcd = 21. A toy RSA: pick primes 3 and 11, so n = 33 and (3 - 1)(11 - 1) = 20. Choose public exponent 3 and private exponent 7, since 3 x 7 = 21, which is 1 mod 20. To encrypt the message 4: 4^3 = 64, and 64 mod 33 = 31. To decrypt: 31^7 mod 33 = 4. Real RSA uses primes hundreds of digits long.

## Watch out for

Division is not always allowed in modular arithmetic. You can only divide by a number that has an inverse mod n, which happens when it shares no factor with n. Mod 6, there is no number you can multiply by 2 to get 1, so you cannot divide by 2.

## Questions

Type: short
Q: What is gcd(48, 18)?
A: 6
Choices: 2 ; 3 ; 18
Why: 48 = 2 x 18 + 12, 18 = 1 x 12 + 6, 12 = 2 x 6 + 0, so the gcd is 6.

Type: short
Q: What is 17 mod 5?
A: 2
Choices: 3 ; 5 ; 12
Why: 17 = 3 x 5 + 2, so the remainder is 2.

Type: short
Q: What is the prime factorization of 60?
A: 2 x 2 x 3 x 5
Also: 2^2 x 3 x 5
Choices: 2 x 30 ; 6 x 10 ; 3 x 4 x 5
Why: Every factor must be prime, and the factorization is unique.

Type: short
Q: By Fermat's little theorem, what is 3^4 mod 5?
A: 1
Choices: 3 ; 4 ; 0
Why: 5 is prime and 3 is not a multiple of 5, so 3^(5-1) leaves remainder 1; check: 81 mod 5 = 1.

Type: short
Q: Why is RSA hard to break?
A: Factoring the product of two large primes is very hard
Also: factoring is hard
Choices: Its key is kept on paper ; It uses no maths ; Multiplying primes is impossible
Why: Multiplying is easy; reversing it by factoring is believed to be infeasible for huge numbers.

Type: short
Q: Which property is NOT required for a group?
A: Commutativity
Also: the operation being commutative
Choices: Closure ; An identity element ; Inverses
Why: Many groups, like the symmetries of a square, are not commutative.
