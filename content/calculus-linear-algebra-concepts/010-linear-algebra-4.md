---
id: linear-algebra-4
title: Orthogonality, Projection and 6 more
unit: linear-algebra
visuals: cmap:Orthogonality ; Projection ; Least squares ; PCA idea ; Transpose ; Symmetric matrix ; Singular matrix ; SVD idea | links
builds_on: linear-algebra-3
---

## The basic idea

What does it mean for vectors to be orthogonal? Their dot product is zero, so they are perpendicular.

What is the projection of a vector onto another? The component of the first vector along the direction of the second.

What does least squares regression minimize? The sum of squared differences between observed and predicted values.

What does principal component analysis find? The orthogonal directions along which data varies most, which are eigenvectors of the covariance matrix.

What does the transpose of a matrix do? Swaps rows and columns.

What is special about a real symmetric matrix? Its eigenvalues are real and its eigenvectors can be chosen orthogonal.

What is a singular matrix? A square matrix with zero determinant that has no inverse.

What does the singular value decomposition do? Factors any matrix into a rotation, a stretch and another rotation.

## How it works

Orthogonality: Orthogonal directions carry independent information.

Projection: It is the closest point on that line to the vector.

Least squares: It projects the data vector onto the column space of the design matrix.

PCA idea: Keeping the top directions compresses data with minimal variance lost.

Transpose: It reflects entries across the main diagonal.

Symmetric matrix: It corresponds to a stretch along perpendicular axes.

Singular matrix: Its columns are dependent, so it collapses some direction.

SVD idea: It exposes the most important directions of a transformation.

## Watch out for

Orthogonality: Orthogonal does not mean independent in a statistical sense unless variables are uncorrelated.

Projection: It loses the perpendicular component.

Least squares: Outliers get disproportionate weight because errors are squared.

PCA idea: It captures linear structure only, and the top variance directions are not always the most useful.

Transpose: The transpose of a product reverses order: (AB) transposed equals B transposed times A transposed.

Symmetric matrix: This is why covariance matrices are nicely behaved.

Singular matrix: Near-singular matrices are numerically unstable even if technically invertible.

SVD idea: It is more expensive than simpler factorizations.

## Questions

Type: recall
Q: What does it mean for vectors to be orthogonal?
A: Their dot product is zero, so they are perpendicular.
Choices: A problem often becomes simpler in a better coordinate system, such as an eigenbasis where the matrix is diagonal. ; How a transformation scales area or volume, and whether it is invertible.
Why: Orthogonal directions carry independent information. Orthogonal does not mean independent in a statistical sense unless variables are uncorrelated.

Type: recall
Q: What is the projection of a vector onto another?
A: The component of the first vector along the direction of the second.
Choices: No vector in the set can be built from the others. ; How aligned two vectors are, zero means perpendicular.
Why: It is the closest point on that line to the vector. It loses the perpendicular component.

Type: recall
Q: What does least squares regression minimize?
A: The sum of squared differences between observed and predicted values.
Choices: No vector in the set can be built from the others. ; A problem often becomes simpler in a better coordinate system, such as an eigenbasis where the matrix is diagonal.
Why: It projects the data vector onto the column space of the design matrix. Outliers get disproportionate weight because errors are squared.

Type: recall
Q: What does principal component analysis find?
A: The orthogonal directions along which data varies most, which are eigenvectors of the covariance matrix.
Choices: A linearly independent set of vectors that spans the space, the number of them is the dimension. ; Their dot product is zero, so they are perpendicular.
Why: Keeping the top directions compresses data with minimal variance lost. It captures linear structure only, and the top variance directions are not always the most useful.

Type: short
Q: What does the transpose of a matrix do?
A: Swaps rows and columns.
Choices: When its determinant is nonzero. ; When equations are dependent or contradictory.
Why: It reflects entries across the main diagonal. The transpose of a product reverses order: (AB) transposed equals B transposed times A transposed.

Type: recall
Q: What is special about a real symmetric matrix?
A: Its eigenvalues are real and its eigenvectors can be chosen orthogonal.
Choices: The set of all vectors x with Ax = 0. ; A problem often becomes simpler in a better coordinate system, such as an eigenbasis where the matrix is diagonal.
Why: It corresponds to a stretch along perpendicular axes. This is why covariance matrices are nicely behaved.

Type: recall
Q: What is a singular matrix?
A: A square matrix with zero determinant that has no inverse.
Choices: The number of linearly independent columns, equal to the dimension of its column space. ; The sum of squared differences between observed and predicted values.
Why: Its columns are dependent, so it collapses some direction. Near-singular matrices are numerically unstable even if technically invertible.

Type: recall
Q: What does the singular value decomposition do?
A: Factors any matrix into a rotation, a stretch and another rotation.
Choices: All vectors that can be built as linear combinations of them. ; They describe stretching along key directions, such as the stability of a system or principal axes of data.
Why: It exposes the most important directions of a transformation. It is more expensive than simpler factorizations.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Orthogonality, Projection, Least squares, PCA idea).
Model: What does it mean for vectors to be orthogonal? Their dot product is zero, so they are perpendicular. What is the projection of a vector onto another? The component of the first vector along the direction of the second. What does least squares regression minimize? The sum of squared differences between observed and predicted values.
