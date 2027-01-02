---
id: py-classes
title: Classes, dataclasses and type hints
unit: python
visuals: cmap:Class ; Object ; Method ; Dataclass ; Type hint | links
builds_on: py-errors
sources: Classes, Python documentation => https://docs.python.org/3/tutorial/classes.html ;; dataclasses, Python documentation => https://docs.python.org/3/library/dataclasses.html ;; typing, Python documentation => https://docs.python.org/3/library/typing.html
---

## Why it matters

In this lesson: classes, methods, dataclasses and type hints.

A booking passed around as a loose dictionary is easy to get wrong: one misspelled key and a guest is charged nothing. Giving your data a named shape helps you, your editor and the tools you will use next, which read those shapes to check requests for you.

## The basic idea

A **class** describes a kind of thing, and each **object** made from it holds its own values. A **method** is a function that belongs to the class. A **dataclass** is a class whose routine code Python writes for you. **Type hints** label what each value should be.

## How it works

```python
from dataclasses import dataclass, field
@dataclass
class Tour:
    title: str
    price_cents: int
    capacity: int = 12
    guests: list[str] = field(default_factory=list)
    def spots_left(self) -> int:
        return self.capacity - len(self.guests)
    def book(self, name: str) -> None:
        if self.spots_left() == 0:
            raise ValueError("Tour is full")
        self.guests.append(name)
```

`@dataclass` is a **decorator**, a line that changes what is defined under it. It reads the annotated names and writes the set-up method, a readable printout and an equality test.

Every method takes `self` first. That is the object the method was called on, like `this` in JavaScript, except that you write it out.

In `price_cents: int`, the part after the colon is the hint, and `-> int` says what comes back. `default_factory=list` gives every tour its own empty guest list.

Using it looks like this:

```python
walk = Tour("Waterfront", 2500, capacity=2)
walk.book("Ava")
print(walk.spots_left())
print(walk)
```

There is no `new` keyword. Calling the class makes the object.

Example: The first `print` shows `1`, since a capacity of 2 minus one guest leaves one. The second shows `Tour(title='Waterfront', price_cents=2500, capacity=2, guests=['Ava'])`. Book Liam and the tour is full, so a third booking raises `ValueError`.

## Watch out for

Python does not enforce type hints when the program runs. `Tour("Ghosts", "free")` is accepted, and the mistake surfaces later, far from its cause. Run a type checker such as mypy or Pyright, or use the one built into your editor. For data arriving from outside, check it while the program runs, which is the job of Pydantic two lessons from now.

Use a plain dictionary for loose, short-lived data, and a dataclass once several functions rely on the same fields.

## Questions

Type: short
Q: What is self inside a method?
A: The object the method was called on
Choices: The class file ; The program as a whole ; The previous return value
Why: self lets one method body work with whichever object called it.

Type: short
Q: What does @dataclass save you from writing?
A: The set-up method, the printout and the equality test
Choices: The field names ; The type hints ; Your own methods
Why: It builds that routine code from the annotated fields you list.

Type: short
Q: Why write field(default_factory=list) for the guest list?
A: So each tour gets its own new list
Choices: So the list cannot be changed ; So the list is sorted ; So tours share one guest list
Why: The factory is called once for every new object, and a dataclass refuses a bare [] default.

Type: short
Q: What happens when you run Tour("Ghosts", "free") with the class above?
A: The object is created with the text as its price
Also: it is accepted ; it runs
Choices: Python raises a TypeError at once ; The price becomes 0 ; The hint converts it to a number
Why: Hints are information for people and tools, and Python does not check them while running.

Type: short
Q: A Tour has capacity 2 and one guest. What does spots_left() return?
A: 1
Choices: 2 ; 0 ; 3
Why: It subtracts the number of guests from the capacity.

Type: short
Q: How do you create a Tour object?
A: Tour("Waterfront", 2500)
Choices: new Tour("Waterfront", 2500) ; Tour.new("Waterfront", 2500) ; class Tour("Waterfront", 2500)
Why: Calling the class by name builds the object.

Type: explain
Q: Your editor shows no errors, yet a price arrives from a web form as text and the total is wrong. Why did the type hint not stop it?
Model: Hints are only checked by tools reading the code, and those cannot see what a browser will send. Data from outside has to be validated while the program runs.
Why: Static checking covers your own code, while runtime validation covers what other people send.
