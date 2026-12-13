---
id: sessions
title: Staying signed in: cookies and tokens
unit: inside
visuals: cmap:Session ; Cookie ; JWT ; Signature ; Expiry | links
builds_on: passwords
---

## Why it matters

Web requests don't remember each other. Sessions are how an app knows that the person asking for their plan is the same person who signed in a minute ago.

## The basic idea

After you sign in, the server gives your browser a token: a small piece of data proving who you are. The browser stores it in a cookie and sends it with every request. A JWT (JSON Web Token) contains your user id and role, signed with the server's secret key so it can't be forged or edited.

## In your app

Family Table issues a JWT in a cookie called `ft_session` that lasts 12 hours (`JWT_TTL_HOURS = 12` in `config.py`). It's signed with `JWT_SECRET`, which is why that secret must stay private: anyone who had it could create a token for the admin account.

The cookie is marked HTTP-only, so page scripts can't read it, and Secure in production. `api.js` sends it with `credentials: 'include'`. When it expires, the server answers 401 and the app shows the sign-in page.

## Going deeper

The signature is what makes this safe: if someone changes "customer" to "admin" inside the token, the signature no longer matches and the server rejects it.

## In context

"Remember me" on any site is just a longer-lived token.
## Questions

Type: short
Q: Where does the browser keep Family Table's sign-in token?
A: In a cookie
Also: cookie ; ft_session cookie
Choices: In the URL ; In the database
Why: The ft_session cookie is sent with every request.

Type: recall
Q: Why can't a user edit their JWT to become an admin?
A: The token is signed with a secret key, so changes break the signature
Also: signature ; it is signed
Choices: JWTs are encrypted with a password ; The browser blocks it
Why: The server checks the signature on every request.

Type: short
Q: How long does a Family Table session last?
A: 12 hours
Also: 12
Choices: 5 minutes ; 30 days
Why: JWT_TTL_HOURS = 12.

Type: explain
Q: Explain to a friend, in two to four sentences: staying signed in: cookies and tokens. Use Family Table as your example.
Model: After you sign in, the server gives your browser a token: a small piece of data proving who you are. The browser stores it in a cookie and sends it with every request. A JWT (JSON Web Token) contains your user id and role, signed with the server's secret key so it can't be forged or edited.
