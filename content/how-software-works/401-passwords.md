---
id: passwords
title: Signing in: how passwords are stored
unit: inside
visuals: cmap:Hashing ; Salt ; PBKDF2 ; Verification ; Breaches | links
builds_on: secrets
sources: PBKDF2, Wikipedia => https://en.wikipedia.org/wiki/PBKDF2 ;; Salt (cryptography), Wikipedia => https://en.wikipedia.org/wiki/Salt_(cryptography) ;; RockYou, Wikipedia => https://en.wikipedia.org/wiki/RockYou
---

## Why it matters

In this lesson: hashing, salts, slow hashes like PBKDF2 and constant-time comparison.

Companies get hacked. Whether a break-in leaks your actual password, the one you probably reuse elsewhere, depends entirely on how the company stored it. This is also why a good site can reset your password but never email it to you: it doesn't know it.

## The basic idea

Good apps never store your password. They store a **hash**: the result of a one-way scramble. The same input always gives the same hash, but there's no way to run it backwards. When you sign in, the app hashes what you typed and compares the two hashes.

Plain hashing isn't enough, because attackers keep giant tables of pre-computed hashes for common passwords. So the app adds a **salt**, a few random bytes stored next to each hash and mixed in before hashing. Two people with the same password then get completely different hashes, and pre-computed tables are useless.

Finally, the hash should be **slow** on purpose. Repeating it many thousands of times barely delays one sign-in but makes guessing billions of passwords impractical.

## How it works

Family Table hashes passwords in `backend/app/auth.py` with **PBKDF2**, a slow hash built into Python, run 120,000 times. The `User` table's `password_hash` column stores only the salt and the hash. This version works the same way:

```python
import hashlib, hmac, os

ITERATIONS = 120_000

def hash_password(pw):
    salt = os.urandom(16)
    dk = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, ITERATIONS)
    return f"{salt.hex()}${dk.hex()}"

def verify(pw, stored):
    salt_hex, dk_hex = stored.split("$")
    dk = hashlib.pbkdf2_hmac("sha256", pw.encode(), bytes.fromhex(salt_hex), ITERATIONS)
    return hmac.compare_digest(dk.hex(), dk_hex)

a = hash_password("maple-syrup-42")
b = hash_password("maple-syrup-42")
print(a == b)
print(verify("maple-syrup-42", a), verify("maple-syrup-43", a))
```

It prints `False`, because the two salts differ, then `True False`: the right password matches and a one-character change doesn't. `hmac.compare_digest` takes the same time however early the mismatch is, so attackers can't learn anything from timing.

Example: On a typical laptop one PBKDF2 hash with 120,000 rounds takes about 0.02 seconds. Trying 1 billion guesses against one stolen hash would take about 1,000,000,000 × 0.02 = 20,000,000 seconds, roughly 230 days on one processor core, and the salt means the attacker must start over for every user. Compare RockYou, a company that made apps for social networks: in December 2009 it was breached and about 32 million passwords leaked in plain text, no hashing at all. The leaked list became a standard dictionary of real passwords that crackers try first.

## Watch out for

Don't use a fast hash such as plain SHA-256 or MD5 for passwords, and never write your own. Fast is exactly what an attacker wants. Use a slow, salted method built for passwords: PBKDF2, bcrypt, scrypt or Argon2.

## Questions

Type: short
Q: What should an app store instead of your password?
A: A salted hash of it
Also: a hash ; the hash
Choices: The password in capital letters ; An encrypted copy it can read back ; Only the first three letters
Why: A one-way hash lets the app check a password without knowing it.

Type: short
Q: What is a salt?
A: Random data mixed in before hashing
Also: random bytes added to the password
Choices: A second password ; A secret key for the database ; A list of banned passwords
Why: It makes identical passwords produce different hashes.

Type: short
Q: Why is a password hash made deliberately slow?
A: To make guessing billions of passwords impractical
Also: to slow down attackers
Choices: To save electricity ; To make sign-in more fun ; Because computers can't hash fast
Why: A small delay for one user becomes years of work for an attacker.

Type: short
Q: How many rounds of PBKDF2 does Family Table use?
A: 120,000
Also: 120000
Choices: 1 ; 1,000 ; 12
Why: `ITERATIONS = 120_000` repeats the hash to slow down guessing.

Type: short
Q: In the Python example, why does `a == b` print False?
A: Each hash uses a different random salt
Also: different salts
Choices: The passwords are different ; PBKDF2 is random every time ; The hashes are too long to compare
Why: Same password, different salt, completely different result.

Type: short
Q: What went wrong in the 2009 RockYou breach?
A: Passwords were stored in plain text
Also: no hashing ; plain text passwords
Choices: The salts were too long ; The hashes were too slow ; Only usernames were taken
Why: About 32 million readable passwords leaked straight away.

Type: explain
Q: Why can a well-built site reset your password but never email it to you?
Model: The site stores only a salted, one-way hash, not the password itself. It can check whether something you type produces the same hash, but it cannot turn the hash back into your password, so the only option is to let you set a new one.
Why: Not knowing your password is exactly what protects you if the site is breached.
