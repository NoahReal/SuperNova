---
id: api-auth
title: Password hashing, sessions and who is allowed
unit: python
visuals: cmap:Password hash ; Salt ; Session ; Cookie ; Authorization | links
builds_on: api-validate
sources: Password Storage Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html ;; Session Management Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html ;; hashlib, Python documentation => https://docs.python.org/3/library/hashlib.html ;; OAuth2 with Password and hashing, FastAPI => https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/
---

## Why it matters

In this lesson: salted password hashes, session cookies, and checking who may do what.

Guides need to see their own tours and guests their own bookings. Get this wrong and strangers read other people's details, or a stolen database hands over passwords that people reuse elsewhere.

## The basic idea

**Authentication** asks who you are. **Authorization** asks what you may do. You never store a password, only a slow, salted **hash** of it. After sign-in, a **session** remembers who is calling.

## How it works

As of January 2027, OWASP's first choice for hashing is **Argon2id**, available in Python through packages such as `pwdlib` or `argon2-cffi`. Its choice when Argon2id is not available is **scrypt**, which Python's standard library can provide:

```python
import hashlib, hmac, secrets
def scrypt(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt,
                          n=2**17, r=8, p=1, maxmem=2**28)
def hash_password(password):
    salt = secrets.token_bytes(16)
    return salt, scrypt(password, salt)
def check_password(password, salt, stored):
    return hmac.compare_digest(scrypt(password, salt), stored)
```

The **salt** is random and different for every user, so two identical passwords give different hashes. `n`, `r` and `p` set how much work and memory each guess costs. `maxmem` is needed because these settings use about 128 MiB, above Python's default limit. `compare_digest` compares without leaking, through timing, how close a guess was.

When the password is right, make a random ID with `secrets.token_urlsafe(32)`, record on the server whose it is and when it expires, and send it as a cookie:

```python
response.set_cookie("session", token, httponly=True,
                    secure=True, samesite="lax", max_age=3600)
```

`httponly` hides it from JavaScript, `secure` sends it only over HTTPS, and `samesite` limits other sites from sending it. Signing out deletes the record. A signed token such as a JWT is another design, but it is harder to cancel early.

Example: Ava signs in and later asks to cancel booking 41. The server reads her cookie, finds that the session is hers, loads booking 41 and sees it belongs to Liam. It refuses with 403. A visitor with no valid session would get 401.

## Watch out for

Hiding a button is not security. Check permission on the server for every request, including that this record belongs to this person, not only that someone is signed in.

Also limit repeated sign-in attempts, and give the same message for a wrong email and a wrong password. For a real product, a well-tested sign-in library or service is often safer than your own.

## Questions

Type: short
Q: What does a server store so it can check a password later?
A: A salted, slow hash of it
Also: the salt and hash ; a salted hash
Choices: The password itself ; The password in Base64 ; The password encrypted with a key in the code
Why: A hash cannot simply be reversed, and slowness makes guessing expensive.

Type: short
Q: Why give every user a different random salt?
A: Identical passwords then produce different hashes
Choices: It makes sign-in faster ; It replaces the need for HTTPS ; It lets you recover forgotten passwords
Why: An attacker has to attack each stored hash separately.

Type: short
Q: Which algorithm does OWASP list first for password hashing?
A: Argon2id
Choices: MD5 ; SHA-256 run once ; Base64
Why: It is built to be costly in memory as well as time.

Type: short
Q: Which cookie setting keeps JavaScript from reading the session ID?
A: httponly
Also: HttpOnly ; httponly=True
Choices: secure ; samesite ; max_age
Why: HttpOnly cookies are sent with requests but hidden from page scripts.

Type: short
Q: A signed-in guest asks for another guest's booking. Which status fits?
A: 403
Choices: 200 ; 401 ; 201
Why: The server knows who they are, and that person is not allowed.

Type: short
Q: Why use hmac.compare_digest instead of == on hashes?
A: Its timing does not reveal how much matched
Choices: It is much faster ; It ignores capital letters ; It unhashes the stored value
Why: A comparison that stops at the first difference can give clues through timing.

Type: explain
Q: Your app hides the Cancel button from people who did not make the booking. Why is that not enough?
Model: Anyone can send the cancel request directly, with any booking number. The server must check on each request that the signed-in user owns that booking or has a role that allows it.
Why: The screen is a convenience, and the server is where permission is enforced.
