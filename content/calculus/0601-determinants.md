---
id: determinants
title: Determinants and inverses
unit: linear
visuals: photo:Determinant | cmap:Determinant ; Area scaling ; Inverse matrix ; Singular matrices ; Rank
photo_from: calculus-linear-algebra-concepts/linear-algebra-3
builds_on: systems
sources: Determinant, Wikipedia => https://en.wikipedia.org/wiki/Determinant ;; Invertible matrix, Wikipedia => https://en.wikipedia.org/wiki/Invertible_matrix
---

## Why it matters

In this lesson: determinant, area scaling, inverse matrix, singular matrices and rank.

A matrix moves every point of the plane at once. Before you use one, you often need to know two things: how much does it stretch or shrink things, and can you undo it? The determinant answers both with a single number. It turns up in 3D graphics, in solving equations and in changing variables in integrals.

## The basic idea

For a 2 by 2 matrix [[a, b], [c, d]], the **determinant** is ad − bc.

Picture the unit square, with area 1. The matrix turns it into a parallelogram whose sides are its two columns. The determinant is that parallelogram's area, with a sign. A determinant of 3 means every area triples. A determinant of 0.5 means areas are halved. A negative determinant means the plane has also been flipped over, like a mirror image.

If the determinant is 0, the whole plane is crushed onto a line or a point. Different points land on the same spot, so there's no way back.

## How it works

A matrix you can undo has an **inverse**, written A⁻¹. For the 2 by 2 case:

A⁻¹ = (1 ÷ det A) × [[d, −b], [−c, a]]

You swap a and d, change the signs of b and c, and divide by the determinant. Dividing by 0 is impossible, which is why a matrix with determinant 0 has no inverse. It is called **singular**.

The link to **rank** is direct. A 2 by 2 matrix with a non-zero determinant has rank 2: its rows are truly independent. If the determinant is 0, one row is a multiple of the other and the rank is 1 (or 0 if every entry is 0).

Example: A café sells x coffees at $3 and y muffins at $1 for $95 in total. Each coffee takes 1 minute to serve and each muffin 2 minutes to warm, 40 minutes in all. So 3x + y = 95 and x + 2y = 40. The matrix is [[3, 1], [1, 2]], with determinant 3 × 2 − 1 × 1 = 5. That isn't 0, so there is exactly one answer. The inverse is (1/5) × [[2, −1], [−1, 3]]. Multiply it by (95, 40): x = (190 − 40) ÷ 5 = 30 and y = (−95 + 120) ÷ 5 = 5. Check: 3 × 30 + 5 = 95, and 30 + 10 = 40.

Determinants also multiply. If A doubles areas and B triples them, doing both multiplies areas by 6: det(AB) = det A × det B.

## Watch out for

Doubling a 2 by 2 matrix doesn't double its determinant. Both side lengths double, so the area goes up by 4. Also, a determinant of 0 doesn't mean "no solution." The system Ax = b then has either no solutions or infinitely many, depending on b. Finally, computers rarely calculate an inverse to solve a system; elimination is faster and more accurate.

## Questions

Type: short
Q: Find the determinant of [[3, 1], [2, 4]].
A: 10
Choices: 14 ; 5 ; −10
Why: 3 × 4 − 1 × 2 = 12 − 2 = 10.

Type: short
Q: A matrix has determinant 5. A shape of area 4 is transformed by it. What is the new area?
A: 20
Also: 20 square units
Choices: 9 ; 5 ; 100
Why: The determinant is the factor by which every area is multiplied.

Type: short
Q: What does a negative determinant tell you?
A: The transformation flips the plane over
Also: it reverses orientation ; a mirror flip
Choices: The transformation shrinks everything ; The matrix has no inverse ; All its entries are negative
Why: Areas still scale by the size of the number, ignoring the sign.

Type: short
Q: Does [[2, 4], [1, 2]] have an inverse?
A: No, its determinant is 0
Also: no ; it is singular
Choices: Yes, its determinant is 8 ; Yes, its determinant is 4 ; No, its determinant is negative
Why: 2 × 2 − 4 × 1 = 0, so the matrix is singular.

Type: short
Q: What is the rank of [[2, 4], [1, 2]]?
A: 1
Also: one
Choices: 0 ; 2 ; 4
Why: The first row is twice the second, so only one row is independent.

Type: short
Q: If det A = 2 and det B = 3, what is det(AB)?
A: 6
Choices: 5 ; 1.5 ; 9
Why: One transformation follows the other, so the area factors multiply.

Type: short
Q: A 2 by 2 matrix has determinant 7. You multiply every entry by 2. What is the new determinant?
A: 28
Choices: 14 ; 7 ; 49
Why: Both sides of the parallelogram double, so its area grows by 4.

Type: explain
Q: Why can't you undo a transformation whose determinant is 0?
Model: It flattens the plane onto a line or a single point, so many different starting points end up in the same place. Given the result, you can't tell which point you started from. The inverse formula shows the same thing, because it would need you to divide by 0.
Why: Losing information is what makes a transformation impossible to reverse.
