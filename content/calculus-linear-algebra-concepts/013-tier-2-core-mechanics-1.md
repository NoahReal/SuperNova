---
id: tier-2-core-mechanics-1
title: Core mechanics - derivative rules, the fundamental theorem and matrix arithmetic
unit: tier-2-core-mechanics
visuals: photo:Product rule | links
photo_from: pre-course-calculus-linear-algeb/tier-2-core-mechanics-1
sources: Power rule, Wikipedia => https://en.wikipedia.org/wiki/Power_rule ;; Measurement of a Circle, Wikipedia => https://en.wikipedia.org/wiki/Measurement_of_a_Circle ;; Matrix multiplication, Wikipedia => https://en.wikipedia.org/wiki/Matrix_multiplication ;; Fundamental theorem of calculus, Wikipedia => https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus
---

## Why it matters

In this lesson: Power rule, Chain rule, Product rule, Fundamental theorem, Dot product, Matrix multiplication and Determinant.

These are the mechanics you'll use on every problem set: the three derivative rules, the theorem that turns integrals into subtraction, and the basic arithmetic of vectors and matrices. Speed and accuracy here free your attention for the ideas.

## The basic idea

**Power rule**: the derivative of x^n is n x^(n-1). The derivative of x^2 is 2x.

**Chain rule**: use it for a function inside another function. The derivative of (3x^2 + 1)^4 is 4(3x^2 + 1)^3 times 6x, which is 24x(3x^2 + 1)^3.

**Product rule**: derivative of the first times the second, plus the first times the derivative of the second. For x^3 e^x: 3x^2 e^x + x^3 e^x.

The **fundamental theorem of calculus** connects differentiation and integration as inverse operations. To integrate 3x^2 from 1 to 2, use the antiderivative x^3: 2^3 - 1^3 = 7.

The **dot product** of perpendicular vectors equals zero.

You can **multiply two matrices** only when the number of columns in the first equals the number of rows in the second. A 2 x 3 matrix times a 3 x 2 matrix gives a 2 x 2 result; a 2 x 3 times a 2 x 3 is undefined.

A **zero determinant** means the matrix isn't invertible: it collapses space into a lower dimension. The matrix with rows (2, 4) and (1, 2) has determinant 2 x 2 - 4 x 1 = 0, because its rows are multiples of each other.

## How it works

Example: Archimedes and the circle. Around 250 BC, in his work *Measurement of a Circle*, Archimedes showed that a circle's area equals that of a triangle with base equal to the circumference and height equal to the radius: half of 2πr times r, or πr^2. Calculus explains the link in one line. Differentiate the area A = πr^2 with the power rule and you get dA/dr = 2πr, the circumference. As the radius grows a little, the area grows by a thin ring whose area is about circumference times thickness. Run it the other way with the fundamental theorem: adding up thin rings from radius 0 to r, the integral of 2πs from 0 to r, gives πr^2 back. For a pizza of radius 20 cm, growing the radius by 1 cm adds about 2π x 20 x 1, roughly 126 square centimetres.

## Watch out for

Check matrix sizes before multiplying. Write the sizes side by side, like (2 x 3)(3 x 2): the inner numbers must match, and the outer numbers give the size of the answer.

## Questions

Type: short
Q: What is the derivative of x^2?
A: 2x
Choices: x ; 2x^2 ; x^3/3
Why: Power rule: bring down the 2 and lower the exponent by one.

Type: short
Q: What is the derivative of (3x^2 + 1)^4?
A: 24x(3x^2 + 1)^3
Also: 4(3x^2 + 1)^3 times 6x
Choices: 4(3x^2 + 1)^3 ; 24x ; 4(6x)^3
Why: Chain rule: 4(inside)^3 times the inside's derivative, 6x.

Type: short
Q: What is the derivative of x^3 e^x?
A: 3x^2 e^x + x^3 e^x
Also: x^2 e^x (3 + x)
Choices: 3x^2 e^x ; x^3 e^x ; 3x^2 + e^x
Why: Product rule: (first)' second + first (second)'.

Type: short
Q: What is the integral of 3x^2 from 1 to 2?
A: 7
Also: seven
Choices: 8 ; 9 ; 3
Why: Antiderivative x^3: 8 - 1 = 7.

Type: short
Q: What is dA/dr for the area of a circle, A = πr^2?
A: 2πr, the circumference
Also: 2πr ; circumference
Choices: πr ; πr^2 / 2 ; 2r
Why: A small growth in radius adds a thin ring of length 2πr.

Type: short
Q: When can you multiply two matrices?
A: When the first has as many columns as the second has rows
Also: inner dimensions match
Choices: When both are square ; When they have the same size ; When both determinants are non-zero
Why: Each entry pairs a row of the first with a column of the second.

Type: explain
Q: Why does the matrix with rows (2, 4) and (1, 2) have no inverse?
Model: Its first row is twice its second, so its rows, and its columns, are not independent. Its determinant is 2 x 2 - 4 x 1 = 0, so it squashes the plane onto a line. Many different vectors land on the same point, so the transformation can't be undone.
Why: A zero determinant means information is lost.
