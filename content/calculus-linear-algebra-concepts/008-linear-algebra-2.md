---
id: linear-algebra-2
title: Systems of equations, Principal component analysis and Vector
unit: linear-algebra
visuals: cmap:Systems of equations ; Principal component analysis ; Vector ; Dot product ; Linear combination ; Linear independence ; Span ; Basis and dimension | links
builds_on: linear-algebra-1
---

## Why it matters

In this lesson: Systems of equations, Principal component analysis, Vector, Dot product, Linear combination, Linear independence, Span and Basis and dimension.

## The basic idea

When does a linear system have no unique solution? When equations are dependent or contradictory.

What does PCA do? Finds directions of greatest variance to reduce dimensions.

What is a vector, geometrically and algebraically? An object with magnitude and direction, written as an ordered list of numbers.

What does the dot product of two vectors measure? How much they point in the same direction, equal to the product of their lengths times cos of the angle between them.

What is a linear combination of vectors? A sum of vectors each multiplied by a scalar.

When are vectors linearly independent? When the only linear combination equal to zero is the one with all coefficients zero.

What is the span of a set of vectors? All vectors that can be built as linear combinations of them.

What is a basis of a vector space? A linearly independent set of vectors that spans the space; the number of them is the dimension.

## How it works

Systems of equations: Lines parallel or identical.

Principal component analysis: Uses eigenvectors of the covariance matrix.

Vector: It can be added and scaled, and those two operations define a vector space.

Dot product: Multiply matching components and sum.

Linear combination: It is how vectors are built from others.

Linear independence: None of them can be built from the others.

Span: It is the subspace they generate.

Basis and dimension: It gives every vector a unique coordinate representation.

## Watch out for

Systems of equations: Rank tells the story.

Principal component analysis: Loses interpretability.

Vector: A list of numbers is not a vector unless the operations make sense for the meaning.

Dot product: It is zero for perpendicular vectors, and it says nothing about magnitude alone.

Linear combination: Different combinations can produce the same result if vectors are dependent.

Linear independence: Dependent vectors add no new direction, so they waste dimensions.

Span: More vectors do not mean a larger span if some are dependent.

Basis and dimension: A space has many bases, and coordinates change when the basis does.

## Questions

Type: short
Q: When does a linear system have no unique solution?
A: When equations are dependent or contradictory.
Choices: Swaps rows and columns. ; When its determinant is nonzero.
Why: Lines parallel or identical. Rank tells the story.

Type: recall
Q: What does PCA do?
A: Finds directions of greatest variance to reduce dimensions.
Choices: Applies a linear transformation, such as a rotation, stretch or projection. ; The number of linearly independent columns, equal to the dimension of its column space.
Why: Uses eigenvectors of the covariance matrix. Loses interpretability.

Type: recall
Q: What is a vector, geometrically and algebraically?
A: An object with magnitude and direction, written as an ordered list of numbers.
Choices: Nonzero determinant, full rank, independent columns and trivial null space. ; A direction that a transformation only stretches, not rotates.
Why: It can be added and scaled, and those two operations define a vector space. A list of numbers is not a vector unless the operations make sense for the meaning.

Type: recall
Q: What does the dot product of two vectors measure?
A: How much they point in the same direction, equal to the product of their lengths times cos of the angle between them.
Choices: A sum of vectors each multiplied by a scalar. ; A quantity with magnitude and direction, or an ordered list of numbers.
Why: Multiply matching components and sum. It is zero for perpendicular vectors, and it says nothing about magnitude alone.

Type: recall
Q: What is a linear combination of vectors?
A: A sum of vectors each multiplied by a scalar.
Choices: A linear transformation or a table of numbers. ; The sum of squared differences between observed and predicted values.
Why: It is how vectors are built from others. Different combinations can produce the same result if vectors are dependent.

Type: recall
Q: When are vectors linearly independent?
A: When the only linear combination equal to zero is the one with all coefficients zero.
Choices: Factors any matrix into a rotation, a stretch and another rotation. ; The orthogonal directions along which data varies most, which are eigenvectors of the covariance matrix.
Why: None of them can be built from the others. Dependent vectors add no new direction, so they waste dimensions.

Type: recall
Q: What is the span of a set of vectors?
A: All vectors that can be built as linear combinations of them.
Choices: No vector in the set can be built from the others. ; How aligned two vectors are, zero means perpendicular.
Why: It is the subspace they generate. More vectors do not mean a larger span if some are dependent.

Type: recall
Q: What is a basis of a vector space?
A: A linearly independent set of vectors that spans the space, the number of them is the dimension.
Choices: Write the augmented matrix, row reduce, check consistency, back-substitute. ; Nonzero determinant, full rank, independent columns and trivial null space.
Why: It gives every vector a unique coordinate representation. A space has many bases, and coordinates change when the basis does.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Systems of equations, Principal component analysis, Vector, Dot product).
Model: When does a linear system have no unique solution? When equations are dependent or contradictory. What does PCA do? Finds directions of greatest variance to reduce dimensions. What is a vector, geometrically and algebraically? An object with magnitude and direction, written as an ordered list of numbers.

Type: explain
Q: Compare Systems of equations and Principal component analysis. What is each one, and what is the key difference between them?
Model: When does a linear system have no unique solution? When equations are dependent or contradictory. What does PCA do? Finds directions of greatest variance to reduce dimensions.

Type: explain
Q: Compare Vector and Dot product. What is each one, and what is the key difference between them?
Model: What is a vector, geometrically and algebraically? An object with magnitude and direction, written as an ordered list of numbers. What does the dot product of two vectors measure? How much they point in the same direction, equal to the product of their lengths times cos of the angle between them.
