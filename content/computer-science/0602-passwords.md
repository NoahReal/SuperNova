---
id: passwords
title: Hashing, passwords and authentication
unit: security
visuals: photo:Hash collision | cmap:Cryptographic hashing ; Salting ; Password managers ; Multi-factor authentication ; Passkeys
photo_from: computer-science-fundamentals/extra-depth-1
builds_on: encryption
sources: Cryptographic hash function, Wikipedia => https://en.wikipedia.org/wiki/Cryptographic_hash_function ;; Salt (cryptography), Wikipedia => https://en.wikipedia.org/wiki/Salt_(cryptography) ;; RockYou, Wikipedia => https://en.wikipedia.org/wiki/RockYou ;; Multi-factor authentication, Wikipedia => https://en.wikipedia.org/wiki/Multi-factor_authentication
---

## Why it matters

In this lesson: cryptographic hashes, salts, slow hash functions, credential stuffing, password managers, multi-factor authentication and passkeys.

Billions of passwords have leaked in data breaches. Knowing how passwords should be stored, and how to protect your own accounts, is some of the most practical computer science there is, whether you build apps or just use them.

## The basic idea

A **cryptographic hash function** turns any input into a fixed-length fingerprint that cannot practically be reversed. Change one character and the fingerprint changes completely. Well-built sites never store your password, only its hash. When you log in, they hash what you type and compare the two fingerprints.

A **salt** is a random value added to each password before hashing, so two users with the same password get different hashes and attackers cannot use precomputed tables of common hashes. **Slow hash functions** such as bcrypt or Argon2 are deliberately expensive to compute, so an attacker who steals the hashes can test far fewer guesses per second.

Attackers mostly guess common passwords and reuse passwords leaked from other sites, called **credential stuffing**. The best defence is a long, unique password for every site, which in practice means a **password manager**. **Multi-factor authentication** (MFA) adds a second proof, such as a code from an app, a hardware key or a fingerprint, so a leaked password alone is not enough. **Passkeys** go further, replacing passwords with public-key cryptography stored on your device.

## How it works

Example: In 2009 the social-app company RockYou was breached, and about 32 million passwords leaked, stored in plain text with no hashing at all. The most common was "123456." Now consider why hash speed matters. An eight-letter password using only lowercase letters has 26⁸, about 209 billion, possibilities. If an attacker's graphics cards can test 10 billion guesses a second against a fast, unsalted hash, trying them all takes about 209,000,000,000 ÷ 10,000,000,000 ≈ 21 seconds. Against a slow hash that allows only about 10,000 guesses a second, the same search takes about 21 million seconds, roughly 242 days. Adding length helps even more: each extra letter multiplies the work by 26.

## Watch out for

Text-message codes are better than no second factor, but weaker than app codes or hardware keys, because criminals can hijack phone numbers through SIM swapping. And never reuse a password: one leak then unlocks every account that shares it.

## Questions

Type: short
Q: What should a well-built website store instead of your password?
A: A salted hash of it
Also: a hash ; the password's hash ; salted hash
Choices: The password in plain text ; An encrypted copy anyone can decrypt ; Your password hint
Why: Hashes cannot practically be reversed, so a leak exposes much less.

Type: short
Q: What is a salt?
A: A random value added to each password before hashing
Also: random data added before hashing
Choices: A second password ; A type of malware ; A way to compress hashes
Why: It makes identical passwords produce different hashes.

Type: short
Q: Why are slow hash functions like bcrypt used for passwords?
A: They limit how many guesses an attacker can test per second
Also: to slow down guessing ; to make brute force impractical
Choices: They save storage space ; They are easier to reverse ; They speed up logins
Why: A slower hash multiplies the time needed for every guess.

Type: short
Q: How many possible eight-letter, lowercase-only passwords are there?
A: About 209 billion
Also: 26^8 ; about 200 billion
Choices: About 208 ; About 2 million ; About 26 billion
Why: Each of 8 positions has 26 options, so 26⁸.

Type: short
Q: What is credential stuffing?
A: Trying passwords leaked from one site on other sites
Also: reusing leaked passwords ; using leaked logins elsewhere
Choices: Guessing every possible password ; Adding extra characters to a password ; Storing passwords in a file
Why: It works because many people reuse passwords.

Type: short
Q: Why are text-message codes weaker than authenticator apps?
A: Phone numbers can be hijacked through SIM swapping
Also: SIM swapping
Choices: Text messages are always encrypted ; Apps do not need a phone ; Text codes never expire
Why: An attacker who takes over your number receives your codes.

Type: explain
Q: Why does adding a few characters to a password help more than swapping letters for symbols?
Model: Each extra character multiplies the number of possible passwords, by 26 for lowercase letters or more for larger character sets. Swapping "a" for "@" in a common word is a trick attackers already include in their guess lists. Length grows the search space exponentially, so a long passphrase beats a short, clever one.
Why: Brute-force time depends on the size of the search space.
