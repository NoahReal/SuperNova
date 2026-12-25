---
id: functions
title: Functions and recursion
unit: programming
visuals: photo:Recursion | cmap:Functions ; Parameters and return values ; Scope ; Recursion ; Base case
photo_from: computer-science-fundamentals/algorithms-data-structur-3
builds_on: control-flow
sources: Function (computer programming), Wikipedia => https://en.wikipedia.org/wiki/Function_(computer_programming) ;; Scope (computer science), Wikipedia => https://en.wikipedia.org/wiki/Scope_(computer_science) ;; Recursion (computer science), Wikipedia => https://en.wikipedia.org/wiki/Recursion_(computer_science)
---

## Why it matters

In this lesson: functions, parameters and return values, scope, recursion, base cases and stack overflow.

Functions let you name a piece of work and reuse it, which is how programs of millions of lines stay manageable. Recursion, a function that calls itself, is one of the most elegant ideas in computing, and one of the easiest to get wrong.

## The basic idea

A **function** takes inputs, called **parameters**, does some work, and usually **returns** a result. In Python: `def area(w, h): return w * h`. In JavaScript: `function area(w, h) { return w * h; }`. Calling `area(3, 4)` gives 12 in both.

Good functions do one clear job, have a descriptive name, and avoid surprising side effects, which makes them easy to test and reuse.

Variables created inside a function exist only there; this is called **scope**. A variable named `total` inside one function can't be changed by accident from another part of the program.

## How it works

**Recursion** is when a function calls itself on a smaller version of the same problem. The factorial of 5 (written 5!) is 5 × 4 × 3 × 2 × 1 = 120, which is the same as 5 × 4!. So `factorial(5)` can simply return 5 times `factorial(4)`, and so on down.

Every recursive function needs a **base case**, a version small enough to answer directly, that stops the calls. Without one, the function calls itself until the computer runs out of room to track the calls, a **stack overflow**. Python stops at a recursion depth of about 1,000 by default and raises a `RecursionError`.

Example: Recursion fits naturally whenever a problem contains smaller copies of itself, like folders inside folders. This Python adds up a folder's size: its own files, plus the size of each subfolder, found by calling itself.

```python
def factorial(n):
    if n == 1:            # base case
        return 1
    return n * factorial(n - 1)

def folder_size(folder):
    total = sum(folder["files"])
    for sub in folder["subfolders"]:
        total += folder_size(sub)   # the function calls itself
    return total

photos = {"files": [3_000, 2_500], "subfolders": [
    {"files": [1_200], "subfolders": []},
    {"files": [800, 700], "subfolders": [{"files": [400], "subfolders": []}]},
]}

print(factorial(5))
print(folder_size(photos), "KB")

def broken(n):
    return n * broken(n - 1)      # no base case

try:
    broken(5)
except RecursionError as e:
    print("RecursionError:", e)
```

It prints `120`, then `8600 KB`: 3,000 + 2,500 + 1,200 + 800 + 700 + 400. The folder function works however deep the folders go, without knowing the depth in advance. The last part prints `RecursionError: maximum recursion depth exceeded`, because `broken` has no base case. The error is so famous that the programming question site Stack Overflow, launched in 2008, is named after it.

## Watch out for

Every recursive solution can also be written with a loop. Choose recursion when it makes the code clearer, as with nested folders or family trees, and a loop when the data is just a flat list.

## Questions

Type: short
Q: What are the inputs to a function called?
A: Parameters
Also: arguments
Choices: Returns ; Variables of scope ; Loops
Why: In `area(w, h)`, `w` and `h` are the parameters.

Type: short
Q: What does `area(3, 4)` return if `area` multiplies its two inputs?
A: 12
Choices: 7 ; 34 ; 1
Why: 3 × 4 = 12.

Type: short
Q: What does scope mean?
A: Variables created inside a function exist only there
Also: where a variable can be used
Choices: How fast a function runs ; How many parameters a function has ; The name of a function
Why: Scope keeps parts of a program from changing each other's data by accident.

Type: short
Q: What is recursion?
A: A function calling itself on a smaller version of the problem
Also: a function that calls itself
Choices: A loop that never ends ; A function with no parameters ; Running a program twice
Why: `factorial(5)` calls `factorial(4)`, and so on down to the base case.

Type: short
Q: What is the job of a base case?
A: To stop the recursive calls
Also: to end the recursion
Choices: To start the program ; To make the function faster ; To store the result in a file
Why: Without it, the calls never end.

Type: short
Q: What is 4 factorial (4!)?
A: 24
Choices: 10 ; 16 ; 120
Why: 4 × 3 × 2 × 1 = 24.

Type: short
Q: What happens in Python when a recursive function has no base case?
A: It raises a RecursionError
Also: RecursionError ; stack overflow
Choices: It returns 0 ; It runs forever without error ; It deletes the function
Why: Python stops at a depth of about 1,000 calls.
