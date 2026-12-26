---
id: extra-depth-ii-3
title: Symmetric and asymmetric encryption, TLS and certificates
unit: extra-depth-ii
visuals: photo:Symmetry | links
builds_on: extra-depth-ii-2
photo_from: software-cloud-cybersecurity/extra-depth-ii-3
sources: Diffie–Hellman key exchange, Wikipedia => https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange ;; Advanced Encryption Standard, Wikipedia => https://en.wikipedia.org/wiki/Advanced_Encryption_Standard ;; Public key certificate, Wikipedia => https://en.wikipedia.org/wiki/Public_key_certificate ;; Transport Layer Security, Wikipedia => https://en.wikipedia.org/wiki/Transport_Layer_Security
---

## Why it matters

In this lesson: symmetric encryption, asymmetric encryption, hashing, TLS and certificates, MFA and password managers.

Two strangers, say you and your bank's server, need to agree on a secret key while everyone on the network can hear every word. It sounds impossible, yet your phone does it dozens of times an hour. This lesson shows how.

## The basic idea

**Symmetric encryption** uses one key to lock and unlock. It is very fast, and the standard choice, **AES**, was adopted by the US government in 2001 after a public competition won by two Belgian cryptographers, Joan Daemen and Vincent Rijmen. A 128-bit AES key has 2¹²⁸ possibilities, about 3.4 × 10³⁸, far too many to try. The problem is sharing the key: if you could send it secretly, you wouldn't need encryption.

**Asymmetric encryption** uses a key pair. The **public key** can be given to anyone; only the matching **private key** can undo what it does. It solves key sharing but is much slower, so real systems use it only to agree on a symmetric key, then switch to AES for the actual data.

**Hashing** is different again: a one-way fingerprint with no key at all, used to check that data hasn't changed and to store passwords safely.

**TLS**, the protocol behind HTTPS, puts these together. A **certificate** is a server's public key plus its domain name, digitally signed by a **certificate authority** your device already trusts. That signature is how your browser knows it's talking to the real site and not an impostor in the middle.

## How it works

The first public method for two parties to agree on a key over an open channel was published by Whitfield Diffie and Martin Hellman in 1976.

Example: Run Diffie-Hellman with tiny numbers. Real systems use numbers hundreds of digits long, or elliptic curves.

```python
p, g = 23, 5            # public: a prime and a base
a, b = 6, 15            # private: Alice's and Bob's secret numbers

A = pow(g, a, p)        # Alice sends this openly
B = pow(g, b, p)        # Bob sends this openly
print(A, B)
print(pow(B, a, p), pow(A, b, p))   # each computes the shared key
```

Alice sends 8 (5⁶ mod 23) and Bob sends 19 (5¹⁵ mod 23). An eavesdropper sees 23, 5, 8 and 19. But Alice computes 19⁶ mod 23 and Bob computes 8¹⁵ mod 23, and both get 2. That shared number becomes the symmetric key. Working backward from 8 to Alice's secret 6 is easy with tiny numbers and practically impossible with huge ones.

A **password manager** applies the same tools at home: one strong master password unlocks a vault, encrypted with AES, holding a different random password for every site. **MFA** adds a second proof on top.

## Watch out for

Diffie-Hellman on its own doesn't prove who you're talking to. An attacker in the middle could run one exchange with you and another with the bank. Certificates close that gap, which is why browser warnings about invalid certificates should never be clicked past.

## Questions

Type: short
Q: What is the main drawback of symmetric encryption on its own?
A: Both sides must somehow share the secret key first
Also: key distribution ; sharing the key
Choices: It is too slow for large files ; It cannot be decrypted ; It only works on passwords
Why: Asymmetric methods were invented to solve that sharing problem.

Type: short
Q: Who designed the algorithm that became AES?
A: Joan Daemen and Vincent Rijmen
Also: Daemen and Rijmen ; Rijndael
Choices: Diffie and Hellman ; Rivest, Shamir and Adleman ; Alan Turing
Why: Their design, Rijndael, won a public competition and became the standard in 2001.

Type: short
Q: Why do real systems use asymmetric encryption only to set up a key, then switch to AES?
A: Asymmetric encryption is much slower
Also: speed ; AES is faster
Choices: AES is easier to break ; Public keys expire after one message ; Asymmetric keys cannot encrypt anything
Why: The slow method handles the handshake; the fast one handles the data.

Type: short
Q: In the Diffie-Hellman example, what shared key do Alice and Bob both compute?
A: 2
Also: two
Choices: 8 ; 19 ; 23
Why: 19 to the 6th and 8 to the 15th, both mod 23, equal 2.

Type: short
Q: What does a TLS certificate contain?
A: A server's public key and domain name, signed by a certificate authority
Also: public key and identity signed by a CA
Choices: The server's private key ; Your password ; A list of the site's visitors
Why: The signature lets your browser trust that the key belongs to that site.

Type: short
Q: What does a password manager let you do safely?
A: Use a different strong password for every site
Also: unique passwords everywhere
Choices: Skip passwords entirely on every site ; Share passwords by text ; Use the same password everywhere
Why: One master password protects an encrypted vault of unique passwords.

Type: explain
Q: Why doesn't Diffie-Hellman alone stop an attacker sitting between you and your bank?
Model: Diffie-Hellman lets two parties agree on a key, but it doesn't prove who the other party is. An attacker in the middle can run one exchange with you and another with the bank and relay everything, so certificates are needed to prove the bank's identity.
Why: Secrecy and identity are separate problems.
