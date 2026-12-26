---
id: calculus-6
title: Applying derivatives - differentiability, the chain rule, fences and falling balls
unit: calculus
visuals: cmap:Differentiability checks ; Chain rule recognition ; Optimization steps ; Fence optimization ; Falling ball | links
builds_on: calculus-5
sources: Differentiable function, Wikipedia => https://en.wikipedia.org/wiki/Differentiable_function ;; Mathematical optimization, Wikipedia => https://en.wikipedia.org/wiki/Mathematical_optimization ;; Projectile motion, Wikipedia => https://en.wikipedia.org/wiki/Projectile_motion ;; Isoperimetric inequality, Wikipedia => https://en.wikipedia.org/wiki/Isoperimetric_inequality
---

## Why it matters

In this lesson: Differentiability checks, Chain rule recognition, Optimization steps, Fence optimization and Falling ball.

This lesson is about using calculus, not just knowing rules. You'll check whether a derivative exists, spot when the chain rule is needed, and solve two classic problems that appear on almost every first-year exam: the biggest fenced field and the highest point of a thrown ball.

## The basic idea

A function **isn't differentiable** at a point if the graph has a **corner** (like |x| at 0), a **cusp**, a **vertical tangent** or a **jump**. Every differentiable function is continuous, but not every continuous function is differentiable: |x| is continuous everywhere but has no slope at its corner.

You need the **chain rule** for composite functions, a function inside another, such as sin(3x), e^(x^2) or (2x + 1)^5. Ask: is there an "inside" that isn't just x? If so, multiply by the inside's derivative.

The **optimization steps**: define variables, write the function to optimize, use the constraint to reduce it to one variable, differentiate, set to zero and solve, then check the answer makes sense.

## How it works

Fence problem: you have 100 m of fence for a rectangle. With sides x and y, the constraint is 2x + 2y = 100, so y = 50 - x. Area A = x(50 - x) = 50x - x^2. Then A' = 50 - 2x = 0 gives x = 25, so y = 25. The best rectangle is a 25 by 25 square, with area 625 square metres. A'' = -2 confirms a maximum. If the field runs along a river so only three sides need fencing, the answer changes: with 400 m of fence, A = x(400 - 2x), the best x is 100 and the area is 20,000 square metres, twice as long as it is wide.

Example: A ball thrown straight up. A ball thrown upward at 20 metres per second has height h(t) = 20t - 5t^2 metres, using about 10 m/s^2 for gravity. Velocity is h'(t) = 20 - 10t. At the peak the ball stops rising for an instant, so 20 - 10t = 0 and t = 2 seconds. Its height then is 20(2) - 5(4) = 20 metres. It lands when h(t) = 0 again, at t = 4 seconds, and h''(t) = -10, gravity's steady pull, confirms the peak is a maximum. Galileo Galilei worked out in the early 1600s that thrown objects follow such parabolas.

## Watch out for

Always check the endpoints and units. Setting the derivative to zero finds candidates, but the best answer on a closed interval can sit at an endpoint. A fence can't have negative length, and a ball's time can't be negative.

## Questions

Type: short
Q: Why is f(x) = |x| not differentiable at x = 0?
A: Its graph has a sharp corner there
Also: corner ; the left and right slopes differ
Choices: It isn't continuous there ; It equals zero there ; It has a vertical asymptote there
Why: The slope is -1 on the left and +1 on the right.

Type: short
Q: Which of these needs the chain rule to differentiate?
A: e^(x^2)
Also: sin(3x) ; (2x + 1)^5
Choices: x^2 ; 5x ; e^x
Why: e^(x^2) has an inside function, x^2, that isn't just x.

Type: short
Q: You have 100 m of fence for a rectangle. What dimensions give the largest area?
A: 25 m by 25 m
Also: a 25 by 25 square ; square
Choices: 10 m by 40 m ; 20 m by 30 m ; 50 m by 50 m
Why: A = x(50 - x) is largest at x = 25, giving 625 square metres.

Type: short
Q: A ball's height is h(t) = 20t - 5t^2. When does it reach its peak?
A: At t = 2 seconds
Also: 2 seconds ; 2
Choices: At t = 4 seconds ; At t = 1 second ; At t = 5 seconds
Why: h'(t) = 20 - 10t = 0 at t = 2.

Type: short
Q: A ball's height is h(t) = 20t - 5t^2. How high does it go?
A: 20 metres
Also: 20 ; 20 m
Choices: 40 metres ; 10 metres ; 15 metres
Why: h(2) = 40 - 20 = 20.

Type: short
Q: With 400 m of fence along a river (three sides only), what is the largest area you can enclose?
A: 20,000 square metres
Also: 20000 ; 20,000
Choices: 10,000 square metres ; 40,000 square metres ; 13,333 square metres
Why: A = x(400 - 2x) peaks at x = 100, giving 100 x 200.

Type: order
Q: Put these optimization steps in order.
Items: Define variables ; Write the function to optimize ; Use the constraint to get one variable ; Differentiate and set to zero ; Check the answer
Why: Reduce to one variable before differentiating.
