---
id: vectors
title: Vectors
unit: vectors
visuals: photo:Orthogonality | cmap:Vectors ; Magnitude and direction ; Adding vectors ; Dot product ; Dimensions
photo_from: calculus-linear-algebra-concepts/linear-algebra-4
builds_on: integral-uses
---

## Why it matters

A single number can say how much; a vector says how much and in which direction, or lists many numbers at once. Vectors describe forces, velocities, colours, and every data point in machine learning.

## The basic idea

A vector is an ordered list of numbers, such as (3, 4). Geometrically it is an arrow: 3 right and 4 up. Its length, or magnitude, is √(3² + 4²) = 5, by Pythagoras.

Add vectors component by component: (3, 4) + (1, −2) = (4, 2). Multiply by a number to stretch: 2 × (3, 4) = (6, 8).

## How it works

The dot product multiplies matching components and adds: (3, 4)·(1, 2) = 3 + 8 = 11. It measures how much two vectors point the same way. If the dot product is 0, they are perpendicular, or orthogonal.

Vectors can have any number of dimensions. A colour is (red, green, blue); a house might be (bedrooms, area, age, price).

## A closer look

Search engines and AI models represent words as vectors with hundreds of dimensions, called embeddings. Words with similar meanings point in similar directions, so a dot-product-based similarity can find that 'doctor' is close to 'nurse'. Famously, the vector for king minus man plus woman lands near queen.

## Watch out for

A vector's components depend on the axes chosen, but its length and direction are real geometric facts.
## Questions

Type: short
Q: What is the magnitude of the vector (6, 8)?
A: 10.
Also: 10
Why: √(36 + 64).

Type: short
Q: Add (2, −1) and (5, 3).
A: (7, 2).
Also: (7, 2) ; (7,2)
Why: Component by component.

Type: short
Q: Compute the dot product (2, 3)·(4, −1).
A: 5.
Also: 5
Why: 8 − 3.

Type: recall
Q: What does a dot product of zero tell you?
A: The vectors are perpendicular (orthogonal).
Why: No overlap in direction.

Type: explain
Q: In two to four sentences of your own, explain vectors, with one specific example.
Model: A vector is an ordered list of numbers, such as (3, 4). Geometrically it is an arrow: 3 right and 4 up. Its length, or magnitude, is √(3² + 4²) = 5, by Pythagoras.
