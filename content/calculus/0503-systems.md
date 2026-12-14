---
id: systems
title: Systems of equations
unit: vectors
visuals: photo:Gaussian elimination | cmap:Linear systems ; Gaussian elimination ; Unique, none or infinite ; Rank ; Applications
photo_from: pre-course-calculus-linear-algeb/extended-core-7
builds_on: matrices
---

## Why it matters

Many real problems are several equations that must hold at once: balancing chemical equations, planning production, fitting curves to data. Linear algebra solves them systematically, even with thousands of unknowns.

## The basic idea

A system like 2x + y = 7 and x − y = 2 asks for values satisfying both. Adding the equations gives 3x = 9, so x = 3 and y = 1.

Gaussian elimination does this systematically: write the coefficients in a matrix, then use row operations (swap rows, multiply a row, add a multiple of one row to another) to reach a staircase form that can be solved from the bottom up.

## How it works

A system can have exactly one solution, none (the equations contradict, like parallel lines) or infinitely many (one equation is a combination of others). The rank of the matrix, the number of truly independent equations, decides which.

Computers solve systems with millions of unknowns this way, for engineering simulations of bridges and aircraft.

## A closer look

Gaussian elimination is named after Carl Friedrich Gauss, but the method appears in the Chinese text The Nine Chapters on the Mathematical Art, compiled around 2,000 years ago, which solved grain and yield problems with counting rods arranged in grids, essentially matrices.

## Watch out for

Two equations for two unknowns do not always have a unique solution; if one equation is just a multiple of the other, there are infinitely many.
## Questions

Type: short
Q: Solve: x + y = 10 and x − y = 4.
A: x = 7, y = 3.
Also: x = 7, y = 3 ; 7 and 3
Why: Add: 2x = 14.

Type: short
Q: Solve: 2x + y = 11 and x = 4.
A: x = 4, y = 3.
Also: x = 4, y = 3
Why: Substitute.

Type: recall
Q: What does it mean geometrically if a 2-variable system has no solution?
A: The two lines are parallel and never meet.
Why: Contradictory equations.

Type: recall
Q: What is Gaussian elimination?
A: A systematic method using row operations to reduce a system's matrix to a staircase form that can be solved.
Why: Also in ancient China.

Type: explain
Q: In two to four sentences of your own, explain systems of equations, with one specific example.
Model: A system like 2x + y = 7 and x − y = 2 asks for values satisfying both. Adding the equations gives 3x = 9, so x = 3 and y = 1.
