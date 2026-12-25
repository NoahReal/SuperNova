---
id: secrets
title: Secrets and environment variables
unit: tools
visuals: cmap:Secrets ; API keys ; Environment variables ; .env ; Rotation | links
builds_on: git
sources: Environment variable, Wikipedia => https://en.wikipedia.org/wiki/Environment_variable ;; Uber breach affected 57 million users, covered up for a year, TechTarget => https://www.techtarget.com/cybersecurity/news/450430575/Uber-breach-affected-57-million-users-covered-up-for-a-year ;; os.getenv, Python documentation => https://docs.python.org/3/library/os.html#os.getenv
---

## Why it matters

In this lesson: what counts as a secret, environment variables, .env files and rotating a leaked key.

Leaked keys are one of the most common and expensive mistakes in software. Automated bots scan public code for them constantly, and a key pushed to a public repo can be found and abused within minutes. Handling secrets properly is not optional.

## The basic idea

A **secret** is anything that grants access: API keys, database passwords, the signing key for sign-in tokens. Secrets never go in code, because code is copied, shared and stored forever in Git history.

Instead, the program reads them from **environment variables**: named settings handed to a program when it starts, outside the code. On your laptop they usually sit in a `.env` file that `.gitignore` keeps out of the repo. On the live server they're typed into the host's dashboard. The same code then runs everywhere, and only the settings differ.

## How it works

Family Table follows this rule. `backend/app/config.py` reads every secret from the environment, for example `JWT_SECRET = os.getenv("JWT_SECRET") or _local_secret()`. If `JWT_SECRET` isn't set, the app generates a random one and stores it in a private file, `.jwt_secret`, which `.gitignore` excludes. The Claude key is also read from the environment, by the `anthropic` library, and is optional: without it, the app writes plan summaries from a template. `DEPLOY.md` lists the variables to set in Railway.

Example: This Python script behaves the same way. It never contains the key; it asks the environment for it.

```python
import os

api_key = os.getenv("ANTHROPIC_API_KEY")
ai_enabled = os.getenv("AI_SUMMARY", "on").lower() != "off"

if api_key:
    print("Key loaded, ending in", api_key[-4:])
else:
    print("No key set: using template summaries")
print("AI summaries on:", ai_enabled)
```

Run it plainly and it prints `No key set: using template summaries` and `AI summaries on: True`, because `"on"` is the default. Run it as `ANTHROPIC_API_KEY=sk-test-1234abcd AI_SUMMARY=off python3 script.py` and it prints `Key loaded, ending in abcd` and `AI summaries on: False`. It shows only the last 4 characters, which is the safe way to confirm which key is loaded.

The cost of getting this wrong is real. In October 2016, attackers got into a private GitHub repository used by Uber engineers, found credentials there and used them to reach data stored on Amazon Web Services. Names, emails and phone numbers of about 57 million riders and drivers were exposed. Uber paid the attackers US$100,000 and kept it quiet until November 2017.

## Watch out for

Deleting a leaked key from your code is not enough: it stays in the Git history, and someone may already have copied it. **Rotate** it: create a new key in the provider's dashboard and cancel the old one right away.

## Questions

Type: short
Q: Which of these is a secret that must never be in code?
A: An API key
Also: a password ; a signing key
Choices: The app's name ; The colour of a button ; The port number of the dev server
Why: A secret grants access; anyone who reads it can act as your app.

Type: short
Q: Where should a program read its secrets from?
A: Environment variables
Also: the environment ; env vars
Choices: The README ; A comment in the code ; The frontend's JavaScript
Why: Environment variables keep secrets outside the code and out of Git.

Type: short
Q: On your own computer, where do environment variables usually live for a project?
A: In a .env file that Git ignores
Also: .env ; a .env file
Choices: In package.json ; In the README ; In the browser's history
Why: `.gitignore` lists `.env`, so it is never committed.

Type: short
Q: What does Family Table do if `JWT_SECRET` isn't set?
A: Generates a random one and saves it in .jwt_secret
Also: makes a random secret
Choices: Refuses to start ; Uses the word "password" ; Asks the user to type one
Why: A random local secret keeps development working without hard-coding anything.

Type: short
Q: A key was pushed to GitHub. What should you do first?
A: Rotate it: make a new key and cancel the old one
Also: rotate it ; revoke it
Choices: Delete the line and push again ; Make the repo private and move on ; Rename the file
Why: The old key stays in the history and may already be copied, so it must be cancelled.

Type: short
Q: In the Python example, why does it print only the last four characters of the key?
A: To confirm which key is loaded without revealing it
Also: so the key isn't exposed
Choices: Keys are only four characters long ; Python can't print long text ; The first characters are always blank
Why: Logs are often shared, so showing a short ending is the safe check.

Type: short
Q: In the 2016 Uber breach, where did attackers find the credentials they used?
A: In a private GitHub repository
Also: GitHub ; a GitHub repo
Choices: On a sticky note ; In a phishing email reply ; In a public Wi-Fi hotspot
Why: Credentials in code gave them a path to data on Amazon Web Services.
