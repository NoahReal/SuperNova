---
id: core-ideas-ii-2
title: Array vs linked list, Hash tables and 4 more
unit: core-ideas-ii
visuals: cmap:Array vs linked list ; Hash tables ; Recursion ; Git ; HTTP ; Databases | links
builds_on: core-ideas-ii-1
---

## Why it matters

The choice of data structure changes performance. Dictionaries and sets rely on them.

## The basic idea

When is an array better than a linked list? When you need fast access by index; linked lists make insertion easier.

Why are hash tables fast for lookup? A hash function maps a key directly to a location, giving near constant time on average.

What does a recursive function need to work? A base case that stops it and a step that moves toward it.

What problem does version control solve? It tracks changes over time so you can collaborate, compare and undo.

What is the role of a client and a server on the web? The client sends requests and the server returns responses.

What does a primary key do? It uniquely identifies each row in a table.

## How it works

Array vs linked list: The choice of data structure changes performance.

Hash tables: Dictionaries and sets rely on them.

Recursion: It models trees and divide-and-conquer.

Git: It is the foundation of modern software teams.

HTTP: Every web app follows this pattern.

Databases: Relationships between tables depend on it.

## Watch out for

Array vs linked list: Assuming one is always faster.

Hash tables: Forgetting collisions can slow them.

Recursion: Leaving out the base case.

Git: Treating a commit as a backup of everything.

HTTP: Thinking the browser stores the website's data.

Databases: Using a value that can repeat.

## Questions

Type: recall
Q: When is an array better than a linked list?
A: When you need fast access by index, linked lists make insertion easier.
Choices: A base case that stops it and a step that moves toward it. ; It uniquely identifies each row in a table.
Why: The choice of data structure changes performance. Assuming one is always faster.

Type: recall
Q: Why are hash tables fast for lookup?
A: A hash function maps a key directly to a location, giving near constant time on average.
Choices: They package reusable logic, hide detail and make code easier to test. ; They determine what values a variable can hold and which operations are valid.
Why: Dictionaries and sets rely on them. Forgetting collisions can slow them.

Type: recall
Q: What does a recursive function need to work?
A: A base case that stops it and a step that moves toward it.
Choices: It uniquely identifies each row in a table. ; They determine what values a variable can hold and which operations are valid.
Why: It models trees and divide-and-conquer. Leaving out the base case.

Type: recall
Q: What problem does version control solve?
A: It tracks changes over time so you can collaborate, compare and undo.
Choices: When you need fast access by index, linked lists make insertion easier. ; They determine what values a variable can hold and which operations are valid.
Why: It is the foundation of modern software teams. Treating a commit as a backup of everything.

Type: recall
Q: What is the role of a client and a server on the web?
A: The client sends requests and the server returns responses.
Choices: When you need fast access by index, linked lists make insertion easier. ; They package reusable logic, hide detail and make code easier to test.
Why: Every web app follows this pattern. Thinking the browser stores the website's data.

Type: recall
Q: What does a primary key do?
A: It uniquely identifies each row in a table.
Choices: They determine what values a variable can hold and which operations are valid. ; It halves the search range each step, so it takes about log n steps on sorted data.
Why: Relationships between tables depend on it. Using a value that can repeat.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Array vs linked list, Hash tables, Recursion, Git).
Model: When is an array better than a linked list? When you need fast access by index, linked lists make insertion easier. Why are hash tables fast for lookup? A hash function maps a key directly to a location, giving near constant time on average. What does a recursive function need to work? A base case that stops it and a step that moves toward it.
