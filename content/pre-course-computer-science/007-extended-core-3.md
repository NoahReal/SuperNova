---
id: extended-core-3
title: Working with text, lists and true-or-false answers
unit: extended-core
visuals: photo:String | links
builds_on: extended-core-2
sources: Array (data structure), Wikipedia => https://en.wikipedia.org/wiki/Array_(data_structure) ;; String (computer science), Wikipedia => https://en.wikipedia.org/wiki/String_(computer_science) ;; Boolean data type, Wikipedia => https://en.wikipedia.org/wiki/Boolean_data_type
---

## Why it matters

In this lesson: strings, Booleans, arrays, indexes, loops, conditionals, functions and return values.

Look closely at most beginner exercises and they are the same exercise: walk through a list, compare things, and hand back an answer. Learn that pattern well and you can find the cheapest flight, the longest word or the hottest day with only small changes.

## The basic idea

A **string** is a sequence of characters, such as `"Halifax"`. A **Boolean** is `True` or `False`, and it is what you get from a comparison: `25 > 18` is `True`. An **array**, called a list in Python, holds many items in order under one name.

You reach an item by its **index**, its position. In Python, Java, C and JavaScript the first index is 0, so a list of five items has indexes 0 to 4. A few languages, including MATLAB and R, start at 1.

A **for loop** suits a known set of items: do this once per item. A **while loop** suits an unknown number of repeats: keep going as long as a condition holds. An `if` runs its block when a condition is true, and its `else` runs when the condition is false.

A function's **parameters** are the names in its definition; **arguments** are the actual values you pass in. `return` sends a value back to whoever called the function, and ends the function at once.

## How it works

Example: Find the hottest day in a week of temperatures, in degrees Celsius.

```python
def hottest_day(temps):
    best = 0
    for i in range(1, len(temps)):
        if temps[i] > temps[best]:
            best = i
    return best

week = [12, 18, 25, 21, 25]
day = hottest_day(week)
print(day, week[day])
```

It prints `2 25`. Trace it. `best` starts at index 0, which is 12 degrees. At index 1, 18 beats 12, so `best` becomes 1. At index 2, 25 beats 18, so `best` becomes 2. At index 3, 21 does not beat 25. At index 4, 25 is not greater than 25, so nothing changes.

Notice two choices. The function returns the index, not the temperature, because from the index you can get both. And `>` keeps the first of two tied days, while `>=` would keep the last. `temps` is the parameter and `week` is the argument.

## Watch out for

Printing and returning are different. A function that prints its answer shows it to a person and gives the program nothing: in Python, `day = f()` would store `None`. Return the value and let the caller decide whether to print it.

An empty list is the classic edge case. `hottest_day([])` returns 0, but an empty list has no index 0, so the next line fails. Decide what should happen before it does.

## Questions

Type: short
Q: In Python, what is the index of the last item in a list of five?
A: 4
Also: four ; index 4
Choices: 5 ; 0 ; 6
Why: Counting starts at 0, so five items occupy indexes 0 to 4.

Type: short
Q: What type of value does 25 > 18 produce?
A: A Boolean
Also: Boolean ; True ; bool
Choices: A string ; An integer ; An array
Why: A comparison is either true or false.

Type: short
Q: What does hottest_day return for the list 12, 18, 25, 21, 25?
A: 2
Also: index 2 ; two
Choices: 4 ; 25 ; 3
Why: It returns the position of the first 25, which is index 2.

Type: short
Q: How would you make the function return the last of two tied hottest days?
A: Change > to >=
Also: use >= ; use greater than or equal to
Choices: Change return to print ; Start best at 1 ; Swap the for loop for a while loop
Why: With >=, an equal later value replaces the earlier one.

Type: short
Q: In hottest_day(week), what is week?
A: An argument
Also: argument ; the argument
Choices: A parameter ; A return value ; An index
Why: Arguments are the values passed in, while the parameter temps is the name inside the function.

Type: short
Q: Which loop fits best when you don't know how many repeats you need?
A: A while loop
Also: while
Choices: A for loop ; An else branch ; A return statement
Why: A while loop continues as long as its condition stays true.

Type: short
Q: A Python function prints its answer but has no return. What does the caller receive?
A: None
Also: nothing
Choices: The printed text ; The number 0 ; The last variable used
Why: Printing shows a value on screen but does not hand it back to the program.

Type: explain
Q: Why is it more useful for hottest_day to return the index instead of the temperature?
Model: From the index you can look up the temperature with week[day], and you also know which day it was. If the function returned only 25, you would have to search the list again to find the day, and a tie would leave you unsure which day it meant.
Why: Return the piece of information that lets the caller work out the rest.
