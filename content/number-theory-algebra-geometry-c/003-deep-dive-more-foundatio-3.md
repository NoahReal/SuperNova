---
id: deep-dive-more-foundatio-3
title: Trig identities, vectors, slopes and two classic proofs by contradiction
unit: deep-dive-more-foundatio
visuals: photo:List of trigonometric identities | links
builds_on: deep-dive-more-foundatio-2
sources: Pythagorean trigonometric identity, Wikipedia => https://en.wikipedia.org/wiki/Pythagorean_trigonometric_identity ;; Dot product, Wikipedia => https://en.wikipedia.org/wiki/Dot_product ;; Proof by contradiction, Wikipedia => https://en.wikipedia.org/wiki/Proof_by_contradiction ;; Square root of 2, Wikipedia => https://en.wikipedia.org/wiki/Square_root_of_2
---

## Why it matters

In this lesson: the Pythagorean trig identity, vectors and the dot product, coordinate geometry, proof by contradiction and the irrationality of the square root of two.

Game engines use dot products to decide what a character can see. Slopes describe everything from wheelchair ramps to stock trends. And proof by contradiction is one of the most powerful tools in all of mathematics.

## The basic idea

The **Pythagorean trig identity** says sin²θ + cos²θ = 1 for every angle θ. It comes from the unit circle: a point at angle θ has coordinates (cos θ, sin θ), and its distance from the centre is 1.

The **dot product** of two vectors measures how much they point the same way. For a = (a1, a2) and b = (b1, b2), a · b = a1b1 + a2b2. It also equals the product of their lengths times the cosine of the angle between them. A dot product of zero means the vectors are perpendicular.

The **slope** of a line is rise over run: the change in y divided by the change in x. Parallel lines share a slope; vertical lines have undefined slope.

**Proof by contradiction** assumes the opposite of what you want to prove and shows that leads to something impossible. Euclid used it to prove there are infinitely many primes.

The **square root of 2 is irrational**: it cannot be written as a fraction of whole numbers. The Pythagoreans discovered this, reportedly to their dismay, since they believed everything could be described by whole-number ratios.

## How it works

The proof for √2 goes like this. Suppose √2 = p / q in lowest terms. Then p² = 2q², so p² is even, which forces p to be even. Write p = 2k. Then 4k² = 2q², so q² = 2k², and q is even too. But then p / q was not in lowest terms, a contradiction. So no such fraction exists.

Example: Vectors a = (3, 4) and b = (4, -3) have dot product 3 x 4 + 4 x (-3) = 12 - 12 = 0, so they are perpendicular. The line through (1, 2) and (4, 11) has slope (11 - 2) / (4 - 1) = 9 / 3 = 3. And at 30 degrees, sin 30° = 0.5 and cos 30° = √3 / 2, so sin² + cos² = 0.25 + 0.75 = 1.

## Watch out for

A vertical line does not have a slope of zero; its slope is undefined, because the run is zero and you cannot divide by zero. A horizontal line is the one with slope zero.

## Questions

Type: short
Q: What does sin²θ + cos²θ equal for any angle θ?
A: 1
Also: one
Choices: 0 ; 2 ; It depends on θ
Why: It follows from the unit circle, where the radius is 1.

Type: short
Q: What is the dot product of (2, 5) and (3, -1)?
A: 1
Choices: 11 ; -1 ; 6
Why: 2 x 3 + 5 x (-1) = 6 - 5 = 1.

Type: short
Q: Two vectors have a dot product of zero. What does that tell you?
A: They are perpendicular
Also: at right angles
Choices: They are parallel ; They are the same length ; One of them is longer
Why: The cosine of 90 degrees is zero.

Type: short
Q: What is the slope of the line through (2, 1) and (6, 9)?
A: 2
Choices: 4 ; 8 ; 0.5
Why: (9 - 1) / (6 - 2) = 8 / 4 = 2.

Type: short
Q: What is the slope of a vertical line?
A: Undefined
Choices: 0 ; 1 ; Infinite and equal to 1
Why: The run is zero, and you cannot divide by zero.

Type: short
Q: In the proof that √2 is irrational, what contradiction is reached?
A: Both p and q are even, so the fraction was not in lowest terms
Also: both even
Choices: p equals q ; √2 equals 1 ; q is zero
Why: Starting from lowest terms, being able to divide both by 2 is impossible.

Type: short
Q: How does proof by contradiction begin?
A: By assuming the opposite of the claim
Also: assume the claim is false
Choices: By drawing a diagram ; By checking many examples ; By assuming the claim is true
Why: If the opposite leads to an impossibility, the claim must be true.
