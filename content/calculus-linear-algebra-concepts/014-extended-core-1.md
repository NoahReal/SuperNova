---
id: extended-core-1
title: Functions, domain and range, slope, composition and inverses
unit: extended-core
visuals: photo:Slope | links
photo_from: pre-course-calculus-linear-algeb/extended-core-1
sources: Function (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Function_(mathematics) ;; Fahrenheit, Wikipedia => https://en.wikipedia.org/wiki/Fahrenheit ;; Inverse function, Wikipedia => https://en.wikipedia.org/wiki/Inverse_function ;; Function composition, Wikipedia => https://en.wikipedia.org/wiki/Function_composition
---

## Why it matters

In this lesson: Function, Domain and range, Slope, Linear and quadratic functions, Composition, Inverse function and Exponential.

Before calculus can study change, you need a precise language for relationships between quantities. Functions are that language. Converting temperatures, working out a phone bill or modelling a population all come down to the ideas in this lesson.

## The basic idea

A **function** assigns exactly one output to each input. Its **domain** is the set of allowed inputs; its **range** is the set of outputs it actually produces. For f(x) = √(x - 2), the domain is x ≥ 2 (no square roots of negatives) and the range is y ≥ 0. For g(x) = 1/(x - 3), x = 3 is excluded.

The **slope** between two points is the change in y divided by the change in x. A **linear function** y = mx + b has constant slope m and y-intercept b. A **quadratic** like y = x^2 graphs as a parabola, opening upward with its vertex at the origin.

**Composition** f(g(x)) means apply g first, then f to the result. Order matters: if f(x) = x + 1 and g(x) = x^2, then f(g(3)) = 10 but g(f(3)) = 16.

An **inverse function** reverses the original, mapping outputs back to inputs. A function has an inverse only if no two inputs share an output.

**Exponential** functions multiply the output by a constant factor for each equal step in the input, such as doubling every year: y = 2^x.

## How it works

Example: Temperature scales. Daniel Gabriel Fahrenheit proposed his scale in 1724, and Anders Celsius his in 1742. The two are linked by a linear function: F = 1.8C + 32. Its slope, 1.8, says each Celsius degree is 1.8 Fahrenheit degrees, and its intercept, 32, is the freezing point of water in Fahrenheit. The inverse function undoes it: C = (F - 32) / 1.8. Check with body temperature: 37°C gives 1.8 x 37 + 32 = 98.6°F, and (98.6 - 32) / 1.8 = 37 brings you back.

Composition chains conversions. Kelvin is K = C + 273.15. To go from Fahrenheit to Kelvin, compose: K = (F - 32) / 1.8 + 273.15. Apply the Celsius conversion first, then the Kelvin one. For 212°F, that gives 100 + 273.15 = 373.15 K, the boiling point of water.

The domain matters physically too: Kelvin can't go below 0, so the Celsius domain stops at -273.15°C, absolute zero.

## Watch out for

The inverse f^-1(x) is not 1/f(x). The inverse of F = 1.8C + 32 is C = (F - 32) / 1.8, not 1/(1.8C + 32). The -1 means "undo", not "reciprocal".

## Questions

Type: short
Q: What is the domain of f(x) = √(x - 2)?
A: x ≥ 2
Also: x greater than or equal to 2 ; [2, infinity)
Choices: x > 0 ; All real numbers ; x ≤ 2
Why: You can't take the square root of a negative number.

Type: short
Q: What is the slope between (1, 3) and (4, 9)?
A: 2
Also: two
Choices: 3 ; 0.5 ; 6
Why: (9 - 3) / (4 - 1) = 6 / 3 = 2.

Type: short
Q: If f(x) = x + 1 and g(x) = x^2, what is f(g(3))?
A: 10
Choices: 16 ; 9 ; 7
Why: g(3) = 9 first, then f(9) = 10.

Type: short
Q: What is 37°C in Fahrenheit?
A: 98.6°F
Also: 98.6
Choices: 68.6°F ; 99.6°F ; 37°F
Why: F = 1.8 x 37 + 32 = 98.6.

Type: short
Q: What is the inverse of F = 1.8C + 32?
A: C = (F - 32) / 1.8
Also: (F - 32)/1.8
Choices: C = 1 / (1.8F + 32) ; C = 1.8F - 32 ; C = F / 1.8 + 32
Why: Undo the steps in reverse order: subtract 32, then divide by 1.8.

Type: short
Q: What does exponential growth look like?
A: The output multiplies by a constant factor for each equal step
Also: constant ratio growth
Choices: The output rises by the same amount each step ; The output is always a straight line ; The output levels off immediately
Why: Linear adds a constant; exponential multiplies by one.

Type: explain
Q: Why does f(x) = x^2 have no inverse over all real numbers, and how can you fix that?
Model: Two different inputs give the same output, for example f(2) = f(-2) = 4, so an inverse couldn't know which input to return. Restricting the domain to x ≥ 0 makes each output come from just one input. The inverse is then √x.
Why: An inverse exists only when no two inputs share an output.
