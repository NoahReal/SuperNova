---
id: eigen
title: Eigenvectors, PCA and Google
unit: linear
visuals: photo:Principal component analysis | cmap:Eigenvectors ; Eigenvalues ; Change of basis ; Principal component analysis ; PageRank
photo_from: calculus-linear-algebra-concepts/linear-algebra-2
builds_on: determinants
sources: Eigenvalues and eigenvectors, Wikipedia => https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors ;; PageRank, Wikipedia => https://en.wikipedia.org/wiki/PageRank ;; Principal component analysis, Wikipedia => https://en.wikipedia.org/wiki/Principal_component_analysis
---

## Why it matters

In this lesson: eigenvectors, eigenvalues, change of basis, principal component analysis and PageRank.

Apply a matrix to a vector and it usually turns to point somewhere new. A few special directions don't turn at all. Find those and a complicated transformation becomes simple stretching. The idea ranks web pages, compresses data and tells engineers how a bridge will vibrate.

## The basic idea

An **eigenvector** of a matrix A is a non-zero vector v that A only stretches: Av = λv. The number λ is its **eigenvalue**. If λ = 3, the vector triples in length. If λ = −1, it flips to point the opposite way along the same line.

For [[2, 0], [0, 3]], the vector (1, 0) becomes (2, 0) and (0, 1) becomes (0, 3). So the eigenvectors lie along the axes, with eigenvalues 2 and 3.

## How it works

Rewrite Av = λv as (A − λI)v = 0. A non-zero v can only be crushed to zero if A − λI is singular, so you solve det(A − λI) = 0.

Example: Take A = [[4, 1], [2, 3]]. Then (4 − λ)(3 − λ) − 2 = 0, which is λ² − 7λ + 10 = 0, or (λ − 5)(λ − 2) = 0. The eigenvalues are 5 and 2. For λ = 5, the equation −x + y = 0 gives v = (1, 1). Check: A(1, 1) = (5, 5), which is 5 × (1, 1). For λ = 2, you get (1, −2), and A(1, −2) = (2, −4). A quick test: the eigenvalues add to the sum of the diagonal (5 + 2 = 4 + 3) and multiply to the determinant (5 × 2 = 12 − 2).

If you use the eigenvectors as your new axes, a **change of basis**, A becomes the simple diagonal matrix [[5, 0], [0, 2]].

Two famous uses:

- **Principal component analysis** (PCA), introduced by Karl Pearson in 1901, finds the eigenvectors of a dataset's covariance matrix. They point along the directions where the data varies most. Keeping the top few turns dozens of columns into two or three.
- **PageRank**, developed by Larry Page and Sergey Brin at Stanford in 1996, imagines a surfer who clicks links at random. The share of time spent on each page is an eigenvector of the web's link matrix, with eigenvalue 1. Say page A links to B and C, B links to C, and C links to A. The long-run shares are A 40%, B 20%, C 40%. The real version also lets the surfer jump to a random page about 15 percent of the time.

## Watch out for

Eigenvectors aren't unique in length: if (1, 1) works, so does (3, 3). The zero vector never counts. Some matrices have no real eigenvectors, such as a 90-degree rotation, which turns every direction. And before running PCA on columns in different units, such as dollars and years, rescale them, or the column with the biggest numbers will dominate.

## Questions

Type: short
Q: If Av = 4v and v isn't zero, what is 4 called?
A: An eigenvalue of A
Also: eigenvalue ; the eigenvalue
Choices: The determinant of A ; An eigenvector of A ; The rank of A
Why: It is the factor by which A stretches the eigenvector v.

Type: short
Q: What are the eigenvalues of [[2, 0], [0, 3]]?
A: 2 and 3
Also: 2, 3
Choices: 0 and 6 ; 1 and 5 ; 2 and 0
Why: For a diagonal matrix, they are the diagonal entries.

Type: short
Q: Which equation gives you the eigenvalues of A?
A: det(A − λI) = 0
Choices: det(A) = λ ; A + λI = 0 ; Av = v + λ
Why: A − λI has to be singular for a non-zero v to be sent to zero.

Type: short
Q: A = [[4, 1], [2, 3]] sends (1, 1) to (5, 5). What is the eigenvalue for (1, 1)?
A: 5
Choices: 2 ; 7 ; 10
Why: (5, 5) is 5 times (1, 1).

Type: short
Q: Why does a 90-degree rotation of the plane have no real eigenvectors?
A: It changes every vector's direction
Also: every direction turns
Choices: It makes every vector shorter ; Its determinant is 0 ; It moves the origin
Why: An eigenvector has to stay on its own line.

Type: short
Q: What does PCA look for in a dataset?
A: The directions in which the data varies most
Also: directions of greatest variance
Choices: The largest single value ; Missing entries ; The average of every column
Why: Those directions are eigenvectors of the covariance matrix.

Type: short
Q: In the three-page web in this lesson, why does B get the smallest share?
A: It receives only half of A's traffic and no other links
Also: only one page links to it, sharing its link
Choices: It has the shortest name ; It links to too many pages ; It was added last
Why: C gets the other half of A's traffic plus all of B's.

Type: explain
Q: Why is it useful to rewrite a problem using a matrix's eigenvectors as the axes?
Model: Along each eigenvector the matrix only multiplies by a number, so there is no mixing between coordinates. The matrix becomes diagonal. Applying it many times is then easy, because you just raise each eigenvalue to a power.
Why: A good choice of axes turns a tangled problem into separate simple ones.
