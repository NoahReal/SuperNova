---
id: debugging
title: Bugs, errors and testing
unit: programming
visuals: photo:Syntax error | cmap:Syntax errors ; Runtime errors ; Logic errors ; Debugging ; Testing
photo_from: pre-course-computer-science/extended-core-2
builds_on: objects
sources: Debugging, Wikipedia => https://en.wikipedia.org/wiki/Debugging ;; Mars Climate Orbiter, Wikipedia => https://en.wikipedia.org/wiki/Mars_Climate_Orbiter ;; Rubber duck debugging, Wikipedia => https://en.wikipedia.org/wiki/Rubber_duck_debugging
---

## Why it matters

In this lesson: syntax, runtime and logic errors, reading tracebacks, a method for debugging, and tests.

Programmers spend much of their time finding out why code doesn't work. It goes faster if you know what kind of error you are looking at and hunt for it calmly, one step at a time.

## The basic idea

There are three kinds of error. A **syntax error** breaks the rules of the language, like a missing bracket or colon, so the program won't run at all. A **runtime error** happens while the program runs, like dividing by zero or using a name that doesn't exist. A **logic error** is the sneakiest: the program runs happily but gives the wrong answer.

Error messages are clues, not insults. A Python **traceback** shows the line where things went wrong and the kind of error, such as `TypeError` or `NameError`. Read it from the bottom up: the last line says what happened, the lines above say where.

## How it works

**Debugging** is a method, not luck. Reproduce the bug reliably. Narrow down where it happens, using print statements or a debugger that pauses the program. Form a hypothesis, fix it, then check. Explaining the code line by line to someone, or even to a rubber duck on your desk, often reveals the mistake.

Here is a logic error with a debugging print added:

```python
def average(marks):
    total = 0
    for i in range(1, len(marks)):
        print("adding index", i, "value", marks[i])   # debugging print
        total += marks[i]
    return total / len(marks)

print(average([90, 70, 80]))   # expected 80.0
```

It prints `adding index 1 value 70`, `adding index 2 value 80`, then `50.0`. The print shows the bug at once: index 0, the mark of 90, is never added, because `range(1, ...)` starts at 1. So the total is 150 instead of 240, and 150 ÷ 3 = 50. Changing `range(1, len(marks))` to `range(len(marks))`, or simply using `sum(marks) / len(marks)`, gives 80.0.

**Automated tests** are small programs that check your code gives the expected results, such as `assert average([90, 70, 80]) == 80.0`. Running them after every change catches bugs before users do.

Example: On September 23, 1999, NASA lost its Mars Climate Orbiter as it arrived at Mars. One team's software reported thruster force in pound-force seconds; the navigation software expected newton-seconds, and one pound-force second is about 4.45 newton-seconds. No program crashed, but the spacecraft flew far too close to the planet and was destroyed: a pure logic error.

The word "bug" is older than computers, but a famous 1947 logbook entry from the Harvard Mark II, the computer Grace Hopper's team worked on, has a real moth taped into it, noted as the "first actual case of bug being found".

## Watch out for

Code that works on your machine may fail on someone else's. Different data, versions or settings are a common source of bugs, so when you report one, say exactly what you ran and what you saw.

## Questions

Type: short
Q: A missing colon stops a Python program from running at all. What kind of error is that?
A: A syntax error
Also: syntax error
Choices: A logic error ; A runtime error ; A network error
Why: It breaks the rules of the language before anything runs.

Type: short
Q: Dividing by zero while a program is running causes what kind of error?
A: A runtime error
Also: runtime error ; ZeroDivisionError
Choices: A syntax error ; A logic error ; A spelling error
Why: The code is valid, but it fails partway through running.

Type: short
Q: The program runs but gives the wrong answer. What kind of error is that?
A: A logic error
Also: logic error
Choices: A syntax error ; A runtime error ; A typing error
Why: Nothing crashes, which makes logic errors the hardest to spot.

Type: short
Q: In the example, why does `average([90, 70, 80])` give 50?
A: The loop starts at index 1 and skips the first mark
Also: it skips 90 ; range starts at 1
Choices: Python can't divide by 3 ; The list is sorted wrong ; 80 is counted twice
Why: Only 70 + 80 = 150 is added, and 150 ÷ 3 = 50.

Type: short
Q: Where should you start reading a Python traceback?
A: At the bottom
Also: the last line
Choices: At the top ; In the middle ; Only the file name
Why: The last line names the error; the lines above show where it happened.

Type: short
Q: What caused the loss of the Mars Climate Orbiter in 1999?
A: Software mixed up imperial and metric units
Also: a unit mix-up ; pounds versus newtons
Choices: A meteor strike ; A dead battery ; A virus
Why: Pound-force seconds were read as newton-seconds, a logic error.

Type: order
Q: Put the steps of debugging in order.
Items: Reproduce the bug ; Narrow down where it happens ; Form a hypothesis ; Fix it ; Check the fix
Why: A reliable method beats guessing.
