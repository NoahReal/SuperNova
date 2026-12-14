---
id: hash-tables
title: Hash tables: instant lookups
unit: data
visuals: photo:Hash table | cmap:Hash function ; Hash table ; Dictionaries ; Collisions ; Sets
photo_from: pre-course-computer-science/core-ideas-ii-2
builds_on: arrays-lists
---

## Why it matters

How can a program find one user among a billion almost instantly? Hash tables, called dictionaries in Python and objects or Maps in JavaScript, are one of the most useful inventions in programming.

## The basic idea

A hash function turns a key, like a username, into a number. The table uses that number to pick a slot in an array where the value is stored. To look the key up later, hash it again and go straight to the slot.

Lookups, inserts and deletions take O(1) time on average, no matter how big the table gets. Python's dict and set, and JavaScript's Map and Set, are hash tables.

## How it works

Two different keys can hash to the same slot: a collision. Tables handle this by keeping a short list in each slot, or by probing for the next free slot, and they grow and rehash when they get too full, keeping lookups fast.

Keys must be hashable and unchanging; that is why Python lets you use strings and tuples as dict keys but not lists.

## A closer look

Counting word frequencies in a book is a classic use: for each word, add one to counts[word]. With a hash table it takes one pass, O(n); comparing every word against a list of seen words would be O(n²). Python even provides collections.Counter for it.

## Watch out for

Hash tables do not keep items in sorted order; if you need order, sort the keys or use a tree.
## Questions

Type: recall
Q: What does a hash function do in a hash table?
A: Turns a key into a number that picks the slot where its value is stored.
Why: Hash again to find it later.

Type: short
Q: What is the average time for a lookup in a hash table?
A: O(1), constant time.
Also: O(1) ; constant ; constant time
Why: Regardless of size.

Type: recall
Q: What is a collision?
A: When two different keys hash to the same slot.
Why: Handled with lists or probing.

Type: recall
Q: Why can't a Python list be a dictionary key?
A: Lists can change, so their hash would change; keys must be hashable and unchanging.
Why: Tuples and strings work.

Type: explain
Q: In two to four sentences of your own, explain hash tables: instant lookups, with one specific example.
Model: A hash function turns a key, like a username, into a number. The table uses that number to pick a slot in an array where the value is stored. To look the key up later, hash it again and go straight to the slot.
