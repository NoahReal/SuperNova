---
id: extended-core-3
title: From secant to tangent - asymptotes, notation and the first rules
unit: extended-core
visuals: cmap:Infinite limit ; Limits at infinity ; Secant slope ; Derivative notation ; Tangent line ; Constant rule ; Sum rule ; Product rule | links
builds_on: extended-core-2
sources: 2021 Canadian census, Wikipedia => https://en.wikipedia.org/wiki/2021_Canadian_census ;; Tangent, Wikipedia => https://en.wikipedia.org/wiki/Tangent ;; Product rule, Wikipedia => https://en.wikipedia.org/wiki/Product_rule ;; Canada tops G7 growth despite COVID, Statistics Canada => https://www150.statcan.gc.ca/n1/daily-quotidien/220209/dq220209a-eng.pdf
---

## Why it matters

In this lesson: Infinite limit, Limits at infinity, Secant slope, Tangent line, Derivative notation, Sum rule and Product rule.

This is the point where algebra becomes calculus. The whole subject rests on one move: measure the average rate over an interval, then shrink the interval until it's a single instant.

## The basic idea

The slope of a **secant line**, drawn through two points on a curve, is the average rate of change between them. Slide the second point toward the first and the secant settles into the **tangent line**. Its slope is the **derivative**, the rate at that instant.

You'll see it written two ways. **f′(x)**, read "f prime of x", comes from Joseph-Louis Lagrange. **dy/dx** comes from Gottfried Leibniz. They mean the same thing.

Infinity turns up in two different ways. An **infinite limit** means the output grows without bound near some input: 1/x² shoots up near x = 0, and the graph has a vertical asymptote there. A **limit at infinity** means the input grows without bound: as x gets huge, (3x + 1)/x heads to 3, a horizontal asymptote.

## How it works

Three rules get you started. The derivative of a constant is 0, because a constant never changes. The derivative of a sum is the sum of the derivatives. The derivative of a product fg is f′g + fg′.

Example: The census counted 35,151,728 people in Canada in 2016 and 36,991,981 in 2021. The secant slope is 1,840,253 people ÷ 5 years, about 368,000 people a year. That's an average, and it hides the year-to-year differences, including the slowdown when borders closed in 2020. To get a rate for one moment, you'd use counts closer and closer together. The product rule shows up here too. A country's total spending is population P times spending per person s. Its rate of change is P′s + Ps′: some growth comes from more people, and some from each person spending more.

A tangent line is also a quick estimate. Near x = 3, the curve y = x² has slope 6, so it's close to 9 + 6(x − 3). At x = 3.1 that gives 9.6, and the true value is 9.61.

## Watch out for

Infinity isn't a number you can plug in. "As x goes to infinity" describes a direction of travel. It's also a myth that a tangent line can touch a curve only once. The tangent to y = x³ at x = 1 is y = 3x − 2, and it meets the curve again at x = −2, where both equal −8.

## Questions

Type: short
Q: What does the slope of a secant line measure?
A: The average rate of change between two points
Also: average rate of change
Choices: The instantaneous rate at one point ; The area under the curve ; The highest point on the curve
Why: A secant uses two points, so it averages everything in between.

Type: short
Q: What is the average rate of change of y = x² from x = 1 to x = 4?
A: 5
Also: five
Choices: 3 ; 15 ; 8
Why: (16 − 1)/(4 − 1) = 15/3 = 5.

Type: short
Q: What is the limit of (3x + 1)/x as x goes to infinity?
A: 3
Also: three
Choices: 0 ; 4 ; Infinity
Why: The fraction equals 3 + 1/x, and 1/x fades to 0.

Type: short
Q: What does the graph of 1/(x − 4)² have at x = 4?
A: A vertical asymptote
Also: vertical asymptote
Choices: A horizontal asymptote ; A hole ; A minimum
Why: The denominator shrinks to 0 while staying positive, so the output grows without bound.

Type: short
Q: What is the derivative of the constant function f(x) = 12?
A: 0
Also: zero
Choices: 12 ; 1 ; 12x
Why: A constant doesn't change, so its rate of change is zero.

Type: short
Q: Whose notation is dy/dx?
A: Gottfried Leibniz
Also: Leibniz
Choices: Isaac Newton ; Joseph-Louis Lagrange ; Leonhard Euler
Why: Lagrange's version of the same idea is the prime mark, f′(x).

Type: short
Q: Using the tangent line at x = 3, what is the estimate for 3.1²?
A: 9.6
Choices: 9.61 ; 9.3 ; 9.06
Why: The tangent is 9 + 6(x − 3), which gives 9 + 0.6. The exact value is 9.61.

Type: explain
Q: Why does the census figure of about 368,000 people a year not tell you how fast Canada was growing in the spring of 2020?
Model: That figure is a secant slope: it spreads the whole change from 2016 to 2021 evenly over five years. Growth varied within that time, and it slowed when borders closed in 2020. For the rate in one season you'd need counts taken close together, which is the idea behind the derivative.
Why: An average rate can hide very different instantaneous rates.
