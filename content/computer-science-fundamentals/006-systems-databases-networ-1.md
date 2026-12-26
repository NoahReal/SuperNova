---
id: systems-databases-networ-1
title: The CPU cycle, the memory hierarchy and the operating system
unit: systems-databases-networ
visuals: photo:Instruction cycle | links
sources: Instruction cycle, Wikipedia => https://en.wikipedia.org/wiki/Instruction_cycle ;; Memory hierarchy, Wikipedia => https://en.wikipedia.org/wiki/Memory_hierarchy ;; Thread (computing), Wikipedia => https://en.wikipedia.org/wiki/Thread_(computing) ;; Operating system, Wikipedia => https://en.wikipedia.org/wiki/Operating_system
---

## Why it matters

In this lesson: the fetch-decode-execute cycle, the memory hierarchy, caches, the operating system, and processes vs threads.

Your laptop does billions of tiny steps a second, yet a program can still feel sluggish. Most of the time the processor isn't slow; it is waiting for data. Knowing where data lives explains why closing tabs, adding RAM or buying an SSD helps.

## The basic idea

A **CPU** runs a program one instruction at a time in a loop called the **instruction cycle**. It **fetches** the next instruction from memory, **decodes** it to work out what it means, and **executes** it: add two numbers, compare them, jump somewhere else. A clock keeps time. A 3 GHz processor ticks 3 billion times a second, and modern chips finish several instructions per tick by overlapping them.

The catch is that memory can't keep up. Computers solve this with a **memory hierarchy**: small, fast, expensive storage close to the processor, and large, slow, cheap storage farther away. From fastest to slowest: **registers** inside the CPU, **caches** (L1, L2, L3), main memory (**RAM**), then **SSD** or hard drive storage. RAM loses its contents when the power goes off; SSDs and hard drives keep them.

The **operating system** (Windows, macOS, Linux, Android, iOS) manages all of this. It shares the CPU among programs, hands out memory, controls files and talks to devices, so each app doesn't have to.

A running program is a **process**, with its own private memory. Inside a process, **threads** are separate lines of work that share that memory. A web browser may run each tab as its own process, so one crashed tab doesn't take down the rest, while using several threads inside each tab.

## How it works

The hierarchy works because programs tend to reuse the same data and read data that sits next to what they just read. The cache keeps those nearby, recently used bytes close at hand.

Example: Rough, typical access times on a modern computer are about 1 nanosecond for the L1 cache, about 100 nanoseconds for RAM, about 100 microseconds for an SSD read and about 10 milliseconds for a hard drive seek. On a 3 GHz CPU, one nanosecond is 3 cycles. So a trip to RAM costs about 300 cycles, an SSD read about 300,000 and a hard-drive seek about 30 million. If one second stood for one cycle, a RAM fetch would take five minutes and a hard-drive seek almost a year.

## Watch out for

Threads are not free speed. Because they share memory, two threads can change the same value at once and corrupt it, a bug called a **race condition**. Processes are safer from each other but cost more memory and are slower to communicate.

## Questions

Type: short
Q: What are the three main steps of the CPU's instruction cycle?
A: Fetch, decode, execute
Also: fetch decode execute
Choices: Load, save, print ; Input, store, delete ; Compile, link, run
Why: The CPU fetches an instruction, works out what it means, then carries it out.

Type: short
Q: How many clock ticks per second does a 3 GHz processor make?
A: 3 billion
Also: 3,000,000,000 ; three billion
Choices: 3 million ; 3 thousand ; 3 trillion
Why: Giga means billion, and hertz means once per second.

Type: short
Q: Which of these is fastest to read from?
A: The L1 cache
Also: L1 ; L1 cache
Choices: RAM ; An SSD ; A hard drive
Why: L1 sits on the CPU itself and answers in about a nanosecond.

Type: short
Q: On a 3 GHz CPU, about how many cycles pass while waiting about 100 nanoseconds for RAM?
A: About 300
Also: 300
Choices: About 3 ; About 30,000 ; About 3 million
Why: Each nanosecond is 3 cycles, and 100 times 3 is 300.

Type: short
Q: Which kind of storage loses its contents when the power goes off?
A: RAM
Also: main memory
Choices: An SSD ; A hard drive ; A USB flash drive
Why: RAM is volatile; SSDs and hard drives are not.

Type: short
Q: What is the key difference between two processes and two threads in the same process?
A: Threads share memory, while processes each have their own
Also: threads share memory
Choices: Processes share memory, but threads do not ; Threads can only run on servers ; There is no difference
Why: Sharing makes threads cheap to coordinate but open to race conditions.

Type: short
Q: Which part of the system decides which program gets the CPU next?
A: The operating system
Also: OS ; the scheduler
Choices: The hard drive ; The web browser ; The power supply
Why: The operating system's scheduler shares the processor among processes and threads.
