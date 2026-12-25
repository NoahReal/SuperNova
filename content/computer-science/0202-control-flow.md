---
id: control-flow
title: Decisions and loops
unit: programming
visuals: cmap:If statements ; Conditions ; For loops ; While loops ; Infinite loops
builds_on: variables-types
sources: Zune 30, Wikipedia => https://en.wikipedia.org/wiki/Zune_30 ;; Infinite loop, Wikipedia => https://en.wikipedia.org/wiki/Infinite_loop ;; Fizz buzz, Wikipedia => https://en.wikipedia.org/wiki/Fizz_buzz
---

## Why it matters

In this lesson: if statements, comparisons and logic, for loops, while loops, infinite loops and off-by-one errors.

Programs become useful when they can make decisions and repeat work. Two structures, if statements and loops, appear in almost every program ever written. Get one detail wrong and a device can freeze on a particular day of the year.

## The basic idea

An **if statement** runs code only when a condition is true: if age is 18 or more, allow entry; else, refuse. Conditions use comparisons (`<`, `>`, `<=`, `>=`, `==`, `!=`) and can be combined with `and`, `or` and `not`. With `elif` (Python) or `else if` (JavaScript) you can check several conditions in turn, and only the first true one runs.

A **loop** repeats code. A **for loop** goes through each item in a collection or a range of numbers. A **while loop** repeats as long as a condition stays true.

## How it works

Loops and conditions combine to solve real problems. FizzBuzz is a famous interview test: count up, but print Fizz for multiples of 3, Buzz for multiples of 5 and FizzBuzz for multiples of both. The `%` operator gives the remainder, so `n % 3 == 0` means "divisible by 3".

```python
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
```

It prints `1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz`. The order matters: put the check for 3 first and 15 would print Fizz, because only the first true branch runs.

A while loop whose condition never becomes false runs forever, an **infinite loop**, freezing the program. Every loop needs a way to end: a counter that changes, or data that runs out.

Example: At about midnight on December 31, 2008, Microsoft Zune 30 music players everywhere froze at once. Their clock code counted days since January 1, 1980, and worked out the year with a while loop. In a leap year it only moved on when more than 366 days were left. On the 366th day of 2008, exactly 366 were left, so nothing changed and the loop repeated forever. Here is the same logic in Python, with a safety limit added:

```python
def is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def year_from_days(days, year=1980):
    steps = 0
    while days > 365:
        steps += 1
        if steps > 1000:
            return "stuck in an infinite loop"
        if is_leap(year):
            if days > 366:
                days -= 366
                year += 1
        else:
            days -= 365
            year += 1
    return year

print(year_from_days(10_592))  # December 30, 2008
print(year_from_days(10_593))  # December 31, 2008
```

It prints `2008`, then `stuck in an infinite loop`. The players recovered on their own the next day, once the day count changed.

## Watch out for

Off-by-one errors are among the most common bugs. In Python, `range(1, 10)` stops at 9, not 10, which is why FizzBuzz above uses `range(1, 16)` to reach 15.

## Questions

Type: short
Q: What does an if statement do?
A: Runs code only when a condition is true
Also: makes a decision
Choices: Repeats code forever ; Stores a value ; Defines a function
Why: If the condition is false, the code is skipped or the else branch runs.

Type: short
Q: In Python, what does `7 % 3` give?
A: 1
Choices: 2 ; 21 ; 2.33
Why: `%` gives the remainder: 7 ÷ 3 is 2 remainder 1.

Type: short
Q: What does `range(1, 10)` produce in Python?
A: The numbers 1 to 9
Also: 1 to 9
Choices: The numbers 1 to 10 ; The numbers 0 to 10 ; Ten copies of 1
Why: The end of a range is not included.

Type: short
Q: What does FizzBuzz print for 30?
A: FizzBuzz
Choices: Fizz ; Buzz ; 30
Why: 30 is divisible by both 3 and 5.

Type: short
Q: Why must the FizzBuzz check for 15 come first?
A: Only the first true branch runs
Also: otherwise 15 prints Fizz
Choices: Python reads code from the bottom ; 15 is the biggest number ; The % operator only works once
Why: With the 3 check first, 15 would stop there and print Fizz.

Type: short
Q: What is an infinite loop?
A: A loop whose condition never becomes false
Also: a loop that never ends
Choices: A loop over a very long list ; A loop that runs once ; A loop inside a function
Why: Without a change that can end it, the loop runs forever.

Type: short
Q: Why did Zune 30 players freeze on December 31, 2008?
A: A while loop never ended on the 366th day of a leap year
Also: an infinite loop ; leap year bug
Choices: Their batteries were recalled ; A virus spread through music files ; Their servers were shut down
Why: With exactly 366 days left, the loop changed nothing and repeated forever.
