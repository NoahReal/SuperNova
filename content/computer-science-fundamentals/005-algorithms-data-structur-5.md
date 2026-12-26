---
id: algorithms-data-structur-5
title: Hash tables, binary search steps and the duplicate check
unit: algorithms-data-structur
visuals: cmap:O(n log n) sorts ; Hash table facts ; Binary search steps ; Searching a contact list ; Duplicate check | links
builds_on: algorithms-data-structur-4
sources: Hash table, Wikipedia => https://en.wikipedia.org/wiki/Hash_table ;; Binary search, Wikipedia => https://en.wikipedia.org/wiki/Binary_search ;; Time complexity (built-in types), Python Wiki => https://wiki.python.org/moin/TimeComplexity
---

## Why it matters

In this lesson: O(n log n) sorts, hash tables, counting binary search steps, searching a contact list and checking for duplicates.

These are the everyday decisions behind fast software. Choosing between a list and a set, or between scanning and sorting, can be the difference between a check that takes a second and one that takes an hour.

## The basic idea

A **hash table** stores items in an array of slots. A **hash function** turns each key, such as a name or email address, into a slot number, so finding a key means jumping straight to its slot rather than searching. On average, lookups, insertions and deletions take O(1) time. Python's `dict` and `set` are hash tables.

Two keys can land in the same slot. That is a **collision**, handled either by keeping a short list in each slot (**chaining**) or by trying the next free slot (**open addressing**). When the table fills up, it resizes and rehashes everything.

**Binary search** needs sorted data, and you can count its steps. Each step halves what is left, so the most steps it takes is the number of times you can halve n before reaching 1, written log₂ n and rounded up. A phone with 500 contacts in alphabetical order needs at most 9 steps, since 2 to the power 9 is 512.

Getting data sorted in the first place costs O(n log n) with merge sort, heapsort or Timsort. That is worth paying if you will search many times, but not for a single lookup, where one O(n) scan is cheaper.

## How it works

Example: Check a list of email addresses for duplicates. The slow way compares every pair.

```python
def has_duplicate_slow(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_fast(items):
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False

emails = ["ana@example.com", "li@example.com", "sam@example.com", "li@example.com"]
print(has_duplicate_slow(emails), has_duplicate_fast(emails))
```

Both print `True`. The difference shows at scale. With 100,000 addresses and no duplicates, the slow version makes 100,000 × 99,999 ÷ 2, or about 5 billion, comparisons. The fast one makes 100,000 set lookups. A third option is to sort first, in O(n log n), and compare only neighbours.

## Watch out for

O(1) for a hash table is an average, not a promise. A poor hash function, or an attacker who chooses keys that all collide, can push lookups toward O(n). Hash tables also don't keep keys sorted, so if you need items in order, you must sort them or use a tree.

## Questions

Type: short
Q: What does a hash function do in a hash table?
A: Turns a key into a slot number
Also: maps keys to slots ; gives each key an index
Choices: Sorts the keys alphabetically ; Encrypts the stored values ; Deletes old entries
Why: Jumping straight to the slot is what makes lookups about O(1) on average.

Type: short
Q: What is it called when two keys map to the same slot?
A: A collision
Also: collision ; hash collision
Choices: A rotation ; An overflow ; A pivot
Why: Collisions are handled by chaining or by probing for another slot.

Type: short
Q: What is the most steps binary search needs to find a name among 500 sorted contacts?
A: 9
Also: nine
Choices: 5 ; 50 ; 250
Why: 2 to the power 9 is 512, which covers 500.

Type: short
Q: Which Python types are built on hash tables?
A: dict and set
Also: dictionaries and sets ; dict ; set
Choices: list and tuple ; str and int ; range and bytes
Why: Both jump to a key's slot instead of scanning.

Type: short
Q: About how many comparisons does the pair-by-pair duplicate check make on 100,000 items?
A: About 5 billion
Also: 5 billion ; 5,000,000,000
Choices: About 100,000 ; About 1.7 million ; About 10 trillion
Why: n times n minus 1, divided by 2, is about 5 billion for n of 100,000.

Type: short
Q: You need to find one item, once, in an unsorted list. Why not sort it and then binary-search?
A: Sorting costs O(n log n), more than one O(n) scan
Also: sorting costs more than scanning
Choices: Binary search never works on numbers ; Sorting would delete the item ; A scan is O(log n)
Why: Sorting pays off only when you will search the same data many times.

Type: short
Q: What can make a hash table's lookups slow down toward O(n)?
A: Many keys colliding into the same slots
Also: lots of collisions ; a bad hash function
Choices: Storing short keys ; Using string keys ; Having too few items
Why: When keys pile into a few slots, each lookup must search a long chain.
