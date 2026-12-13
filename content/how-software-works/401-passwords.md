---
id: passwords
title: Signing in: how passwords are stored
unit: inside
visuals: cmap:Hashing ; Salt ; PBKDF2 ; Verification ; Breaches | links
builds_on: secrets
---

## Why it matters

Companies get hacked. Whether that leaks your actual password depends entirely on how it was stored.

## The basic idea

Good apps never store your password. They store a hash: the result of a one-way mathematical scramble. When you sign in, the app hashes what you typed and compares the results. A salt, random data added before hashing, makes every hash unique, so identical passwords look different and pre-computed cracking tables don't work.

## In your app

Family Table hashes passwords in `backend/app/auth.py` with PBKDF2, a slow hash built into Python, run 120,000 times:

```python
salt = os.urandom(16)
dk = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, _ITER)
return f"{salt.hex()}${dk.hex()}"
```

The `User` table's `password_hash` column stores only the salt and the hash. Verification uses `hmac.compare_digest`, which takes the same time whether the first or last character is wrong, so attackers can't learn anything from timing.

## Going deeper

Slowness is a feature: 120,000 rounds barely delay one sign-in but make guessing billions of passwords impractical.

## In context

This is why sites can reset your password but never email it to you: they don't know it.
## Questions

Type: short
Q: What does a good app store instead of your password?
A: A hash of it
Also: hash ; a hashed password ; password hash
Choices: The password, encrypted ; The password in plain text
Why: Hashes are one-way; the password can't be recovered from them.

Type: recall
Q: What is a salt?
A: Random data added before hashing so identical passwords get different hashes
Also: random data ; random value added
Choices: A secret key in the code ; A password rule
Why: Salts defeat pre-computed cracking tables.

Type: recall
Q: Why is it good that PBKDF2 is slow?
A: It makes guessing huge numbers of passwords impractical
Also: slows down attackers ; harder to brute force
Choices: It saves server power ; It looks more professional
Why: One login is fine; billions of guesses are not.

Type: explain
Q: Explain to a friend, in two to four sentences: signing in: how passwords are stored. Use Family Table as your example.
Model: Good apps never store your password. They store a hash: the result of a one-way mathematical scramble. When you sign in, the app hashes what you typed and compares the results. A salt, random data added before hashing, makes every hash unique, so identical passwords look different and pre-computed cracking tables don't work.
