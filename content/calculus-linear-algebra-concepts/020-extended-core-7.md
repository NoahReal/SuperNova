---
id: extended-core-7
title: Vectors, matrices, Gaussian elimination, determinants and inverses
unit: extended-core
visuals: photo:Gaussian elimination | links
builds_on: extended-core-6
photo_from: pre-course-calculus-linear-algeb/extended-core-7
sources: The Nine Chapters on the Mathematical Art, Wikipedia => https://en.wikipedia.org/wiki/The_Nine_Chapters_on_the_Mathematical_Art ;; Gaussian elimination, Wikipedia => https://en.wikipedia.org/wiki/Gaussian_elimination ;; Invertible matrix, Wikipedia => https://en.wikipedia.org/wiki/Invertible_matrix ;; Dot product, Wikipedia => https://en.wikipedia.org/wiki/Dot_product
---

## Why it matters

In this lesson: Vectors, Dot product, Matrices and matrix multiplication, Systems of equations, Gaussian elimination, Determinant and Inverse matrix.

Solving many equations at once is one of the oldest problems in mathematics and one of the most used today: weather models, airline schedules and engineering simulations solve systems with millions of unknowns. The method behind them is more than 2,000 years old.

## The basic idea

A **vector** has magnitude and direction and is written as a list of numbers. The **dot product** is the sum of products of matching components; it shows how aligned two vectors are and is zero for perpendicular vectors.

A **matrix** is a rectangular array of numbers that can represent a linear transformation. You can multiply two matrices only when the number of columns of the first equals the number of rows of the second.

A **linear system** can be written compactly as **Ax = b**, with the coefficients in matrix A, the unknowns in vector x and the right-hand sides in b.

**Gaussian elimination** uses three row operations, swapping rows, multiplying a row by a non-zero number and adding a multiple of one row to another, to reduce a system to triangular form. Then you solve from the bottom up by back-substitution. None of these operations changes the solution.

A **zero determinant** means the matrix squashes space and isn't invertible; the system then has no solution or infinitely many. A matrix has an **inverse** exactly when its determinant is non-zero, and then x = A^-1 b is the one solution.

## How it works

Example: The Nine Chapters. *The Nine Chapters on the Mathematical Art*, a Chinese text compiled by around the 1st century AD, includes a problem about three grades of grain. Three bundles of top grade, two of middle and one of low give 39 units; two, three and one give 34; one, two and three give 26. In modern notation: 3x + 2y + z = 39, 2x + 3y + z = 34, x + 2y + 3z = 26. The book solves it by arranging the numbers in a grid on a counting board and subtracting multiples of columns from each other, the same steps as Gaussian elimination, centuries before Carl Friedrich Gauss. The answers are x = 9 1/4, y = 4 1/4 and z = 2 3/4 units per bundle. Check the first equation: 3(9.25) + 2(4.25) + 2.75 = 27.75 + 8.5 + 2.75 = 39.

## Watch out for

Row operations must be applied to the whole row, including the right-hand side. Forgetting to update the b column is the most common elimination mistake, and it silently gives a wrong answer that looks fine.

## Questions

Type: short
Q: What does the dot product measure?
A: How aligned two vectors are, as the sum of products of their components
Also: alignment of two vectors
Choices: The area between two vectors ; The difference in their lengths ; The number of components
Why: It's zero when the vectors are perpendicular.

Type: short
Q: How can a linear system be written compactly?
A: As Ax = b
Also: Ax=b ; matrix equation
Choices: As A + x = b ; As x = A + b ; As A / x = b
Why: A holds the coefficients, x the unknowns and b the right-hand sides.

Type: short
Q: What does Gaussian elimination do?
A: Uses row operations to reduce a system to triangular form for easy solving
Also: row reduces the system
Choices: Finds eigenvalues directly ; Multiplies two matrices ; Computes the dot product
Why: Back-substitution then gives each unknown in turn.

Type: short
Q: Which ancient text solved a grain problem with a method like Gaussian elimination?
A: The Nine Chapters on the Mathematical Art
Also: Nine Chapters
Choices: Euclid's Elements ; The Rhind Papyrus ; Ptolemy's Almagest
Why: It worked with numbers arranged in a grid on a counting board.

Type: short
Q: Solve 3x + 2y + z = 39, 2x + 3y + z = 34 and x + 2y + 3z = 26. What is z?
A: 2.75
Also: 2 3/4 ; 11/4
Choices: 4.25 ; 9.25 ; 3
Why: Elimination gives x = 9.25, y = 4.25, z = 2.75.

Type: short
Q: When does a square matrix have an inverse?
A: When its determinant is non-zero
Also: nonzero determinant
Choices: When it's symmetric ; When all entries are positive ; When it has more rows than columns
Why: A zero determinant squashes space, which can't be undone.

Type: explain
Q: Why don't row operations change the solution of a linear system?
Model: Each row is an equation. Swapping equations, multiplying one by a non-zero number, or adding a multiple of one equation to another produces equations that are true for exactly the same values of the unknowns. So the solution set stays the same while the system gets simpler.
Why: Equivalent systems have the same solutions.
