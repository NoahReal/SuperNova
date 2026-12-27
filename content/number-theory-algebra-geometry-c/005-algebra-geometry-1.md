---
id: algebra-geometry-1
title: Quadratics, the fundamental theorem of algebra, logarithms, independence and Pythagoras
unit: algebra-geometry
visuals: photo:Linear independence | links
sources: Quadratic formula, Wikipedia => https://en.wikipedia.org/wiki/Quadratic_formula ;; Fundamental theorem of algebra, Wikipedia => https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra ;; Logarithm, Wikipedia => https://en.wikipedia.org/wiki/Logarithm ;; Linear independence, Wikipedia => https://en.wikipedia.org/wiki/Linear_independence
---

## Why it matters

In this lesson: the quadratic formula, the discriminant, the fundamental theorem of algebra, logarithms, linear independence and the Pythagorean theorem.

These are the workhorse tools of algebra. Quadratics model anything thrown in the air, logarithms describe earthquakes, sound and interest rates, and linear independence is the backbone of the linear algebra used in data science and computer graphics.

## The basic idea

The **quadratic formula** solves ax² + bx + c = 0: x = (-b ± √(b² - 4ac)) / 2a. It comes from completing the square.

The **discriminant**, b² - 4ac, tells you the type of roots: positive gives two real roots, zero gives one repeated root, negative gives two complex roots.

The **fundamental theorem of algebra** says every non-constant polynomial has at least one complex root. As a result, a polynomial of degree n has exactly n roots, counting repeated roots.

A **logarithm** answers "what exponent?": log base b of x equals y when b^y = x. log10(1,000) = 3 and log2(1,024) = 10. Logs turn multiplication into addition: log(xy) = log x + log y.

Vectors are **linearly independent** if none can be built from the others. (1, 0) and (0, 1) are independent; (1, 2) and (2, 4) are not, because the second is twice the first.

The **Pythagorean theorem**: in a right triangle, a² + b² = c², where c is the hypotenuse.

## How it works

Example: A ball is thrown upward so its height in metres after t seconds is h = -4.9t² + 14.7t. When is it 10 m up? Solve -4.9t² + 14.7t - 10 = 0. The discriminant is 14.7² - 4 x 4.9 x 10 = 216.09 - 196 = 20.09, which is positive, so there are two times. √20.09 is about 4.48, so t = (14.7 ± 4.48) / 9.8, giving about 1.04 s on the way up and 1.96 s on the way down.

## Watch out for

A negative discriminant does not mean "no solution". It means no real solution: the parabola never crosses the x-axis, but there are still two complex roots, as the fundamental theorem of algebra guarantees. Also, logarithms are only defined for positive inputs; log of zero or a negative number has no real value.

## Questions

Type: short
Q: What are the roots of x² - 5x + 6 = 0?
A: 2 and 3
Also: x = 2 and x = 3
Choices: -2 and -3 ; 1 and 6 ; 5 and 6
Why: (x - 2)(x - 3) = 0; check: 2 + 3 = 5 and 2 x 3 = 6.

Type: short
Q: What is the discriminant of x² + 4x + 4?
A: 0
Also: zero
Choices: 32 ; -16 ; 4
Why: 4² - 4 x 1 x 4 = 16 - 16 = 0, so there is one repeated root.

Type: short
Q: How many roots, counted with repetition, does a degree-5 polynomial have?
A: 5
Also: five
Choices: At most 2 ; Exactly 1 ; It depends, possibly none
Why: The fundamental theorem of algebra guarantees n complex roots for degree n.

Type: short
Q: What is log base 2 of 32?
A: 5
Choices: 16 ; 2 ; 64
Why: 2^5 = 32.

Type: short
Q: Are the vectors (1, 2) and (2, 4) linearly independent?
A: No
Choices: Yes ; Only in three dimensions ; Only if they are unit vectors
Why: (2, 4) is twice (1, 2), so one is built from the other.

Type: short
Q: A right triangle has legs 5 and 12. What is the hypotenuse?
A: 13
Choices: 17 ; 15 ; 60
Why: 5² + 12² = 25 + 144 = 169, and √169 = 13.

Type: explain
Q: Why does a quadratic with a negative discriminant still have roots?
Model: The quadratic formula needs the square root of b² - 4ac, which is not a real number when it is negative. But using i, the square root of -1, gives two complex roots that are conjugates of each other. The fundamental theorem of algebra guarantees that a degree-2 polynomial has exactly two complex roots; the parabola just never touches the x-axis.
Why: Complex numbers complete the set of solutions.
