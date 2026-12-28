---
id: deep-dive-devices-networ-3
title: Blockchain, two-factor logins, quantum computers, open source and data centres
unit: deep-dive-devices-networ
visuals: photo:Multi-factor authentication | links
builds_on: deep-dive-devices-networ-2
sources: Energy and AI: Executive summary, International Energy Agency => https://www.iea.org/reports/energy-and-ai/executive-summary ;; Satoshi Nakamoto publishes a paper introducing Bitcoin, HISTORY.com => https://www.history.com/this-day-in-history/satoshi-nakamoto-publishes-a-paper-introducing-bitcoin ;; Bitcoin white paper turns 15 years old, Blockworks => https://blockworks.co/news/bitcoin-anniversary-satoshi-nakamoto
---

## Why it matters

In this lesson: blockchain, two-factor authentication, quantum computing, open-source software and data centres.

These five ideas show up in headlines about crypto, hacked accounts, AI power bills and the future of computing. Each is often hyped or misunderstood, so a clear picture helps you protect your accounts and read the news critically.

## The basic idea

A **blockchain** is a shared record book copied across many computers. Records are grouped into blocks, and each block contains a fingerprint (hash) of the one before it, so changing an old record would break every later link. It was introduced for Bitcoin, described in a 2008 paper by someone using the name Satoshi Nakamoto; the network started in January 2009.

**Two-factor authentication (2FA)** asks for two different kinds of proof: something you know (a password) plus something you have (a phone app code or security key). A stolen password alone is no longer enough.

A **qubit**, the unit of a quantum computer, can hold a blend of 0 and 1 until it is measured. Working with many qubits together lets quantum computers attack certain problems, such as simulating molecules or factoring huge numbers, in ways ordinary computers cannot. Today's machines are still small and error-prone.

**Open-source software** publishes its code for anyone to read, use and improve. Linux, Firefox and Android's core are examples. Companies use it because it is free to adopt, can be checked for security flaws, and is improved by many contributors.

## How it works

A **data centre** is a warehouse of servers that hosts websites, cloud storage and AI. The servers run around the clock, and almost all the electricity they use ends up as heat, so cooling adds a large extra load.

Example: The International Energy Agency (IEA) estimated in 2025 that data centres used about 415 terawatt-hours (TWh) of electricity in 2024, around 1.5% of the world's total, and projected about 945 TWh by 2030, largely because of AI. That is 945 / 415 = about 2.3 times as much. Spread over six years, it works out to growth of nearly 15% a year, since 1.147 multiplied by itself six times is about 2.28.

## Watch out for

A blockchain makes records hard to change after the fact, but it cannot make them true. If someone enters false information, the chain preserves the falsehood just as faithfully. Likewise, 2FA by text message is better than nothing but weaker than an authenticator app or security key, because a scammer can sometimes take over your phone number.

## Questions

Type: short
Q: What links each block in a blockchain to the one before it?
A: A hash of the previous block
Also: the previous block's hash ; a fingerprint of the earlier block
Choices: A password ; The date only ; The owner's name
Why: Change an old block and its hash changes, breaking every later link.

Type: short
Q: Under what name was the 2008 Bitcoin paper published?
A: Satoshi Nakamoto
Also: Nakamoto
Choices: Vitalik Buterin ; Hal Finney ; Nick Szabo
Why: The author's real identity has never been confirmed.

Type: short
Q: Which pair counts as true two-factor authentication?
A: A password and a code from your phone
Also: password plus phone code ; something you know and something you have
Choices: A password and a security question ; Two different passwords ; A username and a password
Why: The factors must be different kinds of proof; two things you know are still one factor.

Type: short
Q: What can a qubit do that an ordinary bit cannot?
A: Hold a blend of 0 and 1 until measured
Also: superposition ; be 0 and 1 at once
Choices: Store a whole byte ; Work without electricity ; Never make errors
Why: This superposition, combined across many qubits, is what quantum algorithms exploit.

Type: short
Q: About what share of the world's electricity did data centres use in 2024, according to the IEA?
A: About 1.5%
Also: 1.5% ; 1.5 percent
Choices: About 0.1% ; About 15% ; About 40%
Why: That was about 415 terawatt-hours.

Type: short
Q: Which of these is open-source software?
A: Linux
Also: Firefox ; the Linux kernel
Choices: Microsoft Windows ; Apple iOS ; Adobe Photoshop
Why: Linux's source code is public and maintained by thousands of contributors.

Type: explain
Q: Why does a data centre's electricity bill include much more than the power the servers use?
Model: Nearly all the electricity a server uses turns into heat, and that heat must be removed nonstop or the chips will throttle or fail. Chillers, fans and pumps for cooling, plus power conversion losses, add a large extra load on top of the computing itself.
Why: Cooling is the hidden second half of a data centre's energy use.
