---
id: memory
title: Memory, storage and the operating system
unit: machine
visuals: photo:Random-access memory | cmap:RAM ; Storage ; Memory hierarchy ; Virtual memory ; Operating system
photo_from: pre-course-computer-science/extended-core-1
builds_on: cpu
---

## Why it matters

Why does a computer slow down with too many tabs open? Why do you lose unsaved work in a power cut? The answer is the difference between memory and storage, and the operating system that juggles them.

## The basic idea

RAM, random-access memory, is the computer's fast working space. It holds the programs and data in use right now, and it is volatile: it is wiped when the power goes off. Storage, a solid-state drive (SSD) or hard disk, is slower but permanent, keeping files when the power is off.

There is a memory hierarchy: tiny, very fast registers and caches inside the CPU, then RAM, then storage, each level bigger, cheaper and slower than the one above.

## How it works

The operating system (OS), such as Windows, macOS, Linux, Android or iOS, manages all of this. It decides which programs get processor time, gives each program its own memory, handles files, and talks to hardware through drivers.

With virtual memory, the OS gives every program the illusion of a large private memory, and when RAM fills up it moves less-used data out to storage. Because storage is far slower, the computer grinds when that happens, which is why too many open tabs make everything sluggish.

## A closer look

Reading from the CPU's cache takes about a nanosecond; from RAM, about 100 nanoseconds; from an SSD, around 100,000 nanoseconds. If a cache read took one second, an SSD read would take more than a day. Much of making software fast is keeping the data it needs in the faster levels.

## Watch out for

Restarting often fixes problems because it clears RAM and starts programs fresh, removing whatever tangled state built up.
## Questions

Type: recall
Q: What is the difference between RAM and storage?
A: RAM is fast working memory that is wiped when power goes off; storage is slower but keeps data permanently.
Why: Volatile versus permanent.

Type: recall
Q: Why do you lose unsaved work in a power cut?
A: Unsaved work is only in RAM, which is wiped when power is lost.
Why: Saving writes it to storage.

Type: recall
Q: Why does a computer slow down when RAM is full?
A: The operating system moves data out to much slower storage (virtual memory), and has to keep swapping it back.
Why: Storage is thousands of times slower.

Type: recall
Q: Name three jobs of an operating system.
A: Any three of: sharing processor time between programs, managing memory, handling files, talking to hardware through drivers, security between users and programs.
Why: Windows, macOS, Linux, Android, iOS.

Type: explain
Q: In two to four sentences of your own, explain memory, storage and the operating system, with one specific example.
Model: RAM, random-access memory, is the computer's fast working space. It holds the programs and data in use right now, and it is volatile: it is wiped when the power goes off. Storage, a solid-state drive (SSD) or hard disk, is slower but permanent, keeping files when the power is off.
