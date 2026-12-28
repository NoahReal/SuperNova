---
id: extended-core-4
title: Quotients, chains and rates that depend on each other
unit: extended-core
visuals: cmap:Quotient rule ; Chain rule ; Derivative of e^x ; Derivative of ln x ; Derivative of sin ; Implicit differentiation ; Related rates ; Increasing/decreasing | links
builds_on: extended-core-3
sources: Quotient rule, Wikipedia => https://en.wikipedia.org/wiki/Quotient_rule ;; Newton's law of cooling, Wikipedia => https://en.wikipedia.org/wiki/Newton's_law_of_cooling ;; Differentiation of trigonometric functions, Wikipedia => https://en.wikipedia.org/wiki/Differentiation_of_trigonometric_functions
---

## Why it matters

In this lesson: Quotient rule, Chain rule, Derivative of e^x, Derivative of ln x, Derivatives of sin and cos, Implicit differentiation and Related rates.

With these rules you can differentiate almost any formula you meet in science, economics or engineering. Real quantities are rarely simple powers of x. They cool, oscillate, divide one another and depend on other things that are also changing.

## The basic idea

Learn four derivatives by heart, then combine them. The derivative of **eˣ** is eˣ. The derivative of **ln x** is 1/x. The derivative of **sin x** is cos x, and the derivative of **cos x** is −sin x.

To combine them you need two rules. The **chain rule** handles nested functions: the derivative of f(g(x)) is f′(g(x)) times g′(x). So e^(3x) becomes 3e^(3x). The **quotient rule** handles division: (f/g)′ = (f′g − fg′)/g². The bottom function gets the first turn at being left alone, and the minus sign makes the order matter.

A positive derivative means the function is increasing, and a negative one means it's decreasing.

## How it works

Example: Isaac Newton found that a warm object cools at a rate proportional to how much hotter it is than its surroundings. Say coffee at 90 °C sits in a 20 °C room and follows T(t) = 20 + 70e^(−0.05t), with t in minutes. By the chain rule, T′(t) = −3.5e^(−0.05t). At the start the coffee loses 3.5 degrees a minute. After 10 minutes it's at about 62 °C and losing about 2.1 degrees a minute. The minus sign says it's cooling, and the shrinking size says it cools more slowly as it nears room temperature.

**Implicit differentiation** finds slopes when y isn't alone on one side. For the circle x² + y² = 25, differentiate both sides, treating y as a function of x: 2x + 2y(dy/dx) = 0, so dy/dx = −x/y. At (3, 4) the slope is −3/4.

**Related rates** do the same with time as the variable. A 5 m ladder leans on a wall, so x² + y² = 25. If its foot is 3 m from the wall and slides away at 0.5 m/s, then 2x(dx/dt) + 2y(dy/dt) = 0, which gives dy/dt = −(3 × 0.5)/4 = −0.375 m/s. The top is dropping at 37.5 cm a second.

## Watch out for

In related rates, put the numbers in last. If you write x = 3 before differentiating, x becomes a constant, its rate becomes zero, and the problem falls apart. Differentiate the general equation first, then substitute the values for that instant.

## Questions

Type: short
Q: What is the derivative of e^(3x)?
A: 3e^(3x)
Choices: e^(3x) ; 3x e^(3x − 1) ; e^(3x)/3
Why: The exponential stays the same, and the chain rule multiplies by the inside's derivative, 3.

Type: short
Q: What is the derivative of cos x?
A: −sin x
Also: negative sin x ; -sin x
Choices: sin x ; −cos x ; 1/sin x
Why: Cosine starts at its peak and falls, so just after x = 0 its slope is negative.

Type: short
Q: What is the derivative of x/(x + 1)?
A: 1/(x + 1)²
Also: 1/(x+1)^2
Choices: 1 ; −1/(x + 1)² ; (2x + 1)/(x + 1)²
Why: The quotient rule gives (1 × (x + 1) − x × 1)/(x + 1)², and the top simplifies to 1.

Type: short
Q: For the circle x² + y² = 25, what is the slope at the point (3, 4)?
A: −3/4
Also: -3/4 ; -0.75 ; −0.75
Choices: 3/4 ; −4/3 ; 4/3
Why: Implicit differentiation gives dy/dx = −x/y.

Type: short
Q: Coffee follows T(t) = 20 + 70e^(−0.05t) °C, with t in minutes. How fast is it cooling at t = 0?
A: 3.5 degrees a minute
Also: 3.5
Choices: 70 degrees a minute ; 5 degrees a minute ; 0.05 degrees a minute
Why: T′(0) = 70 × (−0.05) = −3.5, and the minus sign means it's cooling.

Type: short
Q: If f′(x) is negative on an interval, what is f doing there?
A: Decreasing
Also: going down ; falling
Choices: Staying below zero ; Curving downward ; Reaching a minimum
Why: The sign of the derivative gives the direction of the graph, not its height.

Type: explain
Q: In the sliding ladder problem, why must you differentiate before putting in x = 3?
Model: The distance x is changing with time, and 3 m is only its value at one instant. If you substitute first, x² becomes the constant 9, whose derivative is zero, and the term with dx/dt disappears. Differentiating the general equation keeps the link between the two rates, and then you can fill in the values for that moment.
Why: Related rates link changing quantities, so they must stay variables until after you differentiate.
