---
id: least-squares-ml
title: Linear algebra in data science and AI
unit: linear
visuals: photo:Rank | cmap:Least squares ; Projections ; Neural network layers ; Gradient descent ; High dimensions
photo_from: pre-course-calculus-linear-algeb/extended-core-8
builds_on: eigen
---

## Why it matters

The calculus and linear algebra in this course meet in machine learning. Fitting a line, training a network and recommending a film all reduce to matrices, vectors and derivatives.

## The basic idea

Fitting a line through data that no line fits exactly is an overdetermined system: more equations than unknowns. Least squares finds the best approximate solution by projecting the data onto the closest point the model can reach, solving AᵀAx = Aᵀb.

A neural network layer multiplies an input vector by a weight matrix, adds a bias vector, and applies a simple non-linear function. Stacking many layers lets networks represent very complex patterns.

## How it works

Training adjusts the weights to reduce an error function. Gradient descent computes the derivative of the error with respect to every weight, a gradient vector, and takes a small step downhill. Backpropagation uses the chain rule to compute these derivatives efficiently.

Recommendation systems represent users and films as vectors; your predicted rating for a film is roughly the dot product of your vector with the film's.

## A closer look

The 2006 Netflix Prize offered a million dollars to anyone who could improve its recommendations by 10 percent. The winning teams, in 2009, relied heavily on matrix factorisation: breaking the huge user-by-film rating matrix into smaller matrices of hidden taste factors, a direct application of linear algebra.

## Watch out for

In very high dimensions intuition fails: most of the volume of a high-dimensional ball lies near its surface, one reason machine learning needs mathematics, not just pictures.
## Questions

Type: recall
Q: What is gradient descent?
A: Repeatedly adjusting parameters a small step in the direction that reduces error most, using derivatives.
Why: Downhill on the error surface.

Type: recall
Q: What does a neural network layer compute?
A: A matrix times the input vector, plus a bias, passed through a non-linear function.
Why: Linear algebra plus a twist.

Type: short
Q: Which rule from calculus does backpropagation use?
A: The chain rule.
Also: the chain rule ; chain rule
Why: To compute derivatives layer by layer.

Type: recall
Q: How did the Netflix Prize winners improve recommendations?
A: Largely with matrix factorisation, splitting the rating matrix into hidden factors for users and films.
Why: Linear algebra.

Type: explain
Q: In two to four sentences of your own, explain linear algebra in data science and AI, with one specific example.
Model: Fitting a line through data that no line fits exactly is an overdetermined system: more equations than unknowns. Least squares finds the best approximate solution by projecting the data onto the closest point the model can reach, solving AᵀAx = Aᵀb.
