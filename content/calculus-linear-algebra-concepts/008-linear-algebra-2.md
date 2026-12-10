---
id: linear-algebra-2
title: Systems of equations, Principal component analysis and 6 more
unit: linear-algebra
visuals: cmap:Systems of equations ; Principal component analysis ; Vector ; Dot product ; Linear combination ; Linear independence ; Span ; Basis and dimension | links
builds_on: linear-algebra-1
---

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
Choices: When its determinant is nonzero. ; Swaps rows and columns.
Why: Lines parallel or identical. Rank tells the story.

Type: recall
Q: What does PCA do?
A: Finds directions of greatest variance to reduce dimensions.
Choices: How a transformation scales area or volume, and whether it is invertible. ; It undoes A, so A times its inverse is the identity matrix.
Why: Uses eigenvectors of the covariance matrix. Loses interpretability.

Type: recall
Q: What is a vector, geometrically and algebraically?
A: An object with magnitude and direction, written as an ordered list of numbers.
Choices: Factors any matrix into a rotation, a stretch and another rotation. ; They describe stretching along key directions, such as the stability of a system or principal axes of data.
Why: It can be added and scaled, and those two operations define a vector space. A list of numbers is not a vector unless the operations make sense for the meaning.

Type: recall
Q: What does the dot product of two vectors measure?
A: How much they point in the same direction, equal to the product of their lengths times cos of the angle between them.
Choices: A square matrix with zero determinant that has no inverse. ; No, AB and BA are generally different.
Why: Multiply matching components and sum. It is zero for perpendicular vectors, and it says nothing about magnitude alone.

Type: recall
Q: What is a linear combination of vectors?
A: A sum of vectors each multiplied by a scalar.
Choices: Factors any matrix into a rotation, a stretch and another rotation. ; The factor by which the transformation scales area or volume, with a sign for orientation flips.
Why: It is how vectors are built from others. Different combinations can produce the same result if vectors are dependent.

Type: recall
Q: When are vectors linearly independent?
A: When the only linear combination equal to zero is the one with all coefficients zero.
Choices: A nonzero vector whose direction is unchanged by A, only scaled, so Av = lambda v. ; A linearly independent set of vectors that spans the space, the number of them is the dimension.
Why: None of them can be built from the others. Dependent vectors add no new direction, so they waste dimensions.

Type: recall
Q: What is the span of a set of vectors?
A: All vectors that can be built as linear combinations of them.
Choices: Their dot product is zero, so they are perpendicular. ; The set of all vectors x with Ax = 0.
Why: It is the subspace they generate. More vectors do not mean a larger span if some are dependent.

Type: recall
Q: What is a basis of a vector space?
A: A linearly independent set of vectors that spans the space, the number of them is the dimension.
Choices: Factors any matrix into a rotation, a stretch and another rotation. ; A nonzero vector whose direction is unchanged by A, only scaled, so Av = lambda v.
Why: It gives every vector a unique coordinate representation. A space has many bases, and coordinates change when the basis does.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Systems of equations, Principal component analysis, Vector, Dot product).
Model: When does a linear system have no unique solution? When equations are dependent or contradictory. What does PCA do? Finds directions of greatest variance to reduce dimensions. What is a vector, geometrically and algebraically? An object with magnitude and direction, written as an ordered list of numbers.
