---
id: matrices
title: Matrices and matrix multiplication
unit: vectors
visuals: photo:Matrix multiplication | cmap:Matrices ; Matrix-vector multiplication ; Transformations ; Matrix multiplication ; Identity matrix
photo_from: calculus-linear-algebra-concepts/linear-algebra-1
builds_on: vectors
sources: Matrix (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Matrix_(mathematics) ;; Matrix multiplication, Wikipedia => https://en.wikipedia.org/wiki/Matrix_multiplication ;; Rotation matrix, Wikipedia => https://en.wikipedia.org/wiki/Rotation_matrix
---

## Why it matters

In this lesson: matrices, matrix-vector multiplication, transformations, matrix multiplication and the identity matrix.

Every time a video game turns the camera, a phone rotates a photo or a neural network processes an input, a matrix is multiplying vectors. Matrices are the machines of linear algebra: they take vectors in and send transformed vectors out, millions of times a second.

## The basic idea

A matrix is a rectangular grid of numbers, described by its rows and columns. A 2 × 2 matrix has two rows and two columns.

Multiplying a matrix by a vector produces a new vector. Each entry of the result is the dot product of one row of the matrix with the vector. For the matrix with rows (2, 1) and (0, 3), times the vector (4, 5): the first entry is 2 × 4 + 1 × 5 = 13 and the second is 0 × 4 + 3 × 5 = 15, so the result is (13, 15).

The best way to understand a matrix is as a transformation of space. Its columns show where the basic arrows (1, 0) and (0, 1) end up, and every other vector follows along.

## How it works

Some matrices do familiar things. The matrix with rows (2, 0) and (0, 2) doubles every vector: (3, 1) becomes (6, 2). The matrix with rows (0, −1) and (1, 0) rotates every vector 90° counterclockwise: (3, 1) becomes (−1, 3). The identity matrix, with rows (1, 0) and (0, 1), changes nothing, just like multiplying a number by 1.

Multiplying two matrices combines two transformations into one. Entry (i, j) of the product AB is the dot product of row i of A with column j of B. With A having rows (1, 2) and (3, 4), and B having rows (0, 1) and (1, 0), AB has rows (2, 1) and (4, 3), while BA has rows (3, 4) and (1, 2). The order matters: AB means "do B first, then A", and doing things in a different order usually gives a different result.

Example: Rotation by any angle θ uses the matrix with rows (cos θ, −sin θ) and (sin θ, cos θ). For a 30° turn that is about (0.866, −0.5) and (0.5, 0.866). A graphics card in a game applies matrices like this to every corner of every 3D model, many times per frame, to move, turn and project the scene onto your screen. The word "matrix" itself was coined by the English mathematician James Joseph Sylvester in 1850, and his friend Arthur Cayley went on to develop the algebra of multiplying matrices.

## Watch out for

The most common mistake is assuming AB = BA, as it would for ordinary numbers. Matrix multiplication is generally not commutative, as the example above shows. A second is multiplying sizes that do not fit: the number of columns in the first matrix must equal the number of rows in the second, so a 2 × 3 matrix can multiply a 3 × 1 vector but not a 2 × 1 one.

## Questions

Type: short
Q: The matrix with rows (2, 1) and (0, 3) multiplies the vector (4, 5). What is the result?
A: (13, 15)
Choices: (8, 15) ; (13, 12) ; (6, 8)
Why: Row 1: 2 × 4 + 1 × 5 = 13; row 2: 0 × 4 + 3 × 5 = 15.

Type: short
Q: What does the matrix with rows (0, −1) and (1, 0) do to a vector?
A: Rotates it 90° counterclockwise
Also: rotates it 90 degrees ; a 90° rotation
Choices: Reflects it in the x-axis ; Doubles its length ; Rotates it 180°
Why: It sends (1, 0) to (0, 1) and (0, 1) to (−1, 0).

Type: short
Q: What does the identity matrix do to any vector?
A: Leaves it unchanged
Also: nothing ; keeps it the same
Choices: Doubles it ; Reverses it ; Sends it to zero
Why: The identity matrix acts like multiplying by 1.

Type: short
Q: In general, is AB equal to BA for matrices?
A: No
Choices: Yes, always ; Only for 2 × 2 matrices ; Only when both are square
Why: Matrix multiplication is not commutative; order changes the result.

Type: short
Q: Can a 2 × 3 matrix multiply a 3 × 1 vector?
A: Yes
Choices: No ; Only if the entries are positive ; Only if it is square
Why: The 3 columns of the matrix match the 3 rows of the vector, giving a 2 × 1 result.

Type: short
Q: What do the columns of a 2 × 2 matrix tell you?
A: Where (1, 0) and (0, 1) are sent
Also: where the basis vectors go ; the images of the basis vectors
Choices: The matrix's determinant ; The lengths of all vectors ; The angle of rotation
Why: Multiplying by (1, 0) picks out column 1, and by (0, 1) picks out column 2.

Type: short
Q: Who coined the word "matrix" in mathematics, in 1850?
A: James Joseph Sylvester
Also: Sylvester
Choices: Arthur Cayley ; Carl Friedrich Gauss ; Isaac Newton
Why: Sylvester named it; Cayley developed the algebra of matrices.

Type: explain
Q: Why does the order of matrix multiplication matter?
Model: Each matrix is a transformation, and AB means apply B first, then A. Doing transformations in a different order usually lands vectors in different places; for example, rotating then stretching sideways differs from stretching sideways then rotating. So AB and BA are usually different matrices.
Why: Thinking of matrices as actions explains why they do not commute like numbers.
