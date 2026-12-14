---
id: passwords
title: Hashing, passwords and authentication
unit: security
visuals: photo:Hash collision | cmap:Cryptographic hashing ; Salting ; Password managers ; Multi-factor authentication ; Passkeys
photo_from: computer-science-fundamentals/extra-depth-1
builds_on: encryption
---

## Why it matters

Billions of passwords have leaked in data breaches. Knowing how passwords should be stored, and how to protect your own accounts, is some of the most practical computer science there is.

## The basic idea

A cryptographic hash function turns any input into a fixed-length fingerprint, and cannot practically be reversed. Change one character and the fingerprint changes completely. Well-built sites never store your password, only its hash; when you log in, they hash what you type and compare.

A salt is a random value added to each password before hashing, so two users with the same password get different hashes, and attackers cannot use precomputed tables. Slow hash functions like bcrypt or Argon2 make guessing billions of passwords impractical.

## How it works

Attackers mostly guess common passwords and reuse passwords leaked from other sites, called credential stuffing. The best defence is a unique, long password for every site, which in practice means a password manager.

Multi-factor authentication (MFA) adds a second proof: a code from an app, a hardware key or a fingerprint. Even if a password leaks, the attacker usually cannot get in. Passkeys go further, replacing passwords with public-key cryptography stored on your device.

## A closer look

Hashes also check that files are intact: download pages often list a SHA-256 hash so you can confirm the file was not corrupted or tampered with. Git identifies every version of every file by its hash, which is why commits have IDs like 5b1bd61e.

## Watch out for

Text-message codes are better than nothing but weaker than app codes or hardware keys, because phone numbers can be hijacked through SIM swapping.
## Questions

Type: recall
Q: Why should websites store password hashes rather than passwords?
A: If the database leaks, attackers get hashes that cannot easily be reversed, not the passwords themselves.
Why: Login compares hashes.

Type: recall
Q: What does salting do?
A: Adds a random value to each password before hashing, so identical passwords get different hashes and precomputed tables fail.
Why: Each user gets their own salt.

Type: recall
Q: What is credential stuffing?
A: Trying usernames and passwords leaked from one site on other sites, exploiting password reuse.
Why: Unique passwords defend against it.

Type: recall
Q: Why does multi-factor authentication help even if your password leaks?
A: The attacker also needs the second factor, such as an app code or hardware key, which they usually don't have.
Why: Two proofs instead of one.

Type: explain
Q: In two to four sentences of your own, explain hashing, passwords and authentication, with one specific example.
Model: A cryptographic hash function turns any input into a fixed-length fingerprint, and cannot practically be reversed. Change one character and the fingerprint changes completely. Well-built sites never store your password, only its hash; when you log in, they hash what you type and compare.
