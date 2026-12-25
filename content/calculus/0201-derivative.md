---
id: derivative
title: The derivative
unit: derivatives
visuals: photo:Derivative | cmap:Derivative ; Tangent line ; Notation ; Newton and Leibniz ; Velocity
photo_from: calculus-linear-algebra-concepts/calculus-1
builds_on: limits
sources: Derivative, Wikipedia => https://en.wikipedia.org/wiki/Derivative ;; Leibniz–Newton calculus controversy, Wikipedia => https://en.wikipedia.org/wiki/Leibniz%E2%80%93Newton_calculus_controversy ;; Tangent, Wikipedia => https://en.wikipedia.org/wiki/Tangent
---

## Why it matters

In this lesson: the derivative as a limit, the tangent line, notation, Newton and Leibniz, and velocity.

The derivative is the central tool of calculus. It measures how fast a quantity is changing at one exact moment: the speed shown on a speedometer, the rate a population is growing today, how much profit changes if you make one more unit. Physics, economics, engineering and machine learning all run on it.

## The basic idea

The derivative of f at a point x is the limit of the average rate of change as the interval shrinks to zero:

f′(x) = lim (h→0) [f(x + h) − f(x)] ÷ h

Graphically, the average rate is the slope of a secant line through two points. As the second point slides toward the first, the secant line turns into the tangent line, the line that just touches the curve at that point. The derivative is the slope of that tangent.

## How it works

Work it out for f(x) = x². The difference quotient is ((x + h)² − x²) ÷ h = (x² + 2xh + h² − x²) ÷ h = (2xh + h²) ÷ h = 2x + h. As h goes to 0, this becomes 2x. So the derivative of x² is 2x. At x = 5 the curve's slope is 10; at x = 0 it is 0, the flat bottom of the parabola; at x = −3 it is −6, sloping down.

Two notations are common. Newton's style uses a prime: f′(x). Leibniz's style writes dy/dx, which reads like "a tiny change in y over a tiny change in x" and reminds you of the rise over run it came from. Both mean the same thing.

Velocity is the derivative of position. If a dropped stone has fallen s(t) = 4.9t² metres after t seconds, its velocity is s′(t) = 9.8t m/s. After 3 seconds it is falling at 9.8 × 3 = 29.4 m/s, ignoring air resistance.

Example: Calculus was invented twice. Isaac Newton developed his "method of fluxions" in England starting in 1666, when he was 23, but did not publish an account of his notation until 1693. Gottfried Wilhelm Leibniz began his own version in Germany in 1674 and published first, in 1684, in a paper called "Nova Methodus pro Maximis et Minimis". The two men and their supporters fought a bitter dispute over who deserved credit. Historians now agree they worked independently, and Leibniz's dy/dx notation is the one most of the world adopted.

## Watch out for

The most common confusion is between the derivative and the function's value. f(5) = 25 tells you the height of the curve at x = 5; f′(5) = 10 tells you how steeply it is climbing there. A function can be large and flat, or small and steep. A second slip is treating dy/dx as an ordinary fraction you can always cancel; it behaves like one often, but it is a limit.

## Questions

Type: short
Q: What is the derivative of f(x) = x²?
A: 2x
Choices: x ; 2 ; x³/3
Why: The difference quotient simplifies to 2x + h, which approaches 2x.

Type: short
Q: For f(x) = x², what is the slope of the tangent line at x = 5?
A: 10
Choices: 25 ; 5 ; 2
Why: f′(x) = 2x, so f′(5) = 10.

Type: short
Q: Geometrically, the derivative at a point is the slope of which line?
A: The tangent line
Also: tangent
Choices: The secant line ; The x-axis ; The line through the origin
Why: Secant lines through closer and closer points become the tangent line.

Type: short
Q: Which notation for the derivative was introduced by Leibniz?
A: dy/dx
Choices: f′(x) ; Δy ; y with a dot over it
Why: Leibniz's dy/dx echoes "change in y over change in x"; the dot notation was Newton's.

Type: short
Q: In what year did Leibniz first publish his calculus?
A: 1684
Choices: 1666 ; 1693 ; 1737
Why: His paper "Nova Methodus pro Maximis et Minimis" appeared in 1684.

Type: short
Q: A stone's position is s(t) = 4.9t². What is its velocity after 3 seconds?
A: 29.4 m/s
Also: 29.4
Choices: 44.1 m/s ; 14.7 m/s ; 9.8 m/s
Why: Velocity is s′(t) = 9.8t, and 9.8 × 3 = 29.4.

Type: short
Q: The derivative of position with respect to time is what quantity?
A: Velocity
Also: speed
Choices: Acceleration ; Distance ; Mass
Why: Velocity measures how fast position changes at each instant.

Type: short
Q: For f(x) = x², what is f′(−3)?
A: −6
Also: -6
Choices: 9 ; 6 ; −9
Why: f′(x) = 2x, so at −3 the curve slopes down with slope −6.
