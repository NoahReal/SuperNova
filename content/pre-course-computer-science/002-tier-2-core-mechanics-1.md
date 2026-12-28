---
id: tier-2-core-mechanics-1
title: Counting the work: Big-O, recursion and choosing a structure
unit: tier-2-core-mechanics
visuals: cmap:Big-O ; Recursion ; Array vs linked list ; Hash table ; Stack and queue ; Pass by value vs reference | links
sources: Hash table, Wikipedia => https://en.wikipedia.org/wiki/Hash_table ;; Array (data structure), Wikipedia => https://en.wikipedia.org/wiki/Array_(data_structure) ;; Recursion (computer science), Wikipedia => https://en.wikipedia.org/wiki/Recursion_(computer_science)
---

## Why it matters

In this lesson: Big-O, recursion, arrays vs linked lists, hash tables, stacks and queues, and passing values to functions.

Two programs can give the same answer while one takes a second and the other takes an hour. The difference is usually not the language or the computer. It is how the data is organized and how many steps the method needs. This lesson gives you the tools to predict that before you write the code.

## The basic idea

**Big-O** describes how the work grows as the input grows. O(1) stays the same, O(n) doubles when the input doubles, and O(n²) quadruples. It ignores exact timings on purpose.

Your choice of **data structure** often decides the Big-O:

- An **array** keeps items side by side, so jumping to item 500 is instant, but inserting in the middle shifts everything after it.
- A **linked list** joins items with pointers. Inserting is cheap once you are at the spot, but getting there means walking the chain.
- A **hash table** runs each key through a function that says where to store it, so a lookup takes O(1) on average. Python's dictionaries and sets are hash tables.
- A **stack** removes the newest item first (last in, first out). A **queue** removes the oldest first (first in, first out).

**Recursion** is a function calling itself on a smaller version of the problem. It needs a **base case** that stops it and a step that moves toward that base case.

When you **pass a value** to a function, check whether the function gets a copy or a link to the original. In Python and JavaScript, a list you pass in can be changed by the function, and you will see the change afterwards.

## How it works

Example: Check whether a list of 1,000 student numbers has a duplicate. The obvious method compares every pair.

```python
def has_duplicate_slow(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_fast(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False
```

With no duplicates, the slow version compares 999 + 998 + ... + 1 pairs, which is 1,000 × 999 ÷ 2 = 499,500 comparisons. Double the list to 2,000 and it needs 1,999,000, about four times as many. That is O(n²). The fast version remembers what it has seen in a set, which is a hash table, so it does 1,000 quick lookups, then 2,000 for the larger list. That is O(n). The price is memory: the set may hold a copy of every item.

## Watch out for

Big-O is not a stopwatch. For ten items the slow version may finish first, because building a set has its own cost. Big-O tells you which method will still be usable when the ten items become ten million.

## Questions

Type: short
Q: An O(n²) method handles 1,000 items in 1 second. Roughly how long will 2,000 items take?
A: About 4 seconds
Also: 4 seconds ; four seconds
Choices: About 1 second ; About 2 seconds ; About 1,000 seconds
Why: Doubling the input multiplies n² work by four.

Type: short
Q: How many pairs are there to compare in a list of 1,000 items?
A: 499,500
Also: 499500
Choices: 1,000 ; 2,000 ; 1,000,000
Why: Each of 1,000 items pairs with 999 others, and dividing by 2 avoids counting pairs twice.

Type: short
Q: Why is checking a set for an item so fast?
A: A hash function points to where the item would be stored
Also: it is a hash table ; hashing gives the position directly
Choices: The set keeps only the last item added ; The set compares items two at a time ; The set stores items in a linked chain
Why: Going straight to one spot avoids searching the whole collection.

Type: short
Q: What stops a recursive function from calling itself forever?
A: The base case
Also: base case ; a stopping condition
Choices: The return type ; The hash function ; The first loop
Why: The base case answers the smallest version directly, with no further call.

Type: short
Q: Clicking "undo" removes your most recent change first. Which structure works that way?
A: A stack
Also: stack
Choices: A queue ; An array index ; A hash table
Why: A stack is last in, first out, so the newest action comes off first.

Type: short
Q: Which is better for jumping straight to item number 500?
A: An array
Also: array
Choices: A linked list ; A queue ; A stack
Why: An array's items sit side by side, so the position can be calculated.

Type: short
Q: In Python, a function appends an item to a list you passed in. What happens to your original list?
A: It has the new item too
Also: it changes ; the original is changed
Choices: It stays exactly the same ; It is deleted ; It turns into a set
Why: The function received a link to the same list, not a copy.
