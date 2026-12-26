---
id: extra-practice-1
title: Abstraction, clients and servers, and tracing recursion
unit: extra-practice
visuals: cmap:Big O ; Hash table ; Recursion ; Stack and queue ; Database primary key ; Client and server ; Encryption ; Abstraction | links
photo_from: pre-course-computer-science/extra-practice-1
sources: Abstraction (computer science), Wikipedia => https://en.wikipedia.org/wiki/Abstraction_(computer_science) ;; Client–server model, Wikipedia => https://en.wikipedia.org/wiki/Client%E2%80%93server_model ;; Recursion (computer science), Wikipedia => https://en.wikipedia.org/wiki/Recursion_(computer_science) ;; Primary key, Wikipedia => https://en.wikipedia.org/wiki/Primary_key
---

## Why it matters

In this lesson: abstraction, clients and servers, recursion and the call stack, hash tables, primary keys, encryption and Big O.

This lesson pulls the course together. One idea, abstraction, explains how anyone can build software on top of machines far too complicated for one person to understand, and tracing a recursive call by hand is the best practice for reading code the way a computer does.

## The basic idea

**Abstraction** means hiding detail behind a simple interface. You call `sorted(names)` without knowing which sorting algorithm runs. A web developer sends an HTTP request without thinking about TCP packets, and TCP doesn't care whether the signal travels over Wi-Fi or fibre. Each layer trusts the one below to keep its promise. That is how a few lines of code can do something that involves billions of transistors.

The web is built on the **client-server model**. A **client**, such as your browser or a phone app, sends requests. A **server**, a program usually running in a data centre, waits for requests and sends responses. One server can answer thousands of clients, and the client never needs to know how the server stores its data.

Behind many servers sits a database. Each table row has a **primary key**, a unique value such as a customer number, so it can be found and linked without confusion. In memory, **hash tables** play a similar role, finding a value by key in O(1) time on average. Traffic between client and server should be protected with **encryption**, so the request and the response can't be read on the way. **Big O** lets you predict whether each piece will cope as users grow from hundreds to millions.

**Recursion** solves a problem by calling the same function on a smaller version, until a **base case** answers directly. Each pending call waits on the **call stack**, a stack that is last in, first out, until the calls below it return.

## How it works

Example: Trace the factorial of 4, which is 4 × 3 × 2 × 1.

```python
def factorial(n, depth=0):
    print("  " * depth + f"factorial({n})")
    if n <= 1:                      # base case
        return 1
    return n * factorial(n - 1, depth + 1)

print(factorial(4))
```

The output steps inward: `factorial(4)`, then `factorial(3)`, `factorial(2)` and `factorial(1)`, each indented one level deeper. Four calls are now waiting on the stack. `factorial(1)` hits the base case and returns 1. Then the stack unwinds, last in, first out: `factorial(2)` returns 2 × 1 = 2, `factorial(3)` returns 3 × 2 = 6, and `factorial(4)` returns 4 × 6 = 24, which is printed. The function is also an abstraction: whoever calls `factorial(4)` just gets 24, without seeing the stack.

## Watch out for

Abstractions leak. The programmer Joel Spolsky named this the "law of leaky abstractions" in 2002: when a lower layer misbehaves, such as a slow network or a full disk, the details you were hiding suddenly matter. Using an abstraction well still means knowing roughly what is underneath.

## Questions

Type: short
Q: What does abstraction mean in programming?
A: Hiding detail behind a simple interface
Also: hiding complexity
Choices: Writing code with no functions ; Encrypting all data ; Deleting unused variables
Why: You can use sorted() without knowing which algorithm it runs.

Type: short
Q: In the client-server model, which side sends the requests?
A: The client
Also: client ; the browser
Choices: The server ; The database ; The router
Why: The server waits for requests and sends back responses.

Type: short
Q: What must be true of a primary key in a database table?
A: Each row's value must be unique
Also: unique ; no two rows share it
Choices: It must be text ; It must be encrypted ; It must change every day
Why: A unique key lets each row be found and linked without confusion.

Type: short
Q: In the factorial trace, which call hits the base case?
A: factorial(1)
Also: factorial of 1 ; n = 1
Choices: factorial(4) ; factorial(2) ; factorial(0)
Why: The base case is n <= 1, so it returns 1 without calling again.

Type: short
Q: How many calls to factorial are waiting on the stack when the base case is reached?
A: 4
Also: four
Choices: 1 ; 2 ; 24
Why: factorial(4), (3), (2) and (1) are all on the stack at that moment.

Type: short
Q: In what order do the pending factorial calls finish?
A: Last in, first out, from factorial(1) back to factorial(4)
Also: reverse order ; LIFO
Choices: First in, first out, from factorial(4) to factorial(1) ; In random order ; All at the same time
Why: The call stack unwinds from the most recent call.

Type: explain
Q: What did Joel Spolsky mean by the "law of leaky abstractions"?
Model: Every abstraction hides details, but when something underneath fails or behaves badly, such as a slow network behind a simple file call, those hidden details break through. So programmers still need a rough idea of what lies below each layer to fix problems when they leak.
Why: Simple interfaces don't make the complexity disappear.
