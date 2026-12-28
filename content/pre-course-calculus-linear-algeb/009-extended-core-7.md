---
id: extended-core-7
title: Vectors and matrices, with a secret code to crack
unit: extended-core
visuals: photo:Gaussian elimination | links
builds_on: extended-core-6
sources: Hill cipher, Wikipedia => https://en.wikipedia.org/wiki/Hill_cipher ;; Lester S. Hill, Wikipedia => https://en.wikipedia.org/wiki/Lester_S._Hill ;; Eigendecomposition of a matrix, Wikipedia => https://en.wikipedia.org/wiki/Eigendecomposition_of_a_matrix
---

## Why it matters

In this lesson: Vector, Dot product, Matrix multiplication, Systems of equations, Gaussian elimination, Determinant and Inverse matrix.

A matrix is a compact way to handle many equations at once. Computers use them to draw 3D games, fit statistical models and solve engineering problems with thousands of unknowns, and they all rest on the few operations here.

## The basic idea

Multiplying a vector by a matrix transforms it, and the big question is whether you can undo that.

A **vector** is a list of numbers with a size and a direction. The **dot product** multiplies matching entries and adds. It's zero when vectors are perpendicular, positive when they point roughly the same way, and negative when they point roughly opposite ways.

A linear **system of equations** can be packed into one line, **Ax = b**, where A holds the coefficients, x the unknowns and b the right-hand sides. If A has an **inverse**, then x = A⁻¹b. A square matrix has an inverse exactly when its **determinant** isn't zero.

## How it works

**Gaussian elimination** solves a system by row operations: swap rows, multiply a row by a non-zero number, or add a multiple of one row to another. Take x + 2y = 8 and 3x − y = 3. Subtract 3 times the first row from the second to get −7y = −21. So y = 3, and then x = 2.

Example: In 1929 the American mathematician Lester Hill invented a cipher based on matrices. Number the letters A = 0 to Z = 25 and use a key matrix with rows (3, 3) and (2, 5). The message "HI" is the vector (7, 8). Multiplying gives 3×7 + 3×8 = 45 and 2×7 + 5×8 = 54. Keep the remainders after dividing by 26, which are 19 and 2, and the coded message is "TC". Whoever receives it needs the inverse matrix. The key's determinant is 3×5 − 3×2 = 9, which shares no factor with 26, so an inverse exists. The cipher's weakness is also linear algebra: someone who knows a few matching pairs of plain and coded text can set up a linear system and solve for the key.

## Watch out for

Order matters in matrix multiplication: AB and BA are usually different. Think of rotating a photo and then stretching it sideways, compared with stretching first and rotating second. When you solve Ax = b, multiply by the inverse on the left of both sides, x = A⁻¹b. Writing bA⁻¹ often isn't even defined.

## Questions

Type: short
Q: Solve x + 2y = 8 and 3x − y = 3. What is y?
A: 3
Also: y = 3 ; three
Choices: 2 ; 4 ; −3
Why: Subtracting 3 times the first equation from the second leaves −7y = −21.

Type: short
Q: The dot product of two non-zero vectors is negative. What does that tell you?
A: They point in roughly opposite directions
Choices: They are perpendicular ; They point in the same direction ; One of them has a negative length
Why: A negative dot product means the angle between them is more than 90 degrees.

Type: short
Q: What is the determinant of the matrix with rows (3, 3) and (2, 5)?
A: 9
Also: nine
Choices: 21 ; 15 ; 13
Why: Multiply the diagonals and subtract: 3 × 5 − 3 × 2 = 9.

Type: short
Q: When does a square matrix have an inverse?
A: When its determinant is not zero
Also: determinant is nonzero
Choices: When all its entries are positive ; When it equals its own transpose ; When it has no zeros in it
Why: A zero determinant means space has been flattened, and that can't be undone.

Type: short
Q: Which move is NOT allowed in Gaussian elimination?
A: Multiplying a row by zero
Choices: Swapping two rows ; Adding a multiple of one row to another ; Multiplying a row by −2
Why: Multiplying by zero wipes out an equation and loses information.

Type: short
Q: In Hill's cipher, what does the receiver need to decode a message?
A: The inverse of the key matrix
Also: inverse matrix
Choices: The transpose of the key matrix ; The square of the key matrix ; Only the key's determinant
Why: Encoding multiplies by the key, so decoding multiplies by its inverse.

Type: explain
Q: Why would a key matrix with determinant zero be useless for sending a coded message?
Model: A zero determinant means the matrix has no inverse, because it sends different vectors to the same result. Two different messages could then produce the same code. The person receiving it couldn't tell which one was sent, so the message couldn't be decoded.
Why: A transformation can be undone only if different inputs always give different outputs.
