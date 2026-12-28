---
id: tier-2-core-mechanics-1
title: The rules you'll use every day - power, product, chain and matrix rules
unit: tier-2-core-mechanics
visuals: photo:Product rule | links
sources: Product rule, Wikipedia => https://en.wikipedia.org/wiki/Product_rule ;; Power rule, Wikipedia => https://en.wikipedia.org/wiki/Power_rule ;; Laws of the Game 2016/17, IFAB => https://downloads.theifab.com/downloads/reglas-de-juego-2016-17?l=en
---

## Why it matters

In this lesson: Power rule, Chain rule, Product rule, Fundamental theorem, Dot product, Matrix multiplication and Determinant.

Most marks lost in a first calculus or algebra course go to small mechanical slips, not to misunderstood ideas. A forgotten inner derivative or a matrix product taken in the wrong order will sink an answer that was otherwise right.

## The basic idea

Each rule breaks a hard problem into easy ones.

The **power rule** says the derivative of xⁿ is n·xⁿ⁻¹. So x⁵ becomes 5x⁴.

The **product rule** handles two functions multiplied together: differentiate the first and keep the second, then keep the first and differentiate the second, and add.

The **chain rule** handles a function inside a function: differentiate the outside, leave the inside alone, then multiply by the derivative of the inside. For (2x + 1)³ that gives 3(2x + 1)² × 2 = 6(2x + 1)².

The **fundamental theorem of calculus** says differentiation and integration reverse each other, so you can find an area by subtracting two values of an antiderivative.

## How it works

Example: A full-size soccer ball must measure 68 to 70 cm around, which makes its radius about 11 cm. The volume of a sphere is V = (4/3)πr³. The power rule gives dV/dr = 4πr², which is the ball's surface area, about 1,521 cm² at r = 11. So if you pump the ball and its radius grows by 0.1 cm, the volume grows by roughly 1,521 × 0.1 = 152 cm³. Working out both volumes exactly gives 153 cm³. The derivative got you within 1% with one multiplication.

On the algebra side, the **dot product** multiplies matching entries and adds: (1, 2) · (4, −2) = 4 − 4 = 0. A zero means the two vectors are perpendicular.

To **multiply matrices**, take the dot product of each row on the left with each column on the right. That only works if the left matrix has as many columns as the right one has rows.

The **determinant** of a 2 × 2 matrix with rows (a, b) and (c, d) is ad − bc. If it's zero, the matrix squashes the plane flat and has no inverse.

## Watch out for

The derivative of a product isn't the product of the derivatives. Try x² × x³, which is x⁵ with derivative 5x⁴. Multiplying the separate derivatives gives 2x × 3x² = 6x³, which is wrong. The product rule gives 2x·x³ + x²·3x² = 5x⁴.

## Questions

Type: short
Q: What is the derivative of x⁵?
A: 5x⁴
Also: 5x^4
Choices: x⁴ ; 5x⁵ ; x⁶/6
Why: Bring the exponent down in front and lower it by one.

Type: short
Q: What is the derivative of (2x + 1)³?
A: 6(2x + 1)²
Also: 6(2x+1)^2
Choices: 3(2x + 1)² ; 6x² ; 2(2x + 1)³
Why: The outside gives 3(2x + 1)², and the chain rule multiplies by the inside's derivative, 2.

Type: short
Q: Which quantity equals the derivative of a sphere's volume with respect to its radius?
A: Its surface area
Also: surface area ; 4πr²
Choices: Its circumference ; Its diameter ; Half its volume
Why: Growing the radius slightly adds a thin shell whose volume is surface area times thickness.

Type: short
Q: What does the product rule give for the derivative of x² times sin x?
A: 2x sin x + x² cos x
Choices: 2x cos x ; 2x sin x ; x² cos x − 2x sin x
Why: Differentiate one factor at a time, keeping the other, and add the results.

Type: short
Q: What is the dot product of (1, 2) and (4, −2)?
A: 0
Also: zero
Choices: 8 ; −8 ; 4
Why: 1 × 4 + 2 × (−2) = 0, so the vectors are perpendicular.

Type: short
Q: A is a 2 × 3 matrix. Which size of B lets you compute AB?
A: 3 × 4
Choices: 2 × 3 ; 2 × 2 ; 4 × 3
Why: A has 3 columns, so B needs 3 rows.

Type: short
Q: What is the determinant of the matrix with rows (3, 6) and (2, 4)?
A: 0
Also: zero
Choices: 24 ; 12 ; −12
Why: 3 × 4 − 6 × 2 = 0, so this matrix has no inverse.
