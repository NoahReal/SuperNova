---
id: variables-types
title: Variables, types and strings
unit: programming
visuals: photo:String | cmap:Variables ; Data types ; Strings ; Integers and floats ; Booleans
photo_from: pre-course-computer-science/extended-core-3
builds_on: memory
sources: Data type, Wikipedia => https://en.wikipedia.org/wiki/Data_type ;; Floating-point arithmetic, Wikipedia => https://en.wikipedia.org/wiki/Floating-point_arithmetic ;; Vancouver Stock Exchange, Wikipedia => https://en.wikipedia.org/wiki/Vancouver_Stock_Exchange
---

## Why it matters

In this lesson: variables, types (integers, floats, strings and booleans), strings, type conversion and why floats can't hold money.

Every program, in any language, stores values and works with them. Variables and types are the nouns of programming, and getting them right avoids a big share of beginner bugs, including some very expensive ones.

## The basic idea

A **variable** is a name that refers to a value, like `price = 20` in Python or `let price = 20` in JavaScript. The value can change as the program runs.

Every value has a **type**. **Integers** are whole numbers. **Floats** are numbers with a decimal point. **Strings** are text in quotes, like `"hello"`. **Booleans** are `True` or `False`. **Lists** (called arrays in JavaScript) hold several values in order.

## How it works

Types decide which operations make sense. `2 + 3` is 5, but `"2" + "3"` joins the strings into `"23"`. Languages differ on mixed types: JavaScript quietly turns `"2" * 3` into 6 and `"2" + 3` into `"23"`, which can hide bugs, while Python refuses `"2" + 3` with a `TypeError`.

Strings have their own tools: length, slicing, changing case, splitting on spaces.

```python
from decimal import Decimal

price = 20                       # int
tax_rate = 0.15                  # float
city = "Charlottetown"           # str
in_stock = True                  # bool
print(type(price).__name__, type(tax_rate).__name__, type(city).__name__, type(in_stock).__name__)

print(2 + 3, "2" + "3", city[0:5], len(city))
print(0.1 + 0.2)
print(Decimal("0.10") + Decimal("0.20"))
print(10 + 20, "cents")          # store money as whole cents
```

It prints `int float str bool`, then `5 23 Charl 13`. Then comes the surprise: `0.1 + 0.2` gives `0.30000000000000004`. Floats are stored in binary, and most decimals, like 0.1, can't be written exactly in binary, just as 1/3 can't be written exactly in decimal. The `Decimal` type gives exactly `0.30`, and so does storing money as whole cents: 10 + 20 = 30 cents.

Example: In January 1982 the Vancouver Stock Exchange started a new index at 1000. It was recalculated about 3,000 times a day, and each time the program cut the result off at three decimal places instead of rounding. Each cut was tiny, but together they knocked off about 25 points a month. By November 1983 the index read 524.811. When the error was fixed over a weekend, it jumped to 1098.892. Nothing about the market had changed, only how the numbers were stored.

## Watch out for

In Python, a single `=` assigns a value and a double `==` compares two values. Writing `if price = 20` instead of `if price == 20` is a classic beginner error; Python stops with a syntax error, but some languages quietly accept it.

## Questions

Type: short
Q: What type is the value `"hello"`?
A: A string
Also: string ; str
Choices: An integer ; A float ; A boolean
Why: Text in quotes is a string.

Type: short
Q: In Python, what does `"2" + "3"` give?
A: "23"
Also: 23 ; '23'
Choices: 5 ; "5" ; An error
Why: Adding two strings joins them.

Type: short
Q: What does Python do with `"2" + 3`?
A: Raises a TypeError
Also: error ; TypeError
Choices: Gives 5 ; Gives "23" ; Gives 6
Why: Python won't mix a string and an integer; JavaScript would quietly give "23".

Type: short
Q: What does `0.1 + 0.2` give in Python or JavaScript?
A: 0.30000000000000004
Choices: 0.3 exactly ; 0.12 ; 3
Why: 0.1 and 0.2 can't be stored exactly in binary, so a tiny error appears.

Type: short
Q: What is the safest way to store money in a program?
A: As whole cents or with a decimal type
Also: cents ; Decimal
Choices: As a float ; As a boolean ; As a string with a dollar sign
Why: Floats pick up tiny errors that add up over many transactions.

Type: short
Q: In Python, what does `"Charlottetown"[0:5]` give?
A: "Charl"
Also: Charl
Choices: "Charlo" ; "harlo" ; "town"
Why: A slice starts at position 0 and stops just before position 5.

Type: short
Q: Why did the Vancouver Stock Exchange index fall to about 524 by 1983?
A: Each recalculation cut off decimals instead of rounding, and the errors added up
Also: truncation errors ; rounding errors
Choices: The market crashed ; A hacker changed it ; The index was reset to zero
Why: Fixed in November 1983, it jumped to 1098.892.
