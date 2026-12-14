---
id: matrices
title: Matrices and matrix multiplication
unit: vectors
visuals: photo:Matrix multiplication | cmap:Matrices ; Matrix-vector multiplication ; Transformations ; Matrix multiplication ; Identity matrix
photo_from: calculus-linear-algebra-concepts/linear-algebra-1
builds_on: vectors
---

## Why it matters

A matrix is a grid of numbers, and multiplying by it transforms vectors: rotating, stretching or projecting them. Every 3D video game and every AI model performs billions of these multiplications a second.

## The basic idea

A matrix is a rectangular array, such as a 2 by 2 grid. Multiplying a matrix by a vector takes the dot product of each row with the vector: [[2, 0], [0, 3]] times (1, 1) gives (2, 3), stretching x by 2 and y by 3.

So a matrix is a transformation. [[0, −1], [1, 0]] rotates every vector 90 degrees counter-clockwise.

## How it works

Multiplying two matrices combines their transformations: do one, then the other. Entry (i, j) of AB is the dot product of row i of A with column j of B.

Order matters: AB is usually not equal to BA, because rotating then stretching is different from stretching then rotating. The identity matrix, with 1s on the diagonal and 0s elsewhere, leaves vectors unchanged.

## A closer look

Graphics cards were built to multiply matrices fast, transforming the vertices of 3D models into positions on your screen many times a second. That same ability is why GPUs became the hardware of AI: a neural network layer is essentially a matrix multiplication followed by a simple function.

## Watch out for

Matrices can only be multiplied when the inner sizes match: a 2 by 3 matrix times a 3 by 4 matrix gives 2 by 4.
## Questions

Type: short
Q: Multiply [[1, 2], [3, 4]] by the vector (1, 1).
A: (3, 7).
Also: (3, 7) ; (3,7)
Why: Row dot products: 1 + 2, 3 + 4.

Type: recall
Q: What transformation does [[2, 0], [0, 2]] perform?
A: It scales every vector by 2, doubling its length.
Why: Uniform stretch.

Type: short
Q: Is matrix multiplication commutative (is AB always equal to BA)?
A: No.
Also: no
Why: Order of transformations matters.

Type: recall
Q: Why are GPUs good for AI?
A: They are built to do huge numbers of matrix multiplications quickly, which is the core operation of neural networks.
Why: From graphics to AI.

Type: explain
Q: In two to four sentences of your own, explain matrices and matrix multiplication, with one specific example.
Model: A matrix is a rectangular array, such as a 2 by 2 grid. Multiplying a matrix by a vector takes the dot product of each row with the vector: [[2, 0], [0, 3]] times (1, 1) gives (2, 3), stretching x by 2 and y by 3.
