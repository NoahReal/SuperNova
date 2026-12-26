---
id: tier-2-core-mechanics-1
title: Arrays vs linked lists, stacks and queues, and passing values
unit: tier-2-core-mechanics
visuals: cmap:Big-O ; Recursion ; Array vs linked list ; Hash table ; Stack and queue ; Pass by value vs reference | links
photo_from: pre-course-computer-science/tier-2-core-mechanics-1
sources: Linked list, Wikipedia => https://en.wikipedia.org/wiki/Linked_list ;; Evaluation strategy (call by sharing), Wikipedia => https://en.wikipedia.org/wiki/Evaluation_strategy ;; collections.deque, Python documentation => https://docs.python.org/3/library/collections.html#collections.deque
---

## Why it matters

In this lesson: Big-O, recursion, arrays vs linked lists, hash tables, stacks and queues, and pass by value vs pass by reference.

Some of the most confusing bugs a new programmer meets come from not knowing where data actually lives. A function "mysteriously" changes a list you passed it, or a simple insert slows a program to a crawl. Both come down to how data structures sit in memory.

## The basic idea

An **array** stores items side by side in one block of memory. Because every slot is the same size, the computer can jump straight to item 1,000 with one calculation: O(1) access. Inserting at the front, though, means shifting every other item along, which is O(n). Python's `list` and JavaScript's arrays work this way.

A **linked list** stores each item in its own node, along with a pointer to the next node. Adding or removing at a node you already hold is O(1), since you only change pointers. But reaching item 1,000 means following 999 pointers, O(n), and the scattered nodes make poor use of the CPU's cache. **Hash tables** add a third option: O(1) average lookup by key.

A **stack** (last in, first out) and a **queue** (first in, first out) restrict how you add and remove. Every function call goes on the **call stack**, which is why deep **recursion** can overflow it. For a queue in Python, use `collections.deque`, which adds and removes at both ends in O(1); removing from the front of a plain list is O(n).

When you pass a value to a function, languages differ. In **pass by value**, the function gets a copy. In **pass by reference**, it gets access to the caller's own variable. Python and JavaScript do something in between, often called **call by sharing**: the function gets a reference to the same object, but reassigning the parameter only changes the local name.

## How it works

Example: Pass a shopping list and a number to functions in Python.

```python
def add_item(cart):
    cart.append("milk")      # changes the shared list

def replace_cart(cart):
    cart = ["bread"]         # rebinds the local name only

def bump(count):
    count += 1               # ints can't be changed in place

groceries = ["eggs"]
add_item(groceries)
replace_cart(groceries)
n = 5
bump(n)
print(groceries, n)
```

It prints `['eggs', 'milk'] 5`. `add_item` changed the very list the caller holds. `replace_cart` made its local name point at a new list and left the original alone. `bump` couldn't change `n`, because integers are immutable: `count += 1` creates a new integer. The same code written in JavaScript behaves the same way.

## Watch out for

Don't use a plain list as a queue for large jobs. `list.pop(0)` shifts every remaining item, so draining a queue of 100,000 items that way does about 5 billion moves. `deque.popleft()` does it in 100,000 steps.

## Questions

Type: short
Q: Why can an array reach any item in O(1) time?
A: Items sit side by side in equal-sized slots, so the address can be calculated
Also: contiguous memory ; address arithmetic
Choices: It keeps a pointer to every item ; It sorts items first ; It stores items in a hash table
Why: Start address plus index times slot size gives the location directly.

Type: short
Q: What does it cost to reach the 1,000th item of a linked list?
A: O(n), following pointers one by one
Also: O(n) ; linear time
Choices: O(1) ; O(log n) ; O(n²)
Why: There is no way to jump ahead; each node only knows the next one.

Type: short
Q: Which Python type should you use for a queue?
A: collections.deque
Also: deque
Choices: A plain list with pop(0) ; A string ; A tuple
Why: deque adds and removes at both ends in O(1).

Type: short
Q: In the example, why does add_item change the caller's list?
A: The function gets a reference to the same list object
Also: shared reference ; same object
Choices: Python copies lists into functions ; append creates a global variable ; Lists are immutable
Why: Mutating a shared object is visible to everyone holding it.

Type: short
Q: Why doesn't replace_cart change the caller's list?
A: Reassigning the parameter only changes the local name
Also: it rebinds a local variable
Choices: Lists can't be replaced ; Python reverts the change ; The function never runs
Why: The caller's name still points at the original list.

Type: short
Q: Why can't bump change the caller's integer n?
A: Integers are immutable, so += makes a new integer
Also: ints are immutable
Choices: Integers are always copied to disk ; n is a string ; Functions can't take numbers
Why: The local name points at the new value while n keeps 5.

Type: explain
Q: Why is draining a 100,000-item queue with list.pop(0) so much slower than with deque.popleft()?
Model: A list stores items side by side, so removing the first one forces every remaining item to shift left, which is O(n) per removal and about 5 billion moves in total. A deque is built to remove from the front in O(1), so it needs only about 100,000 steps.
Why: The right structure turns quadratic work into linear work.
