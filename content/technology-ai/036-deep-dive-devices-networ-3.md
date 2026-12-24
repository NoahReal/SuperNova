---
id: deep-dive-devices-networ-3
title: Blockchains, logins, quantum computers, open source and data centres
unit: deep-dive-devices-networ
visuals: photo:Multi-factor authentication | links
builds_on: deep-dive-devices-networ-2
photo_from: how-modern-tech-works/deep-dive-devices-networ-3
sources: XZ Utils backdoor, Wikipedia => https://en.wikipedia.org/wiki/XZ_Utils_backdoor ;; Power usage effectiveness, Wikipedia => https://en.wikipedia.org/wiki/Power_usage_effectiveness ;; Blockchain, Wikipedia => https://en.wikipedia.org/wiki/Blockchain ;; Qubit, Wikipedia => https://en.wikipedia.org/wiki/Qubit
---

## Why it matters

In this lesson: blockchain, two-factor authentication, quantum computing, open-source software and data centres.

These five topics keep coming up in news about money, security and AI's energy use. Each one has a clever core idea and a weakness that matters just as much, and the weaknesses are where the real stories are.

## The basic idea

A **blockchain** is a shared ledger of records grouped into blocks, each linked to the one before by a cryptographic fingerprint. Change an old record and every later fingerprint breaks, so tampering is obvious. Consensus rules decide which new blocks everyone accepts. Some designs, like Bitcoin's, are deliberately slow and energy-heavy to make cheating expensive.

**Two-factor authentication** adds something you have, like a phone app or security key, to something you know, your password. A stolen password alone isn't enough, though text-message codes can be intercepted.

A **qubit** can sit in a mix of 0 and 1 until it's measured. Superposition and entanglement let quantum computers speed up certain problems, but qubits are fragile: heat, vibration and stray signals cause errors, which is the biggest obstacle today.

## How it works

Companies use **open-source software** because it's free, anyone can inspect it, and many contributors improve it. Linux runs most of the world's servers. The weakness is that crucial pieces are often maintained by one or two unpaid volunteers.

**Data centres** use huge amounts of energy because servers and cooling run nonstop, and AI is pushing demand up fast. Efficiency is measured by **PUE** (power usage effectiveness): total power used by the building divided by power used by the computers. A perfect score is 1.0. If a centre's servers use 100 MW and its PUE is 1.5, the building draws 150 MW; at a PUE of 1.1 it draws only 110 MW, saving 40 MW, enough for tens of thousands of homes.

Example: In March 2024, Microsoft engineer Andres Freund noticed that logins on his Linux test machine were taking about half a second longer than usual. He traced it to xz Utils, a small open-source compression tool found in many Linux systems, and discovered a hidden backdoor that could have let an attacker take control of servers worldwide. Someone using the name "Jia Tan" had spent about two years helping the project's overworked volunteer maintainer, earning trust and eventually the right to publish releases, before slipping in the malicious code. It was caught just before it reached most stable Linux releases.

## Watch out for

"Open source is safe because anyone can check it" is only true if someone actually does. The xz case was caught by luck, not by routine review. Popular projects need funding and more maintainers, not just users.

## Questions

Type: short
Q: Why is tampering with an old blockchain record easy to spot?
A: Changing it breaks the fingerprints of every later block
Choices: The record is printed on paper ; A bank checks each block daily ; Old blocks are deleted automatically
Why: Each block includes a cryptographic fingerprint of the one before it.

Type: short
Q: In two-factor authentication, what is the second factor usually?
A: Something you have, like a phone or security key
Choices: A second password ; Your username ; Your email address
Why: Combining something you know with something you have stops password-only attacks.

Type: short
Q: What is the biggest obstacle to building large quantum computers today?
A: Qubits are fragile and error-prone
Choices: Nobody knows how to program them ; They need too much storage ; They are too fast to measure
Why: Tiny disturbances cause errors that grow as more qubits are added.

Type: short
Q: A data centre's servers use 100 MW and its PUE is 1.5. How much power does the whole building draw?
A: 150 MW
Also: 150
Choices: 100 MW ; 66 MW ; 1,500 MW
Why: Total power = IT power × PUE = 100 × 1.5 = 150 MW.

Type: short
Q: What made Andres Freund suspect a problem in xz Utils in 2024?
A: Logins were taking about half a second longer than usual
Choices: His files were encrypted for ransom ; An antivirus alert appeared ; The software's website was hacked
Why: Noticing a tiny slowdown led him to a backdoor planted over two years.

Type: short
Q: What is a common weakness of important open-source projects?
A: They often rely on one or two unpaid maintainers
Choices: Their code is secret ; They can't run on servers ; They cost too much to license
Why: The xz attacker targeted exactly that by befriending an overworked volunteer.

Type: explain
Q: Why does a lower PUE matter so much as AI data centres grow?
Model: PUE measures how much extra power goes to cooling and other overhead beyond the computers themselves. At the scale of hundreds of megawatts, cutting PUE from 1.5 to 1.1 saves tens of megawatts, which lowers electricity bills, strain on local power grids and emissions.
Why: Small efficiency ratios turn into very large amounts of energy at data-centre scale.
