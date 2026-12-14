---
id: functions
title: Functions and recursion
unit: programming
visuals: photo:Recursion | cmap:Functions ; Parameters and return values ; Scope ; Recursion ; Base case
photo_from: computer-science-fundamentals/algorithms-data-structur-3
builds_on: control-flow
---

## Why it matters

Functions let you name a piece of work and reuse it, which is how programs of millions of lines stay manageable. Recursion, a function that calls itself, is one of the most elegant ideas in computing.

## The basic idea

A function takes inputs, called parameters, does some work, and usually returns a result. In Python: def area(w, h): return w * h. Calling area(3, 4) gives 12. In JavaScript: function area(w, h) { return w * h; }.

Good functions do one clear job, have a descriptive name, and avoid surprising side effects, which makes them easy to test and reuse.

## How it works

Variables created inside a function exist only there; this is called scope. It stops different parts of a program from accidentally changing each other's data.

Recursion is when a function calls itself on a smaller version of the problem. The factorial of 5 is 5 × factorial(4), and so on down to factorial(1) = 1. Every recursive function needs a base case that stops the calls, or it recurses until the program crashes with a stack overflow.

## A closer look

Recursion fits naturally whenever a problem contains smaller copies of itself: folders inside folders, comments with replies to replies, branches of a family tree. A function that adds up the size of a folder can simply add its files plus the size of each subfolder, by calling itself.

## Watch out for

Every recursive solution can also be written with a loop; recursion is chosen when it makes the code clearer.
## Questions

Type: short
Q: Given def double(x): return x * 2, what does double(double(3)) return?
A: 12.
Also: 12
Why: double(3) is 6, then double(6) is 12.

Type: recall
Q: What is a base case in recursion?
A: The condition where the function stops calling itself and returns a direct answer.
Why: Without it, the recursion never ends.

Type: recall
Q: What does scope mean for a variable created inside a function?
A: It exists only inside that function, so other parts of the program cannot accidentally change it.
Why: Local variables.

Type: recall
Q: Give an example of a problem that suits recursion.
A: Any structure containing smaller copies of itself, such as folders inside folders, nested comments or a family tree.
Why: Self-similar problems.

Type: explain
Q: In two to four sentences of your own, explain functions and recursion, with one specific example.
Model: A function takes inputs, called parameters, does some work, and usually returns a result. In Python: def area(w, h): return w * h. Calling area(3, 4) gives 12. In JavaScript: function area(w, h) { return w * h; }.
