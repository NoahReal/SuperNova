---
id: extended-core-6
title: Integrals, the fundamental theorem, integration techniques and infinite series
unit: extended-core
visuals: photo:Antiderivative | links
builds_on: extended-core-5
photo_from: pre-course-calculus-linear-algeb/extended-core-6
sources: Basel problem, Wikipedia => https://en.wikipedia.org/wiki/Basel_problem ;; Harmonic series (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Harmonic_series_(mathematics) ;; Integral, Wikipedia => https://en.wikipedia.org/wiki/Integral ;; Convergent series, Wikipedia => https://en.wikipedia.org/wiki/Convergent_series
---

## Why it matters

In this lesson: Indefinite and definite integrals, FTC part 2, Substitution and integration by parts, Area between curves, Series and Convergence.

Integrals total up anything that accumulates: distance, area, volume, probability, work. Series extend the same idea to adding infinitely many numbers, which is how calculators compute sines and logarithms. Knowing when an infinite sum settles is one of the most surprising parts of mathematics.

## The basic idea

An **indefinite integral** gives a family of antiderivatives, so you add **+C**: constants vanish when differentiated, so x^2 + 5 and x^2 - 3 both have derivative 2x.

A **definite integral** from a to b gives the net signed area under the curve; area below the axis counts as negative. **FTC part 2** evaluates it: the integral from a to b of f equals F(b) - F(a), for any antiderivative F.

**U-substitution** replaces an inner function with u to simplify an integral. **Integration by parts** uses the integral of u dv = uv minus the integral of v du.

The **area between two curves** is the integral of the upper function minus the lower. Between y = x and y = x^2 from 0 to 1, x is on top, so the area is the integral of (x - x^2), which is 1/2 - 1/3 = 1/6.

A **series** is the sum of the terms of a sequence. It **converges** if its partial sums approach a finite limit. The geometric series 1/2 + 1/4 + 1/8 + ... converges to 1.

## How it works

Example: Two famous series. Around 1350 the French scholar Nicole Oresme proved that the harmonic series 1 + 1/2 + 1/3 + 1/4 + ... diverges, even though its terms shrink toward zero. He grouped terms: 1/3 + 1/4 is more than 1/2, 1/5 through 1/8 add to more than 1/2, and so on forever, so the sum passes any number you name. Yet squaring the denominators changes everything. The sum 1 + 1/4 + 1/9 + 1/16 + ... converges. Mathematicians tried for decades to find its value, a puzzle called the Basel problem. In 1734 Leonhard Euler, then 28, showed that it equals π^2/6, about 1.6449. Nobody expected π, a number about circles, to appear in a sum of fractions.

## Watch out for

Terms shrinking to zero is necessary for a series to converge, but not enough. The harmonic series has terms that go to zero and still diverges. Always use a convergence test, not just a glance at the terms.

## Questions

Type: short
Q: Why add +C to an indefinite integral?
A: Constants vanish when differentiated, so many antiderivatives exist
Also: there is a family of antiderivatives
Choices: To make the answer positive ; Because the area is always C ; To cancel the limits of integration
Why: x^2 + 5 and x^2 - 3 both have derivative 2x.

Type: short
Q: What does the definite integral from a to b represent?
A: The net signed area under the curve
Also: net area
Choices: The slope at b ; The average of a and b ; The maximum value of the function
Why: Area below the axis counts as negative.

Type: short
Q: What is the area between y = x and y = x^2 from 0 to 1?
A: 1/6
Also: one sixth
Choices: 1/2 ; 1/3 ; 5/6
Why: The integral of (x - x^2) from 0 to 1 is 1/2 - 1/3 = 1/6.

Type: short
Q: What does it mean for a series to converge?
A: Its partial sums approach a finite limit
Also: the sum settles to a finite value
Choices: Its terms are all positive ; It has finitely many terms ; Its terms grow larger
Why: 1/2 + 1/4 + 1/8 + ... converges to 1.

Type: short
Q: Does the harmonic series 1 + 1/2 + 1/3 + 1/4 + ... converge?
A: No, it diverges
Also: no ; diverges
Choices: Yes, to 2 ; Yes, to π^2/6 ; Yes, to 1
Why: Oresme showed its grouped terms each exceed 1/2, forever.

Type: short
Q: What is the sum of 1 + 1/4 + 1/9 + 1/16 + ...?
A: π^2/6
Also: pi squared over 6 ; about 1.645
Choices: 2 ; Infinity ; π/4
Why: Euler solved this Basel problem in 1734.

Type: explain
Q: Why does the harmonic series diverge even though its terms approach zero?
Model: Group the terms: 1/3 + 1/4 is more than 1/2, 1/5 through 1/8 add to more than 1/2, 1/9 through 1/16 add to more than 1/2, and so on. There are infinitely many such groups, each adding more than 1/2. So the partial sums grow past any number, even though each term shrinks.
Why: Shrinking terms aren't enough; they must shrink fast enough.
