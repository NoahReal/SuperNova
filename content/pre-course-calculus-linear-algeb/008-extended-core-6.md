---
id: extended-core-6
title: Integrals, areas between curves and infinite sums
unit: extended-core
visuals: photo:Antiderivative | links
builds_on: extended-core-5
sources: Gini coefficient, Wikipedia => https://en.wikipedia.org/wiki/Gini_coefficient ;; Lorenz curve, Wikipedia => https://en.wikipedia.org/wiki/Lorenz_curve ;; Corrado Gini, Wikipedia => https://en.wikipedia.org/wiki/Corrado_Gini
---

## Why it matters

In this lesson: Indefinite integral, Definite integral, Evaluating with antiderivatives, Substitution, Integration by parts, Area between curves and Series.

Integration answers "how much altogether?" when the amount keeps changing. It turns up in physics, statistics and economics, including the best-known measure of income inequality, which is an area between two curves.

## The basic idea

An **indefinite integral** is a family of antiderivatives, and a **definite integral** is a number.

The indefinite integral of 2x is x² + C. You add **+C** because constants vanish when you differentiate, so x² + 1 and x² + 40 are both valid.

The definite integral from a to b is the **net signed area** under the curve: regions above the axis count as positive and regions below count as negative. To compute it, find any antiderivative F and take F(b) − F(a). For 2x from 1 to 4, that's 16 − 1 = 15.

## How it works

Two techniques reverse two derivative rules. **Substitution** undoes the chain rule. In ∫2x·cos(x²) dx, let u = x², so du = 2x dx, and the integral becomes ∫cos u du = sin(x²) + C. **Integration by parts** undoes the product rule: ∫u dv = uv − ∫v du. For ∫x·eˣ dx, take u = x and dv = eˣ dx to get x·eˣ − eˣ + C.

The **area between two curves** is the integral of the top one minus the bottom one.

Example: The Italian statistician Corrado Gini published his inequality measure in 1912. Line people up from poorest to richest, and let L(x) be the share of all income earned by the poorest fraction x. With perfect equality, L(x) = x, a straight diagonal. Suppose a country has L(x) = x², so the poorest half earns 0.5² = 25% of all income. The gap between the lines is ∫(x − x²) dx from 0 to 1, which is 1/2 − 1/3 = 1/6. The Gini coefficient compares that gap with the whole triangle under the diagonal, which has area 1/2. So it's (1/6) ÷ (1/2) = 1/3, or about 0.33, on a scale where 0 is perfect equality.

A **series** adds the terms of a sequence. It **converges** if the running totals settle on a finite number: 1/2 + 1/4 + 1/8 + … gets as close as you like to 1.

## Watch out for

Terms that shrink to zero don't guarantee that a series converges. The harmonic series 1 + 1/2 + 1/3 + 1/4 + … has shrinking terms, but its total passes any number you name if you wait long enough. The terms have to shrink fast enough, and testing for that is a large part of second-term calculus.

## Questions

Type: short
Q: What is the definite integral of 2x from 1 to 4?
A: 15
Also: fifteen
Choices: 16 ; 6 ; 17
Why: An antiderivative is x², and 16 − 1 = 15.

Type: short
Q: Why do you add +C to an indefinite integral?
A: Because constants disappear when you differentiate
Also: constants vanish when differentiated
Choices: Because the area might be negative ; Because the curve might not be continuous ; Because integrals are only approximate
Why: Any constant could have been there, so C stands for the whole family of answers.

Type: short
Q: A curve encloses 10 square units above the axis and 4 below it. What is its definite integral?
A: 6
Also: six
Choices: 14 ; 10 ; −4
Why: The integral is a net signed area, so the part below is subtracted.

Type: short
Q: Which substitution makes ∫2x·cos(x²) dx easy?
A: u = x²
Also: u = x^2
Choices: u = 2x ; u = cos x ; u = cos(x²)
Why: The derivative of x² is 2x, and that factor is already sitting in the integral.

Type: short
Q: Integration by parts reverses which derivative rule?
A: The product rule
Also: product rule
Choices: The chain rule ; The quotient rule ; The power rule
Why: Integrating (uv)′ = u′v + uv′ and rearranging gives the parts formula.

Type: short
Q: What is the area between y = x and y = x² from x = 0 to x = 1?
A: 1/6
Also: one sixth
Choices: 1/3 ; 1/2 ; 5/6
Why: Integrate top minus bottom: 1/2 − 1/3 = 1/6.

Type: explain
Q: Why does the harmonic series 1 + 1/2 + 1/3 + 1/4 + … grow forever while 1/2 + 1/4 + 1/8 + … does not?
Model: Both have terms that shrink to zero, but at different speeds. In the second series each term is half the one before, so you always add half the remaining gap to 1 and never pass it. In the harmonic series, 1/3 + 1/4 is more than 1/2, the next four terms add more than 1/2 again, and that keeps happening, so the total has no ceiling.
Why: Convergence depends on how fast the terms shrink, not just on whether they do.
