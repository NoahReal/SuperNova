---
id: binary
title: Bits, bytes and binary
unit: machine
visuals: cmap:Bits ; Binary numbers ; Bytes ; Encoding text ; Kilobytes to terabytes
sources: Binary number, Wikipedia => https://en.wikipedia.org/wiki/Binary_number ;; Byte, Wikipedia => https://en.wikipedia.org/wiki/Byte ;; UTF-8, Wikipedia => https://en.wikipedia.org/wiki/UTF-8 ;; Unicode, Wikipedia => https://en.wikipedia.org/wiki/Unicode
---

## Why it matters

In this lesson: bits, binary numbers, bytes, encoding text, hexadecimal and kilobytes to terabytes.

Every photo, song, message and program on your phone is stored as a long string of 0s and 1s. Once you see how, the digital world becomes far less mysterious, and you'll understand everyday things like why your "100 megabit" internet downloads files at about 12 megabytes a second.

## The basic idea

A **bit** is the smallest unit of information: 0 or 1, off or on. Computers use bits because electronic switches have two reliable states that are easy to build and hard to confuse.

**Binary** is counting in base 2. In everyday base 10, each place is worth ten times the one to its right. In binary, each place is worth double: 1, 2, 4, 8, 16 and so on. So binary 1011 means 8 + 0 + 2 + 1 = 11.

Eight bits make a **byte**. A byte can hold 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256 different values, from 0 to 255.

## How it works

Everything else is a code agreed on top of bits. Text uses character codes: in ASCII and Unicode, the letter A is 65, or 01000001. **Unicode** now covers over 150,000 characters, including every major writing system and emoji. Most of the web stores it as **UTF-8**, which uses one byte for plain English letters and two to four bytes for others. A colour on screen is usually three bytes: red, green and blue.

Programmers also use **hexadecimal**, base 16, because one hex digit stands for exactly four bits. Web colours are written this way: `#FF0000` is pure red, with FF (255) red, 00 green and 00 blue.

Sizes grow in steps of about a thousand: a kilobyte (KB) is about a thousand bytes, a megabyte (MB) a million, a gigabyte (GB) a billion and a terabyte (TB) a trillion. A page of text is a few kilobytes, a song a few megabytes and a movie a few gigabytes.

Example: You can check all of this in Python:

```python
print(bin(11))               # 0b1011
print(int("1011", 2))        # 11
print(ord("A"), format(ord("A"), "08b"))
print("Café".encode("utf-8"))
print(len("Café"), "characters,", len("Café".encode("utf-8")), "bytes")
print(int("FF", 16))         # 255
```

It prints `0b1011`, `11`, then `65 01000001` for the letter A. "Café" becomes `b'Caf\xc3\xa9'`: C, a and f take one byte each, but é takes two, so the 4-character word is 5 bytes. The last line confirms hex FF is 255.

## Watch out for

Internet speeds are quoted in **bits** per second, but file sizes in **bytes**. Divide by 8 to compare: a 100 megabit-per-second connection downloads about 100 ÷ 8 = 12.5 megabytes per second at best.

## Questions

Type: short
Q: What is binary 1101 in decimal?
A: 13
Choices: 11 ; 1101 ; 14
Why: 8 + 4 + 0 + 1 = 13.

Type: short
Q: How many different values can one byte hold?
A: 256
Choices: 8 ; 255 ; 1,024
Why: Eight bits give 2 to the power 8 combinations, from 0 to 255.

Type: short
Q: Why do computers use binary?
A: Electronic switches have two reliable states, on and off
Also: two states ; on and off
Choices: Binary takes less paper ; Programmers prefer short numbers ; Base 10 was patented
Why: Two states are easy to build and hard to confuse, so they map neatly to 0 and 1.

Type: short
Q: Which number stands for the letter A in ASCII and Unicode?
A: 65
Choices: 1 ; 97 ; 255
Why: A is 65, or 01000001 in binary; lowercase a is 97.

Type: short
Q: How many bytes does "Café" take in UTF-8?
A: 5
Also: five
Choices: 4 ; 8 ; 32
Why: C, a and f take one byte each, and é takes two.

Type: short
Q: What does the web colour `#00FF00` show?
A: Pure green
Also: green
Choices: Pure red ; Pure blue ; Black
Why: The three pairs are red, green and blue; FF is full green.

Type: short
Q: A connection runs at 80 megabits per second. Roughly how many megabytes per second is that?
A: 10 megabytes per second
Also: 10 ; 10 MB/s
Choices: 80 megabytes per second ; 640 megabytes per second ; 1 megabyte per second
Why: Divide by 8 bits per byte: 80 ÷ 8 = 10.
