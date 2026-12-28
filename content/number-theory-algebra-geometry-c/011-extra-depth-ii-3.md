---
id: extra-depth-ii-3
title: Completing the square, exponent and log rules, and the algebra of lines
unit: extra-depth-ii
visuals: photo:Exponentiation | links
builds_on: extra-depth-ii-2
sources: Completing the square, Wikipedia => https://en.wikipedia.org/wiki/Completing_the_square ;; Exponentiation, Wikipedia => https://en.wikipedia.org/wiki/Exponentiation ;; Linear equation, Wikipedia => https://en.wikipedia.org/wiki/Linear_equation ;; Euclidean distance, Wikipedia => https://en.wikipedia.org/wiki/Euclidean_distance
---

## Why it matters

In this lesson: completing the square, exponent rules, negative exponents, log rules, slope, line forms, parallel and perpendicular lines, and the distance formula.

These are the algebra skills that every later topic leans on. Completing the square explains where the quadratic formula comes from, and the line and distance formulas are what GPS apps, graphics software and spreadsheets use behind the scenes.

## The basic idea

**Completing the square** rewrites a quadratic as a perfect square plus a constant. Take half the x coefficient, square it, add and subtract it.

**Exponent rules**: a^m x a^n = a^(m+n). A **negative exponent** means a reciprocal: a^(-n) = 1 / a^n. So 2^(-3) = 1/8, a small positive number, not a negative one.

**Log rules** mirror exponent rules: log(ab) = log a + log b.

**Slope** is rise over run: change in y divided by change in x. **Slope-intercept form** is y = mx + b, where m is the slope and b the y-intercept. **Parallel lines** have equal slopes. **Perpendicular lines** have slopes that are negative reciprocals: if one is 2, the other is -1/2.

The **distance** between (x1, y1) and (x2, y2) is √((x2 - x1)² + (y2 - y1)²). It is just the Pythagorean theorem on a grid.

## How it works

Example: Solve x² + 6x + 2 = 0 by completing the square. Half of 6 is 3, and 3² = 9. Write x² + 6x + 9 - 9 + 2 = 0, so (x + 3)² - 7 = 0. Then (x + 3)² = 7, x + 3 = ±√7, and x = -3 ± √7, about -0.35 or -5.65. Lines: through (1, 3) with slope 2, b = 3 - 2 x 1 = 1, so y = 2x + 1. A perpendicular line has slope -1/2. The distance from (1, 2) to (4, 6) is √(3² + 4²) = √25 = 5.

## Watch out for

When completing the square, you must take both the positive and negative square root: (x + 3)² = 7 gives x + 3 = √7 or -√7. And slope is rise over run, change in y over change in x; flipping it to run over rise gives the reciprocal, a common slip.

## Questions

Type: short
Q: What is 2^3 x 2^4?
A: 2^7, which is 128
Also: 128 ; 2^7
Choices: 2^12 ; 4^7 ; 2^1
Why: Multiplying powers with the same base adds exponents.

Type: short
Q: What is 5^(-2)?
A: 1/25
Also: 0.04
Choices: -25 ; -10 ; 25
Why: A negative exponent means a reciprocal: 1 / 5² = 1/25.

Type: short
Q: What is log2(8 x 32)?
A: 8
Choices: 15 ; 256 ; 40
Why: log2 8 + log2 32 = 3 + 5 = 8; check: 2^8 = 256 = 8 x 32.

Type: short
Q: What is the equation of the line through (1, 3) with slope 2?
A: y = 2x + 1
Choices: y = 2x + 3 ; y = 3x + 2 ; y = x + 2
Why: b = 3 - 2 x 1 = 1.

Type: short
Q: A line has slope 3. What is the slope of a line perpendicular to it?
A: -1/3
Choices: 3 ; -3 ; 1/3
Why: Perpendicular slopes are negative reciprocals.

Type: short
Q: What is the distance between (1, 2) and (4, 6)?
A: 5
Choices: 7 ; 25 ; 3.5
Why: √(3² + 4²) = √25 = 5.

Type: explain
Q: Why does completing the square lead to the quadratic formula?
Model: Completing the square works on any quadratic ax² + bx + c = 0 if you divide by a and then add (b/2a)² to both sides. That turns the left side into (x + b/2a)², and the right side simplifies to (b² - 4ac) / 4a². Taking the square root of both sides and solving for x gives exactly x = (-b ± √(b² - 4ac)) / 2a.
Why: The formula is completing the square done once in general.
