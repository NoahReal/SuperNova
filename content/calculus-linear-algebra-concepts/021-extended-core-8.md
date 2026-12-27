---
id: extended-core-8
title: Eigenvalues, independence, span, basis, rank and linear transformations
unit: extended-core
visuals: photo:Rank | links
builds_on: extended-core-7
photo_from: pre-course-calculus-linear-algeb/extended-core-8
sources: Leslie matrix, Wikipedia => https://en.wikipedia.org/wiki/Leslie_matrix ;; Eigenvalues and eigenvectors, Wikipedia => https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors ;; Rank (linear algebra), Wikipedia => https://en.wikipedia.org/wiki/Rank_(linear_algebra) ;; Linear map, Wikipedia => https://en.wikipedia.org/wiki/Linear_map
---

## Why it matters

In this lesson: Eigenvalues, Linear independence, Span, Basis, Rank and Linear transformations.

Eigenvalues tell you what a repeated process does in the long run: whether a population grows or shrinks, whether a bridge vibrates dangerously, whether a model's errors fade. The surrounding ideas, independence, span, basis and rank, tell you how much real information a set of vectors or a matrix holds.

## The basic idea

A transformation is **linear** if it preserves addition and scaling: T(u + v) = T(u) + T(v) and T(cv) = cT(v). Every matrix gives a linear transformation.

An **eigenvector** keeps its direction under the transformation, only changing length; the **eigenvalue** is the factor. An eigenvalue bigger than 1 stretches, between 0 and 1 shrinks, and a negative one flips.

Vectors are **linearly independent** when no vector can be built from the others. Their **span** is all combinations of them. A **basis** is an independent set that spans a space.

The **rank** of a matrix is the number of independent rows or columns. The matrix with rows (1, 2, 3), (2, 4, 6) and (1, 0, 1) has rank 2, because the second row is twice the first.

## How it works

Example: The Leslie matrix. In 1945 the British ecologist Patrick Leslie described populations by age groups, with a matrix that moves each group forward a year. Suppose a species has juveniles and adults. Each juvenile has 1 offspring a year and each adult has 2; half of juveniles survive to become adults, and adults then die. The Leslie matrix has rows (1, 2) and (0.5, 0). Its eigenvalues are about 1.618 and -0.618. Over time the population lines up with the eigenvector of the largest eigenvalue, about 76% juveniles and 24% adults, and then grows by a factor of 1.618 each year. If the largest eigenvalue were below 1, the population would shrink toward extinction. Wildlife managers use models like this to decide whether a threatened species needs protection.

To find the eigenvalues, solve det(A - λI) = 0: (1 - λ)(0 - λ) - (2)(0.5) = λ^2 - λ - 1 = 0, giving λ = (1 ± √5) / 2.

## Watch out for

A set can span a space without being a basis if it has extra, dependent vectors; and an independent set can fail to span if it's too small. A basis needs both properties at once, and in n dimensions it always has exactly n vectors.

## Questions

Type: short
Q: What is an eigenvector?
A: A vector whose direction doesn't change under a transformation, only its length
Also: Av = λv
Choices: Any vector of length one ; A vector that becomes zero ; A vector that is rotated 90 degrees
Why: The scale factor is its eigenvalue.

Type: short
Q: What does linearly independent mean?
A: No vector in the set can be built from the others
Also: none is a combination of the others
Choices: The vectors are all perpendicular ; The vectors have different lengths ; The vectors sum to zero
Why: Each vector adds a genuinely new direction.

Type: short
Q: What is the rank of the matrix with rows (1, 2, 3), (2, 4, 6) and (1, 0, 1)?
A: 2
Also: two
Choices: 3 ; 1 ; 0
Why: The second row is twice the first, leaving two independent rows.

Type: short
Q: What makes a transformation linear?
A: It preserves addition and scaling
Also: T(u + v) = T(u) + T(v) and T(cv) = cT(v)
Choices: It maps every vector to a line ; It doesn't change lengths ; It always has an inverse
Why: Those two properties define linearity.

Type: short
Q: A Leslie matrix's largest eigenvalue is 1.618. What happens to the population in the long run?
A: It grows by about 1.618 times each year
Also: grows ; grows about 62% a year
Choices: It shrinks to zero ; It stays the same size ; It swings up and down forever
Why: The dominant eigenvalue sets the long-run growth factor.

Type: short
Q: What are the eigenvalues of the matrix with rows (1, 2) and (0.5, 0)?
A: About 1.618 and -0.618
Also: (1 ± √5)/2
Choices: 1 and 2 ; 0.5 and 1 ; 2 and -1
Why: det(A - λI) = λ^2 - λ - 1 = 0.

Type: explain
Q: Why does the largest eigenvalue of a Leslie matrix decide whether a population grows or shrinks?
Model: Applying the matrix year after year multiplies each eigenvector component by its eigenvalue each time. The component with the largest eigenvalue grows fastest and soon dominates, so the population settles into that eigenvector's age mix. From then on, the total changes by that eigenvalue each year: growth if it's above 1, decline if below.
Why: Repeated transformations are ruled by their dominant eigenvalue.
