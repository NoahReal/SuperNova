---
id: binary
title: Bits, bytes and binary
unit: machine
visuals: cmap:Bits ; Binary numbers ; Bytes ; Encoding text ; Kilobytes to terabytes
---

## Why it matters

Every photo, song, message and program on your phone is stored as a long string of 0s and 1s. Once you see how, the whole digital world becomes less mysterious.

## The basic idea

A bit is the smallest unit of information: 0 or 1, off or on. Computers use bits because electronic switches have two reliable states, easy to build and hard to confuse.

Binary is counting in base 2. Each place is worth double the one to its right: 1, 2, 4, 8, 16 and so on. So binary 1011 means 8 + 0 + 2 + 1 = 11. Eight bits make a byte, which can hold 256 different values, 0 to 255.

## How it works

Everything else is a code agreed on top of bits. Text uses character codes: in ASCII and Unicode, the letter A is 65, or 01000001. Unicode covers over 150,000 characters, including every major script and emoji. A colour on screen is usually three bytes, for red, green and blue.

Sizes grow in steps of about a thousand: a kilobyte (KB) is about a thousand bytes, a megabyte (MB) a million, a gigabyte (GB) a billion, a terabyte (TB) a trillion. A page of text is a few kilobytes; a song a few megabytes; a movie a few gigabytes.

## A closer look

Programmers also use hexadecimal, base 16, because each hex digit stands for exactly four bits. Web colours are written this way: #FF0000 is pure red, FF (255) red, 00 green, 00 blue. In Python you can try it yourself: bin(11) gives '0b1011' and int('1011', 2) gives 11.

## Watch out for

Internet speeds are usually quoted in bits per second, file sizes in bytes; a 100 megabit-per-second connection downloads about 12.5 megabytes per second.
## Questions

Type: short
Q: What is binary 1101 in decimal?
A: 13.
Also: 13
Why: 8 + 4 + 0 + 1.

Type: short
Q: How many different values can one byte hold?
A: 256.
Also: 256
Why: Eight bits: 2 to the power 8.

Type: recall
Q: Why do computers use binary?
A: Electronic switches have two reliable states, on and off, which are easy to build and hard to confuse.
Why: Two states map to 0 and 1.

Type: short
Q: A connection runs at 80 megabits per second. Roughly how many megabytes per second is that?
A: 10 megabytes per second.
Also: 10 ; 10 MB/s ; 10 megabytes per second
Why: Divide by 8 bits per byte.

Type: explain
Q: In two to four sentences of your own, explain bits, bytes and binary, with one specific example.
Model: A bit is the smallest unit of information: 0 or 1, off or on. Computers use bits because electronic switches have two reliable states, easy to build and hard to confuse.
