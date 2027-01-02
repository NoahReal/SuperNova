---
title: Hash passwords and guard bookings
lang: python
goal: Write `hash_password(password)` to return a pair `(salt, digest)` with a new 16-byte salt, and `check_password(password, salt, digest)` using `hmac.compare_digest`. Use `hashlib.scrypt` with `n=2**17, r=8, p=1, maxmem=2**28`. Then write `can_cancel(user, booking)`, true for an admin or the booking's owner. The browser's Python has no real scrypt, so this lab supplies a practice stand-in with the same call.
---

## Setup
```
import hashlib, hmac
_calls = []

def _practice_scrypt(password, *, salt, n, r, p, maxmem=0, dklen=64):
    if not isinstance(password, (bytes, bytearray)) or not isinstance(salt, (bytes, bytearray)):
        raise TypeError("password and salt must be bytes")
    if 128 * r * n * p > (maxmem or 32 * 1024 * 1024):
        raise ValueError("memory limit exceeded: set maxmem")
    _calls.append((n, r, p, bytes(salt)))
    block = hmac.new(password, salt + f"{n},{r},{p}".encode(), hashlib.sha256).digest()
    return (block * (dklen // 32 + 1))[:dklen]

hashlib.scrypt = _practice_scrypt
```

## Start
```
import hashlib, hmac, secrets

def hash_password(password):
    return b"", password.encode()

def check_password(password, salt, digest):
    return False

def can_cancel(user, booking):
    return True

salt, digest = hash_password("harbour-lamp-42")
print(check_password("harbour-lamp-42", salt, digest))
```

## Solution
```
import hashlib, hmac, secrets

def scrypt(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)

def hash_password(password):
    salt = secrets.token_bytes(16)
    return salt, scrypt(password, salt)

def check_password(password, salt, digest):
    return hmac.compare_digest(scrypt(password, salt), digest)

def can_cancel(user, booking):
    return user["role"] == "admin" or user["id"] == booking["user_id"]

salt, digest = hash_password("harbour-lamp-42")
print(check_password("harbour-lamp-42", salt, digest))
```

## Checks
- The right password passes and a wrong one fails => (lambda h: check_password("tide-table-9", *h) is True and check_password("tide-table-8", *h) is False)(hash_password("tide-table-9"))
- The same password gets a different 16-byte salt and digest each time => (lambda a, b: len(a[0]) == 16 and a[0] != b[0] and a[1] != b[1])(hash_password("same"), hash_password("same"))
- The digest comes from scrypt with the work settings in the goal => (lambda h: _calls[-1] == (2**17, 8, 1, h[0]) and h[1] != b"pw")(hash_password("pw"))
- You compare with `compare_digest` => "compare_digest(" in src
- Only an admin or the owner can cancel => can_cancel({"id": 5, "role": "guest"}, {"user_id": 5}) is True and can_cancel({"id": 5, "role": "guest"}, {"user_id": 6}) is False and can_cancel({"id": 1, "role": "admin"}, {"user_id": 6}) is True

## Hint
Make the salt with `secrets.token_bytes(16)`. To check a password, hash it again with the stored salt and compare the two results.
