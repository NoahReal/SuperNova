---
id: linear-algebra-1
title: Vectors, dot products, matrices, determinants and eigenvectors
unit: linear-algebra
visuals: photo:Matrix multiplication | links
sources: Dot product, Wikipedia => https://en.wikipedia.org/wiki/Dot_product ;; Eigenvalues and eigenvectors, Wikipedia => https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors ;; PageRank, Wikipedia => https://en.wikipedia.org/wiki/PageRank ;; Determinant, Wikipedia => https://en.wikipedia.org/wiki/Determinant
---

## Why it matters

In this lesson: Vectors, Dot product, Matrices and matrix multiplication, Determinant and inverse, Eigenvectors and Linear independence.

Linear algebra runs much of modern technology: search engines, 3D graphics, recommendation systems and machine learning all come down to vectors and matrices. Its core ideas are few, and each has a clear picture behind it.

## The basic idea

A **vector** is a quantity with magnitude and direction, written as an ordered list of numbers such as (3, 4). The **dot product** of two vectors multiplies matching entries and adds them: (1, 2) · (3, 4) = 3 + 8 = 11. It measures how aligned they are; a dot product of zero means they are perpendicular. (3, 4) · (4, -3) = 12 - 12 = 0.

A **matrix** is a grid of numbers that represents a **linear transformation**: it moves, stretches, rotates or flips vectors. **Matrix multiplication** combines two transformations, and it isn't commutative: AB usually differs from BA, because doing transformations in a different order gives a different result.

The **determinant** of a square matrix tells how the transformation scales area or volume. For a 2 x 2 matrix with rows (a, b) and (c, d), it is ad - bc. A matrix has an **inverse**, a transformation that undoes it, exactly when its determinant is not zero. A zero determinant squashes space flat, and you can't un-squash it.

An **eigenvector** is a direction that a transformation only stretches, without turning. The stretch factor is the **eigenvalue**: Av = λv.

Vectors are **linearly independent** if none can be built from the others.

## How it works

Take A with rows (2, 1) and (1, 2). Its determinant is 2 x 2 - 1 x 1 = 3, so it triples areas and has an inverse. The vector (1, 1) goes to (3, 3), the same direction stretched 3 times: an eigenvector with eigenvalue 3. The vector (1, -1) goes to (1, -1): an eigenvector with eigenvalue 1. Any other direction gets turned.

Example: Google's PageRank. In 1998 Stanford graduate students Larry Page and Sergey Brin described PageRank, the ranking method behind Google's search engine. They pictured the web as a giant matrix: entry (i, j) gives the chance that a random surfer on page j clicks a link to page i. A page's importance is the long-run share of time the surfer spends there. Those shares form an eigenvector of the link matrix with eigenvalue 1: applying the matrix leaves the importance scores unchanged. Google computed it by multiplying a starting vector by the matrix again and again until it stopped changing, a calculation over billions of pages.

## Watch out for

The dot product of two vectors is a number, not a vector. And a zero dot product means perpendicular, not that one of the vectors is zero.

## Questions

Type: short
Q: What is the dot product of (1, 2) and (3, 4)?
A: 11
Choices: (3, 8) ; 10 ; 14
Why: Multiply matching entries and add: 1 x 3 + 2 x 4 = 11.

Type: short
Q: The dot product of two non-zero vectors is zero. What does that tell you?
A: They are perpendicular
Also: orthogonal ; at right angles
Choices: They are parallel ; They are equal ; One of them is longer
Why: The dot product equals the lengths times the cosine of the angle, and cos 90° = 0.

Type: short
Q: Why is matrix multiplication not commutative?
A: Doing transformations in a different order gives different results
Also: order matters
Choices: Matrices can't be multiplied twice ; The determinant changes sign ; Only square matrices commute
Why: Rotating then stretching differs from stretching then rotating.

Type: short
Q: What is the determinant of the matrix with rows (2, 1) and (1, 2)?
A: 3
Choices: 5 ; 4 ; 1
Why: ad - bc = 2 x 2 - 1 x 1 = 3.

Type: short
Q: When does a square matrix have an inverse?
A: When its determinant is not zero
Also: nonzero determinant
Choices: When it is symmetric ; When all entries are positive ; When its determinant is one
Why: A zero determinant squashes space flat, which can't be undone.

Type: short
Q: What is an eigenvector of a matrix?
A: A non-zero vector the matrix only stretches, without changing its direction
Also: Av = λv
Choices: A vector the matrix rotates 90 degrees ; Any column of the matrix ; A vector whose length is always one
Why: The stretch factor is the eigenvalue.

Type: explain
Q: Why is a web page's PageRank score an eigenvector of the link matrix?
Model: The link matrix moves a random surfer's chances of being on each page one click forward. In the long run the chances settle so that one more click leaves them unchanged. A vector the matrix leaves unchanged is an eigenvector with eigenvalue 1, and those settled chances are the PageRank scores.
Why: A steady state of a repeated transformation is an eigenvector.
