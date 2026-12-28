---
id: under-the-hood-2
title: Chip factories, encryption, machine learning, 5G and fibre
unit: under-the-hood
visuals: photo:Semiconductor fabrication plant | links
builds_on: under-the-hood-1
sources: TSMC foundry market share report (December 12, 2026), Focus Taiwan => https://focustaiwan.tw/business/202612120011 ;; Do Submarine Cables Account For Over 99% of Intercontinental Data Traffic?, TeleGeography => https://resources.telegeography.com/2023-mythbusting-part-3
---

## Why it matters

In this lesson: fabs and TSMC, public-key encryption, machine learning, 5G and fibre optics.

These five ideas sit behind news stories about chip shortages, data breaches, AI and faster phones. Knowing them helps you see why one company in Taiwan matters to the whole world economy, and why your messages stay private even on public Wi-Fi.

## The basic idea

A **fab** is a chip factory. Building one for the most advanced chips costs tens of billions of dollars, so most chip companies, including Apple, NVIDIA and AMD, design chips but pay someone else to make them. The biggest contract maker is **TSMC** (Taiwan Semiconductor Manufacturing Company), founded by Morris Chang in 1987. Research firm TrendForce put its share of the world's foundry revenue at a record 74% in the third quarter of 2026.

**Public-key encryption** gives each person two linked keys. The public key can be handed to anyone and is used to lock a message. Only the matching private key can unlock it. This solves an old problem: two strangers can talk securely without first meeting to swap a secret.

**Machine learning** flips ordinary programming around. Instead of a person writing rules ("if the email says 'free money', mark it spam"), the computer is shown thousands of labelled examples and adjusts itself until it finds the patterns on its own.

## How it works

**5G** mobile networks use more radio frequencies, including higher ones that carry more data but travel shorter distances. So 5G needs more, smaller cells, and in return gives faster speeds and lower delay (latency).

**Fibre optics** sends data as pulses of light through hair-thin glass strands. The light stays inside by bouncing off the walls of the strand (total internal reflection), so a signal can cross an ocean with only occasional boosting. Undersea fibre carries over 99% of traffic between continents.

Example: A toy version of RSA, the public-key system published in 1977. Pick two primes, 5 and 11; multiply them to get 55. The public key is the pair (3, 55) and the private key is (27, 55). To send the number 4, compute 4 x 4 x 4 = 64, and the remainder after dividing by 55 is 9. Only the private key holder can undo it: 9 raised to the power 27, divided by 55, leaves a remainder of 4. Real keys use primes hundreds of digits long, so finding the private key from the public one would take impossibly long.

## Watch out for

"Encrypted" does not always mean the company cannot read your data. In ordinary encryption the service holds the keys. Only **end-to-end** encryption keeps the keys on your device and the recipient's.

## Questions

Type: short
Q: What is a fab?
A: A factory that makes computer chips
Also: chip factory ; semiconductor fabrication plant
Choices: A chip design program ; A type of processor ; A data centre
Why: Short for fabrication plant, a fab turns silicon wafers into finished chips.

Type: short
Q: What share of global foundry revenue did TrendForce give TSMC for the third quarter of 2026?
A: About 74%
Also: 74% ; 74 percent
Choices: About 25% ; About 50% ; About 95%
Why: It was a record, up from about 72.5% the quarter before.

Type: short
Q: Why do companies like Apple and NVIDIA not make their own chips?
A: Advanced fabs cost tens of billions of dollars to build
Also: fabs are too expensive ; cost
Choices: It is illegal for them to own factories ; Their chips are made by hand ; They only make software
Why: Sharing one foundry's huge factories spreads that cost over many customers.

Type: short
Q: In public-key encryption, which key unlocks a message?
A: The private key
Also: private key ; the matching private key
Choices: The public key ; Any key with the same length ; A password the sender chooses
Why: The public key locks; only its matching private key unlocks.

Type: short
Q: How does machine learning differ from traditional programming?
A: It learns patterns from examples instead of following hand-written rules
Also: learns from data ; it learns from examples
Choices: It never uses data ; It runs only on quantum computers ; It follows rules a person types in
Why: The system adjusts itself to fit labelled examples, then applies what it found to new cases.

Type: short
Q: Why does 5G need more cell towers than older networks?
A: Its higher frequencies travel shorter distances
Also: higher frequencies have shorter range ; shorter range
Choices: 5G phones use less power ; 5G signals are weaker by law ; Older towers cannot be upgraded
Why: Higher frequencies carry more data but fade faster and are blocked more easily.

Type: short
Q: What keeps light inside an optical fibre?
A: Total internal reflection
Also: reflection off the walls ; internal reflection
Choices: Magnetism ; A metal coating that conducts electricity ; Air pressure
Why: Light hitting the glass boundary at a shallow angle bounces back in instead of escaping.

Type: short
Q: In the toy RSA example with public key (3, 55), what does the number 4 encrypt to?
A: 9
Also: nine
Choices: 12 ; 64 ; 4
Why: 4 cubed is 64, and 64 divided by 55 leaves a remainder of 9.
