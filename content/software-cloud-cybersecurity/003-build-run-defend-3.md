---
id: build-run-defend-3
title: SQL injection, XSS and 5 more
unit: build-run-defend
visuals: cmap:SQL injection ; XSS ; Hashing passwords ; Least privilege ; Zero trust ; Ransomware ; DDoS | links
builds_on: build-run-defend-2
---

## The basic idea

What is SQL injection? Attackers insert SQL through input fields to read or alter data.

What is cross-site scripting? Injecting scripts into pages viewed by others.

How should passwords be stored? As salted slow hashes like bcrypt, never plain text.

What is least privilege? Give users and programs only the access needed.

What is zero trust? Never trust by network location; verify every request.

How does ransomware work? It encrypts files and demands payment for the key.

What is a DDoS attack? Overwhelming a service with traffic from many sources.

## How it works

SQL injection: Unsanitized input becomes code.

XSS: Browsers run untrusted code.

Hashing passwords: Salts stop rainbow tables.

Least privilege: Limits breach damage.

Zero trust: Assume breach.

Ransomware: Backups defeat the threat.

DDoS: Botnets supply volume.

## Watch out for

SQL injection: Parameterized queries prevent it.

XSS: Output encoding and content security policy defend.

Hashing passwords: Fast hashes are easy to brute-force.

Least privilege: Granting broad access is convenient.

Zero trust: Heavy to implement.

Ransomware: Attackers also steal data to extort.

DDoS: Mitigation needs capacity and filtering.

## Questions

Type: recall
Q: What is SQL injection?
A: Attackers insert SQL through input fields to read or alter data.
Choices: Prepare, detect, contain, eradicate, recover and review. ; Independent deployable services scale teams but add network and operational complexity.
Why: Unsanitized input becomes code. Parameterized queries prevent it.

Type: recall
Q: What is cross-site scripting?
A: Injecting scripts into pages viewed by others.
Choices: Capping requests per client to prevent abuse. ; Slow algorithms break at scale even if fine on small data.
Why: Browsers run untrusted code. Output encoding and content security policy defend.

Type: recall
Q: How should passwords be stored?
A: As salted slow hashes like bcrypt, never plain text.
Choices: Automated build, test and deployment on each change. ; Capping requests per client to prevent abuse.
Why: Salts stop rainbow tables. Fast hashes are easy to brute-force.

Type: recall
Q: What is least privilege?
A: Give users and programs only the access needed.
Choices: It encrypts files and demands payment for the key. ; Atomicity, consistency, isolation and durability for transactions.
Why: Limits breach damage. Granting broad access is convenient.

Type: recall
Q: What is zero trust?
A: Never trust by network location, verify every request.
Choices: Shortcuts that speed delivery now but add future cost. ; Atomicity, consistency, isolation and durability for transactions.
Why: Assume breach. Heavy to implement.

Type: recall
Q: How does ransomware work?
A: It encrypts files and demands payment for the key.
Choices: Catches bugs, spreads knowledge and keeps standards. ; Slow algorithms break at scale even if fine on small data.
Why: Backups defeat the threat. Attackers also steal data to extort.

Type: recall
Q: What is a DDoS attack?
A: Overwhelming a service with traffic from many sources.
Choices: Catches bugs, spreads knowledge and keeps standards. ; It encrypts files and demands payment for the key.
Why: Botnets supply volume. Mitigation needs capacity and filtering.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (SQL injection, XSS, Hashing passwords, Least privilege).
Model: What is SQL injection? Attackers insert SQL through input fields to read or alter data. What is cross-site scripting? Injecting scripts into pages viewed by others. How should passwords be stored? As salted slow hashes like bcrypt, never plain text.
