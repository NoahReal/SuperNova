---
id: tier-1-foundations-1
title: The seven words of calculus and linear algebra
unit: tier-1-foundations
visuals: cmap:Function ; Limit ; Derivative ; Integral ; Vector ; Matrix ; System of equations | links
sources: Derivative, Wikipedia => https://en.wikipedia.org/wiki/Derivative ;; Confederation Bridge, Wikipedia => https://en.wikipedia.org/wiki/Confederation_Bridge ;; List of limits, Wikipedia => https://en.wikipedia.org/wiki/List_of_limits
---

## Why it matters

In this lesson: Function, Limit, Derivative, Integral, Vector and Matrix.

First-year courses use these words from the first lecture, often without stopping to define them. If you can say what each one means and point to it in a real situation, the formulas that follow have something to attach to.

## The basic idea

Calculus studies change, and linear algebra studies lists of numbers that move together.

A **function** is a rule that gives each input exactly one output. Your height at each age is a function of age: you can't have two heights at once.

A **limit** is the value a function heads toward as its input gets close to some point. The function doesn't have to reach it.

A **derivative** is the rate of change at one instant, which is the slope of the graph at one point. A **definite integral** is a total built up from many small pieces, such as the area under a graph.

A **vector** has size and direction, and you write it as a list like (3, 4). A **matrix** is a rectangular grid of numbers. It can hold the coefficients of a **system of equations**, or describe a transformation that turns one vector into another.

## How it works

The two halves of calculus undo each other. Go from distance to speed and you take a derivative. Go from speed back to distance and you take an integral.

Example: The Confederation Bridge between Prince Edward Island and New Brunswick is 12.9 km long, with a speed limit of 80 km/h. Let d(t) be how far you've driven after t minutes. That's a function, because at each moment you are in one place. Your speedometer shows the derivative of d. If you hold 80 km/h, the integral of your speed over the crossing is speed times time, so the trip takes 12.9 ÷ 80 = 0.161 hours, about 9.7 minutes. Now suppose wind slows you partway. The speed graph dips, but the area under it still has to come to 12.9 km. The bridge hasn't changed length, so you drive for longer.

Systems of two linear equations are pairs of lines. Lines that cross give one solution. Parallel lines give none. Two copies of the same line give infinitely many.

## Watch out for

The limit of a function at a point and its value there are separate questions. Take f(x) = (x² − 1)/(x − 1). At x = 1 it's undefined, because you'd divide by zero. For every other x it equals x + 1, so as x closes in on 1, f(x) closes in on 2. The limit is 2 even though f(1) doesn't exist.

## Questions

Type: short
Q: Which rule is NOT a function?
A: A rule giving each person all of their phone numbers
Choices: A rule giving each person their height today ; A rule giving each number its square ; A rule giving each city its elevation
Why: A function gives exactly one output per input, and one person can have several phone numbers.

Type: short
Q: What is the limit of (x² − 1)/(x − 1) as x approaches 1?
A: 2
Also: two
Choices: 0 ; 1 ; It has no limit
Why: Away from x = 1 the fraction simplifies to x + 1, which heads to 2.

Type: short
Q: On a graph of distance against time, what does the derivative tell you?
A: Your speed at one instant
Also: instantaneous speed ; speed ; the slope at a point
Choices: Your total distance ; Your average speed for the trip ; How long the trip took
Why: The derivative is the slope at a single point, and the slope of distance is speed.

Type: short
Q: On a graph of speed against time, what does the area underneath represent?
A: Distance travelled
Also: distance
Choices: Acceleration ; Top speed ; Time taken
Why: Speed times time, added up over the trip, gives distance. That is a definite integral.

Type: short
Q: How long does a 12.9 km bridge take to cross at a steady 80 km/h?
A: About 9.7 minutes
Also: 9.7 minutes ; about 10 minutes
Choices: About 6.2 minutes ; About 16 minutes ; About 12.9 minutes
Why: 12.9 ÷ 80 = 0.161 hours, and 0.161 × 60 is about 9.7 minutes.

Type: short
Q: How many solutions does a system of two parallel, separate lines have?
A: None
Also: zero ; no solution ; 0
Choices: One ; Two ; Infinitely many
Why: A solution is a point on both lines, and parallel lines never meet.

Type: short
Q: Which of these is a vector rather than a single number?
A: Wind of 30 km/h from the west
Choices: A temperature of 20 °C ; A mass of 5 kg ; A price of $12
Why: A vector carries a direction as well as a size.
