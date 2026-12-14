---
id: debugging
title: Bugs, errors and testing
unit: programming
visuals: photo:Syntax error | cmap:Syntax errors ; Runtime errors ; Logic errors ; Debugging ; Testing
photo_from: pre-course-computer-science/extended-core-2
builds_on: objects
---

## Why it matters

Programmers spend much of their time not writing code but finding out why it does not work. Knowing the kinds of errors and a method for hunting them makes you far more effective.

## The basic idea

A syntax error breaks the rules of the language, like a missing bracket or colon; the program will not run at all. A runtime error happens while running, like dividing by zero or using a name that does not exist. A logic error is the sneakiest: the program runs but gives the wrong answer.

Error messages are clues, not insults. A Python traceback shows the line where things went wrong and the kind of error, such as TypeError or NameError.

## How it works

Debugging is a method: reproduce the bug reliably, narrow down where it happens (print statements or a debugger that pauses the program), form a hypothesis, fix, and check. Explaining the code line by line to someone, or even to a rubber duck, often reveals the mistake.

Automated tests are small programs that check your code gives the expected results. Running them after every change catches bugs before users do.

## A closer look

The word bug is older than computers, but a famous 1947 logbook entry by Grace Hopper's team at Harvard records an actual moth stuck in a relay of the Mark II computer, taped into the log as the first actual case of bug being found. Small bugs can be costly: in 1999 NASA lost the Mars Climate Orbiter because one team used imperial units and another metric.

## Watch out for

Code that works on your machine may fail on someone else's: different data, versions or settings are a common source of bugs.
## Questions

Type: short
Q: What kind of error is a program that runs but calculates the wrong total?
A: A logic error.
Also: logic error ; a logic error
Why: The hardest to spot.

Type: recall
Q: What is the difference between a syntax error and a runtime error?
A: A syntax error breaks the language's rules so the program won't start; a runtime error happens while it is running.
Why: Missing colon versus dividing by zero.

Type: recall
Q: Why did NASA lose the Mars Climate Orbiter in 1999?
A: One team used imperial units and another used metric, and the mismatch sent the craft off course.
Why: A costly logic error.

Type: recall
Q: What are automated tests for?
A: Checking automatically that code still gives the expected results after changes, catching bugs early.
Why: Run them after every change.

Type: explain
Q: In two to four sentences of your own, explain bugs, errors and testing, with one specific example.
Model: A syntax error breaks the rules of the language, like a missing bracket or colon; the program will not run at all. A runtime error happens while running, like dividing by zero or using a name that does not exist. A logic error is the sneakiest: the program runs but gives the wrong answer.
