---
id: under-the-hood-2
title: Chip fabs, encryption, machine learning, 5G and fibre
unit: under-the-hood
visuals: photo:Semiconductor fabrication plant | links
builds_on: under-the-hood-1
photo_from: how-modern-tech-works/under-the-hood-2
sources: RSA (cryptosystem), Wikipedia => https://en.wikipedia.org/wiki/RSA_(cryptosystem) ;; TSMC expands investments in the U.S. to $165 billion, Tom's Hardware => https://www.tomshardware.com/tech-industry/tsmc-expands-investments-in-the-u-s-to-usd165-billion-with-new-fabs-and-r-and-d-center-a-closer-look ;; 5G, Wikipedia => https://en.wikipedia.org/wiki/5G ;; Optical fiber, Wikipedia => https://en.wikipedia.org/wiki/Optical_fiber
---

## Why it matters

In this lesson: fabs and TSMC, encryption, machine learning, 5G and fibre optics.

These five technologies sit behind almost every news story about tech and geopolitics: chip factories in Taiwan, codes that quantum computers might break, AI that learns from data, and the towers and cables that carry it all.

## The basic idea

**Fabs and TSMC**: most chip companies, including Apple, Nvidia and AMD, design chips but don't make them. They send designs to a foundry, and Taiwan's TSMC makes most of the world's most advanced chips. This foundry model lets designers skip the cost of building fabs, which now run to tens of billions of dollars each; in 2025 TSMC said its total planned investment in Arizona would reach US$165 billion. Concentrating so much production in Taiwan creates a major geopolitical risk.

**Public-key encryption**: each person has two keys. The public key, shared openly, locks messages; only the matching private key unlocks them. It's secure because it relies on maths that is easy one way and extremely hard to reverse.

## How it works

**Machine learning** flips traditional programming. Instead of writing rules, you give the computer examples, and training adjusts its parameters to reduce error. The weakness is that models inherit biases in their data and can fail badly on situations unlike anything they trained on.

**5G** gets its speed partly from higher frequencies, including millimetre waves, which carry more data but travel shorter distances and are blocked by walls. That's why 5G needs many more, smaller cells, which makes it expensive to build.

**Fibre optics** sends light pulses through glass strands thinner than a hair. Light that hits the edge of the core at a shallow angle bounces back inside, an effect called total internal reflection, so the signal travels many kilometres with little loss. Cables on the seabed can still be cut by ship anchors.

Example: The RSA system, published in 1977 by Ron Rivest, Adi Shamir and Leonard Adleman, rests on a lopsided problem. Multiplying two primes is easy: 61 × 53 = 3,233. But given only 3,233, finding which two primes made it takes trial and error. With small numbers that's quick, but real RSA keys use numbers about 617 digits long, and no ordinary computer can factor them in any practical time. A large enough quantum computer, running Peter Shor's 1994 algorithm, could do it, which is why new "post-quantum" encryption is being rolled out now.

## Watch out for

"Encrypted" doesn't always mean only you and the other person can read it. Many services encrypt data in transit and on their servers but hold the keys themselves. Only end-to-end encryption keeps the keys solely on your devices.

## Questions

Type: short
Q: What does a foundry like TSMC do?
A: Manufactures chips that other companies design
Choices: Designs chips but never builds them ; Sells phones to consumers ; Mines silicon from the ground
Why: The foundry model lets firms like Nvidia design chips without owning fabs.

Type: short
Q: In public-key encryption, which key unlocks a message?
A: The private key
Also: the matching private key
Choices: The public key ; Any key with the same length ; The website's password
Why: Anyone can lock with the public key, but only the private key holder can unlock.

Type: short
Q: What is 61 × 53, the easy direction of the RSA example?
A: 3,233
Also: 3233
Choices: 3,023 ; 3,323 ; 3,433
Why: Multiplying is easy; recovering 61 and 53 from 3,233 alone is the hard part.

Type: short
Q: How does machine learning differ from traditional programming?
A: It learns patterns from data instead of following hand-written rules
Choices: It needs no computer ; It always gives correct answers ; It only works on images
Why: Training adjusts parameters so the model's errors shrink.

Type: short
Q: Why does 5G need many more cells than 4G?
A: Its higher frequencies travel shorter distances
Choices: 5G phones have weaker batteries ; 5G uses fibre instead of radio ; 5G only works indoors
Why: Millimetre waves carry lots of data but fade quickly and are blocked by walls.

Type: short
Q: What keeps light inside an optical fibre?
A: Total internal reflection
Choices: Magnetic fields ; Mirrors every few metres ; Electric current in the glass
Why: Light hitting the core's edge at a shallow angle bounces back inside.

Type: explain
Q: Why are governments worried that so many advanced chips are made in Taiwan?
Model: TSMC makes most of the world's most advanced chips there, and phones, cars, data centres and weapons all depend on them. A blockade, conflict or natural disaster could halt supply worldwide, so the US, Japan and Europe are paying to build fabs elsewhere, such as TSMC's plants in Arizona.
Why: Concentrating a critical industry in one place creates a single point of failure.
