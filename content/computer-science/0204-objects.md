---
id: objects
title: Objects, classes and inheritance
unit: programming
visuals: photo:Inheritance | cmap:Objects ; Classes ; Methods ; Inheritance ; Encapsulation
photo_from: pre-course-computer-science/extended-core-4
builds_on: functions
sources: Object-oriented programming, Wikipedia => https://en.wikipedia.org/wiki/Object-oriented_programming ;; Simula, Wikipedia => https://en.wikipedia.org/wiki/Simula ;; Encapsulation (computer programming), Wikipedia => https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)
---

## Why it matters

In this lesson: objects, attributes and methods, classes, encapsulation, inheritance and composition.

Most large programs, from games to banking apps, are organized around objects that bundle data with the actions that use it. Object-oriented programming is how you model real things, like accounts, players and orders, in code.

## The basic idea

An **object** groups related data, its **attributes**, with functions that act on it, its **methods**. A **class** is the blueprint for making objects. A `BankAccount` class might have a balance attribute and `deposit` and `withdraw` methods; each customer's account is a separate object made from that one class.

**Encapsulation** means keeping an object's data behind its methods. The rest of the program asks the account to withdraw money rather than editing the balance directly, so the account can refuse to go below zero.

The idea came from Norway: Ole-Johan Dahl and Kristen Nygaard created the Simula language in the 1960s to simulate things like ships and queues, and Alan Kay's Smalltalk at Xerox PARC in the 1970s spread it further. Python, JavaScript, Java and C# all use it today.

## How it works

**Inheritance** lets a new class build on an existing one. A `SavingsAccount` can inherit everything from `BankAccount` and add an interest method. In Python you write `class SavingsAccount(BankAccount):`.

Example: Maya opens a savings account with $1,000, deposits $250 and earns 2% interest.

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance          # kept behind the methods

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self._balance += amount

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("Not enough money")
        self._balance -= amount

    def balance(self):
        return self._balance

class SavingsAccount(BankAccount):       # inherits everything above
    def add_interest(self, rate):
        self.deposit(round(self._balance * rate, 2))

maya = SavingsAccount("Maya", 1000)
maya.deposit(250)
maya.add_interest(0.02)
print(maya.owner, maya.balance())

try:
    maya.withdraw(5000)
except ValueError as e:
    print("Refused:", e)
```

It prints `Maya 1275.0`: $1,000 + $250 = $1,250, and 2% of $1,250 is $25. Then `Refused: Not enough money`, because the `withdraw` method guards the balance. `SavingsAccount` never defined `deposit` or `withdraw`; it inherited them. The underscore in `_balance` is a Python convention meaning "don't touch this from outside".

Inheritance is powerful but easy to overuse, because deep chains of classes become hard to change. Many programmers prefer **composition**: building objects out of other objects, like a car that *has* an engine rather than a car that *is* a kind of engine.

JavaScript works with objects constantly. Every response from a server arrives as an object with properties, like `user.name` or `order.total`.

## Watch out for

A class is the template; an object is one specific thing made from it. You can make thousands of account objects from one `BankAccount` class, each with its own owner and balance. Changing Maya's balance doesn't touch anyone else's.

## Questions

Type: short
Q: What is a class?
A: A blueprint for making objects
Also: a template
Choices: One specific object ; A type of loop ; A list of numbers
Why: Many objects can be made from one class.

Type: short
Q: In a `BankAccount` object, what is `deposit`?
A: A method
Choices: An attribute ; A class ; A variable type
Why: Methods are the actions; attributes, like the balance, are the data.

Type: short
Q: What does encapsulation mean?
A: Keeping an object's data behind its methods
Also: hiding data behind methods
Choices: Copying an object ; Deleting old objects ; Putting all code in one file
Why: The account can then refuse a withdrawal that would go below zero.

Type: short
Q: What does inheritance let a class do?
A: Build on an existing class and reuse its methods
Also: reuse another class
Choices: Delete its parent class ; Run faster than other classes ; Change its own name
Why: `SavingsAccount` gets `deposit` and `withdraw` from `BankAccount`.

Type: short
Q: In the example, what is Maya's balance after the interest?
A: $1,275
Also: 1275 ; 1275.0
Choices: $1,250 ; $1,020 ; $1,300
Why: $1,000 + $250 = $1,250, plus 2% ($25) = $1,275.

Type: short
Q: A car that has an engine object inside it is an example of what?
A: Composition
Choices: Inheritance ; Recursion ; Encapsulation
Why: Composition builds objects from other objects instead of inheriting from them.

Type: short
Q: Which language, created in Norway in the 1960s, introduced objects and classes?
A: Simula
Choices: Python ; Fortran ; JavaScript
Why: Ole-Johan Dahl and Kristen Nygaard built it to simulate real-world systems.
