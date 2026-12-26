---
id: algorithms-data-structur-3
title: Greedy algorithms, quicksort and balanced trees
unit: algorithms-data-structur
visuals: photo:Recursion | links
builds_on: algorithms-data-structur-2
sources: Greedy algorithm, Wikipedia => https://en.wikipedia.org/wiki/Greedy_algorithm ;; Quicksort, Wikipedia => https://en.wikipedia.org/wiki/Quicksort ;; Sorting algorithm (stability), Wikipedia => https://en.wikipedia.org/wiki/Sorting_algorithm ;; Self-balancing binary search tree, Wikipedia => https://en.wikipedia.org/wiki/Self-balancing_binary_search_tree
---

## Why it matters

In this lesson: greedy algorithms, merge sort vs bubble sort, quicksort, stable sorting and balanced binary search trees.

Choosing the right strategy decides whether a program gets the right answer at all, not just how fast. A greedy shortcut can be perfect for one problem and quietly wrong for the next.

## The basic idea

A **greedy algorithm** makes the choice that looks best right now and never goes back. It is fast and simple, and for some problems it is provably optimal. For others it gives a decent answer that isn't the best one.

Sorting algorithms differ in speed and behaviour. **Bubble sort** swaps neighbouring items until nothing is out of place, which takes O(n²) time. **Merge sort** splits the list in half, sorts each half and merges them, for O(n log n), but it needs extra memory for the merging. **Quicksort**, invented by Tony Hoare in 1959, picks a **pivot**, moves smaller items to its left and larger ones to its right, then sorts each side. It averages O(n log n) and works in place, but a bad pivot every time drops it to O(n²).

A sort is **stable** if items that compare equal stay in their original order. Merge sort is stable; a typical quicksort is not.

A **binary search tree** keeps a rule at every node: smaller values to the left, larger to the right. Searching is then like binary search, discarding half the tree at each step. **Balanced** trees such as AVL trees (1962) and red-black trees rotate nodes after changes so the height stays near log n.

## How it works

Example: Make change with the fewest coins. Canadian coins are $2, $1, 25¢, 10¢ and 5¢ (the penny was dropped in 2013), and here values are in cents.

```python
def greedy_coins(amount, coins):
    used = []
    for c in sorted(coins, reverse=True):
        while amount >= c:
            amount -= c
            used.append(c)
    return used

print(greedy_coins(90, [200, 100, 25, 10, 5]))
print(greedy_coins(6, [4, 3, 1]))
```

For 90¢ it prints `[25, 25, 25, 10, 5]`, five coins, which is the best possible. With made-up coins of 4, 3 and 1, it gives `[4, 1, 1]` for 6: three coins, when two 3s would do. Greedy works for real currencies because they were designed that way, not because greedy is always right.

Stability matters when you sort twice. Sort a class list by first name, then stably by last name, and everyone named Smith stays in first-name order.

## Watch out for

Quicksort's worst case is easy to trigger by accident. If it always picks the first item as the pivot and the data is already sorted, every split is lopsided and the sort slows to O(n²). Picking a random pivot or the middle of three samples avoids this.

## Questions

Type: short
Q: What does a greedy algorithm do at each step?
A: Takes the choice that looks best right now and never goes back
Also: locally best choice
Choices: Tries every possible combination ; Picks a random option ; Waits until it has seen all the data
Why: That is why it is fast, and also why it can miss the overall best answer.

Type: short
Q: Using coins worth 4, 3 and 1, how many coins does the greedy method use to make 6?
A: Three
Also: 3
Choices: Two ; Four ; Six
Why: It takes 4, then 1 and 1, missing the two-coin answer of 3 plus 3.

Type: short
Q: What is merge sort's main cost compared with quicksort?
A: It needs extra memory for merging
Also: extra memory ; O(n) extra space
Choices: It is O(n²) on average ; It cannot sort numbers ; It only works on sorted data
Why: Merge sort copies items into a separate array while merging the halves.

Type: short
Q: Who invented quicksort?
A: Tony Hoare
Also: Hoare ; C. A. R. Hoare
Choices: Alan Turing ; Donald Knuth ; Edsger Dijkstra
Why: Hoare devised it in 1959 and published it in 1961.

Type: short
Q: What does it mean for a sort to be stable?
A: Items that compare equal keep their original order
Also: equal items keep their order
Choices: It never crashes ; It always takes the same time ; It uses no extra memory
Why: Stability lets you sort by one key, then another, without losing the first ordering.

Type: short
Q: In a binary search tree, where do values smaller than a node go?
A: To its left
Also: left ; the left subtree
Choices: To its right ; Above it ; Anywhere in the tree
Why: Smaller left, larger right lets a search discard half the tree at each step.

Type: short
Q: When does a quicksort that always uses the first item as its pivot hit its worst case?
A: When the data is already sorted
Also: sorted input ; already in order
Choices: When the data is random ; When the list has an odd length ; When all values are positive
Why: Every split puts nothing on one side, so the work grows to O(n²).
