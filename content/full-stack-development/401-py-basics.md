---
id: py-basics
title: Python for people who know JavaScript
unit: python
visuals: cmap:Indentation ; f-string ; None ; Virtual environment | links
builds_on: react-styling
sources: The Python Tutorial, Python documentation => https://docs.python.org/3/tutorial/index.html ;; Virtual Environments and Packages, Python documentation => https://docs.python.org/3/tutorial/venv.html ;; What's new in Python 3.15, Python documentation => https://docs.python.org/3/whatsnew/3.15.html
---

## Why it matters

In this lesson: indentation, names and values, functions, loops and a project's virtual environment.

Your React page can be edited by anyone who opens the developer tools, so prices, permissions and bookings have to be decided on a server. Python is a popular language for writing that server. You already know how to program, so most of this is a change of spelling.

## The basic idea

Python does what JavaScript does with less punctuation. There are no curly braces around blocks and no semicolons. A line ending in a **colon** opens a block, and the **indented** lines under it belong to that block. The usual indent is four spaces.

## How it works

Here is a price calculation for a walking tour:

```python
PRICE_CENTS = 2500
def booking_total(guests, member=False):
    total = guests * PRICE_CENTS
    if member and guests >= 4:
        total = total - total // 10
    return total
for name, guests in [("Ava", 2), ("Liam", 5)]:
    print(f"{name}: ${booking_total(guests) / 100:.2f}")
```

You create a name by assigning to it, with no `const` or `let`. `def` starts a function, and `member=False` is a default value. The words `and`, `or` and `not` replace `&&`, `||` and `!`. `True`, `False` and `None` start with capitals, and `None` is your `null`.

A string with `f` in front is an **f-string**, like a template literal. Put values in `{}`. The `:.2f` shows two decimal places. `//` divides and rounds down, which keeps money in whole cents, while `/` always gives a decimal number.

To run a real project, make a **virtual environment** first, a private folder of packages for that one project:

```
python -m venv .venv
source .venv/bin/activate
python main.py
```

On Windows, activate it with `.venv\Scripts\activate`. As of January 2027 the newest feature release is Python 3.15.

Example: A member brings 5 guests. `booking_total(5, member=True)` multiplies 5 by 2500 to get 12500 cents. Both conditions hold, so it takes off `12500 // 10`, which is 1250, and returns 11250, or $112.50.

## Watch out for

Python will not guess between types. `"2" + 3` raises a `TypeError`, where JavaScript would give `"23"`. Convert on purpose with `int("2")` or `str(3)`.

Indentation is part of the code. A `return` pushed one level too far ends up inside the `if`, and the function hands back `None` whenever the condition is false. Let your editor insert spaces and never mix them with tabs.

## Questions

Type: short
Q: What tells Python which lines belong inside an if statement?
A: Their indentation
Also: indentation ; the indent
Choices: Curly braces ; A semicolon at the end ; The word end
Why: A colon opens the block and the indented lines under it make it up.

Type: short
Q: What is Python's closest match for JavaScript's null?
A: None
Choices: undefined ; Null ; False
Why: None means there is no value, and it is written with a capital N.

Type: short
Q: What does print(7 // 2) show?
A: 3
Choices: 3.5 ; 4 ; 1
Why: Two slashes divide and then round down to a whole number.

Type: short
Q: What does "2" + 3 do in Python?
A: Raises a TypeError
Also: TypeError ; type error
Choices: Gives "23" ; Gives 5 ; Gives None
Why: Python does not convert between text and numbers for you.

Type: short
Q: Which prints "Ava has 2 guests" when name is "Ava" and guests is 2?
A: print(f"{name} has {guests} guests")
Choices: print("{name} has {guests} guests") ; print(`${name} has ${guests} guests`) ; print(f"name has guests guests")
Why: The f in front is what makes Python fill in the braces.

Type: short
Q: Why give each project its own virtual environment?
A: So its packages and versions stay separate from other projects
Choices: So the code runs without Python ; So the project is encrypted ; So indentation is checked for you
Why: Two projects can then need different versions of a library without clashing.

Type: explain
Q: A function's return line is indented inside its if block. What will callers see, and why?
Model: They get the right answer only when the condition is true. Otherwise the function reaches its end without returning, so Python hands back None.
Why: Indentation decides which block a line belongs to, so one extra level changes what the program does.
