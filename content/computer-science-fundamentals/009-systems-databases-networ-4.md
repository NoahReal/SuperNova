---
id: systems-databases-networ-4
title: IP addresses, TCP vs UDP and storing passwords safely
unit: systems-databases-networ
visuals: photo:API | links
builds_on: systems-databases-networ-3
sources: IP address, Wikipedia => https://en.wikipedia.org/wiki/IP_address ;; User Datagram Protocol, Wikipedia => https://en.wikipedia.org/wiki/User_Datagram_Protocol ;; Password Storage Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html ;; hashlib, Python documentation => https://docs.python.org/3/library/hashlib.html
---

## Why it matters

In this lesson: IP addresses, TCP vs UDP, hashing vs encryption, password storage and APIs.

Data breaches make the news every few weeks. Whether yours is a minor nuisance or a disaster often depends on one choice a developer made: whether your password was encrypted, hashed, or hashed properly.

## The basic idea

An **IP address** is a device's address on a network. The original version, **IPv4**, uses 32 bits, written as four numbers such as 192.168.1.10, which allows about 4.3 billion addresses. That turned out to be too few. **IPv6** uses 128 bits, enough for about 3.4 × 10³⁸ addresses, and is written in hexadecimal groups like 2001:db8::1.

Data travels between those addresses using one of two main transport protocols. **TCP** sets up a connection and guarantees every byte arrives, in order, resending anything lost. **UDP** just sends packets and hopes. That sounds worse, but UDP is faster and suits video calls, online games and live streams, where a late packet is useless anyway. DNS lookups also use UDP because a single question and answer fit in one packet.

**Encryption** and **hashing** are often confused. Encryption is two-way: with the right key you can get the original back. Hashing is one-way: it turns any input into a fixed-length fingerprint, and you can't reverse it. Change one character and the fingerprint changes completely.

An **API** (application programming interface) is a defined way for one program to ask another for something, such as a weather app asking a server for tomorrow's forecast.

## How it works

Sites should never store your actual password, or even an encrypted copy that a stolen key could unlock. They store a **salted, slow hash**. The **salt** is a random value added to each password so that two people with the same password get different hashes. "Slow" means the hash is repeated many times, so an attacker guessing billions of passwords is held back.

Example: Hash a password in Python, first with plain SHA-256, then the way a site should.

```python
import hashlib, os

print(hashlib.sha256(b"maple123").hexdigest()[:16])
print(hashlib.sha256(b"maple124").hexdigest()[:16])

salt = os.urandom(16)
stored = hashlib.pbkdf2_hmac("sha256", b"maple123", salt, 600_000)
attempt = hashlib.pbkdf2_hmac("sha256", b"maple123", salt, 600_000)
print(attempt == stored)
```

The first two lines print `5054eec9dbd253a7` and `fa063c0226b24115`: one character changed, a completely different fingerprint. The last line prints `True`. To check a login, the site hashes what you typed with your stored salt and compares. The 600,000 rounds of PBKDF2 match the OWASP guidance for this algorithm; OWASP's first choice is a newer hash called Argon2id.

## Watch out for

Plain SHA-256 is not a password hash. It is designed to be fast, and modern graphics cards can try billions of SHA-256 guesses a second. Use a slow, salted algorithm such as Argon2id, bcrypt or PBKDF2.

## Questions

Type: short
Q: How many bits long is an IPv4 address?
A: 32
Also: 32 bits
Choices: 8 ; 64 ; 128
Why: 32 bits give about 4.3 billion addresses, which ran short as the internet grew.

Type: short
Q: How many bits long is an IPv6 address?
A: 128
Also: 128 bits
Choices: 32 ; 48 ; 64
Why: 128 bits allow about 3.4 × 10³⁸ addresses.

Type: short
Q: Which transport protocol suits a live video call, where speed beats guaranteed delivery?
A: UDP
Also: User Datagram Protocol
Choices: TCP ; HTTP ; FTP
Why: UDP skips resending, so late packets don't hold up the call.

Type: short
Q: What is the key difference between hashing and encryption?
A: Hashing is one-way, while encryption can be reversed with a key
Also: hashing cannot be reversed
Choices: Hashing is reversible and encryption is not ; They are the same thing ; Encryption is only used for passwords
Why: A hash is a fingerprint; encrypted data can be decrypted.

Type: short
Q: Why does a site add a random salt to each password before hashing it?
A: So identical passwords get different hashes
Also: to make each hash unique ; to stop precomputed tables
Choices: To make the password shorter ; To let staff read the password ; To speed up logins
Why: Without salt, one cracked hash would reveal everyone who used that password.

Type: short
Q: Why is plain SHA-256 a poor choice for storing passwords?
A: It is too fast, so attackers can try billions of guesses
Also: it's too fast ; no salt and too fast
Choices: It can be reversed easily ; It produces different output each time ; It only works on numbers
Why: Password hashes are deliberately slow to make guessing expensive.

Type: short
Q: Which password-hashing algorithm does OWASP list as its first choice?
A: Argon2id
Also: Argon2
Choices: MD5 ; SHA-1 ; Base64
Why: MD5 and SHA-1 are fast hashes, and Base64 is not a hash at all.
