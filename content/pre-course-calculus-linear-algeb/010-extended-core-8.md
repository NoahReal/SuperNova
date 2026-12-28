---
id: extended-core-8
title: Independence, basis, rank and eigenvectors
unit: extended-core
visuals: photo:Rank | links
builds_on: extended-core-7
sources: Eigenvalues and eigenvectors, Wikipedia => https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors ;; Grayscale, Wikipedia => https://en.wikipedia.org/wiki/Grayscale ;; Luma (video), Wikipedia => https://en.wikipedia.org/wiki/Luma_(video)
---

## Why it matters

In this lesson: Linear transformation, Linear independence, Span, Basis, Rank and Eigenvalue.

These words describe how much information a set of vectors or a matrix really carries. They're the part of linear algebra that feels most abstract at first, and the part that data science leans on most.

## The basic idea

A set of vectors is **linearly independent** if none of them can be built from the others by scaling and adding. If one can, it adds nothing new.

The **span** of a set of vectors is everything you can reach by scaling and adding them. Two independent arrows on a page span the whole page. Two arrows along the same line span only that line.

A **basis** is an independent set that spans the space: enough vectors to reach everything, and none to spare. Every basis of the same space has the same number of vectors, and that number is the **dimension**.

The **rank** of a matrix is the number of independent rows. It always equals the number of independent columns.

## How it works

A transformation is **linear** if it respects adding and scaling, so transforming u + v gives the same answer as transforming each and adding. Every matrix does this.

Some vectors keep their direction when a matrix acts on them. They're **eigenvectors**, and the factor they're stretched by is the **eigenvalue**: Av = λv. For the matrix with rows (2, 1) and (1, 2), the vector (1, 1) becomes (3, 3), so it's an eigenvector with eigenvalue 3. The vector (1, −1) stays (1, −1), so its eigenvalue is 1.

Example: Turning a colour photo grey is a linear transformation. Each pixel is a vector (R, G, B), and one long-used television standard computes brightness as 0.299R + 0.587G + 0.114B, giving green the most weight because our eyes are most sensitive to it. Set all three channels to that number and you have a 3 × 3 matrix with three identical rows. Only one row is independent, so its rank is 1: a three-dimensional space of colours has collapsed onto a single line of greys. A pure red pixel, (255, 0, 0), becomes 0.299 × 255 = 76. So does a dim grey pixel, (76, 76, 76). That's why software can't recover the true colours of a black-and-white photo by calculation alone. It can only guess.

## Watch out for

Independent doesn't mean perpendicular. The vectors (1, 0) and (1, 1) meet at 45 degrees and are still independent. And a shift isn't linear. Moving every point 5 units right sends the zero vector to (5, 0), and a linear transformation must send zero to zero.

## Questions

Type: short
Q: Which pair of vectors is linearly dependent?
A: (1, 3) and (2, 6)
Choices: (1, 0) and (1, 1) ; (1, 2) and (2, 1) ; (3, 0) and (0, 3)
Why: The second is exactly twice the first, so it adds no new direction.

Type: short
Q: How many vectors are in any basis of three-dimensional space?
A: 3
Also: three
Choices: 1 ; 2 ; 6
Why: Fewer can't reach everything, and more would be redundant. That count is the dimension.

Type: short
Q: What is the rank of a 3 × 3 matrix whose three rows are identical and not zero?
A: 1
Also: one
Choices: 0 ; 2 ; 3
Why: Rank counts independent rows, and copies of a row aren't independent of it.

Type: short
Q: The matrix with rows (2, 1) and (1, 2) turns (1, 1) into (3, 3). What is the eigenvalue?
A: 3
Also: three
Choices: 1 ; 2 ; 6
Why: The direction is unchanged and the length is multiplied by 3.

Type: short
Q: Which transformation of the plane is NOT linear?
A: Moving every point 5 units to the right
Choices: Rotating by 90 degrees about the origin ; Doubling every length from the origin ; Reflecting in the x-axis
Why: A linear transformation has to leave the zero vector where it is.

Type: short
Q: What is the span of two vectors that lie along the same line through the origin?
A: That line
Also: a line ; the line
Choices: The whole plane ; Only the two vectors ; All of three-dimensional space
Why: Scaling and adding vectors on one line never takes you off it.

Type: explain
Q: Why can't you get the exact original colours back from a grey version of a photo?
Model: The conversion replaces three numbers per pixel with one, using a matrix of rank 1. Many different colours produce the same grey, such as pure red and a dim grey. Since different inputs give the same output, the transformation has no inverse, and the lost information can't be calculated back.
Why: A matrix whose rank is below its size throws information away.
