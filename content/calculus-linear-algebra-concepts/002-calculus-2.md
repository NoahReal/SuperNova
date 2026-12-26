---
id: calculus-2
title: Derivative rules, exponential growth, partial derivatives and gradient descent
unit: calculus
visuals: photo:Exponential growth | links
builds_on: calculus-1
sources: Moore's law, Wikipedia => https://en.wikipedia.org/wiki/Moore%27s_law ;; Exponential growth, Wikipedia => https://en.wikipedia.org/wiki/Exponential_growth ;; Partial derivative, Wikipedia => https://en.wikipedia.org/wiki/Partial_derivative ;; Gradient descent, Wikipedia => https://en.wikipedia.org/wiki/Gradient_descent
---

## Why it matters

In this lesson: Derivative as slope, Power, product and quotient rules, Exponential growth, Partial derivatives and Gradient descent.

Derivative rules are the everyday tools of calculus; once you know them, you can find the rate of change of almost any formula in seconds. The same ideas, stretched to many variables, are how machine-learning systems train: gradient descent is calculus running billions of times.

## The basic idea

The **derivative** of a function at a point is the slope of its tangent line, the instantaneous rate of change. The notations f'(x) and dy/dx both mean the derivative of y = f(x) with respect to x.

Three rules cover most formulas:
- **Power rule**: the derivative of x^n is n x^(n-1). So x^5 becomes 5x^4.
- **Product rule**: the derivative of f(x)g(x) is f'(x)g(x) + f(x)g'(x).
- **Quotient rule**: the derivative of f(x)/g(x) is (f'g - fg') / g^2.

**Exponential growth** happens when the rate of change is proportional to the current amount: dP/dt = kP. Its solution is P = P0 e^(kt), and the doubling time is ln 2 / k, about 0.693 / k.

A **partial derivative** measures the rate of change in one variable while holding the others fixed. For f(x, y) = x^2 y + 3y^2, the partial with respect to x is 2xy, and with respect to y is x^2 + 6y. The **gradient** collects all the partials into a vector that points uphill.

**Gradient descent** minimizes a function by taking repeated small steps in the direction of the negative gradient, downhill.

## How it works

Example: Moore's law. In 1965 Gordon Moore, who later co-founded Intel, predicted that the number of transistors on a chip would double every year; in 1975 he revised it to about every two years. Intel's first microprocessor, the 4004 of 1971, had about 2,300 transistors. Doubling every two years for 50 years is 25 doublings: 2,300 x 2^25 is about 77 billion. Leading chips in the 2020s did reach tens of billions of transistors, so the prediction held remarkably well for decades. In calculus terms, a doubling time of 2 years means k = ln 2 / 2, about 0.35 per year.

Gradient descent in one variable: to minimize f(x) = (x - 3)^2, start at x = 0 with step size 0.25. The slope is f'(x) = 2(x - 3), which is -6 at x = 0. Step: x = 0 - 0.25 x (-6) = 1.5. Repeating gives 2.25, then 2.625, closing in on the minimum at x = 3.

## Watch out for

The derivative of a product is not the product of the derivatives. For x^2 sin x, the answer is 2x sin x + x^2 cos x, not 2x cos x. Use the product rule every time two functions of x are multiplied.

## Questions

Type: short
Q: What defines exponential growth?
A: The rate of change is proportional to the current amount
Also: dP/dt = kP ; growth proportional to size
Choices: The amount grows by the same number each year ; The rate of change is constant ; The amount grows then always levels off
Why: Bigger amounts grow faster, which gives P = P0 e^(kt).

Type: short
Q: What is the derivative of x^5?
A: 5x^4
Also: 5x⁴
Choices: x^4 ; 5x^5 ; 4x^5
Why: Power rule: bring down the 5 and lower the exponent by one.

Type: short
Q: What is the derivative of x^2 sin x?
A: 2x sin x + x^2 cos x
Also: x^2 cos x + 2x sin x
Choices: 2x cos x ; x^2 cos x ; 2x sin x
Why: Product rule: f'g + fg'.

Type: short
Q: How do you differentiate f(x)/g(x)?
A: (f'g - fg') / g^2
Also: quotient rule
Choices: f'/g' ; (f'g + fg') / g ; (fg' - f'g) / g^2
Why: The quotient rule has a minus sign, and the order matters.

Type: short
Q: For f(x, y) = x^2 y + 3y^2, what is the partial derivative with respect to x?
A: 2xy
Choices: x^2 + 6y ; 2x + 6y ; 2xy + 6y
Why: Treat y as a constant; only x^2 y depends on x.

Type: short
Q: Something grows at a continuous rate of 5% a year. About how long does it take to double?
A: About 13.9 years
Also: 13.9 ; about 14 years
Choices: About 20 years ; About 5 years ; About 10 years
Why: Doubling time = ln 2 / 0.05 = 13.86 years.

Type: short
Q: What does gradient descent do?
A: Takes repeated steps along the negative gradient to minimize a function
Also: moves downhill to a minimum
Choices: Finds the maximum by moving uphill ; Integrates a function step by step ; Solves equations exactly in one step
Why: The negative gradient points in the direction of steepest decrease.
