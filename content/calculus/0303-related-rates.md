---
id: related-rates
title: Modelling with derivatives
unit: applications
visuals: photo:Derivative test | cmap:Linear approximation ; Marginal cost ; Related rates ; Sensitivity ; Differential equations
photo_from: calculus-linear-algebra-concepts/calculus-3
builds_on: growth
sources: Linear approximation, Wikipedia => https://en.wikipedia.org/wiki/Linear_approximation ;; Related rates, Wikipedia => https://en.wikipedia.org/wiki/Related_rates ;; Equator, Wikipedia => https://en.wikipedia.org/wiki/Equator
---

## Why it matters

In this lesson: linear approximation, marginal cost, related rates, sensitivity and differential equations.

Derivatives are not only for finding slopes on graphs. They let you estimate a change before it happens, link how fast one quantity changes to how fast another does, and write the laws of physics, biology and economics as equations about rates. This is where calculus becomes a modelling tool.

## The basic idea

Near any point, a smooth curve looks almost like its tangent line. That gives the linear approximation: f(a + Δx) ≈ f(a) + f′(a)·Δx. In words, the change in output is about the derivative times the change in input. The derivative is a sensitivity: it says how much the output responds to a small nudge in the input.

For example, √26 is close to √25 = 5. The derivative of √x is 1 ÷ (2√x), which is 1/10 at x = 25. So √26 ≈ 5 + 1/10 = 5.1. The true value is 5.0990..., very close.

## How it works

Economists call the derivative of cost the marginal cost, the approximate cost of producing one more unit. If C(q) = 500 + 40q − 0.01q² dollars, then C′(q) = 40 − 0.02q. At q = 1,000, C′ = $20: the 1,001st unit costs about $20 extra. The exact difference is $19.99.

Related rates use the chain rule to connect rates over time. A 10 m ladder leans against a wall, its foot 6 m out and sliding away at 0.5 m/s. With x the foot's distance and y the top's height, x² + y² = 100. Differentiate with respect to time: 2x·dx/dt + 2y·dy/dt = 0. At x = 6, y = 8, so dy/dt = −(6 ÷ 8) × 0.5 = −0.375 m/s. The top slides down at 37.5 cm per second.

A differential equation states a rule about rates and asks for the function that obeys it. dy/dt = ky, from the last lesson, is the simplest; Newton's second law, force equals mass times acceleration, is another.

Example: Earth's equator is about 40,075 km around. Imagine a rope wrapped snugly along it, then lengthened by just 1 metre and lifted evenly all the way round. How high would it float? For a circle, C = 2πr, so dC/dr = 2π, and a change in circumference ΔC gives a change in radius Δr = ΔC ÷ 2π. Here Δr = 1 ÷ 2π, about 0.16 m. The rope rises about 16 cm, enough for a cat to crawl under. Because the derivative 2π is constant, the answer is the same for a basketball as for the planet, a result most people find hard to believe until they see the calculation.

## Watch out for

The most common mistake in related rates is substituting the numbers before differentiating. If you plug in x = 6 first, x becomes a constant and its rate disappears. Differentiate the general relationship first, then substitute the values for that moment. Also remember that linear approximations are only good for small changes.

## Questions

Type: short
Q: Use a linear approximation from √25 to estimate √26.
A: 5.1
Also: about 5.1
Choices: 5.01 ; 5.2 ; 6
Why: √26 ≈ 5 + (1/10)(1) = 5.1; the true value is 5.099.

Type: short
Q: In economics, what is the derivative of the cost function called?
A: Marginal cost
Also: marginal cost
Choices: Average cost ; Fixed cost ; Total cost
Why: It approximates the cost of producing one more unit.

Type: short
Q: C(q) = 500 + 40q − 0.01q². What is the marginal cost at q = 1,000?
A: $20
Also: 20
Choices: $40 ; $30,500 ; $10
Why: C′(q) = 40 − 0.02q, and 40 − 20 = 20.

Type: short
Q: A 10 m ladder's foot is 6 m from the wall and sliding out at 0.5 m/s. How fast is the top sliding down?
A: 0.375 m/s
Also: 0.375 ; 37.5 cm/s
Choices: 0.5 m/s ; 0.667 m/s ; 0.3 m/s
Why: dy/dt = −(x/y)·dx/dt = −(6/8)(0.5) = −0.375.

Type: short
Q: A rope around the equator is lengthened by 1 m and raised evenly. About how high does it rise?
A: About 16 cm
Also: 16 cm ; 0.16 m ; 1/(2π) m
Choices: About 1 mm ; About 1 m ; About 6 cm
Why: Δr = ΔC ÷ 2π = 1 ÷ 2π, about 0.16 m, whatever the circle's size.

Type: short
Q: In related-rates problems, when should you substitute the given numbers?
A: After differentiating
Also: after you differentiate
Choices: Before differentiating ; Instead of differentiating ; Only at the very start
Why: Substituting first turns changing quantities into constants and loses their rates.

Type: short
Q: What is an equation that relates a function to its own rates of change called?
A: A differential equation
Also: differential equation
Choices: A quadratic equation ; A linear system ; An identity
Why: dy/dt = ky is a simple example.

Type: explain
Q: Why does lengthening a rope around Earth by 1 m raise it the same height as doing it around a basketball?
Model: For any circle, C = 2πr, so the circumference changes 2π times as fast as the radius, no matter how big the circle is. Adding 1 m of circumference therefore always adds 1 ÷ 2π, about 16 cm, of radius. The size of the circle never enters the calculation.
Why: A constant derivative means the same input change always gives the same output change.
