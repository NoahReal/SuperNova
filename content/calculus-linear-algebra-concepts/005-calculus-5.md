---
id: calculus-5
title: Integration by parts, improper integrals, L'Hôpital's rule and continuity
unit: calculus
visuals: photo:Improper integral | links
builds_on: calculus-4
sources: Gabriel's horn, Wikipedia => https://en.wikipedia.org/wiki/Gabriel%27s_horn ;; L'Hôpital's rule, Wikipedia => https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule ;; Integration by parts, Wikipedia => https://en.wikipedia.org/wiki/Integration_by_parts ;; Continuous function, Wikipedia => https://en.wikipedia.org/wiki/Continuous_function
---

## Why it matters

In this lesson: Integration by parts, Improper integrals, L'Hôpital's rule, Taylor series, Continuity and Gradients.

These tools handle the awkward cases: integrals of products, areas that stretch to infinity, and limits that look like 0/0. They show up everywhere from probability, where total probability is an integral to infinity, to physics and machine learning.

## The basic idea

**Integration by parts** reverses the product rule: the integral of u dv equals uv minus the integral of v du. Pick u to be something that gets simpler when differentiated. For the integral of x e^x, let u = x and dv = e^x dx; then the answer is x e^x - e^x + C.

An integral is **improper** if a limit of integration is infinite or the integrand is unbounded on the interval. You evaluate it as a limit. The integral of 1/x^2 from 1 to infinity is the limit of (1 - 1/b) as b grows, which is 1. It **converges**.

**L'Hôpital's rule** handles limits of the form 0/0 or infinity/infinity: differentiate the top and bottom separately, then take the limit. For sin x / x as x goes to 0, you get cos x / 1, which is 1.

A **Taylor series** approximates a function near a point by a polynomial built from its derivatives there.

A function is **continuous** at a point if three things hold: it's defined there, its limit exists there, and the limit equals the function's value.

The **gradient** of a function of several variables points in the direction of steepest increase; **gradient descent** steps the other way to find a minimum. The equation dy/dt = ky describes **exponential growth**, with solution y = y0 e^(kt).

## How it works

Example: Gabriel's horn. In 1643 the Italian mathematician Evangelista Torricelli, better known for inventing the barometer, studied the shape made by spinning the curve y = 1/x, for x from 1 to infinity, around the x-axis. Its volume is π times the integral of 1/x^2 from 1 to infinity, which is π x 1 = π, about 3.14 cubic units. But its surface area involves an integral at least as big as 2π times the integral of 1/x, which grows like ln b without limit. So the horn has finite volume but infinite surface area: you could fill it with paint but never paint its surface. The result astonished mathematicians and showed that improper integrals need care.

The rule itself has an odd history. It first appeared in print in 1696, in the first calculus textbook, by the Marquis de l'Hôpital, but it was discovered by his tutor Johann Bernoulli, whom he paid for his mathematical results.

## Watch out for

L'Hôpital's rule only works on 0/0 or infinity/infinity forms. Applying it to a limit like (x + 1)/x as x goes to 1, which is just 2/1 = 2, gives a wrong answer. Check the form first, and differentiate top and bottom separately, not as a quotient.

## Questions

Type: short
Q: What formula does integration by parts use?
A: The integral of u dv equals uv minus the integral of v du
Also: uv - ∫v du
Choices: The integral of uv equals the integral of u times the integral of v ; The integral of u dv equals u'v' ; The integral of u dv equals uv plus the integral of v du
Why: It comes from reversing the product rule.

Type: short
Q: What is the integral of 1/x^2 from 1 to infinity?
A: 1
Also: one
Choices: Infinity ; 0 ; 2
Why: The limit of (1 - 1/b) as b grows is 1, so it converges.

Type: short
Q: What makes an integral improper?
A: An infinite limit of integration or an unbounded integrand
Also: infinite bounds ; unbounded function
Choices: A negative answer ; A trig function in the integrand ; Using substitution
Why: Both cases must be handled as limits.

Type: short
Q: Using L'Hôpital's rule, what is the limit of sin x / x as x approaches 0?
A: 1
Also: one
Choices: 0 ; Infinity ; It doesn't exist
Why: Differentiate top and bottom: cos x / 1, which is 1 at x = 0.

Type: short
Q: What is the volume of Gabriel's horn, made by spinning y = 1/x for x from 1 to infinity?
A: π
Also: pi ; about 3.14
Choices: Infinite ; 1 ; 2π
Why: Volume = π times the integral of 1/x^2 from 1 to infinity = π.

Type: short
Q: What are the three conditions for continuity at a point?
A: The function is defined there, the limit exists, and the limit equals the function value
Also: defined, limit exists, limit equals value
Choices: The function is positive, increasing and smooth ; The derivative exists, is zero and is continuous ; The function has no corners, no zeros and no asymptotes
Why: Fail any one and the graph has a break there.

Type: short
Q: Who discovered the rule later published by the Marquis de l'Hôpital in 1696?
A: Johann Bernoulli
Also: Bernoulli
Choices: Isaac Newton ; Leonhard Euler ; Blaise Pascal
Why: L'Hôpital paid Bernoulli for his results and published them in his textbook.
