---
id: systems
title: Systems of equations
unit: vectors
visuals: photo:Gaussian elimination | cmap:Linear systems ; Gaussian elimination ; Unique, none or infinite ; Rank ; Applications
photo_from: pre-course-calculus-linear-algeb/extended-core-7
builds_on: matrices
sources: System of linear equations, Wikipedia => https://en.wikipedia.org/wiki/System_of_linear_equations ;; Gaussian elimination, Wikipedia => https://en.wikipedia.org/wiki/Gaussian_elimination ;; The Nine Chapters on the Mathematical Art, Wikipedia => https://en.wikipedia.org/wiki/The_Nine_Chapters_on_the_Mathematical_Art
---

## Why it matters

In this lesson: linear systems, Gaussian elimination, unique, none or infinite solutions, rank and applications.

Many problems come with several unknowns tied together by several conditions: balancing a chemical equation, mixing blends to hit a target, setting prices so supply meets demand, or fitting a model to data. These are systems of linear equations, and solving them is the single most common job computers do in scientific computing.

## The basic idea

A system of linear equations is a set of equations like x + y = 10 and 2x − y = 5 that must all be true at once. In matrix form it is Ax = b: the matrix A holds the coefficients, x is the vector of unknowns and b is the vector of results.

Each linear equation in two unknowns is a line, and the solution is where the lines meet. Two lines can cross once (one solution), be parallel (no solution) or be the same line (infinitely many solutions). The same three cases hold in any number of dimensions.

## How it works

Gaussian elimination solves systems step by step. You may swap equations, multiply an equation by a non-zero number, or add a multiple of one equation to another; none of these changes the solutions. Use them to eliminate unknowns one at a time until the system is triangular, then solve from the bottom up.

For x + y = 10 and 2x − y = 5, add the equations to eliminate y: 3x = 15, so x = 5, and then y = 5.

The rank of a matrix is the number of truly independent equations it contains. In the system x + 2y = 3 and 2x + 4y = 6, the second equation is just twice the first, so the rank is 1, not 2. With two unknowns but only one independent equation, there are infinitely many solutions. If instead the right side were 7, the two equations would contradict each other and there would be none.

Example: The method is far older than Carl Friedrich Gauss. The Chinese text The Nine Chapters on the Mathematical Art, with parts dating to about 150 BC, uses it in Chapter Eight, "Rectangular Arrays", across eighteen problems. In its best-known problem, 3 bundles of top-grade rice, 2 of medium and 1 of low grade yield 39 units of grain; 2, 3 and 1 bundles yield 34; and 1, 2 and 3 bundles yield 26. Writing the numbers in a grid of counting rods and eliminating column by column gives 9¼ units per bundle of top grade, 4¼ of medium and 2¾ of low. Check the first condition: 3 × 9.25 + 2 × 4.25 + 2.75 = 39.

## Watch out for

The most common misconception is that the number of equations decides the outcome. Three equations in three unknowns can still have no solution or infinitely many if some equations repeat or contradict others. The rank, not the count, tells you how many independent conditions you really have.

## Questions

Type: short
Q: Solve x + y = 10 and 2x − y = 5.
A: x = 5, y = 5
Also: (5, 5) ; 5 and 5
Choices: x = 10, y = 0 ; x = 3, y = 7 ; x = 15, y = −5
Why: Adding the equations gives 3x = 15, so x = 5 and y = 5.

Type: short
Q: Two lines are parallel and distinct. How many solutions does their system have?
A: None
Also: no solution ; 0
Choices: One ; Two ; Infinitely many
Why: Parallel lines never meet, so no point satisfies both equations.

Type: short
Q: What is the rank of the system x + 2y = 3 and 2x + 4y = 6?
A: 1
Choices: 2 ; 0 ; 3
Why: The second equation is twice the first, so only one is independent.

Type: short
Q: How many solutions does x + 2y = 3, 2x + 4y = 6 have?
A: Infinitely many
Also: infinite
Choices: None ; Exactly one ; Exactly two
Why: Both equations describe the same line, and every point on it works.

Type: short
Q: Which of these row operations is NOT allowed in Gaussian elimination?
A: Multiplying an equation by zero
Choices: Swapping two equations ; Adding a multiple of one equation to another ; Multiplying an equation by 3
Why: Multiplying by zero destroys information and can change the solutions.

Type: short
Q: In the Nine Chapters rice problem, what was the yield of one bundle of top-grade rice?
A: 9¼ units
Also: 9.25 ; 9 1/4
Choices: 4¼ units ; 2¾ units ; 13 units
Why: Elimination gives 9¼, 4¼ and 2¾ for the three grades.

Type: short
Q: Which ancient text used elimination to solve linear systems in its Chapter Eight?
A: The Nine Chapters on the Mathematical Art
Also: Nine Chapters
Choices: Euclid's Elements ; The Rhind Papyrus ; Newton's Principia
Why: Its "Rectangular Arrays" chapter illustrates the method in eighteen problems.

Type: explain
Q: Why can three equations in three unknowns still have infinitely many solutions?
Model: If one equation is a combination of the others, it adds no new condition, so the rank is only 2. Two independent conditions on three unknowns leave one unknown free to vary, which produces a whole line of solutions instead of a single point.
Why: Independence, measured by rank, matters more than the number of equations.
