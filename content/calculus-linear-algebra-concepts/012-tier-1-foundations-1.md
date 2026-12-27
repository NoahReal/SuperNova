---
id: tier-1-foundations-1
title: Foundations - functions, limits, derivatives, integrals, vectors and matrices
unit: tier-1-foundations
visuals: cmap:Function ; Limit ; Derivative ; Integral ; Vector ; Matrix ; System of equations | links
photo_from: pre-course-calculus-linear-algeb/tier-1-foundations-1
sources: Function (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Function_(mathematics) ;; Usain Bolt, Wikipedia => https://en.wikipedia.org/wiki/Usain_Bolt ;; Derivative, Wikipedia => https://en.wikipedia.org/wiki/Derivative ;; Matrix (mathematics), Wikipedia => https://en.wikipedia.org/wiki/Matrix_(mathematics)
---

## Why it matters

In this lesson: Function, Limit, Derivative, Integral, Vector, Matrix and System of equations.

These seven ideas are the vocabulary of the whole course. Calculus is built on functions, limits, derivatives and integrals; linear algebra on vectors, matrices and systems. If each one has a clear picture in your head, every later topic is a variation on it.

## The basic idea

A **function** is a rule that assigns each input exactly one output, like f(x) = x^2. A **limit** is the value a function approaches as the input approaches a point, even if it never reaches it.

The **derivative** measures the instantaneous rate of change, the slope of the curve at a point. It's the limit of average rates of change over smaller and smaller intervals.

A **definite integral** measures accumulated quantity, such as the area under a curve or the total distance from a speed graph.

A **vector** is a quantity with magnitude and direction, written as a list of components such as (3, 4), whose length is √(3^2 + 4^2) = 5. A **matrix** is a rectangular array of numbers that can represent a linear transformation of vectors.

A **system of linear equations** asks for values satisfying several equations at once. In two variables, each equation is a line. One crossing point means one solution; **parallel lines** never meet, so the system has no solution; the same line twice gives infinitely many.

## How it works

Example: Usain Bolt's 100 metres. At the 2009 World Championships in Berlin, Usain Bolt ran 100 metres in 9.58 seconds. His average speed was 100 / 9.58 = 10.44 metres per second. But his speed changed throughout the race: he started from zero, and timing data from the race showed a top speed of about 12.4 m/s, roughly 44.7 km/h, around the 60 to 80 metre mark. Average speed is a slope over an interval; his speed at one instant is a derivative, the limit of the average speed over shorter and shorter intervals. Going the other way, the area under his speed-versus-time graph from 0 to 9.58 seconds must equal 100 metres: the integral of speed is distance.

A small system: if a ticket booth sold 10 tickets for $24, with child tickets at $2 and adult tickets at $3, then x + y = 10 and 2x + 3y = 24, giving 6 child and 4 adult tickets. If both equations had been x + y = 10 and x + y = 12, the lines would be parallel, and no answer would exist.

## Watch out for

A function can't give two outputs for one input. A circle, x^2 + y^2 = 25, is not the graph of a function of x, because x = 3 gives both y = 4 and y = -4. The vertical line test catches this.

## Questions

Type: short
Q: What is a function?
A: A rule that assigns each input exactly one output
Also: one output for each input
Choices: Any equation with an x in it ; A rule giving each output exactly one input ; A list of numbers in order
Why: One input can't lead to two outputs.

Type: short
Q: Usain Bolt ran 100 m in 9.58 seconds. What was his average speed?
A: About 10.44 m/s
Also: 10.44 ; 10.4 m/s
Choices: About 12.4 m/s ; About 9.58 m/s ; About 8.5 m/s
Why: 100 / 9.58 = 10.44 metres per second.

Type: short
Q: How does Bolt's instantaneous speed relate to his average speed?
A: It's the limit of the average speed over shorter and shorter intervals
Also: the derivative ; limit of average speeds
Choices: It's always equal to the average ; It's the total distance divided by two ; It's the area under the speed graph
Why: The derivative is a limit of average rates of change.

Type: short
Q: What does the definite integral of speed over a time interval give?
A: The distance travelled
Also: distance ; total distance
Choices: The acceleration ; The top speed ; The average time
Why: Integrating a rate gives the accumulated total.

Type: short
Q: What is the length of the vector (3, 4)?
A: 5
Also: five
Choices: 7 ; 12 ; 25
Why: √(3^2 + 4^2) = √25 = 5.

Type: short
Q: When does a system of two linear equations have no solution?
A: When the lines are parallel and never meet
Also: when the equations contradict
Choices: When the lines cross once ; When the lines are the same ; When the slopes are negative
Why: Parallel lines have the same slope but different intercepts.

Type: explain
Q: Why isn't a circle the graph of a function of x?
Model: A function must give exactly one output for each input. For the circle x^2 + y^2 = 25, the input x = 3 gives two outputs, y = 4 and y = -4. A vertical line through x = 3 crosses the circle twice, so it fails the vertical line test.
Why: One input, one output is the defining rule of a function.
