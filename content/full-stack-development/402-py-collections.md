---
id: py-collections
title: Lists, dictionaries and comprehensions
unit: python
visuals: cmap:List ; Dictionary ; Comprehension ; Set ; Tuple | links
builds_on: py-basics
sources: Data Structures, Python documentation => https://docs.python.org/3/tutorial/datastructures.html ;; Built-in Types, Python documentation => https://docs.python.org/3/library/stdtypes.html ;; Sorting Techniques, Python documentation => https://docs.python.org/3/howto/sorting.html
---

## Why it matters

In this lesson: lists, dictionaries, sets, comprehensions and sorting.

A backend spends its day reshaping data: rows from a database, JSON from a browser, totals for a report. Python's collections and comprehensions let you do that in a line or two that still reads like English.

## The basic idea

A **list** keeps items in order, like a JavaScript array. A **dictionary**, or `dict`, maps keys to values, much like a plain object. A **set** holds each value once. A **tuple** is a short group that cannot be changed. A **comprehension** builds a new collection from an old one.

## How it works

```python
bookings = [
    {"tour": "Waterfront", "name": "Ava", "guests": 2, "paid": True},
    {"tour": "Ghosts", "name": "Liam", "guests": 4, "paid": False},
    {"tour": "Waterfront", "name": "Mei", "guests": 3, "paid": True},
]
names = [b["name"] for b in bookings if b["paid"]]
total = sum(b["guests"] for b in bookings)
per_tour = {}
for b in bookings:
    per_tour[b["tour"]] = per_tour.get(b["tour"], 0) + b["guests"]
```

Read the comprehension from the middle: for each booking `b`, if it is paid, take the name. It does the work of `filter` and `map` together. Use `{key: value for ...}` to build a dictionary and `{value for ...}` to build a set.

You reach a dictionary value with square brackets, since there is no dot notation. `b["email"]` raises a `KeyError` when the key is missing, while `b.get("email")` returns `None`, or a fallback you give as a second argument.

Sorting takes a **key** function that says what to compare:

```python
biggest = sorted(bookings, key=lambda b: b["guests"], reverse=True)
print([b["name"] for b in biggest])
```

`sorted` returns a new list, and `lambda` is a one-line function.

Example: Follow `per_tour` from empty. Ava adds 2 to Waterfront, Liam adds 4 to Ghosts, and Mei adds 3 to Waterfront. You end with `{"Waterfront": 5, "Ghosts": 4}`, and `total` is 9. The sorted names print as Liam, Mei, Ava.

## Watch out for

Assigning a list to a second name does not copy it. After `backup = bookings`, both names point to the same list, so appending to one changes the other. Use `bookings.copy()` for a new list, and remember that the dictionaries inside are still shared.

`list.sort()` rearranges the list in place and returns `None`. Writing `names = names.sort()` throws your list away. Call `names.sort()` on its own line, or use `sorted(names)`.

## Questions

Type: short
Q: Which collection keeps each value only once?
A: A set
Also: set
Choices: A list ; A tuple ; A string
Why: Adding a value that a set already holds changes nothing.

Type: short
Q: What does [n * 2 for n in [1, 2, 3] if n > 1] give?
A: [4, 6]
Choices: [2, 4, 6] ; [2, 3] ; [4]
Why: The condition drops 1 first, then each remaining number is doubled.

Type: short
Q: booking has no "email" key. Which line gives None without an error?
A: booking.get("email")
Choices: booking["email"] ; booking.email ; booking.find("email")
Why: get returns None or your fallback, while square brackets raise a KeyError.

Type: short
Q: What does names = names.sort() leave in names?
A: None
Choices: The sorted list ; An empty list ; The original list
Why: sort changes the list in place and returns nothing.

Type: short
Q: After b = a, where a is [1, 2], you run b.append(3). What is a?
A: [1, 2, 3]
Choices: [1, 2] ; [3] ; It raises an error
Why: Both names refer to one list, so a change through either is visible through both.

Type: short
Q: What does the key argument of sorted do?
A: Says what value to compare for each item
Choices: Chooses which dictionary key to delete ; Locks the list while sorting ; Picks how many items to keep
Why: sorted calls your function on every item and orders the items by the results.

Type: explain
Q: A report uses booking["phone"] and crashes on older bookings that never stored one. How would you fix it, and when would you still want the crash?
Model: Use booking.get("phone", "not given") when a phone number is optional. Keep square brackets for values that must exist, so that bad data fails loudly instead of slipping through.
Why: Choosing between get and brackets is choosing whether a missing value is normal or a bug.
