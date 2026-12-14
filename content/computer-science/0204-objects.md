---
id: objects
title: Objects, classes and inheritance
unit: programming
visuals: photo:Inheritance | cmap:Objects ; Classes ; Methods ; Inheritance ; Encapsulation
photo_from: pre-course-computer-science/extended-core-4
builds_on: functions
---

## Why it matters

Most large programs, from games to banking apps, are organised around objects that bundle data with the actions that use it. Object-oriented programming is how you model the real world in code.

## The basic idea

An object groups related data, its attributes, with functions that act on it, its methods. A class is the blueprint for making objects. A BankAccount class might have a balance attribute and deposit and withdraw methods; each customer's account is an object made from it.

Encapsulation means keeping an object's data behind its methods, so the rest of the program cannot, for example, set a balance to a negative number directly.

## How it works

Inheritance lets a new class build on an existing one. A SavingsAccount can inherit everything from BankAccount and add an interest method. In Python: class SavingsAccount(BankAccount):.

Inheritance is powerful but easy to overuse; deep chains of classes become hard to change. Many programmers prefer composition: building objects out of other objects, a car that has an engine rather than a car that is a kind of engine.

## A closer look

JavaScript works with objects constantly: every web page element, every response from a server arrives as an object with properties, like user.name or order.total. React components, used to build interfaces at companies from Meta to Airbnb, are a way of packaging what a piece of screen looks like with the data it shows.

## Watch out for

A class is the template; an object is one specific thing made from it. You can make many objects from one class.
## Questions

Type: recall
Q: What is the difference between a class and an object?
A: A class is the blueprint; an object is one specific instance made from it.
Why: Many objects from one class.

Type: recall
Q: What is inheritance?
A: A new class building on an existing one, getting its attributes and methods and adding or changing some.
Why: SavingsAccount from BankAccount.

Type: recall
Q: What does encapsulation protect against?
A: Other parts of the program changing an object's data directly, bypassing rules in its methods.
Why: For example a negative balance.

Type: recall
Q: What is composition, as an alternative to inheritance?
A: Building objects out of other objects (has-a) rather than as kinds of other objects (is-a).
Why: A car has an engine.

Type: explain
Q: In two to four sentences of your own, explain objects, classes and inheritance, with one specific example.
Model: An object groups related data, its attributes, with functions that act on it, its methods. A class is the blueprint for making objects. A BankAccount class might have a balance attribute and deposit and withdraw methods; each customer's account is an object made from it.
