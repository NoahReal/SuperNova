---
id: calculus-4
title: Optimization, related rates, the Mean Value Theorem and basic integrals
unit: calculus
visuals: photo:Mathematical optimization | links
builds_on: calculus-3
sources: Mean value theorem, Wikipedia => https://en.wikipedia.org/wiki/Mean_value_theorem ;; SPECS (speed camera), Wikipedia => https://en.wikipedia.org/wiki/SPECS_(speed_camera) ;; Related rates, Wikipedia => https://en.wikipedia.org/wiki/Related_rates ;; Integration by substitution, Wikipedia => https://en.wikipedia.org/wiki/Integration_by_substitution
---

## Why it matters

In this lesson: Optimization, Related rates, Mean Value Theorem, Definite integrals and antiderivatives, Fundamental Theorem of Calculus and Substitution.

These are the applied tools of a first calculus course. They answer practical questions: what shape uses the least material, how fast a shadow grows, whether a driver must have broken the speed limit, and how much total change builds up over time.

## The basic idea

**Optimization** steps: write the quantity as a function of one variable using the constraint, differentiate, set the derivative to zero, solve, then check endpoints or use a derivative test.

**Related rates**: write an equation linking the changing quantities, differentiate both sides with respect to time, then plug in the known values.

The **Mean Value Theorem** says that if f is continuous on [a, b] and differentiable on (a, b), then at some point c the tangent slope equals the average slope: f'(c) = (f(b) - f(a)) / (b - a).

The **definite integral** of f from a to b is the net signed area between the graph and the x-axis. An **antiderivative** of f is a function F whose derivative is f. The **Fundamental Theorem of Calculus** connects them: the integral from a to b equals F(b) - F(a). For n not equal to -1, the integral of x^n is x^(n+1) / (n + 1) + C. For example, the integral of x^2 from 0 to 3 is 3^3/3 - 0 = 9.

**Substitution** helps when the integrand contains a function and its derivative. For the integral of 2x(x^2 + 1)^3, let u = x^2 + 1, so du = 2x dx, and the integral becomes u^3 du = u^4/4 + C = (x^2 + 1)^4 / 4 + C.

## How it works

Example: Average-speed cameras. Many UK roads use average-speed cameras, such as the SPECS system, which photograph each car at two points and divide the distance by the time between them. Suppose two cameras are 30 km apart and a car passes them 15 minutes apart. Its average speed is 30 / 0.25 = 120 km/h. The driver may claim never to have gone that fast. But a car's position is continuous and differentiable, so by the Mean Value Theorem there was at least one moment when the speedometer read exactly 120 km/h. On a 100 km/h road, the theorem proves the car was speeding at some point.

Related rates: a 5-metre ladder leans on a wall, with its foot sliding away at 0.5 m/s. With x the foot's distance and y the top's height, x^2 + y^2 = 25. Differentiating: 2x dx/dt + 2y dy/dt = 0. When x = 3, y = 4, so dy/dt = -(3/4)(0.5) = -0.375 m/s. The top slides down at 0.375 m/s.

## Watch out for

The Mean Value Theorem guarantees that some point c exists; it doesn't tell you where. And it needs both conditions. A function with a jump or a sharp corner can break it.

## Questions

Type: order
Q: Put the steps for solving an optimization problem in order.
Items: Write the quantity as a function of one variable ; Differentiate it ; Set the derivative to zero and solve ; Check that the answer is a maximum or minimum
Why: The constraint first reduces the problem to one variable.

Type: short
Q: A car covers 30 km between two cameras in 15 minutes. What speed does the Mean Value Theorem say it hit at some moment?
A: 120 km/h
Also: 120
Choices: 100 km/h ; 30 km/h ; 150 km/h
Why: Average speed is 30 / 0.25 = 120, and some instant matches the average.

Type: short
Q: What does the Mean Value Theorem guarantee?
A: Some point has a tangent slope equal to the average slope over the interval
Also: f'(c) equals the average rate of change
Choices: The function has a maximum at the midpoint ; The function is always increasing ; The integral equals zero
Why: It needs continuity on [a, b] and differentiability on (a, b).

Type: short
Q: A 5-metre ladder's foot slides out at 0.5 m/s. How fast is the top sliding down when the foot is 3 metres from the wall?
A: 0.375 m/s
Also: 0.375 ; 3/8 m/s
Choices: 0.5 m/s ; 0.667 m/s ; 0.25 m/s
Why: dy/dt = -(x/y)(dx/dt) = -(3/4)(0.5).

Type: short
Q: What is the integral of x^2 from 0 to 3?
A: 9
Also: nine
Choices: 27 ; 6 ; 3
Why: Antiderivative x^3/3 gives 27/3 - 0 = 9.

Type: short
Q: What is the integral of x^n, for n not equal to -1?
A: x^(n+1) / (n + 1) + C
Also: x^(n+1)/(n+1)
Choices: n x^(n-1) + C ; x^n / n + C ; (n + 1) x^(n+1) + C
Why: Raise the power by one and divide by the new power.

Type: short
Q: For the integral of 2x(x^2 + 1)^3, what substitution makes it easy?
A: u = x^2 + 1
Also: u = x² + 1
Choices: u = 2x ; u = (x^2 + 1)^3 ; u = x
Why: Its derivative, 2x, is already in the integrand.
