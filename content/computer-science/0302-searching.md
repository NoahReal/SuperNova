---
id: searching
title: Searching and binary search
unit: algorithms
visuals: photo:Binary search | cmap:Linear search ; Binary search ; Sorted data ; Halving ; Logarithms
photo_from: computer-science-fundamentals/algorithms-data-structur-1
builds_on: sorting
---

## Why it matters

Finding things fast is one of the most common jobs in computing. Binary search shows how sorted data turns a search through a billion items into about thirty steps.

## The basic idea

Linear search checks each item in turn until it finds the target. On average it looks at half the list; for a billion items that could mean hundreds of millions of checks.

Binary search works only on sorted data. Look at the middle item: if the target is smaller, discard the upper half; if larger, the lower half. Repeat on what is left. Each step halves the remaining items.

## How it works

Because each step halves the list, binary search needs about log₂ n steps: 10 for a thousand items, 20 for a million, about 30 for a billion. That is the power of logarithmic growth.

The catch is keeping data sorted, which costs effort when items are added. Databases solve this with indexes, sorted structures kept up to date so lookups stay fast.

## A closer look

You already use binary search: looking up a word in a paper dictionary, you open near the middle and jump forward or back, never reading page by page. Programmers also use it to find bugs: git bisect checks the middle commit in a project's history to find which change broke something, halving the suspects each time.

## Watch out for

Binary search on unsorted data gives wrong answers, not just slow ones.
## Questions

Type: short
Q: Roughly how many steps does binary search need to find an item among a million sorted items?
A: About 20.
Also: 20 ; about 20
Why: 2 to the power 20 is about a million.

Type: short
Q: What does binary search require of the data?
A: It must be sorted.
Also: sorted ; it must be sorted
Why: Otherwise discarding halves gives wrong answers.

Type: recall
Q: Describe one step of binary search.
A: Compare the target with the middle item and discard the half that cannot contain it.
Why: Repeat on the remaining half.

Type: recall
Q: How do databases keep lookups fast as data is added?
A: With indexes, sorted structures kept up to date.
Why: So binary-search-like lookups work.

Type: explain
Q: In two to four sentences of your own, explain searching and binary search, with one specific example.
Model: Linear search checks each item in turn until it finds the target. On average it looks at half the list; for a billion items that could mean hundreds of millions of checks.
