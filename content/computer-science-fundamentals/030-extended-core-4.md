---
id: extended-core-4
title: Scope, objects, classes and the formats of the web
unit: extended-core
visuals: photo:Inheritance | links
builds_on: extended-core-3
photo_from: pre-course-computer-science/extended-core-4
sources: Class (computer programming), Wikipedia => https://en.wikipedia.org/wiki/Class_(computer_programming) ;; Classes, Python documentation => https://docs.python.org/3/tutorial/classes.html ;; JSON, Wikipedia => https://en.wikipedia.org/wiki/JSON ;; CSS, Wikipedia => https://en.wikipedia.org/wiki/CSS
---

## Why it matters

In this lesson: scope, objects, classes, inheritance, APIs, JSON, HTML and CSS.

Once programs grow past a few dozen lines, the hard part is keeping things organized: which variable belongs where, and how to model real things like customers or bookings. Classes and scope handle that inside a program, and JSON, HTML and CSS are how programs share data and pages with the rest of the world.

## The basic idea

**Scope** is where a variable can be seen. A variable created inside a function is **local**: it exists only while that function runs, and code outside can't touch it. A variable created at the top level of a file is **global**. Keeping variables local prevents one part of a program from accidentally changing another's data. In Python, a name is looked up in the local scope first, then enclosing functions, then the global scope, then Python's built-ins.

An **object** bundles data (its **attributes**) with the actions that work on that data (its **methods**). A **class** is the blueprint, and each object made from it is an **instance**. One class `Tour` can produce any number of tour objects, each with its own name and length. **Inheritance** lets a new class start from an existing one and change or add only what's different.

Programs talk to each other through **APIs**, and the usual format for the data they exchange is **JSON** (JavaScript Object Notation), popularized by Douglas Crockford in the early 2000s and standardized in 2013. JSON is plain text built from objects in curly braces, lists in square brackets, strings, numbers, `true`, `false` and `null`.

A web page uses two more formats. **HTML** gives the page its structure: headings, paragraphs, links, images. **CSS** (Cascading Style Sheets), first proposed by Håkon Wium Lie in 1994, controls how it looks: colours, fonts, spacing and layout.

## How it works

Example: Model walking tours as objects, give one kind of tour its own twist through inheritance, then turn them into JSON for an API.

```python
import json

class Tour:
    def __init__(self, name, minutes):
        self.name = name
        self.minutes = minutes

    def describe(self):
        return f"{self.name}: {self.minutes} min"

class GhostTour(Tour):                  # inherits from Tour
    def describe(self):
        return super().describe() + " (after dark)"

tours = [Tour("Harbour walk", 60), GhostTour("Old town ghosts", 90)]
for t in tours:
    print(t.describe())
print(json.dumps([vars(t) for t in tours]))
```

It prints `Harbour walk: 60 min`, then `Old town ghosts: 90 min (after dark)`. `GhostTour` reused everything from `Tour` and changed only `describe`, calling the parent's version with `super()`. The loop treats both the same way, yet each runs its own method. The last line prints the data as JSON, `[{"name": "Harbour walk", "minutes": 60}, ...]`, ready to send to a website or app.

## Watch out for

Inheritance is easy to overuse. Deep chains of classes, each inheriting from the last, become hard to follow and fragile to change. Many programmers prefer **composition**, building an object out of other objects, and save inheritance for genuine "is a kind of" relationships, like a ghost tour being a kind of tour.

## Questions

Type: short
Q: What happens to a variable created inside a function once the function finishes?
A: It disappears, because it is local to that function
Also: it goes out of scope ; it's gone
Choices: It becomes global ; It is saved to disk ; It is copied into every other function
Why: Local scope keeps one function's data from leaking into others.

Type: short
Q: What is the relationship between a class and an object?
A: A class is the blueprint and an object is an instance made from it
Also: object is an instance of a class
Choices: They are the same thing ; An object is the blueprint for a class ; A class is a kind of variable scope
Why: One class can create any number of objects.

Type: short
Q: In the example, what does GhostTour change from Tour?
A: Only the describe method
Also: describe ; the describe method
Choices: The name attribute ; Everything ; Nothing at all
Why: Inheritance lets it reuse the rest and add " (after dark)".

Type: short
Q: What does super() let a method do?
A: Call the parent class's version of the method
Also: use the parent's method
Choices: Delete the parent class ; Make a variable global ; Convert an object to JSON
Why: GhostTour builds on Tour's description instead of rewriting it.

Type: short
Q: Which of these is valid in JSON?
A: true
Also: null ; false
Choices: True ; undefined ; None
Why: JSON uses lower-case true, false and null; True and None are Python, and undefined is JavaScript.

Type: short
Q: Which web language controls colours, fonts and layout?
A: CSS
Also: Cascading Style Sheets
Choices: HTML ; JSON ; SQL
Why: HTML gives the structure; CSS gives the look.

Type: explain
Q: Why do programmers usually keep variables local to functions instead of making everything global?
Model: A local variable can only be changed by code inside its own function, so bugs stay contained and functions can be understood and tested on their own. With global variables, any part of the program can change the value, which makes it hard to tell what caused a problem.
Why: Narrow scope means fewer places a value can go wrong.
