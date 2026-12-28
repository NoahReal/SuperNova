---
id: extended-core-2
title: Logs, waves and the idea of a limit
unit: extended-core
visuals: photo:Radian | links
builds_on: extended-core-1
sources: Bay of Fundy, Wikipedia => https://en.wikipedia.org/wiki/Bay_of_Fundy ;; Radian, Wikipedia => https://en.wikipedia.org/wiki/Radian ;; Pythagorean trigonometric identity, Wikipedia => https://en.wikipedia.org/wiki/Pythagorean_identity ;; List of limits, Wikipedia => https://en.wikipedia.org/wiki/List_of_limits
---

## Why it matters

In this lesson: Logarithm, Log rules, Sine and cosine, Radians, Pythagorean identity, One-sided limits and Continuity.

Logs and trig are where many students discover gaps from high school, usually in the middle of a derivative. A short review now means that sin²x + cos²x and ln(ab) look like old friends when they turn up in week five.

## The basic idea

A **logarithm** answers a question about powers. Log base b of x is the power you raise b to in order to get x. So log₂ 8 = 3, because 2³ = 8.

Because powers add when you multiply, logs turn multiplication into addition: **log(ab) = log a + log b**. They also bring powers down: log(aⁿ) = n log a.

**Sine and cosine** are coordinates. Walk around a circle of radius 1, and at angle t your position is (cos t, sin t). The equation of that circle gives you the **Pythagorean identity**, sin²t + cos²t = 1.

A **radian** measures angle by distance walked along that circle, so a full turn is 2π. In radians the derivative of sin x is simply cos x. In degrees you'd carry an extra factor of π/180 everywhere.

## How it works

A **limit** at a point exists only if approaching from the left and from the right gives the same value. These are the **one-sided limits**. A function is **continuous** at a point when three things agree: it has a value there, it has a limit there, and the two are equal.

Example: Tides in the Bay of Fundy, between Nova Scotia and New Brunswick, average about 16 m from low to high, against about 1 m for the world's oceans. High tide comes roughly every 12.4 hours. A simple model is h(t) = 8 + 8 cos(2πt/12.4), with t in hours after high tide and h in metres above low tide. At t = 0 it gives 16 m. A quarter of the way round, at t = 3.1, cosine is 0 and h = 8 m. At t = 6.2, cosine is −1 and h = 0. The water moves fastest at the halfway mark: the derivative's largest size is 8 × 2π/12.4, about 4 metres an hour. Put that formula into a calculator set to degrees and you'd get nonsense.

## Watch out for

The log of a sum doesn't split. log(10 + 10) isn't log 10 + log 10. In base 10 the first is log 20, about 1.30, and the second is 2, which is log 100. Only products, quotients and powers have log rules.

## Questions

Type: short
Q: What is log₂ 32?
A: 5
Also: five
Choices: 4 ; 6 ; 16
Why: 2 multiplied by itself 5 times is 32.

Type: short
Q: Which expression equals log(ab)?
A: log a + log b
Choices: log a × log b ; log(a + b) ; b log a
Why: Multiplying numbers adds their exponents, and logs are exponents.

Type: short
Q: If sin t = 0.6 and t is between 0 and π/2, what is cos t?
A: 0.8
Choices: 0.4 ; 0.64 ; 1.6
Why: cos²t = 1 − 0.36 = 0.64, and its positive square root is 0.8.

Type: short
Q: How many radians are in half a turn?
A: π
Also: pi ; 3.14
Choices: 2π ; π/2 ; 180
Why: A full turn is 2π radians, so half a turn is π.

Type: short
Q: In the tide model h(t) = 8 + 8 cos(2πt/12.4), what is the water height 3.1 hours after high tide?
A: 8 m
Also: 8 metres ; 8
Choices: 0 m ; 4 m ; 16 m
Why: 3.1 hours is a quarter of the cycle, where cosine is 0, leaving 8 + 0.

Type: short
Q: As x approaches 2, a function heads to 5 from the left and 7 from the right. What is its limit at 2?
A: It doesn't exist
Also: no limit ; does not exist
Choices: 5 ; 6 ; 7
Why: A two-sided limit needs both sides to agree, and here the function jumps.

Type: explain
Q: Why isn't a function with a hole in its graph at x = 3 continuous there, even if its limit at 3 exists?
Model: Continuity needs the function to have a value at 3 that equals its limit there. A hole means the value is missing or sits somewhere else on the graph. The two sides may agree on where the graph should be, but the function isn't there, so you couldn't draw it without lifting your pen.
Why: A limit describes the approach, while continuity also checks the arrival.
