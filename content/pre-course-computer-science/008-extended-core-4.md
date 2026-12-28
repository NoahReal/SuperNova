---
id: extended-core-4
title: From a class in your code to a page in the browser
unit: extended-core
visuals: photo:Inheritance | links
builds_on: extended-core-3
sources: Inheritance (object-oriented programming), Wikipedia => https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming) ;; JSON, Wikipedia => https://en.wikipedia.org/wiki/JSON ;; HTML, Wikipedia => https://en.wikipedia.org/wiki/HTML ;; CSS, Wikipedia => https://en.wikipedia.org/wiki/CSS
---

## Why it matters

In this lesson: scope, objects, classes, inheritance, APIs, JSON, HTML and CSS.

Open your banking app and a balance appears. Behind that one number, an object on a server holds your account, an API sends it out as JSON, and a screen turns it into something you can read. Each word in this lesson names one link in that chain.

## The basic idea

**Scope** is the part of a program where a variable can be used. A variable made inside a function normally exists only there, so two functions can both use the name `total` without interfering.

**Object-oriented programming** groups data with the code that works on it. A **class** is the blueprint and an **object** is one thing built from it. **Inheritance** lets a new class start from an existing one, keeping what it needs and adding more.

An **API** (application programming interface) is a defined way for one program to ask another for something. Web APIs often answer in **JSON**, a plain-text format of names and values. It came from JavaScript, and Douglas Crockford specified it in the early 2000s, but almost every language can read it.

In the browser, **HTML** gives a page its structure: headings, paragraphs, links. Tim Berners-Lee first described it in 1991. **CSS** controls how that structure looks: colours, fonts, spacing.

## How it works

Example: Model a savings account and send it out as JSON.

```python
import json

class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

class SavingsAccount(Account):
    def add_interest(self, rate):
        self.balance += self.balance * rate

mine = SavingsAccount("Priya")
mine.deposit(200)
mine.add_interest(0.05)
print(json.dumps({"owner": mine.owner, "balance": mine.balance}))
```

It prints `{"owner": "Priya", "balance": 210.0}`. `SavingsAccount` never defines `deposit`. It inherits that from `Account` and adds only `add_interest`. Five percent of 200 is 10, so the balance is 210.

A web page could ask an API for that text, read the two values, and place them in HTML such as `<p class="balance">$210.00</p>`. A CSS rule such as `.balance { font-size: 2rem; color: green; }` then makes it large and green. Change the CSS and the page looks different, while the data and the structure stay the same.

(Real banks avoid ordinary decimals like `210.0` for money, because tiny rounding errors add up. They count cents as whole numbers or use a special decimal type.)

## Watch out for

Don't reach for inheritance whenever two classes look alike. Use it when "is a" is true: a savings account is an account. A customer is not an account; a customer has one, so store the account inside the customer object instead. Also, HTML and CSS are languages for describing pages, not for writing step-by-step logic. That part is JavaScript's job.

## Questions

Type: short
Q: What is the relationship between a class and an object?
A: A class is the blueprint and an object is one thing built from it
Also: an object is an instance of a class
Choices: An object is the blueprint and a class is built from it ; They are two names for the same thing ; A class can have only one object
Why: From one Account class you can build thousands of separate accounts.

Type: short
Q: SavingsAccount never defines deposit, so why does mine.deposit(200) work?
A: It inherits deposit from Account
Also: inheritance
Choices: Python guesses what deposit means ; JSON supplies the method ; deposit is built into every object
Why: A subclass gets its parent's methods and can add its own.

Type: short
Q: What is the balance after depositing 200 and adding 5 percent interest?
A: 210
Also: 210.0 ; $210
Choices: 205 ; 200.05 ; 250
Why: Five percent of 200 is 10, added to the original 200.

Type: short
Q: A variable is created inside a function. Where can you normally use it?
A: Only inside that function
Also: inside the function ; local scope
Choices: Anywhere in the program ; Only in the HTML ; In any function with a matching name
Why: That is its scope, which keeps functions from interfering with one another.

Type: short
Q: Which language would you change to make a heading blue?
A: CSS
Also: cascading style sheets
Choices: HTML ; JSON ; SQL
Why: CSS controls appearance, while HTML says that the text is a heading.

Type: short
Q: Who specified the JSON format in the early 2000s?
A: Douglas Crockford
Also: Crockford
Choices: Tim Berners-Lee ; Linus Torvalds ; Grace Hopper
Why: JSON borrows its look from JavaScript but works with nearly any language.

Type: short
Q: A customer has an account. How should your code show that?
A: Store the account inside the customer object
Also: composition ; the customer holds an account
Choices: Make Customer inherit from Account ; Make Account inherit from Customer ; Merge both into one variable
Why: Inheritance means "is a," and a customer is not a kind of account.

Type: explain
Q: Why do web pages keep HTML and CSS separate?
Model: HTML says what each part of the page is, such as a heading or a paragraph, and CSS says how it should look. Keeping them apart means one style file can control hundreds of pages, and a redesign does not require touching the content.
Why: Separating jobs lets you change one without breaking the other.
