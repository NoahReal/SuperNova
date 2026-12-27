---
id: extended-core-4
title: Quotient and chain rules, exponential and trig derivatives, implicit differentiation and related rates
unit: extended-core
visuals: cmap:Quotient rule ; Chain rule ; Derivative of e^x ; Derivative of ln x ; Derivative of sin ; Implicit differentiation ; Related rates ; Increasing/decreasing | links
builds_on: extended-core-3
photo_from: pre-course-calculus-linear-algeb/extended-core-4
sources: Quotient rule, Wikipedia => https://en.wikipedia.org/wiki/Quotient_rule ;; Implicit function, Wikipedia => https://en.wikipedia.org/wiki/Implicit_function ;; Related rates, Wikipedia => https://en.wikipedia.org/wiki/Related_rates ;; Radar gun, Wikipedia => https://en.wikipedia.org/wiki/Radar_gun
---

## Why it matters

In this lesson: Quotient rule, Chain rule, Derivatives of e^x, ln x and sin x, Implicit differentiation, Related rates and Increasing and decreasing.

With these rules you can differentiate nearly any formula you'll meet. Implicit differentiation handles curves you can't solve for y, and related rates connect changing quantities, which is exactly what a police radar does when it measures a car from the side of the road.

## The basic idea

**Quotient rule**: (f/g)' = (f'g - fg') / g^2. For x^2/(x + 1), that gives (2x(x + 1) - x^2) / (x + 1)^2 = (x^2 + 2x) / (x + 1)^2.

**Chain rule**: (f(g(x)))' = f'(g(x)) times g'(x).

Key derivatives: e^x stays e^x; ln x gives 1/x; sin x gives cos x; cos x gives -sin x.

**Implicit differentiation** is used when y is tangled up with x, as in the circle x^2 + y^2 = 25. Differentiate both sides with respect to x, remembering that y depends on x, so y^2 becomes 2y dy/dx: 2x + 2y dy/dx = 0, and dy/dx = -x/y. At (3, 4) the slope is -3/4.

A **related-rates** problem finds how fast one quantity changes given the rate of another connected to it: write the connecting equation, differentiate with respect to time, substitute.

A positive derivative means the function is **increasing**; a negative derivative means it's **decreasing**.

## How it works

Example: Radar from the roadside. A radar gun measures how fast the distance between it and a car is changing, not the car's actual speed. Suppose a police car sits 0.3 km from an intersection on a side road, and a car on the main road is 0.4 km from the intersection, heading toward it at 100 km/h. With x the car's distance to the intersection, the straight-line distance is d = √(x^2 + 0.3^2), which is 0.5 km at this moment. Differentiating d^2 = x^2 + 0.09 with respect to time gives 2d dd/dt = 2x dx/dt, so dd/dt = (x/d)(dx/dt) = (0.4/0.5)(100) = 80 km/h. The radar reads 80 km/h, 20 km/h less than the car's true speed. This "cosine effect" always makes an off-angle reading too low, which is why it favours drivers, not police.

## Watch out for

In implicit differentiation, every y term needs a dy/dx from the chain rule. Writing the derivative of y^2 as just 2y is the most common error. Treat y as "some function of x" every time.

## Questions

Type: short
Q: What is the quotient rule?
A: (f/g)' = (f'g - fg') / g^2
Also: (f'g - fg')/g^2
Choices: (f/g)' = f'/g' ; (f/g)' = (f'g + fg') / g^2 ; (f/g)' = (fg' - f'g) / g
Why: Note the minus sign and the g squared underneath.

Type: short
Q: What is the derivative of ln x?
A: 1/x
Choices: e^x ; x ; ln x / x
Why: It is one of the basic derivatives.

Type: short
Q: For the circle x^2 + y^2 = 25, what is dy/dx at the point (3, 4)?
A: -3/4
Also: -0.75
Choices: 3/4 ; -4/3 ; 4/3
Why: dy/dx = -x/y = -3/4.

Type: short
Q: A car 0.4 km from an intersection approaches at 100 km/h. A radar is 0.3 km from the intersection on the side road. What does it read?
A: 80 km/h
Also: 80
Choices: 100 km/h ; 60 km/h ; 125 km/h
Why: dd/dt = (x/d)(dx/dt) = (0.4/0.5)(100) = 80.

Type: short
Q: When do you use implicit differentiation?
A: When y is defined implicitly by an equation with x and y mixed together
Also: when you can't easily solve for y
Choices: Only for straight lines ; When integrating ; When the function is a constant
Why: You differentiate both sides and apply the chain rule to y.

Type: short
Q: What does a positive derivative tell you about a function?
A: The function is increasing
Also: increasing
Choices: The function is positive ; The function is concave up ; The function has a maximum there
Why: A positive slope means outputs rise as inputs rise.

Type: explain
Q: Why does a radar gun beside the road read lower than a car's true speed?
Model: The radar measures how fast the straight-line distance to the car is changing. When the car isn't heading straight at the radar, only part of its velocity points along that line. Related rates give dd/dt = (x/d) dx/dt, and since x/d is less than 1, the reading is always lower than the true speed.
Why: Only the component of velocity toward the radar is measured.
