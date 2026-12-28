---
id: tier-1-foundations-1
title: Your first building blocks: algorithms, types, binary, loops and functions
unit: tier-1-foundations
visuals: cmap:Algorithm ; Variables and types ; Binary ; Loops and conditionals ; Function | links
sources: Leap year, Wikipedia => https://en.wikipedia.org/wiki/Leap_year ;; Computer, Wikipedia => https://en.wikipedia.org/wiki/Computer ;; Computer data storage, Wikipedia => https://en.wikipedia.org/wiki/Computer_data_storage
---

## Why it matters

In this lesson: algorithm, variables and types, binary, loops and conditionals, and functions.

These five ideas turn up in the first week of every programming course and never go away. Get comfortable with them before class starts and you can spend your energy on the interesting part, which is solving problems, instead of decoding the vocabulary.

## The basic idea

An **algorithm** is a finite list of clear steps that solves a problem. A recipe is close to one. The algorithm is the method; a **program** is that method written in a language a computer can run. The same algorithm can be written in Python, Java or plain English.

A **variable** is a name attached to a value, such as `year = 2026`. Every value has a **type**, which decides what you can do with it. An integer (`2026`) can be divided. A string (`"2026"`) is text, so joining it to other text makes sense but dividing it does not. A Boolean is either `True` or `False`.

Underneath, everything is stored in **binary**, a number system with only two digits, 0 and 1. Two states are easy to build reliably: a switch is on or off. In binary each place is worth twice the one to its right, so 1001101 means 64 + 8 + 4 + 1 = 77.

A **conditional** (`if`) chooses between paths. A **loop** (`for` or `while`) repeats steps. A **function** wraps steps up under a name so you can use them again without rewriting them.

## How it works

Example: Decide which years are leap years. The calendar's rule is an algorithm: a year divisible by 400 is a leap year; otherwise a year divisible by 100 is not; otherwise a year divisible by 4 is. In Python, `%` gives the remainder after division, so `year % 4 == 0` means "4 divides it evenly."

```python
def is_leap(year):
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0

for year in [1900, 2000, 2024, 2026, 2100]:
    if is_leap(year):
        print(year)
```

It prints 2000 and 2024. Look at what each part does. `year` is an integer variable. `is_leap` is a function that gives back a Boolean. The `if` lines are conditionals, and the `for` loop tries five years without five copies of the code. The order of the tests matters too: 2000 is divisible by 100, so if you checked that first you would wrongly reject it.

## Watch out for

Text that looks like a number is still text. In Python `"7" + "5"` gives `"75"`, and `"7" + 5` stops with an error. Anything a user types with `input()` arrives as a string, so convert it with `int()` before doing arithmetic.

## Questions

Type: short
Q: What is the difference between an algorithm and a program?
A: The algorithm is the method, and the program is that method written in code
Also: algorithm is the steps ; a program is an algorithm in a programming language
Choices: They are two words for the same file ; An algorithm runs faster than a program ; A program is the plan and an algorithm is the code
Why: One algorithm can be written as many programs in different languages.

Type: short
Q: What type of value is "2026" with quotation marks around it?
A: A string
Also: string ; text
Choices: An integer ; A Boolean ; A function
Why: Quotation marks make it text, even though every character is a digit.

Type: short
Q: What is the binary number 1001101 in decimal?
A: 77
Also: seventy-seven
Choices: 64 ; 101 ; 154
Why: The 1s sit in the 64, 8, 4 and 1 places, which add up to 77.

Type: short
Q: Why do computers store data in binary?
A: Two-state circuits are simple and reliable to build
Also: hardware can tell two states apart reliably
Choices: Decimal arithmetic gives wrong answers ; Binary numbers are shorter to write ; Programmers find binary easier to read
Why: On and off are easy to tell apart, even with some electrical noise.

Type: short
Q: According to the calendar rule, was 1900 a leap year?
A: No, because it is divisible by 100 but not by 400
Also: no
Choices: Yes, because it is divisible by 4 ; Yes, because it ended a century ; No, because it is not divisible by 4
Why: Century years need to be divisible by 400, so 2000 qualified and 1900 did not.

Type: short
Q: Which building block would you use to repeat the same steps for 500 names?
A: A loop
Also: loop ; for loop
Choices: A conditional ; A Boolean ; A comment
Why: A loop runs the same block once for each item.

Type: short
Q: What do you gain by putting the leap-year test inside a function?
A: You can reuse it by name without copying the code
Also: reuse ; less duplication
Choices: The computer skips the test after one use ; The years become strings ; The code no longer needs conditionals
Why: If the rule needs a fix, you change it in one place only.
