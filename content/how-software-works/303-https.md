---
id: https
title: HTTPS and keeping data safe in transit
unit: web
visuals: cmap:HTTPS ; Encryption ; Certificates ; Padlock ; Secure cookies | links
builds_on: dns
---

## Why it matters

Without HTTPS, anyone on the same Wi-Fi could read passwords as they travel. Browsers now warn visitors away from sites without it.

## The basic idea

HTTPS is HTTP with encryption (TLS). The connection is scrambled so only your browser and the server can read it. The server proves who it is with a certificate, issued by a trusted authority; the padlock in the address bar means the certificate checked out.

## In your app

DEPLOY.md's launch checklist includes "the padlock shows": Railway issues a free certificate for the custom domain automatically.

The app also sets `COOKIE_SECURE=1` in production, which tells browsers to send the sign-in cookie only over HTTPS, never plain HTTP. GitHub Pages does the same for Supernova with its Enforce HTTPS setting.

## Going deeper

Encryption in transit protects data while it travels; it doesn't protect data stored on the server, which needs its own care (like hashing passwords).

## In context

Let's Encrypt, a non-profit, made free certificates standard in 2015, which is why almost every site now uses HTTPS.
## Questions

Type: recall
Q: What does the padlock in the browser mean?
A: The connection is encrypted and the site's certificate checked out
Also: encrypted connection ; https is working
Choices: The site is free of viruses ; The site is government-approved
Why: It confirms encryption and identity, not that the site is trustworthy.

Type: recall
Q: What does COOKIE_SECURE=1 do in Family Table?
A: Sends the sign-in cookie only over HTTPS
Also: cookie only over https
Choices: Encrypts the database ; Blocks all cookies
Why: It keeps the session cookie off unencrypted connections.

Type: short
Q: What proves a website's identity in HTTPS?
A: A certificate
Also: certificate ; ssl certificate ; tls certificate
Choices: A password ; A cookie
Why: Certificates are issued by trusted authorities.

Type: explain
Q: Explain to a friend, in two to four sentences: hTTPS and keeping data safe in transit. Use Family Table as your example.
Model: HTTPS is HTTP with encryption (TLS). The connection is scrambled so only your browser and the server can read it. The server proves who it is with a certificate, issued by a trusted authority; the padlock in the address bar means the certificate checked out.
