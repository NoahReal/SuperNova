---
id: integral-uses
title: Integrals in the real world
unit: integrals
visuals: photo:Improper integral | cmap:Total from a rate ; Average value ; Probability ; Volumes ; Improper integrals
photo_from: calculus-linear-algebra-concepts/calculus-5
builds_on: ftc
sources: Gabriel's horn, Wikipedia => https://en.wikipedia.org/wiki/Gabriel%27s_horn ;; Improper integral, Wikipedia => https://en.wikipedia.org/wiki/Improper_integral ;; 68–95–99.7 rule, Wikipedia => https://en.wikipedia.org/wiki/68%E2%80%9395%E2%80%9399.7_rule
---

## Why it matters

In this lesson: the total from a rate, average value, probability, volumes and improper integrals.

Whenever something accumulates from a changing rate, an integral finds the total: litres from a flow rate, kilowatt-hours from power use, dollars from a revenue rate. The same tool gives averages, probabilities and the volumes of curved objects, and it can even add up infinitely long regions.

## The basic idea

If r(t) is a rate of change, the integral of r over a time interval gives the total change. Water flowing into a tank at r(t) = 200 − 10t litres per minute adds ∫ from 0 to 10 of (200 − 10t) dt = [200t − 5t²] from 0 to 10 = 2,000 − 500 = 1,500 litres in the first 10 minutes.

The average value of f on [a, b] is the integral divided by the width: (1 ÷ (b − a)) × ∫ from a to b of f(x) dx. It is the height of the rectangle with the same area. The average of x² on [0, 3] is (1/3) × 9 = 3.

## How it works

In probability, a density curve shows how likely values are, and the area under it over an interval is the probability of landing there. For the bell-shaped normal distribution, the integral gives the familiar 68–95–99.7 rule: about 68% of values fall within one standard deviation of the mean and about 95% within two.

Volumes come from slicing. Spin the curve y = √x, from x = 0 to 4, around the x-axis. Each slice is a disc of radius √x, with area π(√x)² = πx. Adding the discs gives V = ∫ from 0 to 4 of πx dx = π × 16/2 = 8π, about 25.1 cubic units.

An improper integral has an infinite interval or an infinite height. It is defined as a limit. For ∫ from 1 to ∞ of 1/x² dx, integrate to a large number b to get 1 − 1/b, then let b grow without limit. The result is 1: an infinitely long region with a finite area. By contrast, ∫ from 1 to ∞ of 1/x dx grows without bound, because ln b never stops increasing.

Example: In the 17th century the Italian mathematician Evangelista Torricelli, best known for inventing the barometer, studied the shape now called Gabriel's horn. It is made by spinning y = 1/x, for x ≥ 1, around the x-axis, giving an endless trumpet. Its volume is ∫ from 1 to ∞ of π(1/x)² dx = π × 1 = π, finite. Yet its surface area is infinite, because it involves an integral at least as big as ∫ of 1/x, which diverges. You could fill the horn with π units of paint, but you could never paint its inside surface, a famous paradox of the infinite.

## Watch out for

The most common mistake is assuming an infinite region must have infinite area. Whether an improper integral converges depends on how fast the function shrinks: 1/x² shrinks fast enough, while 1/x does not. Always set it up as a limit and check.

## Questions

Type: short
Q: Water flows in at 200 − 10t litres per minute. How much flows in during the first 10 minutes?
A: 1,500 litres
Also: 1500 ; 1,500
Choices: 2,000 litres ; 100 litres ; 1,900 litres
Why: [200t − 5t²] from 0 to 10 = 2,000 − 500 = 1,500.

Type: short
Q: What is the average value of x² on [0, 3]?
A: 3
Choices: 4.5 ; 9 ; 1.5
Why: The integral is 9, and 9 ÷ (3 − 0) = 3.

Type: short
Q: For a normal distribution, about what percent of values lie within one standard deviation of the mean?
A: About 68%
Also: 68 ; 68%
Choices: About 50% ; About 95% ; About 99.7%
Why: The area under the bell curve from −1 to +1 standard deviation is about 0.68.

Type: short
Q: Spinning y = √x from 0 to 4 around the x-axis gives what volume?
A: 8π
Also: about 25.1 ; 8 pi
Choices: 4π ; 16π ; 2π
Why: The disc areas are πx, and ∫ from 0 to 4 of πx dx = 8π.

Type: short
Q: What is ∫ from 1 to ∞ of 1/x² dx?
A: 1
Choices: Infinity ; 0 ; 1/2
Why: The integral to b is 1 − 1/b, which approaches 1.

Type: short
Q: Does ∫ from 1 to ∞ of 1/x dx converge?
A: No, it diverges
Also: no ; diverges
Choices: Yes, to 1 ; Yes, to ln 2 ; Yes, to e
Why: The integral to b is ln b, which grows without limit.

Type: short
Q: Gabriel's horn has finite volume but what kind of surface area?
A: Infinite
Choices: Finite, equal to π ; Zero ; Finite, equal to 2π
Why: Its volume is π, but its surface area integral diverges.

Type: explain
Q: How can an infinitely long region, like the area under 1/x² from 1 onward, have a finite area?
Model: The height 1/x² shrinks so quickly that each extra stretch adds less and less area. Integrating to any endpoint b gives 1 − 1/b, which never exceeds 1 and gets as close to 1 as you like, so the total area is exactly 1, much as 1/2 + 1/4 + 1/8 + ... adds up to 1.
Why: Convergence depends on how fast the pieces shrink, not on how many there are.
