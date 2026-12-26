---
id: extended-core-1
title: Inside a computer, from bits and bytes to source code
unit: extended-core
visuals: photo:Random-access memory | links
photo_from: pre-course-computer-science/extended-core-1
sources: Byte, Wikipedia => https://en.wikipedia.org/wiki/Byte ;; Binary prefix, Wikipedia => https://en.wikipedia.org/wiki/Binary_prefix ;; Von Neumann architecture, Wikipedia => https://en.wikipedia.org/wiki/Von_Neumann_architecture ;; Source code, Wikipedia => https://en.wikipedia.org/wiki/Source_code
---

## Why it matters

In this lesson: what a computer is, the CPU, RAM, storage, the operating system, binary, bits and bytes, and source code.

You buy a "1 TB" drive and your computer says it holds 931 GB. Nothing was stolen; two definitions of a word collided. Knowing how computers count and where they keep things helps you make sense of specs, storage and why programs need to be translated before they run.

## The basic idea

A **computer** is a machine that follows stored instructions to process data. Almost every computer today follows the **stored-program** design described by John von Neumann in 1945: the instructions and the data live in the same memory, and a processor works through them.

The **CPU** (central processing unit) does the work, running billions of simple instructions per second. **RAM** is its fast working memory, holding the programs and data in use right now; it is wiped when power is cut. **Storage**, an SSD or hard drive, keeps files when the power is off but is much slower. The **operating system**, such as Windows, macOS, Linux, iOS or Android, manages all of it and gives apps a common way to use the hardware.

Everything inside is **binary**. A **bit** is a single 0 or 1. A **byte** is 8 bits, which gives 256 combinations, enough for one letter of basic English text. Bigger units stack up from there.

**Source code** is the text a programmer writes in a language like Python or C. The CPU can't read it directly; it only understands **machine code**, numeric instructions specific to its type of chip. A compiler or interpreter does the translation.

## How it works

There are two ways to count big amounts of bytes. Drive makers use the decimal SI meaning: a **kilobyte** is 1,000 bytes, a **gigabyte** is 10⁹ bytes and a **terabyte** is 10¹² bytes. Computers naturally count in powers of 2, where 2¹⁰ = 1,024. In 1998 the International Electrotechnical Commission named these binary units the **kibibyte** (KiB, 1,024 bytes), **mebibyte** (MiB) and **gibibyte** (GiB, 2³⁰ bytes).

Example: Work out how a "1 TB" drive appears in Windows, which counts in binary units but labels them "GB". The drive holds 1,000,000,000,000 bytes. One GiB is 2³⁰ = 1,073,741,824 bytes. Divide: 10¹² ÷ 1,073,741,824 ≈ 931.3. Windows shows about 931 "GB", which are really GiB. macOS has used decimal units since 2009, so a Mac shows the same drive as 1 TB.

## Watch out for

Don't mix up bits and bytes in internet speeds. Plans are sold in megabits per second (Mbps, small b), while files are measured in megabytes (MB, capital B). A 400 Mbps connection moves at most 50 megabytes per second, because each byte is 8 bits.

## Questions

Type: short
Q: How many bits are in a byte?
A: 8
Also: eight
Choices: 2 ; 10 ; 16
Why: Eight bits give 256 combinations.

Type: short
Q: Which part of a computer is fast working memory that is wiped when the power goes off?
A: RAM
Also: random-access memory ; main memory
Choices: The SSD ; The hard drive ; The operating system
Why: Storage keeps files without power; RAM does not.

Type: short
Q: Who described the stored-program design most computers still follow, in 1945?
A: John von Neumann
Also: von Neumann
Choices: Charles Babbage ; Steve Jobs ; Grace Hopper
Why: Instructions and data share the same memory in his design.

Type: short
Q: What kind of instructions can a CPU run directly?
A: Machine code
Also: machine language ; binary instructions
Choices: Python source code ; HTML ; English sentences
Why: Source code must be compiled or interpreted into machine code first.

Type: short
Q: How many bytes are in a kibibyte (KiB)?
A: 1,024
Also: 1024
Choices: 1,000 ; 1,000,000 ; 8
Why: Kibi means 2 to the power 10, while kilo means 1,000.

Type: short
Q: Why does Windows show a "1 TB" drive as about 931 GB?
A: The drive uses decimal terabytes, but Windows counts in binary gibibytes
Also: decimal vs binary units
Choices: Part of the drive is broken ; The operating system takes 69 GB ; Drive makers round up
Why: 10 to the power 12 divided by 2 to the power 30 is about 931.

Type: explain
Q: Why does a 400 Mbps internet plan download a file at no more than about 50 megabytes per second?
Model: Internet speeds are measured in megabits, while files are measured in megabytes, and one byte is 8 bits. Dividing 400 megabits per second by 8 gives 50 megabytes per second, before any slowdowns from the network.
Why: The small b and the capital B differ by a factor of 8.
