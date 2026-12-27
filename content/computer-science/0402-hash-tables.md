---
id: hash-tables
title: Hash tables: instant lookups
unit: data
visuals: photo:Hash table | cmap:Hash function ; Hash table ; Dictionaries ; Collisions ; Sets
photo_from: pre-course-computer-science/core-ideas-ii-2
builds_on: arrays-lists
sources: Hash table, Wikipedia => https://en.wikipedia.org/wiki/Hash_table ;; Hash function, Wikipedia => https://en.wikipedia.org/wiki/Hash_function ;; Built-in Types: Mapping Types — dict, Python documentation => https://docs.python.org/3/library/stdtypes.html#mapping-types-dict ;; Birthday problem, Wikipedia => https://en.wikipedia.org/wiki/Birthday_problem
---

## Why it matters

In this lesson: hash functions, constant-time lookups, collisions, resizing and hashable keys.

How can a website find your account among a billion users almost instantly? Hash tables, called dictionaries in Python and objects or Maps in JavaScript, are one of the most useful tools in programming. Caches, databases, spell-checkers and compilers all depend on them.

## The basic idea

A **hash function** turns a key, such as a username, into a number. The table uses that number, usually taken modulo the table's size, to pick a slot in an array, and stores the value there. To look the key up later, you hash it again and go straight to the same slot, without searching.

Lookups, inserts and deletes therefore take O(1) time on average, no matter how big the table gets. Python's `dict` and `set`, and JavaScript's `Map` and `Set`, are all hash tables.

Keys must be **hashable** and must not change. If a key changed after being stored, its hash would change and the table would look in the wrong slot. That is why Python lets you use strings and tuples as dictionary keys, but not lists.

## How it works

Two different keys can land in the same slot. This is a **collision**. Tables handle it either by keeping a short list in each slot, called chaining, or by probing for the next free slot. When the table gets too full, it grows to a bigger array and **rehashes** every key, which keeps the lists short and lookups fast.

Example: Collisions come sooner than you might expect, for the same reason as the birthday problem. Put keys into a table with 365 slots and a good hash function. With just 23 keys, the chance that at least two share a slot is about 50 percent, because 23 keys make 23 × 22 ÷ 2 = 253 pairs, and each pair is a chance to collide. That is why real tables are built to handle collisions from the start, and why Python resizes a dict well before it is full, keeping it no more than about two-thirds occupied.

A classic use is counting words in a book: for each word, add one to `counts[word]`. With a hash table that takes one pass through the text, O(n). Checking each word against a growing list of words already seen would take O(n²).

## Watch out for

Hash tables are not sorted. Python dictionaries remember the order you inserted keys, but that is not alphabetical or numerical order. If you need sorted output, sort the keys when you print them, or use a tree-based structure.

## Questions

Type: short
Q: What does a hash function do in a hash table?
A: Turns a key into a number that picks a slot
Also: maps a key to a slot ; converts a key to an index
Choices: Sorts the keys alphabetically ; Encrypts the values ; Deletes old keys
Why: Hashing the key again later leads straight back to the same slot.

Type: short
Q: What is the average time for a hash table lookup?
A: O(1)
Also: constant time
Choices: O(n) ; O(log n) ; O(n²)
Why: The slot is computed directly, so table size does not matter on average.

Type: short
Q: What is it called when two keys hash to the same slot?
A: A collision
Also: collision ; hash collision
Choices: A rehash ; An overflow ; A deadlock
Why: Tables handle collisions by chaining or probing.

Type: short
Q: Why can't a Python list be used as a dictionary key?
A: Lists can change, so their hash would not stay fixed
Also: lists are mutable ; lists are unhashable
Choices: Lists are too long ; Lists are always sorted ; Lists cannot hold strings
Why: A changing key would send lookups to the wrong slot.

Type: short
Q: With 23 keys in a 365-slot table, about how likely is at least one collision?
A: About 50 percent
Also: 50% ; about half
Choices: About 6 percent ; About 1 percent ; About 99 percent
Why: 23 keys form 253 pairs, the same maths as the birthday problem.

Type: short
Q: What does a hash table do when it gets too full?
A: It grows and rehashes every key
Also: resizes and rehashes ; resizes
Choices: It deletes the oldest keys ; It stops accepting keys ; It sorts its keys
Why: A bigger table keeps collisions rare and lookups fast.

Type: explain
Q: Why is counting word frequencies with a hash table so much faster than with a list?
Model: With a hash table, finding a word's current count takes constant time on average, so the whole book takes one pass, O(n). With a list, each new word must be compared against every word already seen, which grows with the list. Over a whole book that becomes roughly O(n²), far slower for large texts.
Why: Direct lookup removes the need to search.
