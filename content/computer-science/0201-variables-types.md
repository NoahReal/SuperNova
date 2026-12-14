---
id: variables-types
title: Variables, types and strings
unit: programming
visuals: photo:String | cmap:Variables ; Data types ; Strings ; Integers and floats ; Booleans
photo_from: pre-course-computer-science/extended-core-3
builds_on: memory
---

## Why it matters

Every program, in any language, stores values and works with them. Variables and types are the nouns of programming, and getting them right avoids a huge share of beginner bugs.

## The basic idea

A variable is a name that refers to a value, like price = 20 in Python or let price = 20 in JavaScript. The value can change as the program runs.

Values have types. Integers are whole numbers; floats are numbers with decimal points; strings are text in quotes, like 'hello'; booleans are True or False. Lists or arrays hold several values in order.

## How it works

Types decide what operations make sense. 2 + 3 is 5, but '2' + '3' joins the strings into '23'. JavaScript will even turn '2' * 3 into 6, quietly converting types, which can hide bugs; Python raises an error for '2' + 3 instead.

Strings have their own tools: finding length, slicing out parts, changing case, splitting on spaces. In Python, 'Charlottetown'[0:5] gives 'Charl', and len('hello') gives 5.

## A closer look

Floats cannot store most decimals exactly, because they are stored in binary. In both Python and JavaScript, 0.1 + 0.2 gives 0.30000000000000004. That is why money should be stored as whole cents, or with a decimal type, never as floats; small errors add up across millions of transactions.

## Watch out for

In Python, = assigns a value and == compares two values; mixing them up is a classic error.
## Questions

Type: short
Q: In Python, what does '4' + '5' produce?
A: '45', the two strings joined together.
Also: '45' ; 45 ; "45"
Why: Strings are joined, not added.

Type: recall
Q: Why should money not be stored as floats?
A: Floats cannot represent most decimals exactly, so small rounding errors creep in; whole cents or a decimal type are exact.
Why: 0.1 + 0.2 is not exactly 0.3.

Type: recall
Q: Name four basic data types.
A: Integers, floats, strings and booleans.
Why: Lists or arrays hold collections.

Type: recall
Q: What is the difference between = and == in Python?
A: = assigns a value to a variable; == checks whether two values are equal.
Why: A classic beginner mix-up.

Type: explain
Q: In two to four sentences of your own, explain variables, types and strings, with one specific example.
Model: A variable is a name that refers to a value, like price = 20 in Python or let price = 20 in JavaScript. The value can change as the program runs.
