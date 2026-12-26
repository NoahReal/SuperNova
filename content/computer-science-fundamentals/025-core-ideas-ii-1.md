---
id: core-ideas-ii-1
title: Control flow, functions and the oldest algorithm
unit: core-ideas-ii
visuals: cmap:Algorithm ; Variables and types ; Control flow ; Functions ; Big-O ; Binary search | links
photo_from: pre-course-computer-science/core-ideas-ii-1
sources: Euclidean algorithm, Wikipedia => https://en.wikipedia.org/wiki/Euclidean_algorithm ;; Control flow, Wikipedia => https://en.wikipedia.org/wiki/Control_flow ;; Greatest common divisor, Wikipedia => https://en.wikipedia.org/wiki/Greatest_common_divisor
---

## Why it matters

In this lesson: algorithms, variables and types, control flow, functions, Big-O and binary search.

An algorithm written down around 300 BCE still runs inside the encryption that protects your banking app. Seeing how it works shows every basic building block of programming in a dozen lines, and why a clever method can beat a fast computer.

## The basic idea

**Control flow** is the order in which a program's steps run. By default it goes top to bottom. **Conditionals** (`if`, `elif`, `else`) branch based on a true-or-false test. **Loops** repeat: a `for` loop runs once per item in a collection, and a `while` loop runs as long as its condition stays true. Statements such as `break` and `return` jump out early.

A **function** is a named, reusable block. It takes **parameters**, does its work and **returns** a result. Good functions do one job, so they can be tested and trusted on their own. Inside, **variables** hold values of particular **types**, such as integers for counts and strings for names.

How fast a method is matters more than how fast the machine is. **Big-O** captures this: a method that checks every number up to n is O(n), while one that halves the problem each step, like **binary search**, is O(log n). For a number in the billions, that is the difference between billions of steps and about thirty.

## How it works

The **greatest common divisor** (GCD) of two numbers is the largest number that divides both. You could test every candidate from the smaller number downward, which is O(n). Euclid's method, described in his *Elements* around 300 BCE, is far faster: replace the pair (a, b) with (b, the remainder of a ÷ b) and repeat until the remainder is 0. The last non-zero number is the GCD.

Example: Find the GCD of 1071 and 462.

```python
def gcd(a, b):
    steps = 0
    while b != 0:
        a, b = b, a % b
        steps += 1
    return a, steps

print(gcd(1071, 462))
print(gcd(1_000_000_007, 998_244_353))
```

It prints `(21, 3)`. Step by step: 1071 ÷ 462 leaves 147; 462 ÷ 147 leaves 21; 147 ÷ 21 leaves 0. So the GCD is 21, and indeed 1071 = 21 × 51 and 462 = 21 × 22. The second call, on two numbers near a billion, finishes in 9 steps and returns 1, meaning they share no factor. Testing candidates one by one could take nearly a billion steps. In 1844 Gabriel Lamé proved the number of steps is never more than about five times the number of digits in the smaller number, so Euclid's algorithm is O(log n).

Every building block appears: a function with parameters, a `while` loop whose condition controls when it stops, integer variables, and a returned result.

## Watch out for

A `while` loop must make progress toward its stopping condition, or it runs forever. Here, the remainder always shrinks, so `b` must eventually reach 0. If you swapped `a % b` for something that doesn't shrink, the program would hang with no error message.

## Questions

Type: short
Q: What kind of loop keeps running as long as its condition stays true?
A: A while loop
Also: while
Choices: A for loop over a list ; An if statement ; A return statement
Why: A for loop runs once per item; a while loop runs until its test fails.

Type: short
Q: What does the return statement in a function do?
A: Sends a result back to the caller and ends the function
Also: gives back a value
Choices: Restarts the function ; Prints to the screen ; Deletes the function's variables forever
Why: Returning lets other code use the function's answer.

Type: short
Q: Around when did Euclid describe his GCD algorithm?
A: Around 300 BCE
Also: 300 BC ; about 2,300 years ago
Choices: Around 1844 ; Around 1950 ; Around 800 CE
Why: It appears in his Elements and is still used today.

Type: short
Q: What is the GCD of 1071 and 462?
A: 21
Also: twenty-one
Choices: 7 ; 42 ; 147
Why: 1071 = 21 × 51 and 462 = 21 × 22, with no larger shared factor.

Type: short
Q: How many loop steps does Euclid's algorithm take for 1071 and 462?
A: 3
Also: three
Choices: 1 ; 21 ; 462
Why: The remainders go 147, 21, then 0.

Type: short
Q: What is the Big-O of Euclid's algorithm?
A: O(log n)
Also: logarithmic
Choices: O(1) ; O(n) ; O(n²)
Why: Lamé showed the steps are bounded by about five times the number of digits.

Type: explain
Q: Why does the while loop in Euclid's algorithm always stop?
Model: Each step replaces b with the remainder of a divided by b, and a remainder is always smaller than the number you divided by. Since b is a whole number that keeps shrinking and can't go below 0, it must reach 0 after a finite number of steps.
Why: Every loop needs a guarantee of progress toward its exit.
