---
id: tier-3-pre-exam-readines-1
title: Floating point, off-by-one errors and sorting trade-offs
unit: tier-3-pre-exam-readines
visuals: photo:Floating-point arithmetic | links
photo_from: pre-course-computer-science/tier-3-pre-exam-readines-1
sources: Floating-point arithmetic, Wikipedia => https://en.wikipedia.org/wiki/Floating-point_arithmetic ;; Floating-Point Arithmetic: Issues and Limitations, Python documentation => https://docs.python.org/3/tutorial/floatingpoint.html ;; Patriot Missile Defense: Software Problem Led to System Failure at Dhahran, US GAO => https://www.gao.gov/products/imtec-92-26 ;; Off-by-one error, Wikipedia => https://en.wikipedia.org/wiki/Off-by-one_error
---

## Why it matters

In this lesson: binary search, sorting trade-offs, floating-point numbers and off-by-one errors.

Some bugs are so common they have names, and these are the classics. They show up in exam questions and job interviews because nearly every programmer has written them at least once, and in rare cases they have cost lives.

## The basic idea

Computers store most decimals as **floating-point** numbers: binary fractions with a fixed number of digits, set by the IEEE 754 standard of 1985. Just as 1/3 can't be written exactly in decimal (0.333...), many simple decimals such as 0.1 can't be written exactly in binary. The computer stores the nearest value it can, so tiny errors creep in and can add up.

An **off-by-one error** is a loop or index that goes one step too far or stops one step short. Counting from 0, using `<` where you meant `<=`, and fence-post problems are the usual causes. Ten metres of fence with a post every metre needs 11 posts, not 10.

**Binary search** is famous for both. Its boundaries, `low`, `high` and whether the loop runs while `low <= high` or `low < high`, must agree exactly, or it misses the first or last item or loops forever.

**Sorting** involves trade-offs rather than one best answer. Quicksort is usually fastest in practice but has an O(n²) worst case and isn't stable. Merge sort is always O(n log n) and stable but uses extra memory. Insertion sort is O(n²) but very quick on short or nearly sorted lists, which is why real libraries combine methods.

## How it works

Example: Add 0.1 and 0.2.

```python
import math
from decimal import Decimal

print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.10") + Decimal("0.20"))
```

It prints `0.30000000000000004`, then `False True`, then `0.30`. JavaScript gives the same `0.30000000000000004`, because both use IEEE 754 doubles. Comparing floats with `==` fails; checking whether they are close enough works. For money, `Decimal` stores exact decimal digits.

Small errors can grow. On February 25, 1991, during the Gulf War, a US Patriot missile battery at Dhahran, Saudi Arabia, failed to intercept an incoming Scud missile, which hit a barracks and killed 28 American soldiers. The system counted time in tenths of a second, and 0.1 stored in its 24-bit register was slightly too small. After about 100 hours of running, the error had grown to about 0.34 seconds. A Scud travels well over a kilometre per second, so the system looked in the wrong place and lost track of it. The US Government Accountability Office traced the failure to this software problem.

## Watch out for

Never test floating-point values with `==`, and never store money in floats. Use a tolerance such as `math.isclose`, or whole cents as integers, or a decimal type.

## Questions

Type: short
Q: What does Python print for 0.1 + 0.2?
A: 0.30000000000000004
Also: 0.30000000000000004
Choices: 0.3 ; 0.30 ; 0.2999999
Why: Neither 0.1 nor 0.2 can be stored exactly in binary.

Type: short
Q: Which standard defines how most computers store floating-point numbers?
A: IEEE 754
Also: IEEE 754-1985
Choices: ASCII ; TCP/IP ; ISO 8601
Why: Python and JavaScript both use IEEE 754 doubles.

Type: short
Q: A 10-metre fence has a post every metre, including both ends. How many posts does it need?
A: 11
Also: eleven
Choices: 9 ; 10 ; 20
Why: This fence-post problem is the classic off-by-one trap.

Type: short
Q: Which sort is always O(n log n) and stable but needs extra memory?
A: Merge sort
Also: mergesort
Choices: Quicksort ; Insertion sort ; Bubble sort
Why: Quicksort is usually faster but has a bad worst case and isn't stable.

Type: short
Q: How should you check whether two floats are equal?
A: Check whether they are close within a tolerance
Also: math.isclose ; use a tolerance
Choices: Use == ; Convert both to strings ; Round both to whole numbers
Why: Tiny rounding errors make == fail on values that should match.

Type: short
Q: How many soldiers were killed when the Patriot battery at Dhahran failed in 1991?
A: 28
Also: twenty-eight
Choices: 2 ; 280 ; 2,800
Why: The Scud struck a US Army barracks.

Type: explain
Q: Why did the Patriot system's timing error get worse the longer the battery ran?
Model: The system added up time in steps of 0.1 second, and its stored value of 0.1 was slightly too small. Each tick added the same tiny error, so after about 100 hours it had grown to about a third of a second, enough to misjudge where a fast missile would be.
Why: A tiny repeated rounding error grows with every repetition.
