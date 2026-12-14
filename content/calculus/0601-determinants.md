---
id: determinants
title: Determinants and inverses
unit: linear
visuals: photo:Determinant | cmap:Determinant ; Area scaling ; Inverse matrix ; Singular matrices ; Rank
photo_from: calculus-linear-algebra-concepts/linear-algebra-3
builds_on: systems
---

## Why it matters

The determinant is a single number that tells you whether a transformation can be undone, and how much it stretches space. It is a quick test used throughout science and engineering.

## The basic idea

For a 2 by 2 matrix [[a, b], [c, d]], the determinant is ad − bc. Geometrically, it is the factor by which the transformation scales areas: determinant 3 triples areas; a negative determinant also flips orientation, like a mirror.

If the determinant is 0, the matrix squashes space into a line or point, losing information. Such a matrix is singular and has no inverse.

## How it works

The inverse matrix A⁻¹ undoes A: A⁻¹A = I. For a 2 by 2 matrix it is (1 ÷ det) × [[d, −b], [−c, a]], which only works when the determinant is not zero.

A system Ax = b has exactly one solution when A has an inverse: x = A⁻¹b. If det A = 0, there are either no solutions or infinitely many.

## A closer look

In 3D graphics, a negative determinant warns that a model has been mirrored, which flips which side of each surface faces out and can make objects render inside-out. Engineers also use determinants near zero as a warning that a structure or system is close to unstable.

## Watch out for

Computers rarely compute inverses directly to solve systems; elimination is faster and more accurate, but the determinant idea still explains when a solution exists.
## Questions

Type: short
Q: Find the determinant of [[3, 1], [2, 4]].
A: 10.
Also: 10
Why: 3 × 4 − 1 × 2.

Type: recall
Q: Find the determinant of [[2, 4], [1, 2]], and say whether it has an inverse.
A: 0; it has no inverse (singular).
Why: 4 − 4 = 0.

Type: recall
Q: A transformation has determinant 5. What happens to the area of a shape?
A: It is multiplied by 5.
Why: Area scaling factor.

Type: recall
Q: What does a negative determinant indicate?
A: The transformation flips orientation, like a mirror.
Why: And scales area by its absolute value.

Type: explain
Q: In two to four sentences of your own, explain determinants and inverses, with one specific example.
Model: For a 2 by 2 matrix [[a, b], [c, d]], the determinant is ad − bc. Geometrically, it is the factor by which the transformation scales areas: determinant 3 triples areas; a negative determinant also flips orientation, like a mirror.
