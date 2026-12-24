---
id: extra-depth-ii-1
title: Binary and the core parts of a computer, in depth
unit: extra-depth-ii
visuals: photo:Central processing unit | links
photo_from: how-modern-tech-works/extra-depth-ii-1
sources: Binary number, Wikipedia => https://en.wikipedia.org/wiki/Binary_number ;; Byte, Wikipedia => https://en.wikipedia.org/wiki/Byte ;; Dynamic random-access memory, Wikipedia => https://en.wikipedia.org/wiki/Dynamic_random-access_memory ;; Flash memory, Wikipedia => https://en.wikipedia.org/wiki/Flash_memory
---

## Why it matters

In this lesson: binary, bits and bytes, the CPU, the GPU, RAM, SSDs and the operating system.

You already know what these parts are. This lesson goes a level deeper, into how numbers are actually stored and why each part behaves the way it does, which is what lets you read a spec sheet critically or debug a slow machine.

## The basic idea

Computers use **binary** because a circuit with two states, voltage high or low, is easy to build reliably and hard to misread, even with electrical noise. Each binary digit is a **bit**, and each position is worth double the one to its right: 1, 2, 4, 8, 16, 32, 64, 128. A **byte** is 8 bits, giving 2 to the power of 8, or 256, possible values (0 to 255). Text is stored as numbers too: in ASCII and Unicode, the capital letter A is 65, or 01000001.

## How it works

The **CPU** runs a cycle: fetch an instruction from memory, decode it, execute it, store the result. Billions of cycles per second, spread across several cores, give its speed. The **GPU** takes a different approach: thousands of simpler cores run the same instruction on many pieces of data at once, perfect for graphics and AI, which repeat one calculation across millions of numbers.

**RAM** is usually DRAM, which stores each bit as a charge in a tiny capacitor. The charge leaks, so the chip must refresh every bit many times a second, and all of it vanishes when power is cut. An **SSD** stores bits as charges trapped in flash memory cells, which keep their data without power. Each cell survives only a limited number of erase cycles, so the drive's controller spreads writes evenly across cells, a technique called wear levelling.

The **operating system** sits between programs and hardware. Its core, the kernel, schedules which program runs on each core, gives every program its own protected slice of memory, and handles files and devices, so one crashing app can't easily take down the rest.

Example: Read the binary byte 10110110. Add the place values where there's a 1: 128 + 32 + 16 + 4 + 2 = 182. Now a real puzzle: why does a new "1 TB" drive show as about 931 GB in Windows? Drive makers count in powers of 10, so 1 TB = 1,000,000,000,000 bytes. Windows counts a "GB" as 2 to the power of 30 = 1,073,741,824 bytes. Divide: 1,000,000,000,000 ÷ 1,073,741,824 ≈ 931. Nothing is missing; the two sides use different units. The official names for the binary units are kibibyte, mebibyte and gibibyte (KiB, MiB, GiB).

## Watch out for

A higher clock speed doesn't guarantee a faster chip. A newer CPU at 3 GHz can beat an older one at 4 GHz because it does more work per cycle, has more cache, or has more cores. Compare benchmarks on the tasks you actually do, not one number on the box.

## Questions

Type: short
Q: Why do computers use binary?
A: Two-state circuits are easy to build and hard to misread
Choices: Binary numbers take less space than decimal ; Early programmers preferred it ; It was required by law
Why: Telling "high" from "low" voltage is reliable even with electrical noise.

Type: short
Q: How many different values can one byte hold?
A: 256
Choices: 8 ; 128 ; 1,024
Why: 8 bits give 2 to the power of 8 = 256 values, from 0 to 255.

Type: short
Q: What decimal number is the binary byte 10110110?
A: 182
Choices: 178 ; 190 ; 214
Why: 128 + 32 + 16 + 4 + 2 = 182.

Type: short
Q: Why must DRAM be refreshed many times a second?
A: The charge in its tiny capacitors leaks away
Choices: To clear viruses from memory ; To cool the chip ; To save electricity
Why: Without refreshing, the stored bits would fade within moments.

Type: short
Q: What does an SSD's wear levelling do?
A: Spreads writes evenly across flash cells
Choices: Compresses files to save space ; Deletes old files automatically ; Cools the drive during heavy use
Why: Each flash cell survives a limited number of erase cycles, so even use extends the drive's life.

Type: short
Q: Why does a "1 TB" drive show as about 931 GB in Windows?
A: The maker counts powers of 10, Windows counts powers of 2
Also: different units
Choices: Part of the drive is broken ; The operating system takes 69 GB ; The drive is compressed
Why: 1,000,000,000,000 ÷ 1,073,741,824 ≈ 931.

Type: explain
Q: Why is a GPU much faster than a CPU for training neural networks, yet worse for running a web browser?
Model: Training repeats the same multiply-and-add on millions of numbers, which a GPU's thousands of simple cores can do at once. A browser is a tangle of different, branching tasks that each depend on the last, which suits a CPU's few powerful cores built for fast step-by-step work.
Why: Hardware wins when its design matches the shape of the work.
