---
id: extra-practice-1
title: Mixed practice: from Big-O to public-key encryption
unit: extra-practice
visuals: cmap:Big O ; Hash table ; Recursion ; Stack and queue ; Database primary key ; Client and server ; Encryption ; Abstraction | links
sources: RSA cryptosystem, Wikipedia => https://en.wikipedia.org/wiki/RSA_cryptosystem ;; Public-key cryptography, Wikipedia => https://en.wikipedia.org/wiki/Public-key_cryptography ;; Client–server model, Wikipedia => https://en.wikipedia.org/wiki/Client%E2%80%93server_model
---

## Why it matters

In this lesson: Big O, hash tables, recursion, stacks and queues, the primary key, client and server, encryption and abstraction.

Mixing topics is harder than drilling one at a time, and that is why it works. On an exam nobody tells you which chapter a question came from. So use this lesson as a review, with one new idea to stretch you: how two strangers can share a secret over a public network.

## The basic idea

Here is the review, in one line each.

- **Big O**: with O(n²), ten times the input means about a hundred times the work.
- **Hash table**: a function turns the key into a position, so lookups average O(1). Two keys landing in one spot is a **collision**, which the table must handle.
- **Recursion**: a base case, plus a step toward it.
- **Stack and queue**: last in, first out; first in, first out.
- **Primary key**: one unique value for each row of a table.
- **Client and server**: one asks, the other answers. They are roles, so both can run on one laptop while you test.
- **Abstraction**: hide the details behind something simple. You can drive a car without knowing how the engine is timed.

**Encryption** comes in two kinds. **Symmetric** encryption uses one shared key to lock and unlock. It is fast, but both sides need the key first. **Asymmetric** encryption uses a matched pair: a **public key** that anyone may have and a **private key** that never leaves its owner. What the public key locks, only the private key can unlock.

## How it works

Example: RSA, published by Ron Rivest, Adi Shamir and Leonard Adleman in 1977, in miniature. Choose two primes, 61 and 53, and multiply them: 61 × 53 = 3233. The public key is the pair (3233, 17). The private key is (3233, 413), and working out 413 requires knowing the two primes.

Suppose the message is the number 65. To encrypt it, raise it to the 17th power and keep the remainder after dividing by 3233. To decrypt, raise the result to the 413th power and do the same.

```python
secret = pow(65, 17, 3233)
print(secret)
print(pow(secret, 413, 3233))
```

It prints 2790, then 65. Everyone can know 3233 and 17. To find 413, a thief must split 3233 into its primes, which is easy here and extremely hard when the number is over 600 digits long, as real RSA keys are.

When your browser visits a secure site, it uses asymmetric methods to prove who the server is and agree on a fresh shared key, then switches to faster symmetric encryption for the page. All you see is a padlock or "https". That is abstraction at work.

## Watch out for

The public key can lock but not unlock; if it could do both, publishing it would ruin the scheme. Also, never write your own encryption for real use. The toy above leaks patterns and has a tiny key. Use a well-tested library, which is another good reason to trust an abstraction.

## Questions

Type: short
Q: An O(n²) program gets ten times as much data. About how much more work does it do?
A: A hundred times as much
Also: 100 times ; 100x
Choices: Ten times as much ; Twenty times as much ; The same amount
Why: Ten squared is 100.

Type: short
Q: What is it called when two keys land in the same hash table spot?
A: A collision
Also: collision ; hash collision
Choices: An overflow ; A base case ; A deadlock
Why: Tables handle collisions, for example by keeping a short list in each spot.

Type: short
Q: Which key do you hand out so people can send you encrypted messages?
A: Your public key
Also: public key ; the public key
Choices: Your private key ; Your primary key ; A shared symmetric key
Why: It can only lock messages, so there is no harm in everyone having it.

Type: short
Q: What is the main weakness of symmetric encryption on its own?
A: Both sides must already share the key
Also: key sharing ; key distribution
Choices: It is slower than asymmetric encryption ; It works only on numbers ; It cannot be decrypted
Why: Sending the key over an open network would let eavesdroppers copy it.

Type: short
Q: In the RSA example, what would let a thief work out the private key?
A: Finding the two primes that multiply to 3233
Also: factoring 3233 ; 61 and 53
Choices: Knowing the number 17 ; Seeing the encrypted message 2790 ; Guessing the length of the message
Why: RSA's safety rests on how hard it is to factor very large numbers.

Type: short
Q: Can a client and a server run on the same computer?
A: Yes, they are roles that programs play
Also: yes
Choices: No, a server must be a separate machine ; Only if they share a primary key ; Only without a network card
Why: Developers often run both on one laptop while testing.

Type: short
Q: What is hiding complicated details behind a simple interface called?
A: Abstraction
Also: abstraction
Choices: Recursion ; Encryption ; Compilation
Why: You can call pow() without knowing how it computes the answer.

Type: explain
Q: Why does a browser use both asymmetric and symmetric encryption for one visit to a secure site?
Model: Asymmetric encryption lets the browser check the server's identity and agree on a secret without having met before, but it is slow. Once both sides have a shared key, symmetric encryption protects the actual data much faster. Using each for what it does best gives security and speed.
Why: One solves the problem of sharing a key, and the other does the heavy lifting.
