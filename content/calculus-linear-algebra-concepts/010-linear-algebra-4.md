---
id: linear-algebra-4
title: Orthogonality, projection, least squares, symmetric matrices and SVD
unit: linear-algebra
visuals: photo:Orthogonality | links
builds_on: linear-algebra-3
sources: Least squares, Wikipedia => https://en.wikipedia.org/wiki/Least_squares ;; Ceres (dwarf planet), Wikipedia => https://en.wikipedia.org/wiki/Ceres_(dwarf_planet) ;; Vector projection, Wikipedia => https://en.wikipedia.org/wiki/Vector_projection ;; Singular value decomposition, Wikipedia => https://en.wikipedia.org/wiki/Singular_value_decomposition
---

## Why it matters

In this lesson: Orthogonality, Projection, Least squares, PCA, Transpose and symmetric matrices, Singular matrices and SVD.

Real data never fits a model perfectly. Least squares finds the best compromise, and it is the engine behind every line of best fit, every regression in a statistics course and many forecasts. Underneath it is a simple geometric idea: drop a perpendicular.

## The basic idea

Two vectors are **orthogonal** when their dot product is zero, meaning they are perpendicular.

The **projection** of a vector v onto a vector u is the part of v that points along u: (v · u / u · u) times u. Projecting (3, 4) onto (1, 1) gives (7/2)(1, 1) = (3.5, 3.5). What's left over, v minus its projection, is orthogonal to u.

**Least squares** fits a model by minimizing the sum of squared differences between observed and predicted values. Geometrically, it projects the data onto the set of predictions the model can make; the leftover errors are orthogonal to that set.

The **transpose** of a matrix swaps rows and columns. A **symmetric** matrix equals its own transpose; a real symmetric matrix has real eigenvalues, and its eigenvectors can be chosen orthogonal. **PCA** uses this: it finds the orthogonal directions where data varies most, the eigenvectors of the covariance matrix, which is symmetric.

A **singular matrix** is a square matrix with determinant zero and no inverse. The **singular value decomposition** (SVD) factors any matrix into a rotation, a stretch along the axes, and another rotation.

## How it works

Fitting a line y = a + bx to the points (1, 1), (2, 2) and (3, 2) by least squares gives a = 2/3 and b = 1/2. The predictions are 1.17, 1.67 and 2.17, so the errors are -0.17, +0.33 and -0.17. They add to zero, and no other line has a smaller sum of squared errors.

Example: Finding Ceres. On January 1, 1801, the Italian astronomer Giuseppe Piazzi discovered a moving point of light, Ceres, and followed it for about 40 days before it vanished into the Sun's glare. Astronomers had only a short arc of observations and couldn't predict where it would reappear. The 24-year-old Carl Friedrich Gauss fitted an orbit to the data using his method of least squares, balancing out the small errors in each measurement. In December 1801, astronomers pointed their telescopes where Gauss said, and Ceres was there. Adrien-Marie Legendre published the method first, in 1805, but Gauss's success with Ceres made it famous.

## Watch out for

Least squares squares the errors, so a single far-off point, an outlier, can pull the line strongly toward itself. Always look at a plot of the data before trusting a fitted line.

## Questions

Type: short
Q: What does it mean for two vectors to be orthogonal?
A: Their dot product is zero, so they are perpendicular
Also: perpendicular ; dot product zero
Choices: They have the same length ; They point the same way ; Their sum is zero
Why: Zero dot product means a 90-degree angle.

Type: short
Q: What is the projection of (3, 4) onto (1, 1)?
A: (3.5, 3.5)
Also: 3.5, 3.5 ; (7/2, 7/2)
Choices: (3, 4) ; (7, 7) ; (3, 0)
Why: (v · u / u · u) u = (7 / 2)(1, 1).

Type: short
Q: What does least squares regression minimize?
A: The sum of squared differences between observed and predicted values
Also: sum of squared errors ; sum of squared residuals
Choices: The largest single error ; The number of data points ; The slope of the line
Why: Squaring makes all errors positive and punishes big ones most.

Type: short
Q: Whose least squares orbit let astronomers find Ceres again in 1801?
A: Carl Friedrich Gauss
Also: Gauss
Choices: Isaac Newton ; Johannes Kepler ; Pierre-Simon Laplace
Why: He fitted an orbit to Piazzi's short arc of observations.

Type: short
Q: What is special about a real symmetric matrix?
A: Its eigenvalues are real and its eigenvectors can be chosen orthogonal
Also: real eigenvalues, orthogonal eigenvectors
Choices: Its determinant is always one ; It has no inverse ; All its entries are equal
Why: That's why PCA's directions are perpendicular.

Type: short
Q: What does the singular value decomposition do?
A: Factors any matrix into a rotation, a stretch and another rotation
Also: rotation, scaling, rotation
Choices: Finds a matrix's inverse only ; Adds two matrices ; Sorts a matrix's rows
Why: It works for every matrix, even non-square ones.

Type: explain
Q: Why are the errors from a least squares fit orthogonal to the fitted model's predictions?
Model: Least squares picks the prediction closest to the data, and the closest point in a flat space is found by dropping a perpendicular. So the best prediction is the projection of the data onto the model's possible predictions. The leftover errors point straight out from that space, which makes them orthogonal to it.
Why: Shortest distance always means perpendicular.
