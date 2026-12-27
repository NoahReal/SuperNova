---
id: linear-algebra-5
title: Change of basis, null space, invertibility and solving systems by elimination
unit: linear-algebra
visuals: photo:Change of basis | links
builds_on: linear-algebra-4
sources: Change of basis, Wikipedia => https://en.wikipedia.org/wiki/Change_of_basis ;; Kernel (linear algebra), Wikipedia => https://en.wikipedia.org/wiki/Kernel_(linear_algebra) ;; Fibonacci sequence, Wikipedia => https://en.wikipedia.org/wiki/Fibonacci_sequence ;; Gaussian elimination, Wikipedia => https://en.wikipedia.org/wiki/Gaussian_elimination
---

## Why it matters

In this lesson: Change of basis, Null space, Invertibility conditions and Solving a linear system.

Many hard problems become easy in the right coordinates. Change of basis is how physicists, engineers and programmers pick those coordinates, and the invertibility conditions tell you, in one glance, whether a system has exactly one answer.

## The basic idea

A **basis** is a set of independent directions used to describe every vector. **Changing basis** describes the same vector in new coordinates. A problem often becomes simpler in a better system, especially an **eigenbasis**, where a matrix just stretches each axis and acts like a list of numbers.

The **null space** of A is the set of all vectors x with Ax = 0, the inputs A crushes to zero. For A with rows (1, 2) and (2, 4), the second row is twice the first, and every multiple of (2, -1) is sent to zero.

For a square matrix, these statements are **equivalent**: A is invertible; its determinant is non-zero; it has full rank; its columns are linearly independent; its null space contains only the zero vector; and Ax = b has exactly one solution for every b. If one holds, they all do.

To **solve Ax = b by elimination**: write the augmented matrix, row reduce it to triangular form, check for a contradictory row like 0 = 5, then back-substitute. For x + y + z = 6, 2x + y - z = 1 and x - y + 2z = 5, elimination gives x = 1, y = 2, z = 3.

## How it works

Example: Fibonacci numbers in an eigenbasis. In his 1202 book *Liber Abaci*, Leonardo of Pisa, known as Fibonacci, described rabbits whose numbers grow as 1, 1, 2, 3, 5, 8, 13..., each term the sum of the two before. One step of the sequence is the matrix M with rows (1, 1) and (1, 0): it sends (F_n, F_(n-1)) to (F_(n+1), F_n). Computing the 20th term the direct way means multiplying by M 20 times. But M has eigenvalues φ = 1.618... (the golden ratio) and -0.618... In its eigenbasis, M just stretches one axis by 1.618 and the other by -0.618, so raising it to the 20th power means raising those two numbers to the 20th power. The second shrinks toward zero, leaving F_20 as about 1.618^20 / √5 = 6,765.00003, which rounds to the true value, 6,765.

## Watch out for

A non-trivial null space doesn't mean Ax = b has no solution. It means that if there is one solution, there are infinitely many: you can add any null-space vector to it and still get b. Whether any solution exists depends on b.

## Questions

Type: short
Q: Why change basis?
A: A problem often becomes simpler in better coordinates, such as an eigenbasis
Also: to simplify the problem
Choices: To change what the vector is ; To make the determinant zero ; To add more dimensions
Why: In an eigenbasis, a matrix just stretches each axis.

Type: short
Q: What is the null space of a matrix A?
A: All vectors x with Ax = 0
Also: the kernel ; solutions of Ax = 0
Choices: All vectors A can output ; The rows of A ; The vector of eigenvalues
Why: It's the set of inputs A sends to zero.

Type: short
Q: For A with rows (1, 2) and (2, 4), which vector is in the null space?
A: (2, -1)
Also: any multiple of (2, -1)
Choices: (1, 2) ; (1, 1) ; (2, 4)
Why: 1 x 2 + 2 x (-1) = 0 and 2 x 2 + 4 x (-1) = 0.

Type: short
Q: Which statement is equivalent to a square matrix being invertible?
A: Its determinant is not zero
Also: full rank ; independent columns ; trivial null space
Choices: All its entries are positive ; It is symmetric ; Its trace is zero
Why: Invertibility, non-zero determinant, full rank and a trivial null space go together.

Type: short
Q: Solve x + y + z = 6, 2x + y - z = 1 and x - y + 2z = 5. What is z?
A: 3
Also: z = 3
Choices: 1 ; 2 ; 6
Why: Elimination gives x = 1, y = 2, z = 3.

Type: short
Q: What is the 20th Fibonacci number?
A: 6,765
Also: 6765
Choices: 4,181 ; 10,946 ; 2,584
Why: 1.618^20 / √5 is about 6,765.00003.

Type: explain
Q: Why does using an eigenbasis make raising a matrix to a high power easy?
Model: In an eigenbasis, the matrix only stretches each basis direction by its eigenvalue and doesn't mix them. Applying it n times just stretches each direction by the eigenvalue to the nth power. So instead of n matrix multiplications you raise a few numbers to the nth power and change back to the original coordinates.
Why: Diagonal matrices are easy to power.
