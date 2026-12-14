---
id: trees
title: Trees and hierarchies
unit: data
visuals: cmap:Trees ; Binary search trees ; Balanced trees ; Heaps ; File systems and the DOM
builds_on: hash-tables
---

## Why it matters

Many kinds of data are naturally hierarchical: folders, organisation charts, web pages. Trees store them, and special trees keep data sorted and searchable as it changes.

## The basic idea

A tree has a root node, and each node has children, with no loops. Your file system is a tree of folders; a web page is a tree of elements called the DOM, which JavaScript changes to update what you see.

A binary search tree keeps data sorted: every node's left subtree holds smaller values and its right subtree larger ones, so searching works like binary search, O(log n), while still allowing fast inserts.

## How it works

If values arrive already sorted, a simple binary search tree becomes a long chain, as slow as a list. Balanced trees, such as red-black trees and B-trees, reshape themselves on each insert to stay shallow. Databases use B-trees for their indexes.

A heap is a tree where every parent is smaller than its children, so the smallest item is always at the root. Heaps power priority queues, used in Dijkstra's algorithm and in scheduling which task runs next.

## A closer look

When JavaScript runs document.querySelector('h1'), the browser searches the DOM tree for the first matching element; React works by building a new virtual tree after each change and comparing it with the old one to update only what actually changed on screen.

## Watch out for

In computer science, trees are drawn upside down, with the root at the top.
## Questions

Type: recall
Q: What property does a binary search tree keep?
A: Every node's left subtree holds smaller values and its right subtree larger values.
Why: So searching takes about log n steps.

Type: recall
Q: Why do databases use balanced trees like B-trees?
A: They stay shallow even as data is inserted in any order, keeping searches fast.
Why: Unbalanced trees can degrade to a list.

Type: recall
Q: What is the DOM?
A: The tree of elements that makes up a web page, which JavaScript can read and change.
Why: Document Object Model.

Type: recall
Q: What does a heap guarantee?
A: The smallest (or largest) item is always at the root.
Why: Used for priority queues.

Type: explain
Q: In two to four sentences of your own, explain trees and hierarchies, with one specific example.
Model: A tree has a root node, and each node has children, with no loops. Your file system is a tree of folders; a web page is a tree of elements called the DOM, which JavaScript changes to update what you see.
