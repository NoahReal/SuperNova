---
id: math-concepts-4
title: Bayes, networks, games and fractals
unit: math-concepts
visuals: photo:Linear algebra | links
builds_on: math-concepts-3
sources: Bayes' theorem, Wikipedia => https://en.wikipedia.org/wiki/Bayes%27_theorem ;; Seven Bridges of Königsberg, Wikipedia => https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg ;; Prisoner's dilemma, Wikipedia => https://en.wikipedia.org/wiki/Prisoner%27s_dilemma ;; Fractal, Wikipedia => https://en.wikipedia.org/wiki/Fractal
---

## Why it matters

In this lesson: Bayes' theorem, linear algebra, graph theory, game theory, fractals and binary.

These are the tools behind spam filters, Google Maps directions, video game graphics and the AI models you use every day. None of them is about arithmetic; each is a way of thinking about evidence, connections or choices.

## The basic idea

Modern mathematics is often about structure: how beliefs, networks and decisions fit together.

**Bayes' theorem**, from the English minister Thomas Bayes (published 1763), tells you how to update a probability when new evidence arrives. Your starting belief matters as much as the evidence.

**Linear algebra** works with vectors (lists of numbers) and matrices (grids of numbers). Rotating a 3D character in a game, or running a neural network, is mostly multiplying matrices.

**Graph theory** studies networks of points (nodes) joined by lines (edges). It began in 1736, when Leonhard Euler proved you could not walk through the city of Königsberg crossing each of its seven bridges exactly once.

**Game theory** studies decisions when your result depends on what others choose. In the prisoner's dilemma, two people each do better by betraying the other, yet both end up worse off than if they had cooperated.

## How it works

**Fractals** are shapes that look similar at every scale, like a fern leaf or a coastline. **Binary** writes numbers using only 0 and 1, each digit worth a power of two, which is how computers store everything.

Example: A disease affects 1% of people. A test catches 90% of real cases but also flags 9% of healthy people. You test positive. What are the chances you are sick? Picture 1,000 people. 10 are sick, and 9 of them test positive. 990 are healthy, and 9% of them, about 89, also test positive. That is 9 + 89 = 98 positives, of whom only 9 are sick: 9 ÷ 98 ≈ 9%. A "90% accurate" test, used on a rare disease, gives a positive result that is wrong more than 9 times in 10. That is Bayes' theorem at work, and it is why doctors confirm with a second test.

## Watch out for

The most common mistake is ignoring the base rate, how common something is before any evidence. A test's accuracy and the chance a positive result is right are different numbers. The rarer the condition, the bigger the gap between them.

## Questions

Type: short
Q: What does Bayes' theorem help you do?
A: Update a probability when new evidence arrives
Also: update beliefs with evidence ; revise a probability
Choices: Find the area under a curve ; Measure a network's size ; Prove a number is prime
Why: It combines what you believed before with how strongly the new evidence points one way.

Type: short
Q: A rare disease affects 1% of people, and a test flags 9% of healthy people by mistake. If you test positive, are you more likely sick or healthy?
A: More likely healthy
Also: healthy
Choices: Certainly sick ; About 90% likely sick ; Exactly 50-50
Why: False positives from the large healthy group outnumber true positives from the small sick group.

Type: short
Q: Which famous puzzle about a city's seven bridges started graph theory?
A: The Seven Bridges of Königsberg
Also: Königsberg bridges ; Konigsberg
Choices: The Tower of Hanoi ; The Monty Hall problem ; The travelling salesman problem
Why: In 1736 Euler proved no walk could cross each bridge exactly once, by treating land as points and bridges as lines.

Type: short
Q: In graph theory, what are the connecting lines between nodes called?
A: Edges
Choices: Vertices ; Faces ; Vectors
Why: Nodes (vertices) are the points, and edges are the links between them.

Type: short
Q: Which branch of maths is used to rotate 3D models and run neural networks?
A: Linear algebra
Choices: Number theory ; Topology ; Euclidean geometry
Why: Both jobs come down to multiplying vectors by matrices, which is linear algebra.

Type: short
Q: Which classic game shows that two players acting in their own interest can both end up worse off?
A: The prisoner's dilemma
Also: prisoners dilemma
Choices: Rock, paper, scissors ; Chess ; The Monty Hall problem
Why: Each betrays for personal gain, and both get a worse result than if they had cooperated.

Type: short
Q: What is the binary number 101 in ordinary decimal?
A: 5
Also: five
Choices: 3 ; 101 ; 7
Why: The digits are worth 4, 2 and 1, so 4 + 0 + 1 = 5.
