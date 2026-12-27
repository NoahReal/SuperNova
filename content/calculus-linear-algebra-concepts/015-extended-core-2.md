---
id: extended-core-2
title: Logarithms, trig on the unit circle, radians, limits and continuity
unit: extended-core
visuals: photo:Radian | links
builds_on: extended-core-1
photo_from: pre-course-calculus-linear-algeb/extended-core-2
sources: Logarithm, Wikipedia => https://en.wikipedia.org/wiki/Logarithm ;; Richter scale, Wikipedia => https://en.wikipedia.org/wiki/Richter_scale ;; Radian, Wikipedia => https://en.wikipedia.org/wiki/Radian ;; 2011 Tōhoku earthquake and tsunami, Wikipedia => https://en.wikipedia.org/wiki/2011_T%C5%8Dhoku_earthquake_and_tsunami
---

## Why it matters

In this lesson: Logarithms and log rules, Trig basics, Radians, Pythagorean identity, Limits and one-sided limits, and Continuity.

Logarithms tame numbers that span huge ranges, from earthquake energy to sound levels to pH. Trig functions describe anything that repeats, from tides to alternating current. And limits and continuity are the gateway to calculus.

## The basic idea

**log base b of x** is the power you raise b to in order to get x: log10(1,000) = 3 because 10^3 = 1,000. The **log rules** follow from exponent rules: log(ab) = log a + log b, log(a/b) = log a - log b, and log(a^n) = n log a.

On the **unit circle**, a point at angle θ has coordinates (cos θ, sin θ): cosine is the x-coordinate, sine the y-coordinate. Because the radius is 1, the **Pythagorean identity** sin^2 x + cos^2 x = 1 always holds.

A **radian** measures an angle by arc length on the unit circle: a full turn is 2π radians, so 1 radian is about 57.3°. Calculus uses radians because the derivative formulas are simplest then: the derivative of sin x is cos x only in radians.

A **limit** describes the value a function approaches as the input approaches a point. A two-sided limit **exists** only when the **left and right limits agree**.

A function is **continuous** at a point when it's defined there, the limit exists there, and the two are equal.

## How it works

Example: Earthquake magnitudes. In 1935 Charles Richter at Caltech created a logarithmic scale for earthquakes: each whole step up means ground shaking 10 times larger, and about 10^1.5, roughly 31.6, times more energy released. Modern moment magnitude keeps the same logarithmic idea. The 1906 San Francisco earthquake is estimated at magnitude 7.9; the March 11, 2011, Tōhoku earthquake in Japan was magnitude 9.0 to 9.1. Using 9.0, the difference of 1.1 means about 10^(1.5 x 1.1), roughly 45, times more energy. The log rule log(a^n) = n log a is what turns those huge ratios into small differences on the scale.

One-sided limits appear wherever something jumps. Picture a parking charge of $5 for up to one hour and $8 for anything over. As the time approaches 1 hour from below, the charge is $5; from above, it's $8. The left and right limits disagree, so the limit at exactly 1 hour doesn't exist, and the charge function isn't continuous there.

## Watch out for

log(a + b) is not log a + log b. The sum rule turns a product into a sum, log(ab) = log a + log b. There's no simple rule for the log of a sum.

## Questions

Type: short
Q: What is log base 10 of 1,000?
A: 3
Also: three
Choices: 100 ; 30 ; 10
Why: 10^3 = 1,000.

Type: short
Q: What does log(ab) equal?
A: log a + log b
Also: log a plus log b
Choices: log a x log b ; log(a + b) ; a log b
Why: Multiplying numbers adds their exponents.

Type: short
Q: On the unit circle, what are cos θ and sin θ?
A: The x and y coordinates of the point at angle θ
Also: x is cos, y is sin
Choices: The y and x coordinates ; The radius and the angle ; The arc length and the area
Why: The point at angle θ is (cos θ, sin θ).

Type: short
Q: Why does calculus use radians?
A: The derivative formulas for sine and cosine are simplest in radians
Also: so d/dx sin x = cos x
Choices: Degrees can't measure angles over 90° ; Radians are always whole numbers ; Calculators can't use degrees
Why: In degrees, an extra factor of π/180 appears.

Type: short
Q: How many times more energy does a magnitude 9.0 earthquake release than a 7.9?
A: About 45 times
Also: 45 ; about 44.7
Choices: About 1.1 times ; About 11 times ; About 1,000 times
Why: 10^(1.5 x 1.1) is about 44.7.

Type: short
Q: When does a two-sided limit exist at a point?
A: When the left and right limits agree
Also: left limit equals right limit
Choices: When the function is defined there ; When the function is positive there ; Always
Why: If they disagree, there's a jump and no single value to approach.

Type: explain
Q: Why is a parking charge of $5 up to one hour and $8 after that not continuous at one hour?
Model: As time approaches one hour from below, the charge stays at $5, so the left limit is 5. From above it is $8, so the right limit is 8. Because they disagree, the two-sided limit doesn't exist, and continuity requires that limit to exist and equal the function's value.
Why: A jump breaks continuity.
