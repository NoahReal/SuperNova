---
id: how-tech-works-1
title: Inside a computer
unit: how-tech-works
visuals: photo:Operating system | links
sources: Transistor, Wikipedia => https://en.wikipedia.org/wiki/Transistor ;; Central processing unit, Wikipedia => https://en.wikipedia.org/wiki/Central_processing_unit ;; Intel 4004, Wikipedia => https://en.wikipedia.org/wiki/Intel_4004 ;; Apple M1, Wikipedia => https://en.wikipedia.org/wiki/Apple_M1
---

## Why it matters

In this lesson: what a computer is, transistors, the CPU, the GPU, RAM, storage, the operating system and programming languages.

Your phone, laptop and game console are all built from the same handful of parts. Knowing what each part does helps you buy the right device, understand spec sheets, and see why AI companies fight over chips.

## The basic idea

A computer is a machine that follows instructions stored in its memory. Every instruction is tiny: add two numbers, compare two numbers, move a number somewhere else. The power comes from speed. A modern processor does billions of these steps every second, all on **binary** numbers made of 0s and 1s.

Those 0s and 1s live in **transistors**, tiny electronic switches that are either on or off. Wire them together and they form logic gates that can add, compare and remember. The transistor was invented at Bell Labs in 1947 by John Bardeen, Walter Brattain and William Shockley, who later shared a Nobel Prize for it.

## How it works

The **CPU** (central processing unit) is the general-purpose brain. Over and over it fetches an instruction, decodes it and executes it. Its speed is given in gigahertz (GHz), billions of cycles per second, and in **cores**, separate processors on one chip that work side by side.

The **GPU** (graphics processing unit) has thousands of smaller, simpler cores that all do maths at once. It was built to draw game graphics, but the same skill makes it the engine of AI training.

**RAM** is fast working memory for whatever you're doing right now; it is wiped when the power goes off. **Storage** keeps files for the long term: an SSD stores them on flash chips, while an older hard drive (HDD) uses spinning magnetic platters.

The **operating system** (Windows, macOS, Linux, iOS, Android) manages all this hardware and lets apps share it. Apps are written in **programming languages** such as Python, JavaScript or C, which humans can read. A compiler or interpreter translates that code into machine instructions the CPU understands.

Example: Intel's 4004, the first commercial microprocessor, came out in 1971 with about 2,300 transistors. Apple's M1 chip, released in 2020 for Macs, has about 16 billion. Divide the two: 16,000,000,000 ÷ 2,300 is roughly 7 million. In under 50 years, chips went from thousands of switches to billions on a piece of silicon about the size of a fingernail.

## Watch out for

RAM and storage are often confused because both are called "memory". More RAM lets you run more things at once smoothly; more storage lets you keep more files. Buying a 1 TB phone doesn't make apps run faster, and adding RAM doesn't give you room for more photos.

## Questions

Type: short
Q: Which part of a computer is the tiny on-off switch that chips are built from?
A: The transistor
Also: transistor
Choices: The capacitor ; The resistor ; The fuse
Why: Billions of transistors form the logic gates that compute and store bits.

Type: short
Q: Where was the transistor invented in 1947?
A: Bell Labs
Choices: IBM ; Intel ; Xerox PARC
Why: Bardeen, Brattain and Shockley built it at Bell Labs and later shared the Nobel Prize.

Type: short
Q: Which chip has thousands of small cores and powers most AI training?
A: The GPU
Also: GPU ; graphics processing unit
Choices: The CPU ; The SSD ; The modem
Why: GPUs do many calculations in parallel, which is exactly what neural networks need.

Type: short
Q: Which kind of memory is wiped when the power is turned off?
A: RAM
Choices: SSD ; Hard drive ; USB flash drive
Why: RAM is fast, temporary working memory; storage keeps files without power.

Type: short
Q: What does an SSD use to store data?
A: Flash chips
Also: flash memory
Choices: Spinning magnetic platters ; Magnetic tape ; Optical discs
Why: Spinning platters belong to hard drives; SSDs have no moving parts.

Type: short
Q: Which of these is an operating system?
A: Android
Choices: Python ; Chrome ; Nvidia
Why: Android manages a phone's hardware and runs its apps; Python is a programming language.

Type: short
Q: Roughly how many times more transistors does Apple's M1 (about 16 billion) have than the 1971 Intel 4004 (about 2,300)?
A: About 7 million times
Choices: About 7,000 times ; About 700 times ; About 7 billion times
Why: 16,000,000,000 ÷ 2,300 is roughly 7,000,000.
