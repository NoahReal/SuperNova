---
id: computing-ai-1
title: Why chips, AI, the cloud, passwords and batteries work the way they do
unit: computing-ai
visuals: photo:Transistor | links
photo_from: how-modern-tech-works/computing-ai-1
sources: 2012 LinkedIn hack, Wikipedia => https://en.wikipedia.org/wiki/2012_LinkedIn_hack ;; Salt (cryptography), Wikipedia => https://en.wikipedia.org/wiki/Salt_(cryptography) ;; Graphics processing unit, Wikipedia => https://en.wikipedia.org/wiki/Graphics_processing_unit ;; Lithium-ion battery, Wikipedia => https://en.wikipedia.org/wiki/Lithium-ion_battery
---

## Why it matters

In this lesson: transistors and Moore's law, GPUs and AI, large language models, cloud computing, encryption and passwords, and batteries.

Each of these technologies has a "why" behind it: a reason it took over, and a limit that holds it back. Knowing both lets you understand tech news, from chip shortages to data breaches to why your phone battery fades after two years.

## The basic idea

For decades **chips got faster** because transistors kept shrinking. Smaller transistors switch faster, use less power each and cost less, so more fit on every chip. Now heat and the size of atoms slow that progress, so designers add more cores and build specialised chips instead.

**GPUs** took over AI because neural networks are mostly huge grids of multiplications. A GPU's thousands of simple cores run the same operation on different numbers at once. The cost is enormous energy use, memory bandwidth and money. **Large language models** run on those GPUs, predicting the next token from patterns in vast text, with attention letting each token weigh the relevant earlier ones. Because they model patterns, not verified facts, they can produce fluent errors called hallucinations.

## How it works

**Cloud computing** lets companies rent servers instead of buying them. Pooling many customers on shared hardware keeps machines busy, and businesses swap big fixed costs for bills that rise and fall with use. The risks are lock-in to one provider and outages that hit many customers at once.

**Passwords** should be stored as **hashes**, the output of a one-way function that can't easily be reversed. The site hashes what you type at login and compares. A **salt**, a random value added to each password before hashing, means two people with the same password get different hashes, so attackers can't use precomputed tables to crack millions at once.

**Lithium-ion batteries** dominate phones and electric cars because they pack a lot of energy per kilogram and recharge hundreds of times. Lithium ions shuttle between the electrodes, storing energy chemically. But they slowly degrade, can catch fire if damaged, and depend on mined metals like cobalt and nickel.

Example: In June 2012, about 6.5 million LinkedIn password hashes were posted on a Russian hacking forum. LinkedIn had used SHA-1, a fast hash, with no salt. Without salts, every account with the same password had the same hash, so cracking "123456" once unlocked every account that used it, and attackers broke a large share within days. In 2016 it emerged that the breach actually covered about 117 million accounts. That's 117 ÷ 6.5 = 18 times more than first reported.

## Watch out for

Hashing protects you only if the site does it well and you don't reuse passwords. If a site hashes poorly or you use the same password everywhere, a breach at one site can open your other accounts. A password manager and 2FA close that gap.

## Questions

Type: short
Q: Why did chips get faster for decades?
A: Transistors kept shrinking, so more fit and each switched faster
Choices: Chips got physically larger ; Computers ran on more electricity ; Programs became shorter
Why: Smaller transistors are faster, cheaper and use less power each.

Type: short
Q: What slows Moore's law today?
A: Heat and the physical limits of tiny transistors
Choices: A lack of programmers ; Government bans on chips ; Slow internet connections
Why: As transistors near atomic sizes, shrinking gets harder and hotter.

Type: short
Q: Why can a language model produce fluent but false statements?
A: It models likely text patterns, not verified facts
Choices: Its GPU overheats ; It reads too slowly ; Its context window is always empty
Why: Predicting plausible words is not the same as checking the truth.

Type: short
Q: What does a salt do when a password is hashed?
A: Makes identical passwords produce different hashes
Choices: Encrypts the whole website ; Makes the password shorter ; Lets the site read your password
Why: Salting stops attackers from cracking many accounts with one precomputed table.

Type: short
Q: How many LinkedIn accounts did the 2012 breach turn out to cover?
A: About 117 million
Also: 117 million
Choices: About 6.5 million ; About 1.17 million ; About 1.17 billion
Why: The first leak showed 6.5 million; the full set surfaced in 2016.

Type: short
Q: Why have lithium-ion batteries dominated phones and electric cars?
A: They store a lot of energy per kilogram and recharge many times
Choices: They never wear out ; They contain no metals ; They charge in one second
Why: High energy density and long cycle life beat older battery chemistries.

Type: explain
Q: Why does renting cloud servers often cost a business less than owning them?
Model: A company that owns servers must buy enough for its busiest moments, so they sit idle much of the time. A cloud provider pools many customers whose peaks come at different times, keeping its machines busy, so each customer pays only for what it actually uses.
Why: Sharing capacity raises utilisation, which lowers cost per unit of computing.
