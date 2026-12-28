---
id: extra-depth-ii-1
title: Binary, bits and bytes, and the parts of a computer
unit: extra-depth-ii
visuals: photo:Central processing unit | links
sources: Werner Buchholz, Wikipedia => https://en.wikipedia.org/wiki/Werner_Buchholz ;; Werner Buchholz Coins the Term "Byte", History of Information => https://historyofinformation.com/detail.php?id=4305 ;; Latency Numbers Every Programmer Should Know, GitHub (Jonas Bonér) => https://gist.github.com/jboner/2841832?s=09
---

## Why it matters

In this lesson: binary, bits and bytes, the CPU, the GPU, RAM, the SSD and the operating system.

Every photo, song and message on your devices is stored as a long run of 0s and 1s. Once you see how those digits become letters and numbers, and which part of the computer handles them, spec sheets and storage sizes stop being mysterious.

## The basic idea

Computers use **binary**, base 2, because a circuit can reliably tell two states apart: current or no current, high voltage or low. Each 0 or 1 is a **bit**. Eight bits make a **byte**, a word Werner Buchholz coined at IBM in 1956, spelled with a "y" so it would not be confused with "bit". One byte can hold 2 to the power 8, or 256, different values, from 0 to 255.

In binary, each place is worth double the one to its right: 1, 2, 4, 8, 16, 32, 64, 128. The number 2026, for example, is 11111101010 in binary.

## How it works

The **CPU** (central processing unit) fetches instructions from memory, works them out and stores results, billions of times a second. It has a handful of powerful cores built for varied, step-by-step work. The **GPU** (graphics processing unit) has thousands of simpler cores that do the same operation on many numbers at once, ideal for drawing millions of pixels or training AI.

**RAM** holds the programs and data in use right now. It is fast but loses everything without power. The **SSD** keeps files permanently on flash memory. A main-memory read takes about 100 nanoseconds, while a random SSD read takes about 150,000, so programs load from the SSD into RAM before they run.

The **operating system** sits between programs and hardware. It decides which program runs on which core, gives each its own slice of RAM, keeps them from reading each other's memory, and handles files, screens and networks.

Example: Storing the word "Hi". In the ASCII code used since the 1960s, "H" is 72 and "i" is 105. 72 = 64 + 8, so "H" is 01001000. 105 = 64 + 32 + 8 + 1, so "i" is 01101001. The word takes two bytes, 16 bits. A 1,000-word essay of about 6,000 characters takes roughly 6,000 bytes, or 6 kilobytes, as plain text.

## Watch out for

Drive makers count a gigabyte as 1,000,000,000 bytes, but many operating systems count in powers of 2, where a "gigabyte" (strictly, a gibibyte) is 1,073,741,824 bytes. So a 1 TB drive shows up as about 931 "GB". No space is missing; the units differ.

## Questions

Type: short
Q: Why do computers use binary?
A: Circuits can reliably tell two states apart
Also: two states are easy to represent electronically ; on and off
Choices: Binary uses less electricity than decimal by law ; Early computers had only two keys ; It was the only maths known in 1940
Why: Distinguishing on from off is far more reliable than distinguishing ten voltage levels.

Type: short
Q: How many different values can one byte hold?
A: 256
Also: two hundred fifty-six ; 0 to 255
Choices: 8 ; 128 ; 1,024
Why: Eight bits give 2 to the power 8 combinations.

Type: short
Q: What is the decimal number 72 in 8-bit binary?
A: 01001000
Also: 1001000
Choices: 01110010 ; 00100100 ; 10001000
Why: 72 is 64 + 8, so only the 64 and 8 places are 1.

Type: short
Q: Who coined the word "byte"?
A: Werner Buchholz
Also: Buchholz
Choices: Alan Turing ; Grace Hopper ; Claude Shannon
Why: He named it at IBM in 1956, changing the spelling so it would not be misread as "bit".

Type: short
Q: Which chip has thousands of simple cores doing the same operation at once?
A: The GPU
Also: GPU ; graphics processing unit
Choices: The CPU ; The SSD controller ; The RAM
Why: That parallel design suits graphics and AI, while the CPU has fewer, more flexible cores.

Type: short
Q: Why does a 1 TB drive show up as about 931 GB on many computers?
A: The computer counts in powers of 2, the maker in powers of 10
Also: different units ; gibibytes vs gigabytes
Choices: The operating system uses the missing space ; The drive is faulty ; Formatting deletes 7% of the drive
Why: 1,000,000,000,000 divided by 1,073,741,824 is about 931.

Type: order
Q: Put these in order from fastest to slowest to read from.
Items: CPU cache ; RAM ; SSD ; Hard drive
Why: Each step down the list is bigger and cheaper per byte but slower.

Type: explain
Q: Why does a program have to be copied from the SSD into RAM before the CPU runs it?
Model: The CPU needs its next instructions within nanoseconds, and RAM answers in about 100 nanoseconds while an SSD takes around 150,000. Loading the program into RAM first keeps the CPU fed instead of waiting on storage for every instruction.
Why: RAM is the fast workspace; the SSD is the slower long-term shelf.
