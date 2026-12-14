---
id: eigen
title: Eigenvectors, PCA and Google
unit: linear
visuals: photo:Principal component analysis | cmap:Eigenvectors ; Eigenvalues ; Change of basis ; Principal component analysis ; PageRank
photo_from: calculus-linear-algebra-concepts/linear-algebra-2
builds_on: determinants
---

## Why it matters

Most vectors change direction when a matrix acts on them. The special ones that do not, eigenvectors, reveal a system's natural directions, and they power Google's original ranking and data science's favourite tool.

## The basic idea

An eigenvector of a matrix A is a non-zero vector v that A only stretches: Av = λv. The stretch factor λ is its eigenvalue. For [[2, 0], [0, 3]], (1, 0) is an eigenvector with eigenvalue 2 and (0, 1) with eigenvalue 3.

Eigenvectors describe the axes along which a transformation acts simply. Rewriting a problem in those axes, a change of basis, often makes it much easier.

## How it works

Principal component analysis (PCA) finds the eigenvectors of a dataset's covariance matrix: the directions in which the data varies most. Keeping just the top few compresses many variables into a handful while keeping most of the information, used in genetics, finance and image compression.

Repeatedly applying a matrix to a vector pushes it toward the eigenvector with the largest eigenvalue, a method called power iteration.

## A closer look

Google's original PageRank treated the web as a giant matrix of links and found its main eigenvector: the steady-state chance that a random surfer, clicking links forever, is on each page. Sergey Brin and Larry Page's 1998 paper turned an eigenvector into one of the world's most valuable companies.

## Watch out for

Eigenvalues can be negative or even complex numbers; a rotation, for instance, has no real eigenvectors because it changes every direction.
## Questions

Type: recall
Q: If Av = 4v for a non-zero vector v, what are v and 4 called?
A: v is an eigenvector and 4 is its eigenvalue.
Why: A stretches v without turning it.

Type: recall
Q: What does principal component analysis find?
A: The directions in which data varies most, the eigenvectors of its covariance matrix, used to reduce many variables to a few.
Why: Dimension reduction.

Type: recall
Q: What eigenvector did Google's PageRank compute?
A: The main eigenvector of the web's link matrix: how often a random surfer would be on each page.
Why: Steady state.

Type: recall
Q: Why does a 90-degree rotation have no real eigenvectors?
A: It changes the direction of every vector.
Why: No direction is merely stretched.

Type: explain
Q: In two to four sentences of your own, explain eigenvectors, PCA and Google, with one specific example.
Model: An eigenvector of a matrix A is a non-zero vector v that A only stretches: Av = λv. The stretch factor λ is its eigenvalue. For [[2, 0], [0, 3]], (1, 0) is an eigenvector with eigenvalue 2 and (0, 1) with eigenvalue 3.
