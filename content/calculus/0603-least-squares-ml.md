---
id: least-squares-ml
title: Linear algebra in data science and AI
unit: linear
visuals: photo:Rank | cmap:Least squares ; Projections ; Neural network layers ; Gradient descent ; High dimensions
photo_from: pre-course-calculus-linear-algeb/extended-core-8
builds_on: eigen
sources: Least squares, Wikipedia => https://en.wikipedia.org/wiki/Least_squares ;; Netflix Prize, Wikipedia => https://en.wikipedia.org/wiki/Netflix_Prize ;; Backpropagation, Wikipedia => https://en.wikipedia.org/wiki/Backpropagation
---

## Why it matters

In this lesson: least squares, projections, neural network layers, gradient descent and high dimensions.

This is where the course comes together. Fitting a trend line, recommending a film and training a chatbot all use the same recipe: write a prediction with matrices, measure how wrong it is, and use derivatives to make it less wrong.

## The basic idea

Real data never sits exactly on a line. **Least squares** picks the line that makes the total of the squared errors as small as possible. Squaring stops positive and negative errors from cancelling, and it punishes big misses more. Adrien-Marie Legendre published the method in 1805, and Carl Friedrich Gauss used it to help find the lost asteroid Ceres again.

In matrix terms, you want Ax = b but no x fits. All the results A can produce form a flat space, and least squares takes the point in it closest to b, its **projection**. That leads to the *normal equations*: AᵀAx = Aᵀb.

## How it works

Example: Fit y = m x + c to three points: (1, 2), (2, 3) and (3, 5). The rows of A are (1, 1), (1, 2) and (1, 3), and b is (2, 3, 5). Then AᵀA = [[3, 6], [6, 14]] and Aᵀb = (10, 23). So 3c + 6m = 10 and 6c + 14m = 23. Subtract twice the first from the second: 2m = 3, so m = 1.5 and c = 1/3. The line is y = 1.5x + 0.33. Its errors are 1/6, −1/3 and 1/6, which add to 0.

A line has two numbers to find. A **neural network** may have billions, so nobody solves for them directly. Each **layer** multiplies its input by a weight matrix, adds a bias vector and applies a simple non-linear function: output = f(Wx + b). Training uses **gradient descent**. Compute the slope of the error with respect to every weight, move each weight a little downhill, and repeat. If error = (w − 3)² and w = 0, the slope is 2 × (0 − 3) = −6. With a step size of 0.1, w moves to 0.6, closer to 3. **Backpropagation** finds all those slopes efficiently by applying the chain rule backward, one layer at a time.

Recommendations work this way too. The Netflix Prize offered US$1 million for predictions 10 percent better than Netflix's own. The winning team did it in 2009, using **matrix factorization** as a key ingredient: each user and each film gets a short vector of tastes, and the dot product predicts the rating.

## Watch out for

Least squares is easily pulled off course by one extreme point, because its error gets squared. Plot your data first. A step size that's too large makes gradient descent leap over the lowest point. And don't trust your 3D intuition in **high dimensions**: almost all the volume of a high-dimensional ball lies near its surface.

## Questions

Type: short
Q: What does least squares make as small as possible?
A: The sum of the squared errors
Also: total squared error ; sum of squared residuals
Choices: The slope of the line ; The number of data points ; The largest value in the data
Why: Squaring stops errors above and below the line from cancelling.

Type: short
Q: For the line y = 1.5x + 1/3, what does it predict when x = 2?
A: About 3.33
Also: 3.33 ; 10/3
Choices: 3 ; 1.83 ; 3.5
Why: 1.5 × 2 + 0.33 = 3.33, while the actual point was 3.

Type: short
Q: What does one neural network layer compute?
A: f(Wx + b)
Also: a weight matrix times the input plus a bias, through a non-linear function
Choices: W + x + b ; det(W) × x ; x ÷ W
Why: Without the non-linear function f, many layers would collapse into one.

Type: short
Q: Error = (w − 3)² and w = 5. Which way does gradient descent move w?
A: Down, toward 3
Also: down ; decrease
Choices: Up, toward 7 ; It stays at 5 ; Straight to 0
Why: The slope at 5 is 2 × 2 = 4, so stepping against it lowers w.

Type: short
Q: Which calculus rule does backpropagation rely on?
A: The chain rule
Also: chain rule
Choices: The product rule ; The quotient rule ; The power rule
Why: A network is a function inside a function inside a function.

Type: short
Q: In matrix factorization, how is your rating of a film predicted?
A: By the dot product of your vector and the film's
Also: dot product
Choices: By the average rating of all films ; By the film's running time ; By the determinant of your ratings
Why: Matching tastes and traits give a large dot product.

Type: short
Q: What can happen if the step size in gradient descent is too large?
A: It jumps past the lowest point
Also: it overshoots ; it diverges
Choices: It finds the answer at once ; It turns the error negative ; It removes data points
Why: Small steps are slower but follow the slope more reliably.

Type: explain
Q: Why do we solve directly for a best-fit line but use gradient descent for a large neural network?
Model: A line has only two unknowns, and its normal equations are linear, so a little algebra gives the exact answer. A network has a huge number of weights and non-linear functions, so there is no such simple system to solve. Gradient descent improves the weights step by step instead.
Why: The method depends on how many unknowns there are and whether the equations are linear.
