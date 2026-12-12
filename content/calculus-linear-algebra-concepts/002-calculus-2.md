---
id: calculus-2
title: Exponential growth, Partial derivatives and Gradient descent
unit: calculus
visuals: cmap:Exponential growth ; Partial derivatives ; Gradient descent ; Derivative as slope ; Derivative notation ; Power rule ; Product rule ; Quotient rule | links
builds_on: calculus-1
---

## Why it matters

In this lesson: Exponential growth, Partial derivatives, Gradient descent, Derivative as slope, Derivative notation, Power rule, Product rule and Quotient rule.

## The basic idea

What defines exponential growth? The rate of change is proportional to the current amount.

What is a partial derivative? The rate of change in one variable holding others fixed.

What does gradient descent do? It moves downhill along the negative gradient to minimise a function.

What does the derivative of a function at a point measure? The instantaneous rate of change, which is the slope of the tangent line at that point.

What do f'(x) and dy/dx both express? The derivative of y = f(x) with respect to x.

What is the derivative of x^n? N times x^(n-1).

How do you differentiate f(x)g(x)? F'(x)g(x) + f(x)g'(x).

How do you differentiate f(x)/g(x)? (f'g - f g') / g^2.

## How it works

Exponential growth: Doubling time is constant.

Partial derivatives: Gradient collects them.

Gradient descent: Core of machine learning training.

Derivative as slope: It is the limit of the slope of secant lines as the two points get closer together.

Derivative notation: Leibniz notation reads as a tiny change in y divided by a tiny change in x; prime notation names the derived function.

Power rule: Bring the exponent down as a multiplier and reduce the exponent by one.

Product rule: Each factor changes while the other is held fixed, and the two effects add.

Quotient rule: It follows from the product rule applied to f times 1/g.

## Watch out for

Exponential growth: Real growth hits limits.

Partial derivatives: Order of limits matters.

Gradient descent: Can get stuck in local minima.

Derivative as slope: It does not exist at corners, cusps or jumps, so a continuous function can still fail to be differentiable.

Derivative notation: Dy/dx looks like a fraction but is a single operator, so cancelling the d's carelessly gives wrong results.

Power rule: It applies to constant exponents only; an exponential like 2^x needs a different rule.

Product rule: The derivative of a product is not the product of the derivatives, which is the most common mistake.

Quotient rule: It is easy to flip the order of the numerator terms, so many people rewrite as a product instead.

## Questions

Type: recall
Q: What defines exponential growth?
A: The rate of change is proportional to the current amount.
Choices: When differentiating a function inside another function. ; The net signed area between the graph of f and the x-axis from a to b.
Why: Doubling time is constant. Real growth hits limits.

Type: recall
Q: What is a partial derivative?
A: The rate of change in one variable holding others fixed.
Choices: The rate of change is proportional to the current amount. ; It approximates a function near a point as a polynomial built from its derivatives at that point.
Why: Gradient collects them. Order of limits matters.

Type: recall
Q: What does gradient descent do?
A: It moves downhill along the negative gradient to minimise a function.
Choices: Define variables, write the function, use the constraint, differentiate, solve, check the answer. ; An equation relating a function to its derivatives, modelling change.
Why: Core of machine learning training. Can get stuck in local minima.

Type: recall
Q: What does the derivative of a function at a point measure?
A: The instantaneous rate of change, which is the slope of the tangent line at that point.
Choices: They are zero at critical points, which you then test. ; A point where f'(x) = 0 or f'(x) does not exist.
Why: It is the limit of the slope of secant lines as the two points get closer together. It does not exist at corners, cusps or jumps, so a continuous function can still fail to be differentiable.

Type: recall
Q: What do f'(x) and dy/dx both express?
A: The derivative of y = f(x) with respect to x.
Choices: Composite functions such as sin(3x) and e^(x^2). ; It approximates a function near a point as a polynomial built from its derivatives at that point.
Why: Leibniz notation reads as a tiny change in y divided by a tiny change in x, prime notation names the derived function. Dy/dx looks like a fraction but is a single operator, so cancelling the d's carelessly gives wrong results.

Type: short
Q: What is the derivative of x^n?
A: n times x^(n-1).
Choices: f'(x)g(x) + f(x)g'(x). ; Differentiation and integration are inverse processes.
Why: Bring the exponent down as a multiplier and reduce the exponent by one. It applies to constant exponents only, an exponential like 2^x needs a different rule.

Type: short
Q: How do you differentiate f(x)g(x)?
A: f'(x)g(x) + f(x)g'(x).
Choices: 1/x. ; x^(n+1) divided by (n+1), plus C.
Why: Each factor changes while the other is held fixed, and the two effects add. The derivative of a product is not the product of the derivatives, which is the most common mistake.

Type: short
Q: How do you differentiate f(x)/g(x)?
A: (f'g - f g') / g^2.
Choices: x^(n+1) divided by (n+1), plus C. ; f'(x)g(x) + f(x)g'(x).
Why: It follows from the product rule applied to f times 1/g. It is easy to flip the order of the numerator terms, so many people rewrite as a product instead.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Exponential growth, Partial derivatives, Gradient descent, Derivative as slope).
Model: What defines exponential growth? The rate of change is proportional to the current amount. What is a partial derivative? The rate of change in one variable holding others fixed. What does gradient descent do? It moves downhill along the negative gradient to minimise a function.

Type: explain
Q: Compare Exponential growth and Partial derivatives. What is each one, and what is the key difference between them?
Model: What defines exponential growth? The rate of change is proportional to the current amount. What is a partial derivative? The rate of change in one variable holding others fixed.

Type: explain
Q: Compare Gradient descent and Derivative as slope. What is each one, and what is the key difference between them?
Model: What does gradient descent do? It moves downhill along the negative gradient to minimise a function. What does the derivative of a function at a point measure? The instantaneous rate of change, which is the slope of the tangent line at that point.
