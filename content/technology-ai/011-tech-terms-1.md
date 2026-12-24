---
id: tech-terms-1
title: Bits, bandwidth and how software gets built
unit: tech-terms
visuals: cmap:Bit / byte ; Bandwidth ; Latency ; Open source ; Front end / back end ; Full stack ; Framework | links
sources: Byte, Wikipedia => https://en.wikipedia.org/wiki/Byte ;; Bandwidth (computing), Wikipedia => https://en.wikipedia.org/wiki/Bandwidth_(computing) ;; Latency (engineering), Wikipedia => https://en.wikipedia.org/wiki/Latency_(engineering) ;; Open-source software, Wikipedia => https://en.wikipedia.org/wiki/Open-source_software
---

## Why it matters

In this lesson: bits and bytes, bandwidth, latency, open source, front end and back end, full stack and frameworks.

These words appear on internet plans, phone boxes and job postings. Understanding them stops you from overpaying for speed you don't need and helps you read a software job ad without guessing.

## The basic idea

A **bit** is the smallest piece of data: a single 0 or 1. A **byte** is 8 bits, enough to store one simple character such as the letter A. Bigger units step up by about 1,000 each: kilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB).

Internet speed has two separate parts. **Bandwidth** is how much data a connection can carry per second, usually in megabits per second (Mbps). **Latency** is the delay before data starts arriving, measured in milliseconds (ms). Bandwidth matters for downloading big files and streaming 4K; latency matters for video calls and online games, where every pause is noticed.

## How it works

Software is built in layers. The **front end** is what you see and click: web pages made with HTML for structure, CSS for style and JavaScript for behaviour. The **back end** runs on servers out of sight, storing data in databases and doing the work, often in languages like Python or JavaScript using Node.js. A **full-stack** developer works on both.

Few developers start from a blank page. A **framework** is a ready-made structure of code that handles common jobs, so you write only what's unique. React (from Meta) is a popular front-end framework; Django and Flask are back-end frameworks for Python.

Much of this code is **open source**: anyone can view, use and change it. Linux, started by Linus Torvalds in 1991, and the Python language are both open source and run huge parts of the internet.

Example: Your plan promises 100 Mbps and you want to download a 5 GB game. First convert bytes to bits: 5 GB is 5,000 MB, and 5,000 × 8 = 40,000 megabits. Then divide by the speed: 40,000 ÷ 100 = 400 seconds, or about 6.7 minutes. Latency is a different limit. Light in fibre travels about 200,000 km per second, so a signal crossing the roughly 4,600 km from Halifax to London needs at least 23 ms each way, no matter how much bandwidth you buy.

## Watch out for

Watch the capital letters. Internet speeds use small "b" for bits (Mbps), while file sizes use capital "B" for bytes (MB). Since a byte is 8 bits, a 100 Mbps connection downloads at most about 12.5 MB per second.

## Questions

Type: short
Q: How many bits are in one byte?
A: 8
Also: eight
Choices: 2 ; 10 ; 16
Why: A byte is 8 bits, enough to store one simple character.

Type: short
Q: Which measure describes the delay before data arrives?
A: Latency
Choices: Bandwidth ; Storage ; Resolution
Why: Latency is delay in milliseconds; bandwidth is how much data flows per second.

Type: short
Q: How long does a 5 GB download take at 100 Mbps?
A: About 400 seconds
Also: 400 seconds ; about 6.7 minutes ; 6.7 minutes
Choices: About 50 seconds ; About 20 seconds ; About 40 minutes
Why: 5 GB = 40,000 megabits, and 40,000 ÷ 100 = 400 seconds.

Type: short
Q: At most, how many megabytes per second can a 100 Mbps connection download?
A: About 12.5
Also: 12.5 MB per second ; 12.5
Choices: About 100 ; About 800 ; About 1.25
Why: Divide bits by 8 to get bytes: 100 ÷ 8 = 12.5.

Type: short
Q: Which of these is a front-end language that runs in your web browser?
A: JavaScript
Choices: SQL ; COBOL ; Linux
Why: HTML, CSS and JavaScript make up what you see and click on a web page.

Type: short
Q: What does a full-stack developer work on?
A: Both the front end and the back end
Choices: Only databases ; Only website design ; Only computer hardware
Why: "Full stack" covers every layer, from the page you see to the server behind it.

Type: short
Q: What does "open source" mean?
A: Anyone can view, use and change the code
Choices: The software is free of bugs ; The program runs without the internet ; Only the company can see the code
Why: Linux and Python are open source, so anyone can study and improve them.
