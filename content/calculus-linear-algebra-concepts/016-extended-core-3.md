---
id: extended-core-3
title: Infinite limits, limits at infinity, secant and tangent lines, and first derivative rules
unit: extended-core
visuals: cmap:Infinite limit ; Limits at infinity ; Secant slope ; Derivative notation ; Tangent line ; Constant rule ; Sum rule ; Product rule | links
builds_on: extended-core-2
photo_from: pre-course-calculus-linear-algeb/extended-core-3
sources: Lorentz factor, Wikipedia => https://en.wikipedia.org/wiki/Lorentz_factor ;; Asymptote, Wikipedia => https://en.wikipedia.org/wiki/Asymptote ;; Secant line, Wikipedia => https://en.wikipedia.org/wiki/Secant_line ;; Tangent, Wikipedia => https://en.wikipedia.org/wiki/Tangent
---

## Why it matters

In this lesson: Infinite limits, Limits at infinity, Secant slope, Derivative notation, Tangent line and the Constant, sum and product rules.

Infinite limits mark impossible values, like a spacecraft reaching the speed of light. Limits at infinity describe long-run behaviour. And the step from secant line to tangent line is the exact moment the derivative is born.

## The basic idea

An **infinite limit** means the function grows without bound near some input; the graph has a **vertical asymptote** there. For 1/(x - 2), the values shoot to positive or negative infinity as x approaches 2.

A **limit at infinity** describes end behaviour: what happens as x grows without bound. If it settles toward a number, the graph has a **horizontal asymptote**. For (3x + 1)/(x + 5), the limit as x goes to infinity is 3.

The **secant slope** between two points is the average rate of change: (f(b) - f(a)) / (b - a). As the points move together, the secant becomes the **tangent line**, which touches the curve at a point with slope equal to the derivative. Both **f'(x)** and **dy/dx** denote that derivative.

First rules: the derivative of a **constant** is zero, because a flat line has no slope. The derivative of **f + g** is f' + g'. The **product rule** is (fg)' = f'g + fg'.

For f(x) = x^2, the secant slope from x = 1 to x = 3 is (9 - 1) / 2 = 4. The tangent slope at x = 2 is f'(2) = 4 too, and the tangent line there is y = 4x - 4.

## How it works

Example: The speed of light as a limit. In his 1905 paper on special relativity, Albert Einstein showed that a moving object's time and energy are scaled by the Lorentz factor γ = 1/√(1 - v^2/c^2), where c is the speed of light. At half the speed of light, γ is about 1.15. At 90%, about 2.29. At 99%, about 7.09. At 99.9%, about 22.4. As v approaches c from below, the denominator approaches 0 and γ grows without bound: an infinite limit, with a vertical asymptote at v = c. Since the energy needed to accelerate a mass rises with γ, reaching c would take infinite energy. Particle accelerators like CERN's Large Hadron Collider push protons to more than 99.999999% of light speed but never to c itself.

## Watch out for

A function can cross its horizontal asymptote. The asymptote describes the end behaviour as x goes to infinity, not a line the graph can never touch. For example, (sin x)/x crosses y = 0 again and again while approaching it.

## Questions

Type: short
Q: What does a vertical asymptote at x = 2 mean?
A: The function grows without bound as x approaches 2
Also: infinite limit at 2
Choices: The function equals 2 everywhere ; The function is zero at x = 2 ; The graph levels off at y = 2
Why: Values shoot toward positive or negative infinity near x = 2.

Type: short
Q: What is the limit of (3x + 1)/(x + 5) as x goes to infinity?
A: 3
Also: three
Choices: 1/5 ; 0 ; Infinity
Why: For huge x, the leading terms dominate: 3x / x = 3.

Type: short
Q: For f(x) = x^2, what is the secant slope from x = 1 to x = 3?
A: 4
Choices: 8 ; 2 ; 6
Why: (9 - 1) / (3 - 1) = 4.

Type: short
Q: What is the tangent line to y = x^2 at x = 2?
A: y = 4x - 4
Also: y=4x-4
Choices: y = 2x ; y = 4x + 4 ; y = 2x + 4
Why: Slope f'(2) = 4 through (2, 4): y - 4 = 4(x - 2).

Type: short
Q: What is the derivative of a constant?
A: Zero
Also: 0
Choices: One ; The constant itself ; Undefined
Why: A horizontal line has slope zero.

Type: short
Q: What is the Lorentz factor at 99% of the speed of light?
A: About 7.09
Also: 7.09 ; about 7
Choices: About 1.01 ; About 100 ; About 2.29
Why: 1/√(1 - 0.99^2) = 1/√0.0199, about 7.09.

Type: explain
Q: Why does the Lorentz factor imply that no object with mass can reach the speed of light?
Model: The factor 1/√(1 - v^2/c^2) has a denominator that approaches zero as v approaches c, so the factor grows without bound. The energy needed to speed up a mass grows with this factor. Reaching c would require infinite energy, so it can be approached but never reached.
Why: An infinite limit at v = c sets a hard ceiling.
