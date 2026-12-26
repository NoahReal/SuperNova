---
id: linear-algebra-3
title: Matrices as transformations, inverses, rank and solving Ax = b
unit: linear-algebra
visuals: photo:Determinant | links
builds_on: linear-algebra-2
sources: Transformation matrix, Wikipedia => https://en.wikipedia.org/wiki/Transformation_matrix ;; Input–output model, Wikipedia => https://en.wikipedia.org/wiki/Input%E2%80%93output_model ;; Wassily Leontief, Wikipedia => https://en.wikipedia.org/wiki/Wassily_Leontief ;; Rank (linear algebra), Wikipedia => https://en.wikipedia.org/wiki/Rank_(linear_algebra)
---

## Why it matters

In this lesson: Matrix as transformation, Multiplication order, Identity and inverse, Determinant, Solving linear systems, Rank and Eigenvalues.

Thinking of a matrix as an action, not a table, makes linear algebra click. It explains why 3D graphics work, why order matters, and how economists solve for the output of a whole economy with one matrix equation.

## The basic idea

Multiplying a vector by a matrix applies a **linear transformation**: a rotation, stretch, shear or projection. The matrix with rows (0, -1) and (1, 0) rotates the plane 90° counterclockwise.

**Order matters**: AB generally differs from BA. Let R be that 90° rotation and S stretch x by 2. Applied to (1, 0), stretching then rotating gives (0, 2), but rotating then stretching gives (0, 1).

The **identity matrix** I leaves every vector unchanged. The **inverse** of A undoes it: A times A^-1 equals I.

The **determinant** is the factor by which the transformation scales area or volume, with a negative sign if it flips orientation.

The equation **Ax = b** asks which vector x the transformation A sends to b. If A is invertible, x = A^-1 b.

The **rank** of a matrix is the number of linearly independent columns, the dimension of the space its outputs fill. A 3 x 3 matrix of rank 2 squashes space onto a plane.

An **eigenvector** keeps its direction under A, only scaled: Av = λv. **Eigenvalues** describe stretching along key directions, which tells engineers whether a system is stable and statisticians where data spreads most.

## How it works

Example: Leontief's input-output model. Wassily Leontief, a Russian-born economist at Harvard, built tables in the 1930s and 1940s showing how much each industry buys from every other to make a dollar of output. He won the 1973 Nobel prize in economics. Suppose making $1 of steel uses $0.20 of steel and $0.40 of coal, and making $1 of coal uses $0.30 of steel and $0.10 of coal. Write the input matrix A with rows (0.2, 0.3) and (0.4, 0.1). If households want $100 of steel and $50 of coal, total output x must satisfy x = Ax + d, or (I - A)x = d. Solving gives about $175 of steel and $133.33 of coal. The extra output feeds the industries themselves. Leontief's tables for the US economy had hundreds of industries, solved the same way.

## Watch out for

Writing x = b / A is wrong: there is no matrix division. Multiply by the inverse on the left, x = A^-1 b, and remember that A^-1 b and b A^-1 aren't the same thing.

## Questions

Type: short
Q: What does multiplying a vector by a matrix do?
A: Applies a linear transformation such as a rotation, stretch or projection
Also: transforms the vector
Choices: Adds the same number to every entry ; Finds the vector's length ; Sorts the entries
Why: Each matrix is a recipe for moving every vector in space.

Type: short
Q: Is matrix multiplication commutative?
A: No, AB and BA are generally different
Also: no
Choices: Yes, always ; Yes, for square matrices ; Only if both determinants are positive
Why: Order of transformations changes the outcome.

Type: short
Q: What does A times A^-1 equal?
A: The identity matrix
Also: I ; identity
Choices: The zero matrix ; A squared ; The determinant of A
Why: The inverse undoes A exactly.

Type: short
Q: A 3 x 3 matrix has rank 2. What does it do to 3D space?
A: Squashes it onto a plane
Also: flattens it to two dimensions
Choices: Rotates it ; Doubles its volume ; Leaves it unchanged
Why: Its outputs fill only a two-dimensional space, so its determinant is zero.

Type: short
Q: Who won the 1973 Nobel prize in economics for the input-output model?
A: Wassily Leontief
Also: Leontief
Choices: Paul Samuelson ; John Nash ; Kenneth Arrow
Why: His tables link every industry's inputs and outputs in one matrix.

Type: short
Q: In the input-output equation (I - A)x = d, what does d stand for?
A: Final demand from households
Also: final demand
Choices: Each industry's inputs ; The determinant ; Total output
Why: x is total output; A describes inputs; d is what consumers want.

Type: explain
Q: Why does a matrix with determinant zero have no inverse?
Model: A zero determinant means the transformation squashes space into a lower dimension, so area or volume becomes zero. Different input vectors land on the same output, so you can't tell which one you started from. Since the transformation can't be undone, no inverse exists.
Why: Invertible means every output traces back to exactly one input.
