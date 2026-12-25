---
id: https
title: HTTPS and keeping data safe in transit
unit: web
visuals: cmap:HTTPS ; Encryption ; Certificates ; Padlock ; Secure cookies | links
builds_on: dns
sources: HTTPS, Wikipedia => https://en.wikipedia.org/wiki/HTTPS ;; Transport Layer Security, Wikipedia => https://en.wikipedia.org/wiki/Transport_Layer_Security ;; Let's Encrypt, Wikipedia => https://en.wikipedia.org/wiki/Let%27s_Encrypt ;; Firesheep, Wikipedia => https://en.wikipedia.org/wiki/Firesheep
---

## Why it matters

In this lesson: what plain HTTP exposes, TLS encryption, certificates and the padlock, secure cookies and what HTTPS doesn't protect.

Without HTTPS, anyone on the same café Wi-Fi could read your password as it travels. Browsers now label plain HTTP sites "Not secure", and many features, like sign-in cookies marked secure, only work over HTTPS.

## The basic idea

Plain HTTP sends everything as readable text. Every router and network between you and the server can see it.

**HTTPS** is HTTP wrapped in encryption called **TLS** (Transport Layer Security). Your browser and the server agree on a secret key at the start of the connection, then scramble everything with it, so only those two can read the traffic.

Encryption alone isn't enough: you also need to know you're talking to the real server and not an impostor. So the server shows a **certificate**, a signed statement from a trusted **certificate authority** saying "this key belongs to this domain". Your browser checks it, and the padlock in the address bar means the check passed.

## How it works

Example: Here is roughly what a sign-in looks like on the wire over plain HTTP, built in Python:

```python
import json

body = json.dumps({"email": "priya@example.com", "password": "maple-syrup-42"})
request = (
    "POST /api/auth/login HTTP/1.1\r\n"
    "Host: atlanticgroceryproject.food\r\n"
    "Content-Type: application/json\r\n"
    f"Content-Length: {len(body)}\r\n\r\n" + body
)
print(request)
```

It prints the request exactly as it would travel, password and all, in 60 bytes of readable JSON. Over HTTPS, an eavesdropper sees only scrambled bytes and the server's name. This wasn't a theoretical worry: in October 2010 a developer named Eric Butler released Firesheep, a Firefox add-on that let anyone on open Wi-Fi click a button and take over other people's Facebook and Twitter sessions, because those sites sent session cookies over plain HTTP. Within months, big sites began switching to HTTPS everywhere.

Certificates used to cost money, so many small sites skipped them. Let's Encrypt, a non-profit, began issuing free, automatic certificates in late 2015, and HTTPS became the normal default.

In Family Table, `DEPLOY.md`'s launch checklist includes "the padlock shows": Railway issues a free certificate for the custom domain automatically. The app also sets `COOKIE_SECURE=1` in production, which tells browsers to send the sign-in cookie only over HTTPS, never plain HTTP. GitHub Pages does the same for Supernova with its Enforce HTTPS setting.

## Watch out for

The padlock means the connection is private and the domain is genuine. It doesn't mean the site is honest: a scam site can have a valid certificate too. And HTTPS protects data while it travels, not once it's stored. Data on the server needs its own protection, such as hashing passwords.

## Questions

Type: short
Q: What does the S in HTTPS add?
A: Encryption with TLS
Also: encryption ; security ; TLS
Choices: Faster loading ; Search engine ranking ; Storage for passwords
Why: HTTPS is HTTP sent through an encrypted TLS connection.

Type: short
Q: What does a site's certificate prove?
A: That the key belongs to that domain
Also: the site's identity ; that the server is who it claims
Choices: That the site has no bugs ; That the site is honest ; That the site loads quickly
Why: A trusted authority signs it, so your browser knows it's the real server.

Type: short
Q: Who can read a password sent over plain HTTP on public Wi-Fi?
A: Anyone on the network path who looks
Also: anyone on the network ; eavesdroppers
Choices: Only the server ; Only the browser maker ; Nobody, HTTP is encrypted
Why: Plain HTTP is readable text to every network it passes through.

Type: short
Q: What did the 2010 tool Firesheep let people do?
A: Take over other people's sessions on open Wi-Fi
Also: hijack sessions ; steal session cookies
Choices: Speed up their own Wi-Fi ; Block advertisements ; Encrypt their email
Why: Sites sent session cookies over plain HTTP, so anyone nearby could copy them.

Type: short
Q: Which non-profit made free certificates standard, starting in 2015?
A: Let's Encrypt
Choices: Wikipedia ; Creative Commons ; The Internet Archive
Why: Free, automatic certificates removed the cost barrier to HTTPS.

Type: short
Q: What does `COOKIE_SECURE=1` make Family Table do in production?
A: Send the sign-in cookie only over HTTPS
Also: only send cookies over HTTPS
Choices: Delete cookies every hour ; Encrypt the database ; Show the padlock icon
Why: A secure cookie is never sent over plain HTTP, where it could be copied.

Type: explain
Q: A scam site shows the padlock. Why doesn't that make it safe to shop there?
Model: The padlock only means the connection is encrypted and the certificate matches the domain name. It says nothing about whether the people running that domain are honest, and free certificates mean any site can have one.
Why: HTTPS protects the conversation, not the trustworthiness of who you're talking to.
