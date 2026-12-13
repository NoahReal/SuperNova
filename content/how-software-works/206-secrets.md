---
id: secrets
title: Secrets and environment variables
unit: tools
visuals: cmap:Secrets ; API keys ; Environment variables ; .env ; Rotation | links
builds_on: git
---

## Why it matters

Leaked keys are one of the most common and expensive mistakes in software: bots scan GitHub for them within minutes. Handling secrets properly is non-negotiable.

## The basic idea

A secret is anything that grants access: API keys, passwords, signing keys. Secrets never go in code. Instead, the program reads them from environment variables, settings given to the program when it starts. Locally they often sit in a `.env` file that Git ignores; on the live server they're entered in the host's dashboard.

## In your app

Family Table follows this rule. `backend/app/config.py` reads every secret from the environment:

```python
JWT_SECRET = os.getenv("JWT_SECRET") or _local_secret()
AI_ENABLED = os.getenv("AI_SUMMARY", "on").lower() != "off"
```

The Claude key is also read from the environment by the `anthropic` library, and is optional: without it, the app writes plan summaries from a template. If `JWT_SECRET` isn't set, the app generates a random one and stores it in a private file, `.jwt_secret`, which `.gitignore` excludes. DEPLOY.md lists the variables to set in Railway.

## Going deeper

If a key ever leaks, rotate it: create a new one and cancel the old one immediately. Deleting it from the code isn't enough, because it stays in the Git history.

## In context

Banks, Stripe and AI companies all scan public code for their keys and disable them when found.
## Questions

Type: short
Q: Where should an app read its API keys from?
A: Environment variables
Also: environment ; env vars ; the environment
Choices: A comment in the code ; The README
Why: Keys stay out of the code and are set on each machine.

Type: recall
Q: What should you do if an API key is pushed to GitHub by mistake?
A: Rotate it: create a new key and cancel the old one
Also: rotate it ; revoke it ; cancel the key
Choices: Just delete the line ; Make the repo private and carry on
Why: Old commits keep the key; only cancelling it makes it useless.

Type: recall
Q: What does Family Table do if no Claude key is set?
A: Writes summaries from a template instead
Also: uses a template ; template fallback
Choices: Crashes ; Asks the user for a key
Why: The AI feature is optional, with a fallback.

Type: explain
Q: Explain to a friend, in two to four sentences: secrets and environment variables. Use Family Table as your example.
Model: A secret is anything that grants access: API keys, passwords, signing keys. Secrets never go in code. Instead, the program reads them from environment variables, settings given to the program when it starts. Locally they often sit in a `.env` file that Git ignores; on the live server they're entered in the host's dashboard.
