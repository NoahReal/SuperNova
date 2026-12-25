---
id: optimisation
title: Optimisation: finding the best
unit: applications
visuals: photo:Mathematical optimization | cmap:Critical points ; Maximum and minimum ; First derivative test ; Constraints ; Marginal analysis
photo_from: calculus-linear-algebra-concepts/calculus-4
builds_on: second-derivative
sources: Mathematical optimization, Wikipedia => https://en.wikipedia.org/wiki/Mathematical_optimization ;; Critical point (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Critical_point_(mathematics) ;; Drink can, Wikipedia => https://en.wikipedia.org/wiki/Drink_can
---

## Why it matters

In this lesson: critical points, maximum and minimum, the first derivative test, constraints and marginal analysis.

Businesses want the most profit, engineers the least material, and a machine-learning model wants the smallest error. All of these are optimisation problems, and the derivative solves them with one idea: at the very top or bottom of a smooth curve, the slope is zero.

## The basic idea

A critical point is where f′(x) = 0 or where f′ does not exist. Every local maximum or minimum of a smooth function happens at a critical point, because at a peak the graph has stopped rising and not yet started falling.

To tell which kind of point you have, use the first derivative test: if f′ changes from positive to negative, it is a maximum; from negative to positive, a minimum. The second derivative gives a shortcut: f″ < 0 means a maximum, f″ > 0 a minimum. On a closed interval, also check the endpoints, because the best value can sit at an edge.

## How it works

Most real problems come with a constraint, a fixed amount you must work within. The recipe is: write the quantity to optimise, use the constraint to reduce it to one variable, differentiate, set the derivative to zero, and check.

A farmer has 400 m of fence to enclose a rectangular field along a straight river, fencing only three sides. If each side touching the river is x, the side parallel to it is 400 − 2x, so the area is A(x) = x(400 − 2x) = 400x − 2x². Then A′(x) = 400 − 4x = 0 gives x = 100. The field is 100 m by 200 m with area 20,000 m², and A″ = −4 confirms a maximum.

In economics the same logic is called marginal analysis. If profit is P(q) = −2q² + 120q − 1,000 dollars for q units, the marginal profit P′(q) = −4q + 120 is the extra profit from one more unit. Keep producing while it is positive; stop where it hits zero, at q = 30, for a profit of $800.

Example: A standard North American drink can holds 355 mL, which is 355 cm³. What shape of closed cylinder holds that volume with the least metal? Surface area is S = 2πr² + 2πrh, and the constraint πr²h = 355 gives h = 355 ÷ (πr²). Substituting, S(r) = 2πr² + 710 ÷ r. Then S′(r) = 4πr − 710 ÷ r² = 0, so r³ = 355 ÷ (2π) and r is about 3.84 cm. The height is then about 7.67 cm, exactly twice the radius. Real cans are taller and thinner than this optimum, because the thicker metal used in the ends and the need for a good grip also shape the design.

## Watch out for

The most common mistake is stopping at f′(x) = 0 without checking what kind of point it is. A critical point can be a maximum, a minimum or neither, as with x³ at 0. Also check the endpoints and whether the answer makes sense: a negative length or a fractional number of buses is not a real solution.

## Questions

Type: short
Q: What is a critical point of a function?
A: A point where f′(x) = 0 or f′ does not exist
Also: where the derivative is zero ; f′(x) = 0
Choices: A point where f(x) = 0 ; A point where f″(x) = 0 ; Any endpoint of the graph
Why: Smooth peaks and valleys occur only where the slope is zero or undefined.

Type: short
Q: If f′ changes from positive to negative at a critical point, what is the point?
A: A local maximum
Also: maximum ; local max
Choices: A local minimum ; An inflection point ; Neither
Why: The function rises up to the point and falls after it.

Type: short
Q: A(x) = 400x − 2x². At what x is A largest?
A: x = 100
Also: 100
Choices: x = 200 ; x = 50 ; x = 400
Why: A′(x) = 400 − 4x = 0 gives x = 100, and A″ = −4 < 0.

Type: short
Q: With 400 m of fence on three sides of a riverside field, what is the largest possible area?
A: 20,000 m²
Also: 20000 ; 20,000
Choices: 10,000 m² ; 40,000 m² ; 13,333 m²
Why: The best field is 100 m by 200 m.

Type: short
Q: Profit is P(q) = −2q² + 120q − 1,000. How many units maximise profit?
A: 30
Choices: 60 ; 120 ; 15
Why: P′(q) = −4q + 120 = 0 gives q = 30.

Type: short
Q: What does f″ > 0 at a critical point tell you?
A: It is a local minimum
Also: minimum ; local min
Choices: It is a local maximum ; It is an inflection point ; Nothing
Why: Concave up at a flat point means the graph sits at the bottom of a cup.

Type: short
Q: For a closed cylinder of fixed volume, what height-to-radius ratio uses the least material?
A: Height equals twice the radius
Also: h = 2r ; 2 ; height equals the diameter
Choices: Height equals the radius ; Height equals four times the radius ; Height equals half the radius
Why: Minimising S = 2πr² + 2πrh with a fixed volume gives h = 2r.

Type: explain
Q: Why does a smooth function's maximum occur where its derivative is zero?
Model: Just before a peak the function is rising, so its slope is positive, and just after it the function is falling, so its slope is negative. A smooth slope cannot jump from positive to negative without passing through zero, so at the very top the tangent line is flat and the derivative is zero.
Why: This is the reason setting f′(x) = 0 finds candidate maximums and minimums.
