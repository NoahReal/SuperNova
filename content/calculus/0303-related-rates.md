---
id: related-rates
title: Modelling with derivatives
unit: applications
visuals: photo:Derivative test | cmap:Linear approximation ; Marginal cost ; Related rates ; Sensitivity ; Differential equations
photo_from: calculus-linear-algebra-concepts/calculus-3
builds_on: growth
---

## Why it matters

Derivatives are not just for curves on paper. They let engineers estimate effects, economists price the next unit, and scientists write the equations that govern everything from planets to pandemics.

## The basic idea

Linear approximation: near a point, a curve looks like its tangent line, so f(a + h) ≈ f(a) + f′(a)·h. The square root of 4.1 is about 2 + (1/4)(0.1) = 2.025; the true value is 2.0248.

In economics, the derivative of cost is marginal cost, the cost of producing one more unit, which guides pricing and output decisions.

## How it works

Related rates connect changing quantities. If a circular oil spill's radius grows at 2 m per minute, its area A = πr² grows at dA/dt = 2πr · dr/dt; when r = 10 m, that is 40π, about 126 m² per minute.

Differential equations describe how a system changes: Newton's law F = ma is one, since acceleration is a second derivative. Solving them predicts orbits, weather, electrical circuits and epidemics.

## A closer look

Weather forecasting runs vast systems of differential equations for air pressure, temperature, moisture and wind on supercomputers. Tiny errors in starting measurements grow over time, which is why forecasts are good for about a week and unreliable beyond two: the butterfly effect, described by Edward Lorenz in the 1960s.

## Watch out for

Linear approximations are good only near the point; far away the curve bends away from the tangent.
## Questions

Type: short
Q: Use linear approximation to estimate √9.2, knowing the derivative of √x at 9 is 1/6.
A: About 3.033.
Also: 3.033 ; about 3.03 ; 3.03
Why: 3 + (1/6)(0.2).

Type: short
Q: A circle's radius grows at 3 cm/s. How fast is its area growing when r = 5 cm?
A: 30π cm²/s, about 94 cm²/s.
Also: 30π ; 94 ; about 94
Why: dA/dt = 2πr · dr/dt.

Type: recall
Q: What is marginal cost?
A: The derivative of total cost: the cost of producing one more unit.
Why: Guides decisions.

Type: recall
Q: Why are weather forecasts unreliable beyond about two weeks?
A: Small errors in starting measurements grow rapidly in the differential equations: the butterfly effect.
Why: Chaos.

Type: explain
Q: In two to four sentences of your own, explain modelling with derivatives, with one specific example.
Model: Linear approximation: near a point, a curve looks like its tangent line, so f(a + h) ≈ f(a) + f′(a)·h. The square root of 4.1 is about 2 + (1/4)(0.1) = 2.025; the true value is 2.0248.
