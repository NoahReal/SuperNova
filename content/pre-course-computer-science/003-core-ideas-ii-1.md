---
id: core-ideas-ii-1
title: From algorithm to binary search, one guess at a time
unit: core-ideas-ii
visuals: cmap:Algorithm ; Variables and types ; Control flow ; Functions ; Big-O ; Binary search | links
sources: Binary search, Wikipedia => https://en.wikipedia.org/wiki/Binary_search ;; Array (data structure), Wikipedia => https://en.wikipedia.org/wiki/Array_(data_structure) ;; Pseudocode, Wikipedia => https://en.wikipedia.org/wiki/Pseudocode
---

## Why it matters

In this lesson: algorithms, variables and types, control flow, functions, Big-O and binary search.

Ask a friend to pick a number from 1 to 100 and tell you "higher" or "lower" after each guess. If you always guess the middle, you will never need more than seven tries. That party trick is one of the most important algorithms in computing, and it uses every basic idea a beginner needs.

## The basic idea

An **algorithm** is a precise method that always finishes. **Variables** hold the values it works on, and each value's **type** (whole number, text, true or false) limits what the code can do with it.

**Control flow** is the order in which lines run. Normally that is top to bottom. A **conditional** such as `if` skips or chooses lines; a **loop** such as `while` sends you back to run lines again. A **function** packages the whole thing so other code can use it by name and test it separately.

**Big-O** describes how the work grows with the size of the input, written n. Checking every item in a list is O(n): a list ten times longer takes about ten times the work.

**Binary search** does better if the list is **sorted**. Look at the middle item. If it is too small, throw away the lower half; if too big, throw away the upper half. Repeat. Each look halves what is left, so the work grows like the number of times you can halve n. That is O(log n).

## How it works

Example: Find 73 in the sorted numbers 1 to 100.

```python
def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return None

print(binary_search(list(range(1, 101)), 73))
```

The code looks at 50 (too low), 75 (too high), 62, 68, 71, then 73. Six looks instead of up to 100. It prints 72, because positions are counted from 0, so the number 73 sits at index 72.

Now scale it up. A list of 1,000,000 items needs at most 20 looks, since 2 multiplied by itself 20 times is 1,048,576. A billion items need at most 30. Making the list a thousand times longer costs ten more steps.

## Watch out for

Binary search on an unsorted list gives wrong answers without any warning, because "too low, so discard the lower half" only makes sense when items are in order. Watch the loop as well. If you write `low = mid` instead of `low = mid + 1`, the range can stop shrinking and the loop never ends.

## Questions

Type: short
Q: What must be true of a list before you can use binary search on it?
A: It must be sorted
Also: sorted ; in order
Choices: It must contain only numbers ; It must have an even number of items ; It must have no repeated items
Why: Order is what lets you throw away half the list after one look.

Type: short
Q: At most, about how many looks does binary search need in a sorted list of one million items?
A: 20
Also: twenty ; about 20
Choices: 7 ; 1,000 ; 500,000
Why: Halving a million 20 times leaves a single item.

Type: short
Q: Which kind of control flow chooses whether some lines run at all?
A: A conditional
Also: if ; if statement ; conditional
Choices: A loop ; A variable ; An index
Why: An `if` runs its block only when its condition is true.

Type: short
Q: Checking every item in a list, one by one, has what Big-O?
A: O(n)
Also: linear ; linear time
Choices: O(1) ; O(log n) ; O(n²)
Why: Twice as many items means about twice as many checks.

Type: short
Q: Why does searching 1 to 100 for 73 return 72 in the example?
A: Positions are counted from 0
Also: zero-based indexing ; indexes start at 0
Choices: The search stops one step early ; The number 73 is missing from the list ; The function rounds down
Why: The number 1 is at index 0, so each number sits one position below its value.

Type: short
Q: What can go wrong if a search loop sets low = mid instead of low = mid + 1?
A: The loop may never end
Also: infinite loop
Choices: The list becomes unsorted ; The computer runs out of storage ; The target is deleted
Why: When two items are left, mid equals low, so the range stops shrinking.

Type: short
Q: Why wrap binary search in a function?
A: Other code can reuse it and you can test it on its own
Also: reuse and testing
Choices: Functions only work on sorted data ; It turns O(n) work into O(1) ; Loops are not allowed outside functions
Why: One tested version is safer than several slightly different copies.
