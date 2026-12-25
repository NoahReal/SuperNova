---
id: sessions
title: Staying signed in: cookies and tokens
unit: inside
visuals: cmap:Session ; Cookie ; JWT ; Signature ; Expiry | links
builds_on: passwords
sources: JSON Web Token, Wikipedia => https://en.wikipedia.org/wiki/JSON_Web_Token ;; HTTP cookie, Wikipedia => https://en.wikipedia.org/wiki/HTTP_cookie ;; Session (computer science), Wikipedia => https://en.wikipedia.org/wiki/Session_(computer_science)
---

## Why it matters

In this lesson: why HTTP forgets, sessions, cookies, JSON Web Tokens (JWTs) and signatures.

Web requests don't remember each other. Without sessions, you'd have to type your password for every single click. Sessions are how an app knows that the person asking for their meal plan is the same person who signed in a minute ago, and getting them wrong is how accounts get hijacked.

## The basic idea

After you sign in, the server hands your browser a **token**: a small piece of data that proves who you are. The browser keeps it in a **cookie** and sends it automatically with every request to that site, like showing a wristband at a festival instead of your ID at every gate.

A common kind is the **JWT** (JSON Web Token), standardized in 2015. It has three parts separated by dots: a header, a payload with facts such as your user ID and role, and a **signature** made with the server's secret key. Anyone can read the payload, but nobody without the secret can change it without breaking the signature.

## How it works

Family Table issues a JWT in a cookie called `ft_session` that lasts 12 hours (`JWT_TTL_HOURS = 12` in `config.py`). It's signed with `JWT_SECRET`, which is why that secret must stay private: anyone who had it could create a token for the admin account. The cookie is marked **HTTP-only**, so page scripts can't read it, and **Secure** in production, so it only travels over HTTPS. `api.js` sends it with `credentials: 'include'`. When it expires, the server answers 401 and the app shows the sign-in page. "Remember me" on any site is just a longer-lived token.

Example: This Python script makes a real HS256 JWT by hand, the same format the PyJWT library produces, then tries to forge one.

```python
import base64, hashlib, hmac, json

SECRET = b"keep-this-private"

def b64(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()

def make_token(payload):
    header = b64(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    body = b64(json.dumps(payload).encode())
    sig = hmac.new(SECRET, f"{header}.{body}".encode(), hashlib.sha256).digest()
    return f"{header}.{body}.{b64(sig)}"

def is_valid(token):
    header, body, sig = token.split(".")
    good = hmac.new(SECRET, f"{header}.{body}".encode(), hashlib.sha256).digest()
    return hmac.compare_digest(b64(good), sig)

token = make_token({"sub": 42, "role": "customer"})
print(is_valid(token))

header, body, sig = token.split(".")
forged_body = b64(json.dumps({"sub": 42, "role": "admin"}).encode())
print(is_valid(f"{header}.{forged_body}.{sig}"))
```

It prints `True`, then `False`. The attacker swapped "customer" for "admin" but couldn't make a matching signature without the secret, so the server rejects the token.

## Watch out for

A JWT is signed, not encrypted. Its payload is only base64, which anyone can decode, so never put a password or private details in it. And treat a stolen token like a stolen password: whoever holds it is you until it expires.

## Questions

Type: short
Q: Why do web apps need sessions at all?
A: Each HTTP request is separate and the server doesn't remember who sent the last one
Also: HTTP doesn't remember ; requests are stateless
Choices: Browsers delete pages after each click ; Servers can only hold one user ; Passwords expire every minute
Why: The token carries your identity from one request to the next.

Type: short
Q: Where does the browser usually keep a session token?
A: In a cookie
Also: cookie ; a cookie
Choices: In the URL bar ; In the database ; In the README
Why: The browser sends the cookie automatically with each request to that site.

Type: short
Q: How long does a Family Table session last?
A: 12 hours
Also: twelve hours
Choices: 12 minutes ; 7 days ; Forever
Why: `JWT_TTL_HOURS = 12` sets the token's lifetime.

Type: short
Q: What stops a user from changing "customer" to "admin" inside their JWT?
A: The signature would no longer match
Also: the signature ; it is signed
Choices: The token is encrypted ; Browsers block editing ; The role is hidden in the password
Why: Only the server's secret can make a valid signature for the new payload.

Type: short
Q: What does marking a cookie HTTP-only do?
A: Stops page scripts from reading it
Also: JavaScript can't read it
Choices: Sends it only over HTTPS ; Deletes it after one hour ; Shows it in the address bar
Why: If a malicious script gets onto the page, it still can't steal the token.

Type: short
Q: What happens in Family Table when the session token expires?
A: The server answers 401 and the app shows the sign-in page
Also: 401 then sign in again
Choices: The app deletes the account ; The token renews itself forever ; The server answers 500
Why: An expired token means the server no longer knows who you are.

Type: explain
Q: Why must Family Table keep `JWT_SECRET` private, even though anyone can read a JWT's payload?
Model: Reading the payload is harmless, but the secret is what makes valid signatures. Anyone who had it could sign their own token saying they were the admin, and the server would accept it as genuine.
Why: The signature, and so the secret, is what makes a token trustworthy.
