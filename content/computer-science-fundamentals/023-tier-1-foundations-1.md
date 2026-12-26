---
id: tier-1-foundations-1
title: Algorithms, variables, binary, loops and functions
unit: tier-1-foundations
visuals: cmap:Algorithm ; Variables and types ; Binary ; Loops and conditionals ; Function | links
photo_from: pre-course-computer-science/tier-1-foundations-1
sources: Algorithm, Wikipedia => https://en.wikipedia.org/wiki/Algorithm ;; Binary number, Wikipedia => https://en.wikipedia.org/wiki/Binary_number ;; Built-in types, Python documentation => https://docs.python.org/3/library/stdtypes.html
---

## Why it matters

In this lesson: algorithms, variables and types, binary, loops and conditionals, and functions.

Every program ever written, from a calculator app to a self-driving car, is built from these same five pieces. Once you can see them, any code stops looking like magic and starts looking like a recipe.

## The basic idea

An **algorithm** is a finite list of precise steps that solves a problem. The word comes from the name of Muhammad ibn Musa al-Khwarizmi, a ninth-century Persian mathematician in Baghdad. A good algorithm is unambiguous (each step means one thing), finishes, and gives the right answer for every valid input.

A **variable** is a name attached to a value, such as `year = 2026`. Every value has a **type** that decides what you can do with it: an **integer** (whole number), a **float** (decimal), a **string** (text), a **Boolean** (`True` or `False`). Types matter because the same symbol can mean different things: `2026 + 1` is 2027, but `"2026" + "1"` is the text `"20261"`.

Underneath, the computer stores everything in **binary**, base 2, using only the digits 0 and 1. Each position is worth double the one to its right: 1, 2, 4, 8, 16 and so on. So binary 1011 is 8 + 0 + 2 + 1 = 11. Eight bits make a **byte**, which can hold 256 different values, 0 to 255.

**Conditionals** (`if`, `else`) let a program choose between paths. **Loops** (`for`, `while`) repeat steps. A **function** packages steps under a name so you can reuse them with different inputs and get a result back.

## How it works

Example: Turn 2026 into binary with a function, a loop and a conditional. The method is to divide by 2 again and again; each remainder is the next bit, read from right to left.

```python
def to_binary(n):
    if n == 0:
        return "0"
    bits = ""
    while n > 0:
        bits = str(n % 2) + bits   # remainder is the next bit
        n = n // 2
    return bits

print(to_binary(2026), bin(2026))
print(type(2026), type("2026"), 2026 + 1, "2026" + "1")
```

The first line prints `11111101010 0b11111101010`: our function agrees with Python's built-in `bin`. Check it: 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 = 2026. The second line prints the two types, `int` and `str`, then 2027 and 20261. The `if` handles the special case of zero, which the loop would otherwise skip and return an empty string.

## Watch out for

Text that looks like a number is still text. Input typed into a form or read from a file arrives as a string, so `"5" + "3"` gives `"53"`, not 8. Convert first with `int()` or `float()`, and expect an error if the text isn't a valid number.

## Questions

Type: short
Q: Whose name gave us the word "algorithm"?
A: Muhammad ibn Musa al-Khwarizmi
Also: al-Khwarizmi ; Al-Khwarizmi
Choices: Euclid ; Ada Lovelace ; Alan Turing
Why: Latin translations of his ninth-century work turned his name into "algorism".

Type: short
Q: In Python, what does "2026" + "1" produce?
A: The string "20261"
Also: 20261 ; "20261"
Choices: 2027 ; An error ; The string "2027"
Why: With strings, + joins text rather than adding numbers.

Type: short
Q: What is binary 1011 in decimal?
A: 11
Also: eleven
Choices: 1,011 ; 13 ; 7
Why: 8 + 0 + 2 + 1 = 11.

Type: short
Q: How many different values can one byte hold?
A: 256
Also: 256 values ; 0 to 255
Choices: 8 ; 255 ; 1,024
Why: Eight bits give 2 to the power 8 combinations.

Type: short
Q: In the to_binary function, why is there an if for zero?
A: The loop would never run and the result would be empty
Also: otherwise it returns an empty string
Choices: Zero cannot be stored in binary ; Python crashes on zero ; Zero is a float
Why: While n > 0 is false at the start, so the loop body is skipped.

Type: short
Q: Which part of a program lets it repeat steps?
A: A loop
Also: for loop ; while loop
Choices: A variable ; A string ; A comment
Why: Conditionals choose between paths; loops repeat them.

Type: explain
Q: Why does a number typed into a web form need converting before you add it to another number?
Model: Form input arrives as a string, so adding two inputs with + joins the text instead of doing arithmetic, turning 5 and 3 into "53". Converting with int() or float() gives real numbers that add to 8, and it exposes bad input as an error.
Why: Types decide what operations mean.
