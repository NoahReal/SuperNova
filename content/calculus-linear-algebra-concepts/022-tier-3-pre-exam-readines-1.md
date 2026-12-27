---
id: tier-3-pre-exam-readines-1
title: Pre-exam check - optimisation, critical points, eigenvalues, inverses and units
unit: tier-3-pre-exam-readines
visuals: cmap:Optimisation ; Critical points ; Eigenvalue ; Linear independence ; Inverse matrix ; Units and sense checks | links
photo_from: pre-course-calculus-linear-algeb/tier-3-pre-exam-readines-1
sources: Mathematical optimization, Wikipedia => https://en.wikipedia.org/wiki/Mathematical_optimization ;; Beverage can, Wikipedia => https://en.wikipedia.org/wiki/Beverage_can ;; Dimensional analysis, Wikipedia => https://en.wikipedia.org/wiki/Dimensional_analysis ;; Invertible matrix, Wikipedia => https://en.wikipedia.org/wiki/Invertible_matrix
---

## Why it matters

In this lesson: Optimisation, Critical points, Eigenvalues, Linear independence, Inverse matrix and Units and sense checks.

This is a last review of the ideas that carry the most marks. Each is quick to state but easy to slip on under exam pressure, and a 30-second units check catches more mistakes than any other habit.

## The basic idea

To find a maximum or minimum, set the derivative to zero, then check with the second derivative or by comparing endpoints. A **critical point** is where the derivative is zero or undefined; it's a candidate, not a guaranteed answer.

An **eigenvector** keeps its direction under a transformation and is scaled by its **eigenvalue**.

**Linear independence** means no vector in the set can be built from the others.

A matrix has an **inverse** when it is square and its determinant is non-zero.

**Units** are a free error check. A derivative's units are output units per input unit: if position is in metres and time in seconds, velocity is in metres per second. An integral's units are output units times input units: speed in m/s integrated over seconds gives metres. If your answer has the wrong units, the working has a mistake.

## How it works

Example: The drink can. A standard 355 mL can holds 355 cubic centimetres. What shape uses the least metal? For a cylinder of radius r and height h, volume is πr^2 h = 355, so h = 355 / (πr^2). Surface area is A = 2πr^2 + 2πrh = 2πr^2 + 710/r. Differentiate: A'(r) = 4πr - 710/r^2. Setting it to zero gives r^3 = 710 / (4π) = 355 / (2π), so r is about 3.84 cm, and h = 2r, about 7.67 cm. The second derivative, 4π + 1,420/r^3, is positive, confirming a minimum of about 278 square centimetres. Units check: r^3 is in cm^3, so r is in cm.

Real cans are taller and narrower, about 6.6 cm wide and 12.2 cm high, using about 284 square centimetres, roughly 2% more metal. Designers also care about the thicker top and bottom, grip in your hand, stacking and the cost of the lid, which the simple model leaves out. The calculus answer is correct for the stated problem; real optimisation adds more constraints.

## Watch out for

Don't stop at the critical point. Check that it's actually a maximum or minimum, check the endpoints of the allowed range, and check that the answer makes physical sense: a negative radius or a time before the start is a sign to recheck.

## Questions

Type: short
Q: How do you find a maximum of a smooth function on an interval?
A: Set the derivative to zero, then check the second derivative and the endpoints
Also: solve f'(x) = 0 and check
Choices: Set the function to zero ; Integrate and take the largest value ; Pick the midpoint of the interval
Why: The maximum may be at a critical point or an endpoint.

Type: short
Q: For a 355 mL can with the least surface area, how does the height compare with the radius?
A: The height is twice the radius
Also: h = 2r ; height equals diameter
Choices: The height equals the radius ; The height is four times the radius ; The height is half the radius
Why: Solving A'(r) = 0 gives r^3 = 355/(2π), and then h = 2r.

Type: short
Q: About what radius minimizes the metal in a 355 cm^3 cylinder?
A: About 3.84 cm
Also: 3.84 ; about 3.8 cm
Choices: About 6.6 cm ; About 2.0 cm ; About 7.67 cm
Why: r = (355 / 2π)^(1/3), about 3.84 cm.

Type: short
Q: Position is in metres and time in seconds. What are the units of the derivative of position?
A: Metres per second
Also: m/s
Choices: Metres ; Metre-seconds ; Seconds per metre
Why: A derivative's units are output per input.

Type: short
Q: What is an eigenvector?
A: A vector whose direction stays the same under a transformation, scaled by its eigenvalue
Also: Av = λv
Choices: A vector the transformation rotates ; A vector of length zero ; Any row of the matrix
Why: Only its length changes.

Type: short
Q: When does a matrix have an inverse?
A: When it is square and its determinant is non-zero
Also: square with nonzero determinant
Choices: When it has more rows than columns ; When all entries are non-zero ; When its determinant is one
Why: Non-square matrices and zero determinants can't be undone.

Type: explain
Q: Why are real drink cans taller than the calculus answer for least surface area?
Model: The calculus model assumes every square centimetre of metal costs the same and ignores everything but material. Real cans have thicker, costlier tops and bottoms, so shrinking those ends saves money, and taller cans are also easier to hold and fit vending machines and packaging. Adding those constraints moves the best shape away from h = 2r.
Why: An optimum is only as good as the model's assumptions.
