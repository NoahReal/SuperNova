---
id: calculus-3
title: Chain rule, e^x, ln x, trig derivatives and reading a graph from its derivatives
unit: calculus
visuals: photo:Derivative test | links
builds_on: calculus-2
sources: Chain rule, Wikipedia => https://en.wikipedia.org/wiki/Chain_rule ;; Radiocarbon dating, Wikipedia => https://en.wikipedia.org/wiki/Radiocarbon_dating ;; Derivative test, Wikipedia => https://en.wikipedia.org/wiki/Derivative_test ;; Inflection point, Wikipedia => https://en.wikipedia.org/wiki/Inflection_point
---

## Why it matters

In this lesson: Chain rule, Derivatives of e^x and ln x, Trig derivatives, Critical points, Derivative tests and Concavity and inflection.

These rules let you differentiate the functions that describe the real world: exponential decay, waves, logarithmic scales. Then the first and second derivatives let you sketch a graph and find its peaks without plotting a single point.

## The basic idea

The **chain rule** says the derivative of f(g(x)) is f'(g(x)) times g'(x): differentiate the outside, keep the inside, then multiply by the inside's derivative.

Four derivatives to know by heart:
- The derivative of **e^x** is e^x itself. With the chain rule, e^(3x) gives 3e^(3x).
- The derivative of **ln x** is 1/x. With the chain rule, ln(x^2 + 1) gives 2x / (x^2 + 1).
- The derivative of **sin x** is cos x.
- The derivative of **cos x** is -sin x.

A **critical point** is where f'(x) = 0 or f'(x) doesn't exist. The **first derivative test** checks the sign of f' on each side: positive to negative is a local maximum, negative to positive a local minimum, no sign change is neither. The **second derivative test** is quicker: if f'(c) = 0 and f''(c) > 0, the graph is concave up there (a cup), so it's a local minimum; if f''(c) < 0, it's concave down, a local maximum.

An **inflection point** is where concavity changes, typically where f'' changes sign.

## How it works

Take f(x) = x^3 - 6x^2 + 9x + 1. Then f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3), so the critical points are x = 1 and x = 3. The second derivative is f''(x) = 6x - 12. At x = 1, f'' = -6, so it's a local maximum, with f(1) = 5. At x = 3, f'' = 6, so it's a local minimum, with f(3) = 1. Concavity flips where 6x - 12 = 0, so there's an inflection point at x = 2.

Example: Radiocarbon dating. Willard Libby developed radiocarbon dating at the University of Chicago in the late 1940s and won the 1960 Nobel prize in chemistry. Carbon-14 decays so that the amount left is N(t) = N0 e^(-kt), with a half-life of about 5,730 years, which makes k = ln 2 / 5,730, about 0.000121 per year. The chain rule gives the decay rate: dN/dt = -k N0 e^(-kt) = -kN. The rate is proportional to how much is left. After 10,000 years, e^(-0.000121 x 10,000) is about 0.30, so roughly 30% of the original carbon-14 remains.

## Watch out for

Don't forget the inner derivative. The derivative of e^(3x) is 3e^(3x), not e^(3x), and the derivative of sin(5x) is 5cos(5x). Forgetting the chain rule's final multiplication is the most common derivative mistake.

## Questions

Type: short
Q: What is the derivative of e^(3x)?
A: 3e^(3x)
Choices: e^(3x) ; 3e^x ; e^(3x) / 3
Why: Chain rule: e^(3x) times the inside's derivative, 3.

Type: short
Q: What is the derivative of ln x?
A: 1/x
Also: x^-1
Choices: e^x ; ln x / x ; x
Why: It's one of the basic derivatives to know by heart.

Type: short
Q: What is the derivative of cos x?
A: -sin x
Also: negative sin x
Choices: sin x ; -cos x ; cos x
Why: Sine goes to cosine, but cosine goes to minus sine.

Type: short
Q: What is a critical point of f?
A: A point where f'(x) = 0 or f'(x) doesn't exist
Also: where the derivative is zero or undefined
Choices: A point where f(x) = 0 ; Any point where f is negative ; The highest point on the whole graph
Why: Maximums and minimums can only occur at critical points or endpoints.

Type: short
Q: For f(x) = x^3 - 6x^2 + 9x + 1, what kind of point is x = 3?
A: A local minimum
Also: minimum ; local min
Choices: A local maximum ; An inflection point ; Not a critical point
Why: f'(3) = 0 and f''(3) = 6 > 0, so the graph is concave up there.

Type: short
Q: What is an inflection point?
A: A point where the graph's concavity changes
Also: where f'' changes sign
Choices: A point where f' = 0 ; The highest point of a graph ; A point where the graph crosses the x-axis
Why: The curve switches between cup and cap shapes.

Type: short
Q: Carbon-14 has a half-life of about 5,730 years. Roughly what share remains after 10,000 years?
A: About 30%
Also: 30% ; 0.3
Choices: About 50% ; About 10% ; About 70%
Why: e^(-0.000121 x 10,000) is about 0.30.
