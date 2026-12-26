---
id: calculus-1
title: Calculus in one lesson - limits, derivatives, integrals and the big theorem
unit: calculus
visuals: photo:Derivative | links
sources: Calculus, Wikipedia => https://en.wikipedia.org/wiki/Calculus ;; Fundamental theorem of calculus, Wikipedia => https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus ;; Leibniz–Newton calculus controversy, Wikipedia => https://en.wikipedia.org/wiki/Leibniz%E2%80%93Newton_calculus_controversy ;; Taylor series, Wikipedia => https://en.wikipedia.org/wiki/Taylor_series
---

## Why it matters

In this lesson: Limit, Derivative, Chain rule, Optimization, Integral, Fundamental theorem of calculus and Taylor series.

Calculus is the mathematics of change. It lets engineers find the strongest beam, economists find the most profitable price, and physicists predict where a falling ball will be. This lesson gives you the whole map in one view, so the later lessons fit into place.

## The basic idea

A **limit** describes the value a function approaches as its input gets closer to some point. Limits let calculus handle "instantaneous" change without dividing by zero.

The **derivative** is the instantaneous rate of change: the slope of the tangent line at a point. It's defined as the limit of the slope between two points as they move together. The **chain rule** differentiates a function inside a function: the derivative of f(g(x)) is f'(g(x)) times g'(x). For example, the derivative of sin(x^2) is 2x cos(x^2).

**Optimization** uses derivatives to find maximums and minimums. At a smooth peak or valley the slope is zero, so you solve f'(x) = 0.

The **integral** adds up infinitely many tiny pieces, giving areas, totals and accumulated change. The **fundamental theorem of calculus** links the two halves: integration and differentiation undo each other. To find the area under f from a to b, find an antiderivative F and compute F(b) - F(a).

A **Taylor series** writes a function as an infinite polynomial. Near 0, e^x = 1 + x + x^2/2 + x^3/6 + ... Calculators use ideas like this. **Differential equations** describe a quantity through its rate of change, like populations, cooling coffee or spreading disease.

## How it works

Example: A dropped ball. Isaac Newton and Gottfried Leibniz each developed calculus independently, Newton from the 1660s and Leibniz publishing first, in 1684. A dropped object near Earth's surface falls a distance s(t) = 4.9t^2 metres after t seconds, ignoring air resistance. Its speed is the derivative: v(t) = 9.8t. At t = 3 seconds, the ball is moving at 9.8 x 3 = 29.4 metres per second. Going the other way, integrating the speed from 0 to 3 gives the distance: 4.9 x 3^2 = 44.1 metres. Differentiating position gives speed; integrating speed gives back position. That is the fundamental theorem at work.

A Taylor series check: using the first five terms with x = 1 gives 1 + 1 + 0.5 + 0.1667 + 0.0417 = 2.7083, already close to e = 2.7183.

## Watch out for

A derivative of zero doesn't always mean a maximum or minimum. For f(x) = x^3, the slope at x = 0 is zero, but the graph just flattens and keeps rising. Always check what happens on either side.

## Questions

Type: short
Q: What does a derivative measure?
A: The instantaneous rate of change, or slope of the tangent line
Also: instantaneous rate of change ; slope at a point
Choices: The area under a curve ; The average of a function ; The maximum value of a function
Why: It is the limit of slopes between two points as they come together.

Type: short
Q: What is the derivative of sin(x^2)?
A: 2x cos(x^2)
Also: 2xcos(x^2)
Choices: cos(x^2) ; 2x sin(x^2) ; cos(2x)
Why: Chain rule: derivative of the outside, cos(x^2), times the inside's derivative, 2x.

Type: short
Q: A ball falls s(t) = 4.9t^2 metres. How fast is it moving at t = 3 seconds?
A: 29.4 metres per second
Also: 29.4 ; 29.4 m/s
Choices: 44.1 metres per second ; 14.7 metres per second ; 9.8 metres per second
Why: v(t) = 9.8t, so v(3) = 29.4.

Type: short
Q: How do you find a smooth function's maximum or minimum?
A: Set its derivative equal to zero and solve
Also: solve f'(x) = 0
Choices: Set the function equal to zero ; Integrate it and double the answer ; Take the limit at infinity
Why: The slope is zero at a smooth peak or valley.

Type: short
Q: What does the fundamental theorem of calculus say?
A: Integration and differentiation undo each other
Also: integrals can be found with antiderivatives
Choices: Every function has a maximum ; Limits always exist ; All derivatives are positive
Why: The area from a to b equals F(b) - F(a) for an antiderivative F.

Type: short
Q: Who published calculus first, in 1684?
A: Gottfried Leibniz
Also: Leibniz
Choices: Isaac Newton ; René Descartes ; Leonhard Euler
Why: Newton developed it earlier but published later, which led to a bitter dispute.

Type: short
Q: What are the first three terms of the Taylor series for e^x near 0?
A: 1 + x + x^2/2
Also: 1 + x + x²/2
Choices: x + x^2 + x^3 ; 1 + 2x + 3x^2 ; 1 - x + x^2
Why: Each term is x^n divided by n factorial.
