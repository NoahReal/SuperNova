---
id: encryption
title: Encryption and public keys
unit: security
visuals: photo:Public-key cryptography | cmap:Encryption ; Symmetric keys ; Public-key cryptography ; Digital signatures ; TLS
photo_from: computer-science-fundamentals/systems-databases-networ-2
builds_on: cloud-apis
---

## Why it matters

Every time you log in, pay online or send a message, encryption protects you. Public-key cryptography solved a problem that puzzled people for centuries: how to share secrets with a stranger.

## The basic idea

Encryption scrambles data so only someone with the right key can read it. In symmetric encryption, such as AES, the same key locks and unlocks. It is fast, but both sides need the key, and sending it safely is the hard part.

Public-key cryptography, published in 1976 by Whitfield Diffie and Martin Hellman, with RSA following in 1977, uses a pair of keys: a public key anyone can use to lock a message, and a private key, kept secret, that alone can unlock it.

## How it works

The same pair also creates digital signatures: something signed with a private key can be checked by anyone with the public key, proving who sent it and that it was not altered. Software updates and HTTPS certificates rely on this.

In practice, systems combine both: HTTPS uses public-key methods to agree on a fresh symmetric key, then uses fast symmetric encryption for the actual data.

## A closer look

RSA's security rests on the fact that multiplying two huge prime numbers is easy, but factoring the result back into those primes is practically impossible for ordinary computers. Large quantum computers could break it, so in 2024 the US standards body NIST published new post-quantum algorithms, and organisations are starting to switch.

## Watch out for

End-to-end encryption, used by Signal and WhatsApp, means only the people in the conversation hold the keys, not the company running the service.
## Questions

Type: recall
Q: What is the difference between symmetric and public-key encryption?
A: Symmetric uses one shared key to lock and unlock; public-key uses a public key to lock and a separate private key to unlock.
Why: Public-key solves key sharing.

Type: recall
Q: What does a digital signature prove?
A: Who sent the data and that it was not altered.
Why: Checked with the signer's public key.

Type: recall
Q: Why is RSA hard to break?
A: Factoring the product of two huge primes back into the primes is practically impossible for ordinary computers.
Why: Multiplying is easy; factoring is hard.

Type: recall
Q: Why does HTTPS use both kinds of encryption?
A: Public-key methods safely agree on a shared key, then faster symmetric encryption protects the data.
Why: Best of both.

Type: explain
Q: In two to four sentences of your own, explain encryption and public keys, with one specific example.
Model: Encryption scrambles data so only someone with the right key can read it. In symmetric encryption, such as AES, the same key locks and unlocks. It is fast, but both sides need the key, and sending it safely is the hard part.
