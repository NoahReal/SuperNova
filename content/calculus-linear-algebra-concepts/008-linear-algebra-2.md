---
id: linear-algebra-2
title: Linear systems, linear combinations, span, basis and PCA
unit: linear-algebra
visuals: photo:Principal component analysis | links
builds_on: linear-algebra-1
sources: System of linear equations, Wikipedia => https://en.wikipedia.org/wiki/System_of_linear_equations ;; Principal component analysis, Wikipedia => https://en.wikipedia.org/wiki/Principal_component_analysis ;; Eigenface, Wikipedia => https://en.wikipedia.org/wiki/Eigenface ;; Basis (linear algebra), Wikipedia => https://en.wikipedia.org/wiki/Basis_(linear_algebra)
---

## Why it matters

In this lesson: Systems of equations, Principal component analysis, Dot product, Linear combinations, Linear independence, Span and Basis and dimension.

Data scientists handle tables with hundreds of columns, and engineers solve systems with thousands of unknowns. The ideas here, which vectors can be built from which and how many directions really matter, are how they shrink big problems down to the parts that count.

## The basic idea

A **system of linear equations** asks for values that satisfy several equations at once. It has one solution, none (the equations contradict each other) or infinitely many (some equations repeat information). For example, x + y = 10 and 2x + 3y = 24 give x = 6, y = 4.

A **vector** has magnitude and direction and is written as an ordered list of numbers. The **dot product** measures how much two vectors point the same way: it equals the product of their lengths times the cosine of the angle between them.

A **linear combination** is a sum of vectors, each multiplied by a number. The **span** of a set of vectors is everything you can build that way. Vectors are **linearly independent** when the only combination that gives zero uses all-zero coefficients, so none is redundant.

A **basis** is a linearly independent set that spans the space. The number of vectors in any basis is the **dimension**. In the plane, (1, 0) and (0, 1) form a basis, so the plane is two-dimensional; (1, 1) and (1, -1) are another basis of the same plane.

**Principal component analysis** (PCA), introduced by Karl Pearson in 1901, finds the directions in data with the greatest variance, so you can describe the data with fewer dimensions and lose little.

## How it works

Example: Eigenfaces. In 1991 Matthew Turk and Alex Pentland at MIT used PCA for face recognition. A small greyscale photo of 100 x 100 pixels is a vector with 10,000 numbers. But faces don't vary freely in all 10,000 directions; they share structure. PCA on a set of face photos found a few dozen key directions, called eigenfaces, that captured most of the variation. Each face could then be stored as a linear combination of perhaps 50 eigenfaces: 50 numbers instead of 10,000, a 200-fold compression. Recognizing someone meant comparing those short lists of numbers. Modern systems use neural networks instead, but the idea of finding a small basis for data remains central.

## Watch out for

Three vectors in a plane can't be linearly independent: a two-dimensional space has room for only two independent directions. In general, more vectors than the dimension always means at least one is a combination of the others.

## Questions

Type: short
Q: Solve x + y = 10 and 2x + 3y = 24. What is x?
A: 6
Also: x = 6
Choices: 4 ; 10 ; 8
Why: From the first, y = 10 - x; then 2x + 30 - 3x = 24 gives x = 6 and y = 4.

Type: short
Q: When does a linear system fail to have a unique solution?
A: When its equations are dependent or contradictory
Also: dependent or inconsistent equations
Choices: When all coefficients are positive ; When it has two equations ; When the answer is a fraction
Why: Repeated information gives infinitely many solutions; contradictions give none.

Type: short
Q: What is a linear combination of vectors?
A: A sum of vectors each multiplied by a number
Also: scaled vectors added together
Choices: The dot product of two vectors ; A vector of length one ; A matrix with one row
Why: For example, 2(1, 0) + 3(0, 1) = (2, 3).

Type: short
Q: What is the span of a set of vectors?
A: All vectors that can be built as linear combinations of them
Also: all linear combinations
Choices: The longest vector in the set ; The number of vectors ; The angle between them
Why: Two independent vectors in the plane span the whole plane.

Type: short
Q: What is the dimension of a vector space?
A: The number of vectors in any basis
Also: size of a basis
Choices: The number of all its vectors ; The length of its longest vector ; The number of equations describing it
Why: Every basis of the same space has the same count.

Type: short
Q: About how many numbers did Turk and Pentland need to store a face as a combination of eigenfaces?
A: About 50
Also: a few dozen
Choices: About 10,000 ; About 1 million ; About 2
Why: A few dozen eigenfaces captured most of the variation in 10,000-pixel images.

Type: explain
Q: Why can PCA describe data with fewer dimensions without losing much information?
Model: Real data usually doesn't vary equally in every direction; most of the spread lies along a few directions. PCA finds those directions of greatest variance and keeps them, dropping directions where the data barely changes. Each point can then be described by its coordinates along the few kept directions.
Why: Low-variance directions carry little information.
