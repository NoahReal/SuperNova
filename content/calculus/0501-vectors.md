---
id: vectors
title: Vectors
unit: vectors
visuals: photo:Orthogonality | cmap:Vectors ; Magnitude and direction ; Adding vectors ; Dot product ; Dimensions
photo_from: calculus-linear-algebra-concepts/linear-algebra-4
builds_on: integral-uses
sources: Euclidean vector, Wikipedia => https://en.wikipedia.org/wiki/Euclidean_vector ;; Dot product, Wikipedia => https://en.wikipedia.org/wiki/Dot_product ;; Word2vec, Wikipedia => https://en.wikipedia.org/wiki/Word2vec
---

## Why it matters

In this lesson: vectors, magnitude and direction, adding vectors, the dot product and higher dimensions.

Linear algebra, the second half of this course, is built on vectors. A vector can be a wind velocity, a force, a pixel's colour, a customer's purchase history or the meaning of a word inside an AI model. Learning a few operations on them lets you work with all of these in the same way.

## The basic idea

A vector is a list of numbers that you can picture as an arrow. The vector (3, 4) means "3 across and 4 up". It has a magnitude, its length, and a direction. By Pythagoras, the length of (3, 4) is √(3² + 4²) = √25 = 5.

Vectors add component by component: (2, 5) + (1, −3) = (3, 2). Geometrically, you place the second arrow's tail at the first arrow's tip, and the sum runs from start to finish. Multiplying by a number, a scalar, stretches or shrinks the arrow: 2 × (3, 4) = (6, 8), twice as long, same direction.

## How it works

The dot product multiplies matching components and adds: (3, 4) · (2, −1) = 3 × 2 + 4 × (−1) = 2. Its power comes from a second formula: a · b = |a| |b| cos θ, where θ is the angle between the vectors. So the dot product measures how much two vectors point the same way. If it is zero, they are perpendicular: (1, 2) · (4, −2) = 4 − 4 = 0. Dividing by the lengths gives cos θ, which is called cosine similarity in data science.

Nothing in these rules depends on having only two components. A vector in three dimensions has three, like (1, 2, 2), with length √(1 + 4 + 4) = 3. A vector can have 300 components, or 3,000, and the same formulas for length, addition and dot product still work, even though you cannot draw it.

Example: In 2013 Tomáš Mikolov and colleagues at Google introduced word2vec, a method that turns each word into a vector, typically with 100 to 1,000 components, learned from huge amounts of text. Words used in similar ways end up pointing in similar directions, so a high cosine similarity signals related meanings. Even more striking, vector arithmetic captures relationships: the vector for "brother", minus "man", plus "woman", lands closest to the vector for "sister". Ideas like this, called embeddings, sit at the heart of today's search engines and language models.

## Watch out for

The most common confusion is between a vector and its length. (3, 4) and (−3, −4) have the same magnitude, 5, but point in opposite directions, so they are not equal. Another is treating the dot product as a vector. It is a single number, a scalar, that combines both lengths and the angle between them.

## Questions

Type: short
Q: What is the magnitude of the vector (3, 4)?
A: 5
Choices: 7 ; 12 ; 25
Why: √(3² + 4²) = √25 = 5.

Type: short
Q: What is (2, 5) + (1, −3)?
A: (3, 2)
Choices: (1, 8) ; (3, 8) ; (2, −15)
Why: Add the components: 2 + 1 = 3 and 5 + (−3) = 2.

Type: short
Q: What is the dot product (3, 4) · (2, −1)?
A: 2
Choices: (6, −4) ; 10 ; −2
Why: 3 × 2 + 4 × (−1) = 6 − 4 = 2.

Type: short
Q: The dot product of two non-zero vectors is 0. What does that tell you?
A: They are perpendicular
Also: perpendicular ; at right angles ; orthogonal
Choices: They are parallel ; They have equal length ; One of them is zero
Why: a · b = |a||b|cos θ, and cos 90° = 0.

Type: short
Q: What is the length of the 3D vector (1, 2, 2)?
A: 3
Choices: 5 ; 9 ; √5
Why: √(1 + 4 + 4) = √9 = 3.

Type: short
Q: What is 2 × (3, 4)?
A: (6, 8)
Choices: (5, 6) ; (6, 4) ; 10
Why: Scalar multiplication doubles each component and the length, keeping the direction.

Type: short
Q: In word2vec, "brother" − "man" + "woman" lands closest to which word?
A: Sister
Choices: Brother ; Mother ; Wife
Why: Vector arithmetic in the embedding captures the male-female relationship between words.

Type: explain
Q: Why can a dot product measure how similar two word vectors are?
Model: The dot product equals the lengths of the two vectors times the cosine of the angle between them. Dividing out the lengths leaves the cosine, which is 1 when the vectors point the same way and near 0 when they are unrelated. Since word2vec places words used in similar contexts in similar directions, a high cosine means similar meaning.
Why: Cosine similarity turns geometry into a measure of relatedness.
