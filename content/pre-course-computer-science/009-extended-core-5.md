---
id: extended-core-5
title: Keeping data safe: encryption, hashing, two-factor and tests
unit: extended-core
visuals: photo:Security | links
builds_on: extended-core-4
sources: SHA-2, Wikipedia => https://en.wikipedia.org/wiki/SHA-2 ;; Salt (cryptography), Wikipedia => https://en.wikipedia.org/wiki/Salt_(cryptography) ;; Phishing, Wikipedia => https://en.wikipedia.org/wiki/Phishing ;; Multi-factor authentication, Wikipedia => https://en.wikipedia.org/wiki/Multi-factor_authentication
---

## Why it matters

In this lesson: encryption, hashing, phishing, two-factor authentication, the cloud, machine learning, sorting, stacks and queues, and testing.

A well-run website does not know your password. It keeps only a scrambled fingerprint, so a thief who copies the database still has work to do. Knowing how that works tells you which security advice matters, and why a site that emails you your old password is a bad sign.

## The basic idea

**Encryption** scrambles data so that someone with the right key can unscramble it. It goes both ways. **Hashing** goes one way: it turns any input into a fixed-size fingerprint, and there is no key that turns it back.

**Phishing** goes around both by tricking you into typing your secret into a fake page. **Two-factor authentication** helps by asking for a second proof, such as a code from your phone or a physical key, so a stolen password is not enough.

Much of this runs in the **cloud**, which means other companies' computers, rented over the internet. Some defences, such as spam filters, use **machine learning**, where a program finds patterns in many examples instead of following rules written one by one.

A few everyday tools round this out. **Sorting** puts items in order so they are faster to search. A **stack** takes the newest item first, like undo. A **queue** takes the oldest first, like print jobs. **Tests** are small programs that check your code still works after each change.

## How it works

Example: Hash two nearly identical words with SHA-256, a widely used hash function.

```python
import hashlib

for word in ["hello", "Hello"]:
    print(word, hashlib.sha256(word.encode()).hexdigest()[:16])
```

The first 16 characters are `2cf24dba5fb0a30e` and `185f8db32271fe25`. One capital letter changed everything, and nothing in the output hints at how close the words were. Every SHA-256 result is 256 bits, or 64 hexadecimal characters, whether you hash one word or a whole film.

To check a login, the site hashes what you typed and compares fingerprints. But if two people choose the same password, their hashes match, and thieves can prepare long lists of hashes for common passwords. So good systems add a **salt**, random data stored with each account and mixed in before hashing. They also use a deliberately slow password hash, such as bcrypt or Argon2, because plain SHA-256 is so fast that an attacker can try billions of guesses.

Then write a test. Check that the right password is accepted, a wrong one is refused, and two accounts with the same password have different hashes.

## Watch out for

"Encrypted" and "hashed" are not interchangeable. You encrypt a message because someone needs to read it later. You hash a password because nobody ever should. If a site can send you your current password, it was not hashed. And smart people do fall for phishing, usually when they are tired or rushed, so check the address before you type.

## Questions

Type: short
Q: What is the main difference between encryption and hashing?
A: Encryption can be reversed with a key and hashing cannot be reversed
Also: hashing is one-way ; encryption is two-way
Choices: Hashing needs a key and encryption does not ; Encryption works only on passwords ; Hashing makes files longer
Why: You encrypt what must be read again and hash what only needs to be checked.

Type: short
Q: How long is a SHA-256 fingerprint of a two-hour film?
A: 256 bits
Also: 64 hexadecimal characters ; 32 bytes
Choices: The same length as the film ; 256 megabytes ; Half the length of the film
Why: The output size is fixed, whatever the size of the input.

Type: short
Q: What is the random data mixed into a password before hashing called?
A: A salt
Also: salt
Choices: A key ; A token ; A queue
Why: Salts give identical passwords different hashes and spoil precomputed lists.

Type: short
Q: A site emails you your current password when you forget it. What does that tell you?
A: It does not store passwords as hashes
Also: passwords are not hashed ; it can read your password
Choices: It uses two-factor authentication ; It salts every password ; It uses machine learning
Why: A hashed password cannot be turned back, so a safe site can only let you reset it.

Type: short
Q: Why does two-factor authentication help after your password leaks?
A: The attacker still needs the second proof
Also: a password alone is not enough
Choices: It changes your password for you ; It hides your user name ; It encrypts the attacker's computer
Why: The phone or key is a separate thing that the thief does not have.

Type: short
Q: Print jobs come out in the order they were sent. Which structure is that?
A: A queue
Also: queue ; FIFO
Choices: A stack ; A hash ; A salt
Why: A queue is first in, first out.

Type: short
Q: How does a machine-learning spam filter differ from one with hand-written rules?
A: It learns patterns from many examples
Also: it learns from data
Choices: It never makes mistakes ; It reads mail in alphabetical order ; It works without any data
Why: Nobody writes each rule, because the program finds what spam messages have in common.

Type: explain
Q: Why do password systems prefer slow hash functions such as bcrypt over plain SHA-256?
Model: An attacker with a stolen database guesses passwords by hashing millions of candidates and looking for matches. A slow hash makes each guess expensive, so the attack takes far longer. A real user logs in once and barely notices the delay.
Why: Speed is a virtue for checking files and a weakness for storing passwords.
