---
id: deep-dive-devices-networ-1
title: Wireless links, memory and processor cores
unit: deep-dive-devices-networ
visuals: photo:Bluetooth | links
photo_from: how-modern-tech-works/deep-dive-devices-networ-1
sources: Amdahl's law, Wikipedia => https://en.wikipedia.org/wiki/Amdahl%27s_law ;; CPU cache, Wikipedia => https://en.wikipedia.org/wiki/CPU_cache ;; Bluetooth, Wikipedia => https://en.wikipedia.org/wiki/Bluetooth ;; Solid-state drive, Wikipedia => https://en.wikipedia.org/wiki/Solid-state_drive
---

## Why it matters

In this lesson: Wi-Fi versus cellular, Bluetooth, the operating system's role, RAM versus storage, SSDs versus hard drives, CPU cores and cache.

Spec sheets throw these terms at you when you buy a laptop or phone. Knowing what each really does helps you spend money where it counts and explains why a "faster" device sometimes doesn't feel faster at all.

## The basic idea

**Wi-Fi versus cellular**: Wi-Fi is a short-range local network that uses unlicensed radio bands anyone can use, so it's cheap but slows down when many neighbours crowd the same channels. Cellular uses licensed spectrum that carriers pay billions for, with towers covering wide areas; its limit is coverage. **Bluetooth** is built for short-range, low-power links. Classic Bluetooth hops among 79 channels about 1,600 times a second to dodge interference, but its range and bandwidth are limited.

The **operating system** manages the hardware: it schedules which program gets the CPU, hands out memory and controls access to files and devices. Because every app depends on it, an OS bug can affect them all.

## How it works

Memory comes in tiers, from small and fast to big and slow. **Cache** is a tiny amount of very fast memory right on the CPU, holding the data used most often; fetching from it takes about a nanosecond. **RAM** is the working memory for open programs; a trip there takes roughly 100 times longer than cache, and it loses everything when the power goes off. **Storage** keeps data permanently. An **SSD** uses flash chips with no moving parts, so it answers in microseconds; a **hard drive** must spin a platter and move an arm, taking milliseconds. SSD cells do wear out after many writes, but modern drives spread writes around to last years.

A **multi-core CPU** runs several tasks in parallel on separate cores. But software must be written to split its work, and more cores don't speed up a task that has to run step by step.

Example: In 1967 computer architect Gene Amdahl described the limit, now called Amdahl's law. Suppose half of a program's work can run in parallel and half must run in order. On 8 cores, the parallel half takes 0.5 ÷ 8 = 0.0625 of the original time, but the serial half still takes 0.5. Total: 0.5 + 0.0625 = 0.5625, so the speed-up is 1 ÷ 0.5625, about 1.8 times. Eight cores, less than double the speed. Even with infinite cores, this program could never run more than 2 times faster.

## Watch out for

More RAM doesn't give you more storage, and a bigger drive doesn't make apps run faster. If your computer slows down with many tabs open, you need RAM; if it says the disk is full, you need storage. Swapping an old hard drive for an SSD is often the cheapest way to make an old laptop feel new.

## Questions

Type: short
Q: What is the key difference between Wi-Fi and cellular spectrum?
A: Wi-Fi uses unlicensed bands, while cellular uses licensed spectrum
Choices: Wi-Fi uses cables, while cellular uses radio ; Wi-Fi is long-range, while cellular is short-range ; Wi-Fi is always encrypted, while cellular never is
Why: Unlicensed bands are free to use but crowded; carriers pay for exclusive licensed bands.

Type: short
Q: How does classic Bluetooth avoid interference?
A: It hops rapidly between many channels
Also: frequency hopping
Choices: It switches to fibre-optic cable ; It uses very high power ; It only works when Wi-Fi is off
Why: Hopping about 1,600 times a second across 79 channels dodges crowded frequencies.

Type: short
Q: Which memory tier sits right on the CPU and is the fastest?
A: Cache
Choices: RAM ; SSD ; Hard drive
Why: Cache holds the most-used data and answers in about a nanosecond.

Type: short
Q: Why is an SSD faster than a hard drive?
A: It has no moving parts
Choices: It has more spinning platters ; It stores less data ; It uses magnetic tape
Why: A hard drive must physically spin and move an arm, which takes milliseconds.

Type: short
Q: Using Amdahl's law, how much faster does a half-parallel program run on 8 cores?
A: About 1.8 times
Also: 1.8 ; about 1.78 times
Choices: 8 times ; 4 times ; 1.2 times
Why: 0.5 + 0.5 ÷ 8 = 0.5625 of the original time, and 1 ÷ 0.5625 ≈ 1.8.

Type: short
Q: Your laptop slows down with 40 browser tabs open. What would help most?
A: More RAM
Choices: A bigger hard drive ; A brighter screen ; A faster Wi-Fi router
Why: Open programs live in RAM; when it fills up, the system slows dramatically.

Type: explain
Q: Why doesn't doubling the number of CPU cores double the speed of most programs?
Model: Only part of most programs can be split into pieces that run at the same time; the rest has to run step by step on one core. Extra cores speed up the parallel part, but the serial part takes just as long, so it sets a hard limit on the overall gain, as Amdahl's law shows.
Why: The slowest, non-parallel part of a task decides how much extra hardware can help.
