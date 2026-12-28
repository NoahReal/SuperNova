---
id: extra-depth-ii-3
title: Proof by contradiction, contrapositive and strong induction
unit: extra-depth-ii
visuals: photo:Reductio ad absurdum | links
builds_on: extra-depth-ii-2
sources: Euclid's theorem, Wikipedia => https://en.wikipedia.org/wiki/Euclid%27s_theorem ;; Euclid's Proof of the Infinitude of Primes (c. 300 BC), The Prime Pages => https://primes.utm.edu/notes/proofs/infinite/euclids.html ;; Mathematical induction, Wikipedia => https://en.wikipedia.org/wiki/Mathematical_induction
---

## Why it matters

In this lesson: proof by contradiction, proof by contrapositive, strong induction, equivalence relations, functions, bijections, modular arithmetic and simple graphs.

Proofs are how mathematics and computer science know something is true in every case, not just the cases tested. Modern encryption, for example, depends on facts about primes and remainders that were proved, not merely observed. These proof styles are the ones you will use most.

## The basic idea

Each technique attacks "if P then Q" from a different angle.

**Proof by contradiction** assumes the statement is false and derives something impossible. **Proof by contrapositive** proves "if not Q then not P," which is logically equivalent to "if P then Q." For example, to show "if n² is even then n is even," prove instead "if n is odd then n² is odd": (2k + 1)² = 4k² + 4k + 1, which is odd. **Strong induction** assumes the statement for all earlier cases, not just the one before, which suits problems where n depends on several smaller values, such as factoring into primes.

A few definitions recur. An **equivalence relation** is reflexive, symmetric and transitive, and it splits a set into classes. A function is **injective** (one-to-one) if different inputs give different outputs, **surjective** (onto) if every possible output is hit, and a **bijection** if both; a bijection between two finite sets proves they have the same size. **Modular arithmetic** works with remainders: 7 mod 3 = 1. A **simple graph** has no loops and no repeated edges.

## How it works

Example: Around 300 BC, Euclid's Elements (Book IX, Proposition 20) proved there are infinitely many primes. Suppose, for contradiction, that the primes form a finite list p₁, p₂, ..., pₙ. Let N = p₁ × p₂ × ... × pₙ + 1. Dividing N by any prime on the list leaves remainder 1, so none of them divides N. But every whole number above 1 has a prime factor, so N has a prime factor that is not on the list, contradicting the assumption. Note that N itself need not be prime. Take the first six primes: 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30,031, which equals 59 × 509. The new primes 59 and 509 are not on the list, exactly as the proof predicts.

The step "every number has a prime factor" is itself proved by strong induction: if n is not prime, n = a × b with both smaller than n, and the induction hypothesis covers them.

## Watch out for

The contrapositive is not the converse. From "if it rains, the street is wet," the contrapositive "if the street is dry, it did not rain" is true, but the converse "if the street is wet, it rained" is not, since a street cleaner could have passed. Proving the converse proves a different statement.

## Questions

Type: short
Q: What is the contrapositive of "if P then Q"?
A: If not Q then not P
Choices: If Q then P ; If not P then not Q ; P and not Q
Why: The contrapositive swaps and negates both parts, and it is equivalent to the original.

Type: short
Q: In Euclid's proof, what is the remainder when N = (product of the listed primes) + 1 is divided by any listed prime?
A: 1
Choices: 0 ; 2 ; It depends on the prime
Why: The product divides evenly, so the extra 1 is left over.

Type: short
Q: What is 2 × 3 × 5 × 7 × 11 × 13 + 1, and is it prime?
A: 30,031, which is not prime (59 × 509)
Also: 30031 ; not prime
Choices: 30,031, which is prime ; 30,029, which is prime ; 30,030, which is even
Why: Euclid's N need not be prime; it only needs a prime factor not on the list.

Type: short
Q: How does strong induction differ from ordinary induction?
A: It assumes the statement for all earlier cases
Also: assumes all previous cases
Choices: It skips the base case ; It assumes only case n − 1 ; It proves only even cases
Why: Strong induction lets you lean on any smaller case, such as both factors of n.

Type: short
Q: What is 17 mod 5?
A: 2
Choices: 3 ; 5 ; 12
Why: 17 = 3 × 5 + 2, so the remainder is 2.

Type: short
Q: A function maps every input to a different output and hits every possible output. What is it?
A: A bijection
Also: bijective
Choices: Injective only ; Surjective only ; A relation
Why: A bijection is both injective and surjective.

Type: short
Q: Which property does an equivalence relation NOT need?
A: Antisymmetry
Also: antisymmetric
Choices: Reflexivity ; Symmetry ; Transitivity
Why: Equivalence relations need reflexive, symmetric and transitive; antisymmetry belongs to orderings.

Type: explain
Q: Why is it easier to prove "if n² is even then n is even" by contrapositive than directly?
Model: Starting from n² being even gives no simple formula for n itself. The contrapositive starts from n being odd, so you can write n = 2k + 1 and compute n² = 4k² + 4k + 1, which is clearly odd. Since the contrapositive is equivalent, the original statement follows.
Why: The contrapositive lets you start from the side with a usable formula.
