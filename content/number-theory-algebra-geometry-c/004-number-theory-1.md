---
id: number-theory-1
title: Primes, factors, remainders and perfect numbers
unit: number-theory
visuals: photo:Modular arithmetic | links
sources: Prime number, Wikipedia => https://en.wikipedia.org/wiki/Prime_number ;; Euclid's theorem, Wikipedia => https://en.wikipedia.org/wiki/Euclid%27s_theorem ;; Perfect number, Wikipedia => https://en.wikipedia.org/wiki/Perfect_number ;; Modular arithmetic, Wikipedia => https://en.wikipedia.org/wiki/Modular_arithmetic
---

## Why it matters

In this lesson: prime numbers, the fundamental theorem of arithmetic, the gcd, modular arithmetic, Fermat's little theorem, RSA, the infinitude of primes and perfect numbers.

Primes are the atoms of arithmetic: every whole number is built from them. They also guard the internet's secrets. Some questions about them are easy to ask but still unsolved after more than 2,000 years.

## The basic idea

A **prime number** is a whole number above 1 divisible only by 1 and itself: 2, 3, 5, 7, 11, 13... The number 2 is the only even prime. 1 is not prime.

The **fundamental theorem of arithmetic**: every whole number above 1 factors into primes in exactly one way, ignoring order.

The **gcd** of two numbers can be found with the Euclidean algorithm, using gcd(a, b) = gcd(b, a mod b), which is fast even for huge numbers.

**Modular arithmetic** wraps around after a modulus, like a 12-hour clock: 9 o'clock plus 5 hours is 2 o'clock, because 14 mod 12 = 2.

**Fermat's little theorem**: for prime p and a not divisible by p, a^(p-1) leaves remainder 1 mod p. It underlies quick primality tests and RSA, where public keys encrypt and private keys, which depend on knowing the prime factors, decrypt.

**Euclid proved there are infinitely many primes.** A **perfect number** equals the sum of its proper divisors: 6 = 1 + 2 + 3, and 28 = 1 + 2 + 4 + 7 + 14.

## How it works

Euclid's argument: suppose there were only finitely many primes. Multiply them all together and add 1. The new number leaves remainder 1 when divided by any prime on the list, so its prime factors must be new primes. That contradicts the list being complete.

Example: Take the primes 2, 3, 5, 7, 11 and 13. Their product plus one is 30,030 + 1 = 30,031. Is 30,031 prime? No: it equals 59 x 509. But 59 and 509 are primes that were not on the list, exactly as the proof promises. The proof does not claim the new number is prime, only that it has a new prime factor. Every even perfect number has the form 2^(p-1) x (2^p - 1) where 2^p - 1 is prime: with p = 5, that gives 16 x 31 = 496, the third perfect number.

## Watch out for

Fermat's little theorem works in one direction only. If a^(n-1) mod n is not 1, then n is definitely not prime. But if it is 1, n is only probably prime: some composites, called pseudoprimes, pass the test. 341 = 11 x 31 passes it with a = 2. And nobody knows whether any odd perfect number exists.

## Questions

Type: short
Q: Which is the only even prime number?
A: 2
Also: two
Choices: 4 ; 0 ; 6
Why: Every other even number is divisible by 2.

Type: short
Q: Is 1 a prime number?
A: No
Choices: Yes ; Only in modular arithmetic ; Only sometimes
Why: Primes must be greater than 1; otherwise factorization would not be unique.

Type: short
Q: On a 12-hour clock, what time is 5 hours after 9 o'clock?
A: 2 o'clock
Also: 2
Choices: 14 o'clock ; 4 o'clock ; 12 o'clock
Why: 14 mod 12 = 2.

Type: short
Q: What does 2 x 3 x 5 x 7 x 11 x 13 + 1 equal, and is it prime?
A: 30,031, which is not prime
Also: 30031, not prime ; 59 x 509
Choices: 30,031, which is prime ; 30,030, which is prime ; 30,029, which is not prime
Why: 30,031 = 59 x 509, two primes not in the original list.

Type: short
Q: Which of these is a perfect number?
A: 28
Choices: 12 ; 20 ; 30
Why: 1 + 2 + 4 + 7 + 14 = 28.

Type: short
Q: Using 2^(p-1) x (2^p - 1) with p = 3, which perfect number do you get?
A: 28
Choices: 6 ; 496 ; 12
Why: 2^2 x (2^3 - 1) = 4 x 7 = 28.

Type: short
Q: What does Euclid's proof show about primes?
A: There are infinitely many
Also: infinitely many primes
Choices: All primes are odd ; Primes get closer together ; Every number is prime
Why: Any finite list leaves out a prime factor of the product plus one.
