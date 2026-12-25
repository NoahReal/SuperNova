---
id: memory
title: Memory, storage and the operating system
unit: machine
visuals: photo:Random-access memory | cmap:RAM ; Storage ; Memory hierarchy ; Virtual memory ; Operating system
photo_from: pre-course-computer-science/extended-core-1
builds_on: cpu
sources: Memory hierarchy, Wikipedia => https://en.wikipedia.org/wiki/Memory_hierarchy ;; Random-access memory, Wikipedia => https://en.wikipedia.org/wiki/Random-access_memory ;; Virtual memory, Wikipedia => https://en.wikipedia.org/wiki/Virtual_memory ;; Operating system, Wikipedia => https://en.wikipedia.org/wiki/Operating_system
---

## Why it matters

In this lesson: RAM versus storage, the memory hierarchy, the operating system and virtual memory.

Why does a computer slow down with too many tabs open? Why do you lose unsaved work in a power cut? Both come down to the difference between memory and storage, and to the operating system that juggles them.

## The basic idea

**RAM** (random-access memory) is the computer's fast working space. It holds the programs and data in use right now, and it's **volatile**: it's wiped when the power goes off. **Storage**, a solid-state drive (SSD) or hard disk, is slower but permanent, keeping your files when the power is off. Saving a file means copying it from RAM to storage.

These form a **memory hierarchy**. At the top are tiny, very fast registers and caches inside the CPU, then RAM, then storage. Each level down is bigger, cheaper per gigabyte and slower.

## How it works

The **operating system** (OS), such as Windows, macOS, Linux, Android or iOS, manages all of this. It decides which programs get processor time, gives each program its own section of memory, handles files and talks to hardware through drivers.

With **virtual memory**, the OS gives every program the illusion of a large private memory. When RAM fills up, it moves less-used data out to storage and brings it back when needed. Because storage is far slower, the computer grinds when that happens, which is why too many open tabs make everything sluggish.

Example: Reading from the CPU's cache takes about 1 nanosecond (a billionth of a second); from RAM, about 100 nanoseconds; from an SSD, around 100,000 nanoseconds. Those numbers are too small to feel, so stretch them to human scale:

```python
latency_ns = {"CPU cache": 1, "RAM": 100, "SSD": 100_000}

def human(seconds):
    if seconds < 60:
        return f"{seconds} second" + ("" if seconds == 1 else "s")
    if seconds < 3600:
        return f"{seconds / 60:.1f} minutes"
    return f"{seconds / 3600:.1f} hours"

# Pretend each nanosecond lasts one whole second.
for level, ns in latency_ns.items():
    print(f"{level}: {ns:,} ns, like waiting {human(ns)}")
```

It prints `1 second` for the cache, `1.7 minutes` for RAM and `27.8 hours` for the SSD: 100,000 seconds ÷ 3,600 = 27.8. If fetching from cache were like grabbing a pen from your desk, fetching from the SSD would be like waiting more than a day for a delivery. Much of making software fast is keeping the data it needs in the faster levels.

## Watch out for

More storage doesn't make a computer faster; more RAM often does, if you run many programs at once. And restarting often fixes problems because it clears RAM and starts programs fresh, removing whatever tangled state had built up.

## Questions

Type: short
Q: What happens to the contents of RAM when the power goes off?
A: They are lost
Also: wiped ; erased
Choices: They are saved to the cloud ; They move to the CPU ; Nothing, RAM is permanent
Why: RAM is volatile, which is why unsaved work disappears in a power cut.

Type: short
Q: Which is fastest to read from?
A: The CPU cache
Also: cache
Choices: RAM ; An SSD ; A hard disk
Why: The higher in the hierarchy, the faster and smaller the memory.

Type: short
Q: What does saving a file do?
A: Copies it from RAM to permanent storage
Also: writes it to storage
Choices: Moves it into the CPU cache ; Deletes it from storage ; Sends it to the printer
Why: Storage keeps data when the power is off; RAM doesn't.

Type: short
Q: Which of these is an operating system?
A: Linux
Choices: Python ; Chrome ; Excel
Why: Windows, macOS, Linux, Android and iOS manage the hardware for other programs.

Type: short
Q: What does virtual memory do when RAM fills up?
A: Moves less-used data out to storage
Also: swaps data to disk
Choices: Shuts the computer down ; Deletes the oldest program ; Doubles the RAM
Why: It keeps programs running, but slowly, because storage is far slower.

Type: short
Q: If a cache read took one second, about how long would an SSD read take?
A: More than a day
Also: about 28 hours ; 27.8 hours
Choices: About two seconds ; About one minute ; About a year
Why: 100,000 times slower: 100,000 seconds is about 27.8 hours.

Type: short
Q: Why do too many open browser tabs slow a computer down?
A: RAM fills up and the OS moves data out to slower storage
Also: virtual memory swapping ; RAM runs out
Choices: The screen gets too bright ; The internet gets tired ; The CPU runs out of transistors
Why: Swapping to storage is far slower than working in RAM.
