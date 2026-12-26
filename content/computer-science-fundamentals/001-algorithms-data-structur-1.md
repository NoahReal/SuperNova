---
id: algorithms-data-structur-1
title: Big O, binary search and sorting
unit: algorithms-data-structur
visuals: photo:Binary search | links
sources: Big O notation, Wikipedia => https://en.wikipedia.org/wiki/Big_O_notation ;; Sorting algorithm, Wikipedia => https://en.wikipedia.org/wiki/Sorting_algorithm ;; Binary search, Wikipedia => https://en.wikipedia.org/wiki/Binary_search
---

## Why it matters

In this lesson: Big O, binary search, sorting, stacks and queues.

A program that feels instant on 100 items can freeze on 10 million. Big O is the tool programmers use to predict that before it happens, and sorting and searching are where you see it most clearly.

## The basic idea

**Big O** describes how the work an algorithm does grows as its input grows. It ignores small details such as how fast your laptop is and keeps only the part that dominates when the input gets large.

A few growth rates cover most of what you'll meet. **O(1)** means constant: looking up item number 500 in an array takes the same time whether the array holds 1,000 or a billion items. **O(log n)** grows very slowly. **O(n)** grows in step with the input: reading every line of a file once. **O(n log n)** is slightly worse than linear and is the speed of good general-purpose sorts. **O(n²)** means every item is compared with every other one, which gets painful fast.

**Binary search** is the classic O(log n) algorithm. On a sorted list you check the middle item, throw away the half that can't hold your target and repeat. A million sorted items need only about 20 checks.

**Sorting** puts items in order, and it matters partly because it makes binary search possible. Simple sorts like bubble sort and insertion sort are O(n²). Merge sort, heapsort and (on average) quicksort are O(n log n).

Two simple structures control the order in which work is done. A **stack** is last in, first out, like a pile of plates. A **queue** is first in, first out, like a lineup at a coffee shop.

## How it works

The difference between O(n²) and O(n log n) is small for tiny inputs and enormous for big ones.

Example: Sort 1 million customer records. An O(n²) sort does on the order of 1,000,000 × 1,000,000 = 1 trillion comparisons. An O(n log n) sort does about 1,000,000 × 20 = 20 million, because log₂ of a million is about 20. That is roughly 50,000 times less work. If each comparison took a microsecond, the first sort would take about 11.5 days and the second about 20 seconds. Python's built-in sort began as Timsort, written by Tim Peters in 2002, which merges runs of data that are already in order.

Stacks and queues show up everywhere. Your browser's back button is a stack of pages. A printer works through jobs as a queue.

## Watch out for

Big O describes growth, not actual speed. An O(n²) sort can beat an O(n log n) one on a list of 10 items because its steps are simpler, which is why Timsort uses insertion sort on short runs. Big O tells you what happens as data grows large.

## Questions

Type: short
Q: What does Big O notation describe?
A: How an algorithm's work grows as the input grows
Also: growth rate ; how running time scales
Choices: The exact running time in seconds ; How much a computer costs ; How many lines of code a program has
Why: It ignores machine speed and small terms and keeps the part that dominates for large inputs.

Type: short
Q: Which growth rate do good general-purpose sorting algorithms like merge sort have?
A: O(n log n)
Also: n log n
Choices: O(1) ; O(log n) ; O(n²)
Why: Merge sort, heapsort and average-case quicksort all sort in O(n log n).

Type: short
Q: What must be true of a list before you can use binary search on it?
A: It must be sorted
Also: sorted ; in order
Choices: It must contain only numbers ; It must have an even length ; It must have no repeated items
Why: Throwing away half only works if the order tells you which half could hold the target.

Type: short
Q: About how many checks does binary search need to find an item among a million sorted items?
A: About 20
Also: 20
Choices: About 1,000 ; About 500,000 ; About 2
Why: 2 to the power 20 is about a million, so 20 halvings are enough.

Type: short
Q: An O(n²) sort and an O(n log n) sort each handle 1 million items. Roughly how many times less work does the O(n log n) sort do?
A: About 50,000 times less
Also: 50,000
Choices: About 2 times less ; About 20 times less ; About 1 million times less
Why: 1 trillion comparisons divided by about 20 million is about 50,000.

Type: short
Q: Your browser's back button returns you to the page you visited most recently. Which data structure does it behave like?
A: A stack
Also: stack ; last in, first out
Choices: A queue ; A hash table ; A sorted list
Why: The last page you opened is the first one you get back, which is last in, first out.

Type: short
Q: Why can a simple O(n²) sort beat an O(n log n) sort on a list of 10 items?
A: Its steps are simpler, and Big O only matters as inputs grow large
Also: constant factors ; small inputs
Choices: Big O is only an estimate and is usually wrong ; Short lists are always already sorted ; O(n²) is faster than O(n log n) for all inputs
Why: Big O hides constant costs, which can dominate when n is tiny.
