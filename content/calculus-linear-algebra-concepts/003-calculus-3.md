---
id: calculus-3
title: Chain rule, Derivative of e^x and 6 more
unit: calculus
visuals: cmap:Chain rule ; Derivative of e^x ; Derivative of ln x ; Trig derivatives ; Critical points ; First derivative test ; Second derivative test ; Concavity and inflection | links
builds_on: calculus-2
---

## The basic idea

What does the chain rule say about f(g(x))? Its derivative is f'(g(x)) times g'(x).

What is the derivative of e^x? E^x itself.

What is the derivative of ln(x)? 1/x.

What are the derivatives of sin x and cos x? The derivative of sin x is cos x, and the derivative of cos x is -sin x.

What is a critical point of f? A point where f'(x) = 0 or f'(x) does not exist.

How does the first derivative test classify a critical point? If f' changes from positive to negative it is a local max; negative to positive, a local min; no sign change means neither.

What does f''(c) > 0 at a critical point c tell you? The point is a local minimum, because the graph is concave up there.

What is an inflection point? A point where the concavity of the graph changes, typically where f'' changes sign.

## How it works

Chain rule: Rates multiply along a chain of dependent quantities: outer rate at the inner value times inner rate.

Derivative of e^x: E is defined as the base whose exponential function has slope equal to its own value at every point.

Derivative of ln x: It is the inverse of e^x, so the inverse-function rule gives 1/e^(ln x) = 1/x.

Trig derivatives: Both are sinusoids shifted by a quarter period, so differentiation rotates the phase.

Critical points: Local maxima and minima can only occur where the slope is zero or undefined.

First derivative test: It tracks whether the function is rising or falling on each side.

Second derivative test: Positive curvature means the slope is increasing, so the slope passes upward through zero.

Concavity and inflection: The curvature switches from bending up to bending down or the reverse.

## Watch out for

Chain rule: Forgetting the inner derivative is the standard error, especially with trig and exponentials.

Derivative of e^x: Only base e has this property; a^x differentiates to ln(a) times a^x.

Derivative of ln x: It is only defined for x > 0.

Trig derivatives: These hold only when x is in radians; in degrees extra factors of pi/180 appear.

Critical points: A critical point is a candidate only; it can be a max, a min or neither, like x^3 at 0.

First derivative test: It gives local extrema only, not global ones, unless the domain is checked at the endpoints too.

Second derivative test: If f''(c) = 0 the test is inconclusive.

Concavity and inflection: F'' = 0 alone does not guarantee an inflection; the sign must actually change.

## Questions

Type: short
Q: What does the chain rule say about f(g(x))?
A: Its derivative is f'(g(x)) times g'(x).
Choices: Differentiation and integration are inverse processes. ; n times x^(n-1).
Why: Rates multiply along a chain of dependent quantities: outer rate at the inner value times inner rate. Forgetting the inner derivative is the standard error, especially with trig and exponentials.

Type: short
Q: What is the derivative of e^x?
A: e^x itself.
Choices: Its derivative is f'(g(x)) times g'(x). ; 1/x.
Why: E is defined as the base whose exponential function has slope equal to its own value at every point. Only base e has this property, a^x differentiates to ln(a) times a^x.

Type: short
Q: What is the derivative of ln(x)?
A: 1/x.
Choices: x^(n+1) divided by (n+1), plus C. ; Differentiation and integration are inverse processes.
Why: It is the inverse of e^x, so the inverse-function rule gives 1/e^(ln x) = 1/x. It is only defined for x > 0.

Type: recall
Q: What are the derivatives of sin x and cos x?
A: The derivative of sin x is cos x, and the derivative of cos x is -sin x.
Choices: An infinite limit of integration or an integrand that is unbounded on the interval. ; When differentiating a function inside another function.
Why: Both are sinusoids shifted by a quarter period, so differentiation rotates the phase. These hold only when x is in radians, in degrees extra factors of pi/180 appear.

Type: recall
Q: What is a critical point of f?
A: A point where f'(x) = 0 or f'(x) does not exist.
Choices: The instantaneous rate of change, or slope of the tangent line. ; The rate of change is proportional to the current amount, giving y = y0 e^(kt).
Why: Local maxima and minima can only occur where the slope is zero or undefined. A critical point is a candidate only, it can be a max, a min or neither, like x^3 at 0.

Type: recall
Q: How does the first derivative test classify a critical point?
A: If f' changes from positive to negative it is a local max, negative to positive, a local min, no sign change means neither.
Choices: The rate of change is proportional to the current amount, giving y = y0 e^(kt). ; The instantaneous rate of change, or slope of the tangent line.
Why: It tracks whether the function is rising or falling on each side. It gives local extrema only, not global ones, unless the domain is checked at the endpoints too.

Type: recall
Q: What does f''(c) > 0 at a critical point c tell you?
A: The point is a local minimum, because the graph is concave up there.
Choices: When the integrand contains a function and its derivative, so that setting u equal to the inner function simplifies the integral. ; A 25 by 25 square, area 625.
Why: Positive curvature means the slope is increasing, so the slope passes upward through zero. If f''(c) = 0 the test is inconclusive.

Type: recall
Q: What is an inflection point?
A: A point where the concavity of the graph changes, typically where f'' changes sign.
Choices: It moves downhill along the negative gradient to minimise a function. ; To limits of the form 0/0 or infinity/infinity, by differentiating the numerator and denominator separately.
Why: The curvature switches from bending up to bending down or the reverse. F'' = 0 alone does not guarantee an inflection, the sign must actually change.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Chain rule, Derivative of e^x, Derivative of ln x, Trig derivatives).
Model: What does the chain rule say about f(g(x))? Its derivative is f'(g(x)) times g'(x). What is the derivative of e^x? E^x itself. What is the derivative of ln(x)? 1/x.
