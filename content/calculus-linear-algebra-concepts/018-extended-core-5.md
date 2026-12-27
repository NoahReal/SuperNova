---
id: extended-core-5
title: Critical points, concavity, the Mean Value Theorem, L'Hôpital and linearization
unit: extended-core
visuals: photo:Second derivative | links
builds_on: extended-core-4
photo_from: pre-course-calculus-linear-algeb/extended-core-5
sources: Linear approximation, Wikipedia => https://en.wikipedia.org/wiki/Linear_approximation ;; Pendulum clock, Wikipedia => https://en.wikipedia.org/wiki/Pendulum_clock ;; Small-angle approximation, Wikipedia => https://en.wikipedia.org/wiki/Small-angle_approximation ;; Concave function, Wikipedia => https://en.wikipedia.org/wiki/Concave_function
---

## Why it matters

In this lesson: Critical points, First derivative test, Concavity and inflection points, Mean value theorem, L'Hôpital's rule, Linearization and Antiderivatives.

These tools let you read a graph's shape from its derivatives and approximate hard functions with easy ones. Linear approximation in particular is everywhere in science: engineers and physicists replace curves with tangent lines all the time, and it made the first accurate clocks possible.

## The basic idea

A **critical point** is where the derivative is zero or undefined. The **first derivative test**: if f' changes from positive to negative, it's a local maximum; from negative to positive, a local minimum.

A positive second derivative means the graph is **concave up** (like a cup); negative means **concave down**. An **inflection point** is where concavity changes.

The **mean value theorem**: somewhere between a and b, the instantaneous rate of change equals the average rate.

**L'Hôpital's rule**: for limits of the form 0/0 or infinity/infinity, differentiate top and bottom separately and try again.

**Linear approximation**, or linearization, uses the tangent line to estimate values near a point: f(x) is about f(a) + f'(a)(x - a). For √4.1, use a = 4: √4 = 2 and the slope 1/(2√4) = 1/4, so √4.1 is about 2 + 0.1/4 = 2.025. The true value is 2.02485.

An **antiderivative** of f is a function whose derivative is f.

## How it works

Example: The pendulum clock. In 1656 the Dutch scientist Christiaan Huygens built the first pendulum clock, which was far more accurate than earlier clocks. Its regular beat depends on a linear approximation. The true equation of a swinging pendulum involves sin θ, which is hard to solve exactly. But near θ = 0, the tangent line of sin θ is just θ itself, because sin 0 = 0 and its slope cos 0 = 1. So for small swings, sin θ is about θ, and the equation becomes simple: the period is about 2π√(L/g), which doesn't depend on how wide the swing is. For a swing of 10 degrees, θ = 0.1745 radians and sin θ = 0.1736, an error of only about 0.5%. Wider swings break the approximation, which is why good pendulum clocks keep their swings small.

## Watch out for

Linear approximations are only good near the point where you take the tangent. The estimate for √4.1 is excellent, but using the same tangent line to estimate √9 gives 2 + 5/4 = 3.25, not 3. The further you go, the more the curve bends away.

## Questions

Type: short
Q: What is a critical point?
A: A point where the derivative is zero or undefined
Also: f'(x) = 0 or undefined
Choices: A point where the function is zero ; The highest point on a graph ; Any point where the graph crosses an axis
Why: Local maximums and minimums can only occur there.

Type: short
Q: The derivative changes from negative to positive at x = 2. What is at x = 2?
A: A local minimum
Also: local min ; minimum
Choices: A local maximum ; An inflection point ; Nothing special
Why: The function stops falling and starts rising.

Type: short
Q: What does a positive second derivative mean?
A: The graph is concave up
Also: concave up ; cup-shaped
Choices: The graph is increasing ; The graph is concave down ; The function is positive
Why: The slope itself is increasing.

Type: short
Q: Using the tangent line at x = 4, what is the linear approximation of √4.1?
A: 2.025
Choices: 2.05 ; 2.1 ; 2.01
Why: 2 + (1/4)(0.1) = 2.025, close to the true 2.02485.

Type: short
Q: Who built the first pendulum clock, in 1656?
A: Christiaan Huygens
Also: Huygens
Choices: Galileo Galilei ; Isaac Newton ; Robert Hooke
Why: Its steady beat relies on small swings where sin θ is about θ.

Type: short
Q: When can you use L'Hôpital's rule?
A: For limits of the form 0/0 or infinity/infinity
Also: indeterminate forms
Choices: For any limit ; Only for limits at zero ; For integrals
Why: Other forms give wrong answers if you apply it.

Type: explain
Q: Why does a pendulum's period stay nearly the same for small swings but change for large ones?
Model: The pendulum's equation contains sin θ, and for small angles the tangent-line approximation sin θ ≈ θ is very accurate. That turns the equation into one whose period, 2π√(L/g), doesn't depend on the swing's size. For large swings sin θ bends away from θ, the approximation fails, and the period gets longer.
Why: A linear approximation only holds near the point of tangency.
