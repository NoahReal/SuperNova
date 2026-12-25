---
id: rules
title: Derivative rules
unit: derivatives
visuals: photo:Product rule | cmap:Power rule ; Constant multiple and sum ; Product rule ; Chain rule ; Exponentials
photo_from: pre-course-calculus-linear-algeb/tier-2-core-mechanics-1
builds_on: derivative
sources: Differentiation rules, Wikipedia => https://en.wikipedia.org/wiki/Differentiation_rules ;; Chain rule, Wikipedia => https://en.wikipedia.org/wiki/Chain_rule ;; Earth radius, Wikipedia => https://en.wikipedia.org/wiki/Earth_radius
---

## Why it matters

In this lesson: the power rule, constant multiples and sums, the product rule, the chain rule and exponentials.

Working out every derivative from the limit definition would take pages. A handful of rules, each proved once from that definition, let you differentiate almost any formula in a line or two. They are the working toolkit for every later topic: optimisation, growth, motion and the training of machine-learning models.

## The basic idea

The power rule: the derivative of xⁿ is n·xⁿ⁻¹. Bring the power down in front and lower it by one. So x³ becomes 3x², x¹⁰ becomes 10x⁹, and √x = x^(1/2) becomes (1/2)x^(−1/2), which is 1 ÷ (2√x). Constants have derivative 0, because they do not change.

Constant multiples and sums: differentiate term by term and keep the constants in front. The derivative of 4x³ − 5x + 7 is 12x² − 5. At x = 2 that is 48 − 5 = 43.

## How it works

The product rule handles two functions multiplied together: (fg)′ = f′g + fg′. For x²·sin x, the derivative is 2x·sin x + x²·cos x. It is not simply the product of the two derivatives.

The chain rule handles a function inside another function: take the derivative of the outside, keep the inside unchanged, then multiply by the derivative of the inside. For (3x + 1)⁵, the outside is "something to the 5th", so you get 5(3x + 1)⁴, then multiply by the inside's derivative, 3: the result is 15(3x + 1)⁴. In Leibniz notation, dy/dx = dy/du × du/dx, as if the du's cancel.

Exponentials have the most remarkable rule. The function eˣ, where e is about 2.718, is its own derivative: d/dx eˣ = eˣ. With the chain rule, e^(kx) has derivative k·e^(kx), so e^(2x) changes twice as fast as its own value. This is why e appears in every model of growth and decay.

Example: Earth's mean radius is about 6,371 km. The volume of a sphere is V = (4/3)πr³, and the power rule gives dV/dr = (4/3)π × 3r² = 4πr². That is exactly the formula for the sphere's surface area. At r = 6,371 km, 4π × 6,371² is about 510 million km², Earth's surface area. The derivative says something intuitive: adding a thin shell of thickness 1 km to the planet adds roughly its surface area times 1 km, about 510 million cubic kilometres of volume.

## Watch out for

The most common error is forgetting the chain rule's final multiplication. The derivative of (3x + 1)⁵ is 15(3x + 1)⁴, not 5(3x + 1)⁴. Whenever the inside is anything other than plain x, multiply by its derivative. The second is assuming the derivative of a product is the product of the derivatives.

## Questions

Type: short
Q: What is the derivative of x⁵?
A: 5x⁴
Also: 5x^4
Choices: x⁴ ; 5x⁵ ; x⁶/6
Why: Power rule: bring down the 5 and lower the power by one.

Type: short
Q: What is the derivative of 4x³ − 5x + 7?
A: 12x² − 5
Also: 12x^2 - 5
Choices: 12x² − 5 + 7 ; 4x² − 5 ; 12x³ − 5x
Why: Differentiate each term; the constant 7 has derivative 0.

Type: short
Q: What is the derivative of a constant, such as 7?
A: 0
Choices: 7 ; 1 ; 7x
Why: A constant never changes, so its rate of change is zero.

Type: short
Q: What is the derivative of x²·sin x?
A: 2x·sin x + x²·cos x
Choices: 2x·cos x ; x²·cos x ; 2x·sin x
Why: Product rule: f′g + fg′.

Type: short
Q: What is the derivative of (3x + 1)⁵?
A: 15(3x + 1)⁴
Also: 15(3x+1)^4
Choices: 5(3x + 1)⁴ ; 15(3x + 1)⁵ ; 5(3)⁴
Why: Chain rule: 5(3x + 1)⁴ times the inside's derivative, 3.

Type: short
Q: Which function is its own derivative?
A: eˣ
Also: e^x
Choices: x ; ln x ; 2ˣ
Why: d/dx eˣ = eˣ; for other bases an extra constant factor appears.

Type: short
Q: The volume of a sphere is (4/3)πr³. What is dV/dr?
A: 4πr²
Also: 4πr^2 ; 4 π r²
Choices: (4/3)πr² ; 4πr³ ; 2πr
Why: Power rule: (4/3)π × 3r² = 4πr², the surface area.

Type: short
Q: What is the derivative of √x?
A: 1/(2√x)
Also: (1/2)x^(-1/2) ; 1 / (2√x)
Choices: 2√x ; √x/2 ; 1/√x
Why: √x = x^(1/2), so the power rule gives (1/2)x^(−1/2).
