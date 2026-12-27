---
id: encryption
title: Encryption and public keys
unit: security
visuals: photo:Public-key cryptography | cmap:Encryption ; Symmetric keys ; Public-key cryptography ; Digital signatures ; TLS
photo_from: computer-science-fundamentals/systems-databases-networ-2
builds_on: cloud-apis
sources: Public-key cryptography, Wikipedia => https://en.wikipedia.org/wiki/Public-key_cryptography ;; RSA (cryptosystem), Wikipedia => https://en.wikipedia.org/wiki/RSA_(cryptosystem) ;; NIST Releases First 3 Finalized Post-Quantum Encryption Standards, NIST => https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards ;; End-to-end encryption, Wikipedia => https://en.wikipedia.org/wiki/End-to-end_encryption
---

## Why it matters

In this lesson: symmetric encryption, public-key cryptography, RSA, digital signatures, how HTTPS combines them, and post-quantum cryptography.

Every time you log in, pay online or send a message, encryption protects you. Public-key cryptography solved a problem that puzzled people for centuries: how to share a secret with a stranger you have never met, over a channel anyone can listen to.

## The basic idea

**Encryption** scrambles data so only someone with the right key can read it. In **symmetric** encryption, such as AES, the same key locks and unlocks. It is very fast, but both sides need the key, and sending it safely is the hard part.

**Public-key cryptography**, published by Whitfield Diffie and Martin Hellman in 1976, with the RSA system by Ron Rivest, Adi Shamir and Leonard Adleman following in 1977, uses a pair of keys. The **public key** can be shared with anyone and used to lock a message. Only the matching **private key**, kept secret, can unlock it.

The same pair creates **digital signatures**. Something signed with a private key can be checked by anyone with the public key, proving who sent it and that it was not changed. Software updates and HTTPS certificates rely on this. In practice, systems combine both kinds: HTTPS uses public-key methods to agree on a fresh symmetric key, then uses fast symmetric encryption for the actual data.

## How it works

RSA's security rests on a one-way problem: multiplying two huge prime numbers is easy, but factoring the product back into those primes is practically impossible for ordinary computers when the numbers are hundreds of digits long.

Example: Here is RSA with tiny numbers. Pick primes 3 and 11, so n = 3 × 11 = 33. Choose a public exponent e = 3 and a private exponent d = 7; they work because 3 × 7 = 21, which is 1 more than a multiple of (3 − 1) × (11 − 1) = 20. To encrypt the message 4, compute 4³ = 64, and 64 mod 33 = 31. To decrypt, compute 31⁷ mod 33, which comes back to 4. Anyone can know n = 33 and e = 3, but finding d requires knowing that 33 = 3 × 11. With 33 that is trivial; with a number over 600 digits long, it is out of reach.

Large quantum computers could factor such numbers, so in August 2024 the US standards body NIST published its first post-quantum encryption standards, designed to resist them.

## Watch out for

End-to-end encryption, used by Signal and WhatsApp, means only the people in the conversation hold the keys, not the company running the service. Ordinary HTTPS encrypts traffic between you and a company's server, but the company itself can still read your data.

## Questions

Type: short
Q: In symmetric encryption, how many keys are used?
A: One shared key
Also: one ; the same key ; a single key
Choices: A public and a private key ; No keys ; Three keys
Why: The same key locks and unlocks, so both sides must have it.

Type: short
Q: In public-key cryptography, which key must be kept secret?
A: The private key
Also: private key
Choices: The public key ; Both keys ; Neither key
Why: The public key can be shared with anyone.

Type: short
Q: Who published public-key cryptography in 1976?
A: Whitfield Diffie and Martin Hellman
Also: Diffie and Hellman
Choices: Rivest, Shamir and Adleman ; Alan Turing ; Vint Cerf and Bob Kahn
Why: RSA followed a year later in 1977.

Type: short
Q: What hard problem protects RSA?
A: Factoring a huge number into its prime factors
Also: factoring ; prime factorization
Choices: Sorting a huge list ; Finding a shortest path ; Guessing a password
Why: Multiplying primes is easy, but undoing it is extremely hard.

Type: short
Q: In the toy RSA example with n = 33 and e = 3, what is the encrypted form of the message 4?
A: 31
Choices: 12 ; 64 ; 4
Why: 4³ = 64, and 64 mod 33 = 31.

Type: short
Q: What does a digital signature prove?
A: Who sent something and that it was not changed
Also: authenticity and integrity ; the sender and that it wasn't altered
Choices: That the message is secret ; That the sender is honest ; That the file has no viruses
Why: Only the private key could have made it, and anyone can check it with the public key.

Type: explain
Q: Why does HTTPS use both public-key and symmetric encryption?
Model: Public-key methods solve the problem of agreeing on a secret with a server you have never met, but they are slow. Symmetric encryption is fast but needs a shared key. HTTPS uses public-key methods once to set up a fresh shared key, then switches to symmetric encryption for the actual data.
Why: Each method covers the other's weakness.
