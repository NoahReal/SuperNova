---
id: trees
title: Trees and hierarchies
unit: data
visuals: cmap:Trees ; Binary search trees ; Balanced trees ; Heaps ; File systems and the DOM
builds_on: hash-tables
sources: Binary search tree, Wikipedia => https://en.wikipedia.org/wiki/Binary_search_tree ;; B-tree, Wikipedia => https://en.wikipedia.org/wiki/B-tree ;; Heap (data structure), Wikipedia => https://en.wikipedia.org/wiki/Heap_(data_structure) ;; Document Object Model, Wikipedia => https://en.wikipedia.org/wiki/Document_Object_Model
---

## Why it matters

In this lesson: trees and roots, the DOM, binary search trees, balanced trees and B-trees, and heaps.

Many kinds of data are naturally hierarchical: folders on your computer, an organization chart, the parts of a web page. Trees store them, and special trees keep huge amounts of data sorted and searchable even while it constantly changes. Every database index and every web page you load uses one.

## The basic idea

A **tree** has a single **root** node, and each node can have **children**, with no loops back up. Your file system is a tree of folders inside folders. A web page is a tree of elements called the **DOM** (Document Object Model); when JavaScript runs `document.querySelector('h1')`, the browser searches that tree for the first heading, and changing the tree changes what you see.

A **binary search tree** keeps data sorted. Every node's left side holds smaller values and its right side holds larger ones. To find a value, start at the root and go left or right at each step, just like binary search. Inserting new values works the same way, so the tree stays sorted as data arrives.

A **heap** is a different kind of tree in which every parent is smaller than its children, so the smallest item is always at the root. Heaps power **priority queues**, used in Dijkstra's shortest-path algorithm and in operating systems deciding which task runs next.

## How it works

A tree is only fast if it stays short. The number of levels, its height, is how many steps a search takes.

Example: Put 1,000,000 values into a balanced binary tree. Each level doubles the number of nodes, and 2²⁰ is about 1,048,576, so the tree needs only about 20 levels: any value is found in about 20 steps. But insert the same values in sorted order into a simple binary search tree and every new value goes to the right of the last one. The "tree" becomes a chain 1,000,000 levels deep, as slow as a list. **Balanced trees**, such as red-black trees, reshape themselves on each insert to avoid this. Databases go further with **B-trees**, where each node holds many keys. With about 100 children per node, three levels reach 100 × 100 × 100 = 1,000,000 records, so a lookup needs only about three reads from disk.

## Watch out for

In computer science, trees are drawn upside down: the root is at the top and the leaves, nodes with no children, are at the bottom. "Going down" the tree means moving away from the root.

## Questions

Type: short
Q: What is the single top node of a tree called?
A: The root
Also: root ; root node
Choices: The leaf ; The trunk ; The branch
Why: Every other node descends from the root.

Type: short
Q: What is the tree of elements that makes up a web page called?
A: The DOM
Also: Document Object Model ; DOM
Choices: The URL ; The CSS ; The HTTP
Why: JavaScript reads and changes the DOM to update the page.

Type: short
Q: In a binary search tree, where are values smaller than a node stored?
A: In its left subtree
Also: on the left ; left
Choices: In its right subtree ; At the root ; In a separate list
Why: Smaller values go left and larger values go right.

Type: short
Q: About how many levels does a balanced binary tree need for 1,000,000 values?
A: About 20
Also: 20
Choices: About 1,000 ; About 1,000,000 ; About 6
Why: 2²⁰ is about 1,048,576.

Type: short
Q: What happens if sorted values are inserted into a simple binary search tree?
A: It becomes a long chain, as slow as a list
Also: it becomes unbalanced ; a chain ; it degenerates into a list
Choices: It sorts them twice ; It becomes perfectly balanced ; It rejects the values
Why: Each new value goes to the same side, so the height grows by one each time.

Type: short
Q: Which structure keeps the smallest item at its root and powers priority queues?
A: A heap
Also: heap ; min-heap
Choices: A stack ; A B-tree ; A linked list
Why: Every parent is smaller than its children.

Type: explain
Q: Why do databases use B-trees with many keys per node instead of binary trees?
Model: Reading from disk is slow, so the number of nodes visited matters most. A B-tree node holds many keys and has many children, so the tree is very short: about 100 children per node reaches a million records in three levels. That means only a few disk reads per lookup instead of about 20 for a binary tree.
Why: Wide, shallow trees suit storage where each step is expensive.
