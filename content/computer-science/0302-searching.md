---
id: searching
title: Searching and binary search
unit: algorithms
visuals: photo:Binary search | cmap:Linear search ; Binary search ; Sorted data ; Halving ; Logarithms
photo_from: computer-science-fundamentals/algorithms-data-structur-1
builds_on: sorting
sources: Binary search, Wikipedia => https://en.wikipedia.org/wiki/Binary_search ;; Linear search, Wikipedia => https://en.wikipedia.org/wiki/Linear_search ;; git-bisect Documentation, git-scm.com => https://git-scm.com/docs/git-bisect
---

## Why it matters

In this lesson: linear search, binary search, logarithmic growth, indexes and git bisect.

Finding things fast is one of the most common jobs in computing. Binary search shows how sorted data turns a search through a billion items into about thirty steps.

## The basic idea

**Linear search** checks each item in turn until it finds the target. On average it looks at half the list. For a billion items that could mean hundreds of millions of checks.

**Binary search** works only on **sorted** data. Look at the middle item. If the target is smaller, throw away the upper half; if it's larger, throw away the lower half. Repeat on what's left. Every step halves the remaining items.

Because of that halving, binary search needs only about log₂ n steps: 10 for a thousand items, 20 for a million, about 30 for a billion. That's the power of **logarithmic growth**: multiply the data by a thousand and you add only about 10 steps.

## How it works

You already use binary search. Looking up a word in a paper dictionary, you open near the middle and jump forward or back, never reading page by page.

Example: Search a billion sorted even numbers in Python.

```python
def binary_search(items, target):
    low, high, steps = 0, len(items) - 1, 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if items[mid] == target:
            return mid, steps
        if items[mid] < target:
            low = mid + 1      # discard the lower half
        else:
            high = mid - 1     # discard the upper half
    return None, steps

evens = range(0, 2_000_000_000, 2)          # a billion sorted numbers
print(binary_search(evens, 1_234_567_890))
print(binary_search(evens, 7))              # odd, so not there
```

It prints `(617283945, 29)`: found at position 617,283,945 in 29 steps. Then `(None, 30)`: it proves 7 isn't there in 30 steps, because 2 to the power 30 is just over a billion. Linear search would check all billion.

The catch is keeping data sorted, which costs effort when items are added. Databases solve this with **indexes**, sorted structures kept up to date so lookups stay fast.

Programmers also binary-search their own history. `git bisect` checks out the commit halfway between a known good version and a broken one; you test it and say "good" or "bad", and it halves the suspects again. Among 1,000 commits, about 10 tests find the one that broke things.

Binary search is famously easy to get subtly wrong. In 2006, Joshua Bloch at Google reported that Java's built-in binary search had contained a bug for years: on arrays with over a billion items, `low + high` could overflow and go negative. Python's integers never overflow, so the code above is safe.

## Watch out for

Binary search on unsorted data gives wrong answers, not just slow ones. It may report that an item is missing when it's right there.

## Questions

Type: short
Q: How does linear search work?
A: It checks each item in turn
Also: one by one
Choices: It jumps to the middle ; It sorts the list first ; It guesses at random
Why: Simple and works on any list, but slow for big ones.

Type: short
Q: What must be true of the data for binary search to work?
A: It must be sorted
Also: sorted
Choices: It must be short ; It must be numbers only ; It must have no duplicates
Why: Discarding half only makes sense if the order tells you which half.

Type: short
Q: About how many steps does binary search need for a million items?
A: About 20
Also: 20
Choices: About 1,000 ; About 500,000 ; About 2
Why: 2 to the power 20 is about a million.

Type: short
Q: About how many steps does binary search need for a billion items?
A: About 30
Also: 30
Choices: About 1,000 ; About 1 million ; About 10
Why: 2 to the power 30 is just over a billion.

Type: short
Q: What does `git bisect` do?
A: Binary-searches the commit history to find the change that broke something
Also: finds the bad commit
Choices: Deletes old commits ; Splits a repo in two ; Merges two branches
Why: Each test halves the list of suspect commits.

Type: short
Q: What goes wrong if you run binary search on unsorted data?
A: It can give wrong answers
Also: wrong results
Choices: It just runs slower ; It sorts the data first ; It always crashes
Why: It may discard the half that holds the item.

Type: explain
Q: Why does making a list 1,000 times bigger add only about 10 steps to a binary search?
Model: Each step halves the remaining items, so the number of steps is how many times you can halve the list. Since 2 to the power 10 is about 1,000, a list 1,000 times bigger needs only about 10 more halvings.
Why: Logarithmic growth adds steps slowly as data multiplies.
