---
id: linear-algebra-3
title: Matrix as transformation, Matrix multiplication order and 6 more
unit: linear-algebra
visuals: cmap:Matrix as transformation ; Matrix multiplication order ; Identity and inverse ; Determinant ; Solving linear systems ; Rank ; Eigenvectors ; Eigenvalue use | links
builds_on: linear-algebra-2
---

## The basic idea

What does multiplying a vector by a matrix do? Applies a linear transformation, such as a rotation, stretch or projection.

Is matrix multiplication commutative? No, AB and BA are generally different.

What does the inverse of a matrix A do? It undoes A, so A times its inverse is the identity matrix.

What does the determinant of a matrix represent geometrically? The factor by which the transformation scales area or volume, with a sign for orientation flips.

What does Ax = b ask? Which vector x the transformation A maps onto b.

What is the rank of a matrix? The number of linearly independent columns, equal to the dimension of its column space.

What is an eigenvector of a matrix A? A nonzero vector whose direction is unchanged by A, only scaled, so Av = lambda v.

Why do eigenvalues matter in applications? They describe stretching along key directions, such as the stability of a system or principal axes of data.

## How it works

Matrix as transformation: Columns show where the basis vectors land.

Matrix multiplication order: Composing transformations depends on which is applied first.

Identity and inverse: Applying a transformation then its inverse returns every vector to where it started.

Determinant: A zero determinant squashes space into a lower dimension.

Solving linear systems: Row reduction manipulates the equations without changing the solutions.

Rank: It counts how many dimensions the output can actually fill.

Eigenvectors: The scale factor lambda is the eigenvalue.

Eigenvalue use: Repeated application of A scales each eigen-direction by lambda each time.

## Watch out for

Matrix as transformation: It cannot translate, because linear maps fix the origin.

Matrix multiplication order: It is also only defined when inner dimensions match.

Identity and inverse: Only square matrices with nonzero determinant have an inverse.

Determinant: A zero determinant means the matrix is not invertible.

Solving linear systems: Systems can have no solution, one solution or infinitely many.

Rank: Rank below the number of columns means information is lost.

Eigenvectors: Not every real matrix has real eigenvectors, as with a pure rotation.

Eigenvalue use: Large eigenvalues dominate long-run behaviour.

## Questions

Type: recall
Q: What does multiplying a vector by a matrix do?
A: Applies a linear transformation, such as a rotation, stretch or projection.
Choices: A linearly independent set of vectors that spans the space, the number of them is the dimension. ; A quantity with magnitude and direction, or an ordered list of numbers.
Why: Columns show where the basis vectors land. It cannot translate, because linear maps fix the origin.

Type: recall
Q: Is matrix multiplication commutative?
A: No, AB and BA are generally different.
Choices: Write the augmented matrix, row reduce, check consistency, back-substitute. ; Applying transformations in a different order gives different results.
Why: Composing transformations depends on which is applied first. It is also only defined when inner dimensions match.

Type: recall
Q: What does the inverse of a matrix A do?
A: It undoes A, so A times its inverse is the identity matrix.
Choices: The sum of squared differences between observed and predicted values. ; They describe stretching along key directions, such as the stability of a system or principal axes of data.
Why: Applying a transformation then its inverse returns every vector to where it started. Only square matrices with nonzero determinant have an inverse.

Type: recall
Q: What does the determinant of a matrix represent geometrically?
A: The factor by which the transformation scales area or volume, with a sign for orientation flips.
Choices: The component of the first vector along the direction of the second. ; An object with magnitude and direction, written as an ordered list of numbers.
Why: A zero determinant squashes space into a lower dimension. A zero determinant means the matrix is not invertible.

Type: recall
Q: What does Ax = b ask?
A: Which vector x the transformation A maps onto b.
Choices: The component of the first vector along the direction of the second. ; Their dot product is zero, so they are perpendicular.
Why: Row reduction manipulates the equations without changing the solutions. Systems can have no solution, one solution or infinitely many.

Type: recall
Q: What is the rank of a matrix?
A: The number of linearly independent columns, equal to the dimension of its column space.
Choices: The sum of squared differences between observed and predicted values. ; Factors any matrix into a rotation, a stretch and another rotation.
Why: It counts how many dimensions the output can actually fill. Rank below the number of columns means information is lost.

Type: recall
Q: What is an eigenvector of a matrix A?
A: A nonzero vector whose direction is unchanged by A, only scaled, so Av = lambda v.
Choices: How aligned two vectors are, zero means perpendicular. ; Finds directions of greatest variance to reduce dimensions.
Why: The scale factor lambda is the eigenvalue. Not every real matrix has real eigenvectors, as with a pure rotation.

Type: recall
Q: Why do eigenvalues matter in applications?
A: They describe stretching along key directions, such as the stability of a system or principal axes of data.
Choices: Applying transformations in a different order gives different results. ; The orthogonal directions along which data varies most, which are eigenvectors of the covariance matrix.
Why: Repeated application of A scales each eigen-direction by lambda each time. Large eigenvalues dominate long-run behaviour.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Matrix as transformation, Matrix multiplication order, Identity and inverse, Determinant).
Model: What does multiplying a vector by a matrix do? Applies a linear transformation, such as a rotation, stretch or projection. Is matrix multiplication commutative? No, AB and BA are generally different. What does the inverse of a matrix A do? It undoes A, so A times its inverse is the identity matrix.
