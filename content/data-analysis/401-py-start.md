---
id: py-start
title: Python from zero
unit: python
visuals: cmap:Variable ; List ; Loop ; Condition ; Function | links
builds_on: sql-check
sources: An Informal Introduction to Python, Python documentation => https://docs.python.org/3/tutorial/introduction.html ;; More Control Flow Tools, Python documentation => https://docs.python.org/3/tutorial/controlflow.html ;; The Python Tutorial, Python documentation => https://docs.python.org/3/tutorial/
---

## Why it matters

In this lesson: variables, lists, loops, if statements and your first function.

Sooner or later a job outgrows a spreadsheet: the same cleanup every Monday, or twelve files that need the same treatment. Code does it the same way every time, and you can read back exactly what was done. You don't need to have coded before.

## The basic idea

A **program** is a list of instructions that Python runs from top to bottom. A **variable** is a name you give to a value so you can use it later, much like a labelled cell. Text, called a **string**, goes in quotes. Numbers don't.

## How it works

Start with single values:

```python
price = 20
guests = 12
tour = "Waterfront"
sales = price * guests
print(tour, sales)
```

This prints `Waterfront 240`. The `=` sign stores the value on the right under the name on the left. `print` shows things on screen.

A **list** holds several values in order, inside square brackets. A **for loop** runs the same lines once for each item. An **if statement** runs lines only when a condition is true.

```python
groups = [4, 7, 12, 3]
total = 0
for size in groups:
    total = total + size
    if size > 10:
        print("Large group:", size)
print(total)
```

The indented lines belong to the loop or the `if`. The indentation is not decoration: Python uses it to know where a block starts and ends.

A **function** is a set of steps with a name, so you can reuse it:

```python
def sales(price, guests):
    return price * guests
print(sales(25, 9))
```

`def` creates the function, and `return` hands the answer back. This prints `225`.

Example: Follow `total` through the loop above using invented group sizes. It starts at 0, then becomes 4, then 11, then 23, then 26. Only the group of 12 is larger than 10, so the program prints `Large group: 12` and, after the loop ends, `26`.

When something goes wrong, Python stops and shows an error with a line number. Read the last line first, because it names the problem. A `NameError` usually means a spelling slip, such as `guest` where you meant `guests`.

To try this at home, install Python from python.org, or open a notebook in Google Colab, which runs in your browser. The lab below runs Python right on this page.

## Watch out for

A number in quotes is text. `"4" + "7"` gives `"47"`, not 11, and Python raises no error to warn you. Use `int("4")` to turn text into a whole number. Also watch the difference between `=`, which stores a value, and `==`, which asks whether two values are equal.

## Questions

Type: short
Q: After price = 20 and guests = 3, what does print(price * guests) show?
A: 60
Choices: 23 ; 203 ; price * guests
Why: Python looks up the value behind each name and then multiplies.

Type: short
Q: Which is a string?
A: "25"
Choices: 25 ; 25.0 ; True
Why: Quotes make it text, even when the characters are digits.

Type: short
Q: What does "4" + "7" give?
A: "47"
Also: 47
Choices: 11 ; An error ; 28
Why: Adding two strings joins them end to end.

Type: short
Q: For groups = [4, 7, 12], how many times does the body of for size in groups run?
A: 3
Also: three ; three times
Choices: 1 ; 12 ; 23
Why: A for loop runs once for each item in the list.

Type: short
Q: Which symbol asks whether two values are equal?
A: ==
Choices: = ; => ; !=
Why: A single = stores a value, while == compares two values.

Type: short
Q: In def sales(price, guests), what does return do?
A: Hands the answer back to the code that called the function
Choices: Prints the answer on screen ; Runs the function again from the top ; Saves the answer to a file
Why: A returned value can be stored or used in further sums, which printing alone does not allow.

Type: explain
Q: Your Monday sales cleanup takes the same ten steps each week. Why might a short program suit it better than doing it by hand in a spreadsheet?
Model: A program repeats the steps identically every week, so you cannot skip or mistype one. It also leaves a written record that someone else can read and check.
Why: Repeatability and a readable record are the main reasons analysts write code.
