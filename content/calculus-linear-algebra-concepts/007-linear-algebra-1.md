---
id: linear-algebra-1
title: Vector, Dot product and 6 more
unit: linear-algebra
visuals: cmap:Vector ; Dot product ; Matrix ; Matrix multiplication ; Determinant ; Inverse ; Eigenvector ; Linear independence | links
---

## Why it matters

The ideas behind change and structure: limits, derivatives, integrals, vectors and matrices, explained for understanding rather than calculation.

## The basic idea

What is a vector? A quantity with magnitude and direction, or an ordered list of numbers.

What does the dot product tell you? How aligned two vectors are; zero means perpendicular.

What does a matrix represent? A linear transformation or a table of numbers.

Why is matrix multiplication not commutative? Applying transformations in a different order gives different results.

What does a determinant tell you? How a transformation scales area or volume, and whether it is invertible.

When does a matrix have an inverse? When its determinant is nonzero.

What is an eigenvector? A direction that a transformation only stretches, not rotates.

What does linear independence mean? No vector in the set can be built from the others.

## How it works

Vector: Can be added and scaled.

Dot product: Sum of products of components.

Matrix: Multiplying applies the transformation.

Matrix multiplication: Composition of operations.

Determinant: Zero means collapse to lower dimension.

Inverse: The inverse undoes the transformation.

Eigenvector: Eigenvalue is the stretch factor.

Linear independence: Basis vectors are independent.

## Watch out for

Vector: Position vs direction vectors differ in meaning.

Dot product: Depends on length too.

Matrix: Order of multiplication matters.

Matrix multiplication: Dimensions must match.

Determinant: Costly to compute for big matrices.

Inverse: Numerically unstable if nearly singular.

Eigenvector: Not all matrices have real eigenvectors.

Linear independence: Dependence means redundancy.

## Questions

Type: recall
Q: What is a vector?
A: A quantity with magnitude and direction, or an ordered list of numbers.
Choices: Write the augmented matrix, row reduce, check consistency, back-substitute. ; Applying transformations in a different order gives different results.
Why: Can be added and scaled. Position vs direction vectors differ in meaning.

Type: recall
Q: What does the dot product tell you?
A: How aligned two vectors are, zero means perpendicular.
Choices: Its eigenvalues are real and its eigenvectors can be chosen orthogonal. ; The set of all vectors x with Ax = 0.
Why: Sum of products of components. Depends on length too.

Type: recall
Q: What does a matrix represent?
A: A linear transformation or a table of numbers.
Choices: Finds directions of greatest variance to reduce dimensions. ; Nonzero determinant, full rank, independent columns and trivial null space.
Why: Multiplying applies the transformation. Order of multiplication matters.

Type: recall
Q: Why is matrix multiplication not commutative?
A: Applying transformations in a different order gives different results.
Choices: Applies a linear transformation, such as a rotation, stretch or projection. ; The orthogonal directions along which data varies most, which are eigenvectors of the covariance matrix.
Why: Composition of operations. Dimensions must match.

Type: recall
Q: What does a determinant tell you?
A: How a transformation scales area or volume, and whether it is invertible.
Choices: They describe stretching along key directions, such as the stability of a system or principal axes of data. ; All vectors that can be built as linear combinations of them.
Why: Zero means collapse to lower dimension. Costly to compute for big matrices.

Type: short
Q: When does a matrix have an inverse?
A: When its determinant is nonzero.
Choices: When equations are dependent or contradictory. ; Swaps rows and columns.
Why: The inverse undoes the transformation. Numerically unstable if nearly singular.

Type: recall
Q: What is an eigenvector?
A: A direction that a transformation only stretches, not rotates.
Choices: Applying transformations in a different order gives different results. ; Which vector x the transformation A maps onto b.
Why: Eigenvalue is the stretch factor. Not all matrices have real eigenvectors.

Type: recall
Q: What does linear independence mean?
A: No vector in the set can be built from the others.
Choices: Which vector x the transformation A maps onto b. ; No, AB and BA are generally different.
Why: Basis vectors are independent. Dependence means redundancy.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Vector, Dot product, Matrix, Matrix multiplication).
Model: What is a vector? A quantity with magnitude and direction, or an ordered list of numbers. What does the dot product tell you? How aligned two vectors are, zero means perpendicular. What does a matrix represent? A linear transformation or a table of numbers.
