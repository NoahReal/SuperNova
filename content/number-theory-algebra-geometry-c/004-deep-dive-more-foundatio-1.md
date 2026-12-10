---
id: deep-dive-more-foundatio-1
title: Euclidean algorithm, Fundamental theorem of arithmetic and 4 more
unit: deep-dive-more-foundatio
visuals: cmap:Euclidean algorithm ; Fundamental theorem of arithmetic ; Modular arithmetic ; Fermat's little theorem ; RSA idea ; Group | links
---

## Why it matters

The structure of integers, equations and shapes, with the ideas behind cryptography and proofs.

## The basic idea

How does the Euclidean algorithm find a greatest common divisor? It repeatedly replaces the larger number with the remainder of dividing the larger by the smaller until the remainder is zero.

What does the fundamental theorem of arithmetic say? Every integer above 1 factors into primes in exactly one way, ignoring order.

What is 17 mod 5, and what does modular arithmetic describe? 2; it describes remainders, where numbers wrap around like a clock.

What does Fermat's little theorem say for prime p and a not divisible by p? A to the power p minus 1 is congruent to 1 mod p.

Why is RSA encryption hard to break? Multiplying two large primes is easy but factoring the product is believed to be very hard.

What is a group in algebra? A set with an operation that is closed, associative, has an identity and has inverses.

## How it works

Euclidean algorithm: Gcd(a,b)=gcd(b, a mod b), so the pair shrinks quickly.

Fundamental theorem of arithmetic: Uniqueness lets us define gcd and lcm through prime exponents.

Modular arithmetic: Congruence respects addition and multiplication.

Fermat's little theorem: Multiplying by a permutes the nonzero residues.

RSA idea: Public key uses the product; private key needs the factors.

Group: Symmetries of an object form a group.

## Watch out for

Euclidean algorithm: Very fast, but it gives only the gcd unless extended to find Bezout coefficients.

Fundamental theorem of arithmetic: It fails in some number rings, where factorisation is not unique.

Modular arithmetic: Division is only safe when the divisor has an inverse modulo n.

Fermat's little theorem: It is the basis of primality tests but some composites fool it.

RSA idea: Quantum computers running Shor's algorithm threaten it.

Group: Commutativity is not required.

## Questions

Type: recall
Q: How does the Euclidean algorithm find a greatest common divisor?
A: It repeatedly replaces the larger number with the remainder of dividing the larger by the smaller until the remainder is zero.
Choices: Sine squared plus cosine squared equals one. ; To give solutions to equations like x squared plus 1 equals zero.
Why: Gcd(a,b)=gcd(b, a mod b), so the pair shrinks quickly. Very fast, but it gives only the gcd unless extended to find Bezout coefficients.

Type: recall
Q: What does the fundamental theorem of arithmetic say?
A: Every integer above 1 factors into primes in exactly one way, ignoring order.
Choices: Assume the opposite of the claim and show it leads to an impossibility. ; a to the power p minus 1 is congruent to 1 mod p.
Why: Uniqueness lets us define gcd and lcm through prime exponents. It fails in some number rings, where factorisation is not unique.

Type: recall
Q: What is 17 mod 5, and what does modular arithmetic describe?
A: 2, it describes remainders, where numbers wrap around like a clock.
Choices: How much two vectors point in the same direction. ; Rise over run, the rate of change in y per unit x.
Why: Congruence respects addition and multiplication. Division is only safe when the divisor has an inverse modulo n.

Type: recall
Q: What does Fermat's little theorem say for prime p and a not divisible by p?
A: a to the power p minus 1 is congruent to 1 mod p.
Choices: Multiplying two large primes is easy but factoring the product is believed to be very hard. ; It repeatedly replaces the larger number with the remainder of dividing the larger by the smaller until the remainder is zero.
Why: Multiplying by a permutes the nonzero residues. It is the basis of primality tests but some composites fool it.

Type: recall
Q: Why is RSA encryption hard to break?
A: Multiplying two large primes is easy but factoring the product is believed to be very hard.
Choices: To give solutions to equations like x squared plus 1 equals zero. ; 2, it describes remainders, where numbers wrap around like a clock.
Why: Public key uses the product, private key needs the factors. Quantum computers running Shor's algorithm threaten it.

Type: recall
Q: What is a group in algebra?
A: A set with an operation that is closed, associative, has an identity and has inverses.
Choices: Every integer above 1 factors into primes in exactly one way, ignoring order. ; 2, it describes remainders, where numbers wrap around like a clock.
Why: Symmetries of an object form a group. Commutativity is not required.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Euclidean algorithm, Fundamental theorem of arithmetic, Modular arithmetic, Fermat's little theorem).
Model: How does the Euclidean algorithm find a greatest common divisor? It repeatedly replaces the larger number with the remainder of dividing the larger by the smaller until the remainder is zero. What does the fundamental theorem of arithmetic say? Every integer above 1 factors into primes in exactly one way, ignoring order. What is 17 mod 5, and what does modular arithmetic describe? 2, it describes remainders, where numbers wrap around like a clock.
