---
id: control-flow
title: Decisions and loops
unit: programming
visuals: cmap:If statements ; Conditions ; For loops ; While loops ; Infinite loops
builds_on: variables-types
---

## Why it matters

Programs become useful when they can make decisions and repeat work. Two structures, if statements and loops, appear in almost every program ever written.

## The basic idea

An if statement runs code only when a condition is true: if age >= 18, allow entry; else, refuse. Conditions use comparisons (<, >, ==, !=) and can be combined with and, or and not.

A loop repeats code. A for loop goes through each item in a collection or a range of numbers: for name in names: print(name). A while loop repeats as long as a condition stays true: while balance < goal: add interest.

## How it works

Loops and conditions combine to solve real problems: going through every order, adding up the total, and flagging any over a limit takes just a few lines.

A while loop whose condition never becomes false runs forever, an infinite loop, freezing the program. Every loop needs a way to end: a counter that changes, or data that runs out.

## A closer look

FizzBuzz is a famous test used in job interviews: print the numbers 1 to 100, but print Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for multiples of both. It needs only a loop, the remainder operator % and a few ifs, in the right order, and yet many applicants get the order of the checks wrong.

## Watch out for

Off-by-one errors are among the most common bugs: in Python, range(1, 10) stops at 9, not 10.
## Questions

Type: short
Q: In Python, which numbers does range(1, 5) produce?
A: 1, 2, 3 and 4.
Also: 1, 2, 3, 4 ; 1 2 3 4
Why: The end value is not included.

Type: recall
Q: What is an infinite loop, and how do you avoid one?
A: A loop whose condition never becomes false, so it never ends; make sure something inside the loop changes toward the stopping condition.
Why: Every loop needs an exit.

Type: recall
Q: In FizzBuzz, why must you check for multiples of both 3 and 5 first?
A: Otherwise the check for 3 or for 5 would match first and FizzBuzz would never be printed.
Why: Order of conditions matters.

Type: recall
Q: What is the difference between a for loop and a while loop?
A: A for loop goes through each item in a collection or range; a while loop repeats as long as a condition stays true.
Why: Use for when you know what to go through.

Type: explain
Q: In two to four sentences of your own, explain decisions and loops, with one specific example.
Model: An if statement runs code only when a condition is true: if age >= 18, allow entry; else, refuse. Conditions use comparisons (<, >, ==, !=) and can be combined with and, or and not.
