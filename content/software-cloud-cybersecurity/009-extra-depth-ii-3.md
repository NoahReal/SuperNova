---
id: extra-depth-ii-3
title: Keys, fingerprints and logins
unit: extra-depth-ii
visuals: photo:Symmetry | links
builds_on: extra-depth-ii-2
sources: Public-key cryptography, Wikipedia => https://en.wikipedia.org/wiki/Public-key_cryptography ;; TLS certificate lifetimes will reduce to 47 days, DigiCert => https://www.digicert.com/blog/tls-certificate-lifetimes-will-officially-reduce-to-47-days ;; Best practices for passphrases and passwords, Canadian Centre for Cyber Security => https://cyber.gc.ca/en/guidance/best-practices-passphrases-and-passwords-itsap30032
---

## Why it matters

In this lesson: Symmetric, Asymmetric, Hashing, TLS, Certificate, MFA, Password manager and Phishing.

You send your card number across networks owned by strangers, and it's fine. That works because of three mathematical tools. Knowing which does what helps you see through bad security advice, and explains why the weak point is usually the login.

## The basic idea

- **Symmetric encryption** uses one shared key to lock and unlock. It's fast. The trouble is getting the key to the other person safely.
- **Asymmetric encryption** uses a pair: a *public* key anyone may have, and a *private* key you keep. What the public key locks, only the private key opens. It's slow, but no secret has to be shared first.
- **Hashing** has no key and no way back. It turns any data into a fixed-length fingerprint. Change one letter and the fingerprint changes completely.

## How it works

Example: Type an address beginning with https and your browser runs **TLS**, using all three. (1) The site sends its **certificate**, a document saying "this public key belongs to this domain," signed by a certificate authority your device trusts. (2) Your browser hashes the certificate and checks the signature. (3) The two sides use asymmetric maths to agree on a fresh secret. (4) From then on they use fast symmetric encryption, with that secret as the key. All of this takes a fraction of a second. Certificates expire on purpose, to limit the damage from a stolen key. The longest allowed life fell from 398 days to 200 on March 15, 2026, and it's due to drop to 100 days in 2027 and 47 in 2029.

Sites should also hash your password, with random data added, so a stolen database doesn't reveal it directly. Attackers respond by guessing. Suppose they can test 10 billion guesses a second. There are 26⁸, about 209 billion, passwords made of 8 lowercase letters, so they'd try them all in 21 seconds. Four words picked at random from a 7,776-word list give about 3.7 quadrillion combinations, which takes about 100 hours. A fifth random word multiplies that by 7,776, to around 90 years.

A **password manager** creates and remembers a different strong password for each site. **MFA** adds a second proof. Both help against **phishing**, since a manager won't fill in your password on a lookalike address.

## Watch out for

Hashing isn't encryption: nobody can "decrypt" a hash, only guess inputs until one matches. A certificate proves who controls a domain, not that they're honest. And reusing one excellent password is worse than it sounds, because a leak at the weakest site hands over all the others. Protect the password manager itself with a long passphrase and MFA.

## Questions

Type: short
Q: How many keys does symmetric encryption use?
A: One shared key
Also: one ; 1
Choices: A public and a private key ; None ; A new key for every letter
Why: The same key locks and unlocks, so it must be shared safely.

Type: short
Q: Someone encrypts a message with your public key. What can open it?
A: Your private key
Also: the matching private key
Choices: Your public key ; The sender's public key ; Any certificate
Why: That's why you can hand out the public key freely.

Type: short
Q: What does hashing produce?
A: A fixed-length fingerprint that can't be reversed
Also: a one-way fingerprint
Choices: A shorter copy that can be expanded again ; A pair of matching keys ; An encrypted file with a password
Why: The same input always gives the same fingerprint.

Type: short
Q: What does a website's certificate show?
A: That a public key belongs to that domain
Also: who controls the domain
Choices: That the company is honest ; That the site has never been hacked ; That the site is owned by a government
Why: A trusted authority signs it, and your browser checks the signature.

Type: short
Q: Why does TLS switch to symmetric encryption after the first step?
A: It is much faster
Also: speed
Choices: It needs no key ; It is required by phone companies ; It hides the web address
Why: Asymmetric maths is used just to agree on the shared key.

Type: short
Q: Why won't a password manager fill in your password on a phishing page?
A: The page's address doesn't match the saved one
Also: the domain is different
Choices: It can read the scammer's mind ; The page has no padlock ; It works only once a day
Why: A lookalike address can fool your eyes, but not an exact match.

Type: explain
Q: Why do browsers use both asymmetric and symmetric encryption instead of just one?
Model: Asymmetric encryption lets two strangers agree on a secret without having shared one before, but it is slow. Symmetric encryption is fast, but both sides need the same key. TLS uses the first to set up a key and the second to protect the actual data.
Why: Each method covers the other's weakness.
