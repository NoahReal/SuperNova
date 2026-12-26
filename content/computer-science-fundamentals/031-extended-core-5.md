---
id: extended-core-5
title: Stacks, queues and testing your code
unit: extended-core
visuals: photo:Security | links
builds_on: extended-core-4
photo_from: pre-course-computer-science/extended-core-5
sources: Stack (abstract data type), Wikipedia => https://en.wikipedia.org/wiki/Stack_(abstract_data_type) ;; Unit testing, Wikipedia => https://en.wikipedia.org/wiki/Unit_testing ;; Ariane flight V88, Wikipedia => https://en.wikipedia.org/wiki/Ariane_flight_V88 ;; Multi-factor authentication, Wikipedia => https://en.wikipedia.org/wiki/Multi-factor_authentication
---

## Why it matters

In this lesson: stacks and queues, testing, algorithms, encryption and hashing, two-factor login, the cloud and AI.

Every program has bugs; the question is whether you find them or your users do. Testing is how professionals catch mistakes before they ship, and a simple data structure, the stack, shows how a small, well-tested piece of code can be trusted everywhere.

## The basic idea

A **stack** adds and removes items at the same end: last in, first out. Think of a stack of plates or the undo button in a document. A **queue** adds at the back and removes from the front: first in, first out, like a lineup or a list of print jobs. Choosing between them is choosing the order in which work gets done.

An **algorithm** is a precise recipe for a task, and **testing** checks that the recipe actually works. A **unit test** runs one small piece of code, such as one function, on a known input and checks the output. Good tests cover the normal case, the edge cases (empty input, one item, the largest allowed value) and the inputs that should be rejected. Tests are kept and rerun automatically on every change, so a fix in one place can't quietly break another.

The same habit of checking applies to security. **Encryption** scrambles data so only someone with the key can read it. **Hashing** makes a one-way fingerprint, used to check passwords without storing them. **Two-factor authentication** asks for a second proof, such as a code from your phone, beyond your password. Much of this runs in the **cloud**, on rented servers in providers' data centres. And **AI** systems are themselves algorithms, ones that learn patterns from data instead of following only hand-written rules, which makes testing them harder but just as necessary.

## How it works

Example: Check whether brackets in a line of code are balanced, using a stack, then test it.

```python
def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

assert balanced("print(len([1, 2]))")
assert not balanced("(]")
assert not balanced("((")
assert balanced("")
print("all tests passed")
```

Each opening bracket is pushed; each closing one must match the most recent opener, which is exactly what a stack gives you. The four tests cover a normal line, a mismatch, unclosed brackets and an empty string. Each `assert` stops the program with an error if its check is false. Here they all pass. Code editors run checks like this as you type.

Skipped testing can be very costly. On June 4, 1996, the first Ariane 5 rocket broke up about 37 seconds after launch. Guidance software reused from the smaller Ariane 4 tried to fit a 64-bit number into a 16-bit integer, overflowed and shut down. The faster rocket's flight values had never been tested against that code.

## Watch out for

Passing tests only proves the cases you thought of. In the Ariane 5 failure, the code had worked for years on Ariane 4. Always ask which inputs you haven't tried, especially edge cases and new conditions.

## Questions

Type: short
Q: Which data structure works last in, first out?
A: A stack
Also: stack ; LIFO
Choices: A queue ; A hash table ; A sorted array
Why: The last plate put on the pile is the first one taken off.

Type: short
Q: Print jobs are handled in the order they arrive. Which structure fits?
A: A queue
Also: queue ; FIFO
Choices: A stack ; A binary tree ; A hash function
Why: First in, first out matches a lineup.

Type: short
Q: What does a unit test check?
A: That one small piece of code gives the expected output for a known input
Also: one function works correctly
Choices: That the whole company's network is secure ; How fast the internet is ; That the code is spelled correctly
Why: Small, focused tests pinpoint exactly what broke.

Type: short
Q: Why does the bracket checker use a stack?
A: Each closing bracket must match the most recent unclosed opener
Also: the last opened must close first
Choices: Stacks sort brackets alphabetically ; Stacks are faster than every other structure ; Brackets must be checked in random order
Why: Last opened, first closed is exactly last in, first out.

Type: short
Q: What does balanced("((") return?
A: False
Also: false
Choices: True ; An error ; 2
Why: The stack still holds two openers at the end, so not every bracket was closed.

Type: short
Q: About how long after launch did the first Ariane 5 break up in 1996?
A: About 37 seconds
Also: 37 seconds ; 37
Choices: About 3 seconds ; About 37 minutes ; About 3 hours
Why: A number too big for a 16-bit integer crashed its reused guidance software.

Type: explain
Q: Why did code that had worked for years on Ariane 4 fail on Ariane 5?
Model: Ariane 5 flew faster, so one flight value grew larger than the 16-bit integer the old code stored it in, causing an overflow that shut the guidance system down. The code had only ever been run on Ariane 4's smaller values, and no test covered the new rocket's range.
Why: Tests only prove the conditions they actually try.
