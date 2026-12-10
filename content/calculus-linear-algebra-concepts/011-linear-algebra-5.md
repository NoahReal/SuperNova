---
id: linear-algebra-5
title: Change of basis, Null space and 2 more
unit: linear-algebra
visuals: cmap:Change of basis ; Null space ; Invertibility conditions ; Solving a linear system | links
builds_on: linear-algebra-4
---

## The basic idea

Why change basis? A problem often becomes simpler in a better coordinate system, such as an eigenbasis where the matrix is diagonal.

What is the null space of A? The set of all vectors x with Ax = 0.

Which statements are equivalent to a square matrix being invertible? Nonzero determinant, full rank, independent columns and trivial null space.

What is the usual order for solving Ax = b by elimination? Write the augmented matrix, row reduce, check consistency, back-substitute.

## How it works

Change of basis: The same vector has different coordinates in different bases.

Null space: It records which directions the transformation crushes to zero.

Invertibility conditions: These conditions all say the transformation does not collapse any direction.

Solving a linear system: Row operations do not change the solution set.

## Watch out for

Change of basis: Changing basis does not change the underlying transformation.

Null space: Rank plus nullity equals the number of columns.

Invertibility conditions: If any one fails, all of them fail.

Solving a linear system: An inconsistent row means there is no solution.

## Questions

Type: recall
Q: Why change basis?
A: A problem often becomes simpler in a better coordinate system, such as an eigenbasis where the matrix is diagonal.
Choices: Write the augmented matrix, row reduce, check consistency, back-substitute. ; A nonzero vector whose direction is unchanged by A, only scaled, so Av = lambda v.
Why: The same vector has different coordinates in different bases. Changing basis does not change the underlying transformation.

Type: recall
Q: What is the null space of A?
A: The set of all vectors x with Ax = 0.
Choices: No vector in the set can be built from the others. ; How aligned two vectors are, zero means perpendicular.
Why: It records which directions the transformation crushes to zero. Rank plus nullity equals the number of columns.

Type: recall
Q: Which statements are equivalent to a square matrix being invertible?
A: Nonzero determinant, full rank, independent columns and trivial null space.
Choices: Their dot product is zero, so they are perpendicular. ; The orthogonal directions along which data varies most, which are eigenvectors of the covariance matrix.
Why: These conditions all say the transformation does not collapse any direction. If any one fails, all of them fail.

Type: recall
Q: What is the usual order for solving Ax = b by elimination?
A: Write the augmented matrix, row reduce, check consistency, back-substitute.
Choices: A square matrix with zero determinant that has no inverse. ; A linear transformation or a table of numbers.
Why: Row operations do not change the solution set. An inconsistent row means there is no solution.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Change of basis, Null space, Invertibility conditions, Solving a linear system).
Model: Why change basis? A problem often becomes simpler in a better coordinate system, such as an eigenbasis where the matrix is diagonal. What is the null space of A? The set of all vectors x with Ax = 0. Which statements are equivalent to a square matrix being invertible? Nonzero determinant, full rank, independent columns and trivial null space.
