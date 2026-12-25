---
id: second-derivative
title: The second derivative and the shape of graphs
unit: derivatives
visuals: photo:Second derivative | cmap:Increasing and decreasing ; Second derivative ; Concavity ; Inflection points ; Acceleration
photo_from: pre-course-calculus-linear-algeb/extended-core-5
builds_on: rules
sources: Second derivative, Wikipedia => https://en.wikipedia.org/wiki/Second_derivative ;; Inflection point, Wikipedia => https://en.wikipedia.org/wiki/Inflection_point ;; Two New Sciences, Wikipedia => https://en.wikipedia.org/wiki/Two_New_Sciences
---

## Why it matters

In this lesson: increasing and decreasing, the second derivative, concavity, inflection points and acceleration.

The first derivative tells you whether something is rising or falling. The second derivative tells you whether that rise is speeding up or slowing down, which is often the more useful news. "Cases are still rising, but more slowly" and "the car is braking" are both second-derivative statements.

## The basic idea

Where f′(x) is positive, f is increasing; where f′(x) is negative, f is decreasing. Where f′(x) = 0, the graph is momentarily flat, which is where peaks and valleys can occur.

The second derivative f″(x) is simply the derivative of the derivative. It measures how the slope itself is changing. If f″(x) > 0, the slope is increasing and the graph is concave up, curving like a cup. If f″(x) < 0, the slope is decreasing and the graph is concave down, curving like a cap. A point where the concavity switches is an inflection point.

## How it works

Take f(x) = x³ − 6x² + 9x + 1. Then f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3), which is zero at x = 1 and x = 3. Between them f′ is negative, so f decreases from x = 1 to x = 3 and increases elsewhere.

Now f″(x) = 6x − 12. At x = 1, f″ = −6, so the graph is concave down there: x = 1 is a local maximum, with f(1) = 5. At x = 3, f″ = 6, concave up: x = 3 is a local minimum, with f(3) = 1. And f″ = 0 at x = 2, where it changes sign, so (2, 3) is an inflection point, the spot where the graph stops bending down and starts bending up.

In motion, position s(t) has velocity s′(t) and acceleration s″(t). Acceleration is the second derivative of position: it tells you how quickly velocity changes.

Example: In 1638 Galileo Galilei published Two New Sciences, which included his studies of balls rolling down ramps. He found that the distance covered from rest grows with the square of the time. In today's terms, a dropped object falls s(t) = 4.9t² metres. The first derivative, v(t) = 9.8t, is its velocity, which keeps growing. The second derivative, s″(t) = 9.8, is constant: the object gains 9.8 m/s of speed every second, the acceleration due to gravity near Earth's surface. The position graph is concave up everywhere, because the stone is always speeding up.

## Watch out for

The most common confusion is thinking a negative second derivative means the function is falling. It only means the slope is decreasing. A function can be rising and concave down at the same time, like a population still growing but more slowly each year. Also, f″ = 0 does not guarantee an inflection point; the concavity must actually change sign, which it does not for x⁴ at x = 0.

## Questions

Type: short
Q: If f′(x) > 0 on an interval, what is f doing there?
A: Increasing
Also: rising ; going up
Choices: Decreasing ; Concave down ; Constant
Why: A positive slope means the function rises from left to right.

Type: short
Q: What does f″(x) > 0 tell you about the graph?
A: It is concave up
Also: concave up ; curving like a cup
Choices: It is decreasing ; It is concave down ; It has a maximum
Why: A positive second derivative means the slope is increasing.

Type: short
Q: For f(x) = x³ − 6x² + 9x + 1, where is the inflection point?
A: At x = 2
Also: x = 2 ; (2, 3) ; 2
Choices: At x = 1 ; At x = 3 ; At x = 0
Why: f″(x) = 6x − 12 changes sign at x = 2.

Type: short
Q: For the same function, what kind of point is x = 1?
A: A local maximum
Also: maximum ; local max
Choices: A local minimum ; An inflection point ; Neither
Why: f′(1) = 0 and f″(1) = −6 < 0, so the graph caps over there.

Type: short
Q: What is the second derivative of position with respect to time?
A: Acceleration
Choices: Velocity ; Distance ; Jerk
Why: Velocity is the first derivative, and acceleration is how velocity changes.

Type: short
Q: A falling stone's position is s(t) = 4.9t². What is its acceleration?
A: 9.8 m/s²
Also: 9.8
Choices: 4.9 m/s² ; 9.8t m/s² ; 19.6 m/s²
Why: s′(t) = 9.8t and s″(t) = 9.8, a constant.

Type: short
Q: A population is rising but more slowly each year. What are the signs of its first and second derivatives?
A: First positive, second negative
Also: f′ > 0, f″ < 0 ; positive and negative
Choices: Both positive ; First negative, second positive ; Both negative
Why: Rising means f′ > 0; slowing means the slope is shrinking, so f″ < 0.

Type: short
Q: f(x) = x⁴ has f″(0) = 0. Is x = 0 an inflection point?
A: No
Choices: Yes ; Only if f′(0) = 1 ; It cannot be determined
Why: x⁴ is concave up on both sides of 0, so the concavity never changes.
