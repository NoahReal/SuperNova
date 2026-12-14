---
id: attacks
title: How systems are attacked
unit: security
visuals: cmap:Phishing ; Malware and ransomware ; SQL injection ; Cross-site scripting ; Social engineering
builds_on: passwords
---

## Why it matters

Most successful attacks do not involve genius hackers breaking encryption. They exploit people, unpatched software and simple coding mistakes. Knowing the common attacks is the first step in defending against them.

## The basic idea

Phishing tricks people into giving away passwords or installing malware, usually with fake emails or texts that create urgency: your account is locked, a package is waiting. It is the most common starting point of breaches.

Malware is malicious software. Ransomware encrypts a victim's files and demands payment for the key; it has shut down hospitals, pipelines and city governments.

## How it works

SQL injection happens when a program builds a database query by pasting in user input. Typing something like ' OR '1'='1 into a login box can change the query's meaning and bypass the check. The fix is parameterized queries, which keep data separate from code.

Cross-site scripting (XSS) happens when a site displays user input without cleaning it, letting an attacker run their own JavaScript in other users' browsers, stealing their sessions.

## A closer look

The 2017 Equifax breach, exposing personal data of about 147 million people, happened because a known vulnerability in web software had not been patched for months. The 2021 Colonial Pipeline ransomware attack, which caused fuel shortages across the eastern US, began with a single leaked password on an account without multi-factor authentication.

## Watch out for

Never build SQL by joining strings with user input; every language has a safe, parameterized way, such as cursor.execute('SELECT * FROM users WHERE email = ?', (email,)) in Python.
## Questions

Type: recall
Q: What is phishing?
A: Tricking people, usually with fake urgent emails or messages, into giving away credentials or installing malware.
Why: The most common start of breaches.

Type: recall
Q: How do parameterized queries prevent SQL injection?
A: They keep user input as data, separate from the SQL code, so input cannot change the query's meaning.
Why: Never paste input into SQL strings.

Type: recall
Q: What does ransomware do?
A: Encrypts a victim's files and demands payment for the key.
Why: It has hit hospitals and pipelines.

Type: recall
Q: What simple failure led to the 2017 Equifax breach?
A: A known vulnerability in its web software had not been patched for months.
Why: About 147 million people affected.

Type: explain
Q: In two to four sentences of your own, explain how systems are attacked, with one specific example.
Model: Phishing tricks people into giving away passwords or installing malware, usually with fake emails or texts that create urgency: your account is locked, a package is waiting. It is the most common starting point of breaches.
