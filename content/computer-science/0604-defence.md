---
id: defence
title: Defending systems
unit: security
visuals: cmap:Patching ; Least privilege ; Defence in depth ; Backups ; Secrets management
builds_on: attacks
---

## Why it matters

Perfect security does not exist, so defenders layer protections so that one failure does not become a disaster. The same principles apply to a startup's app and a government network.

## The basic idea

Patch promptly: most attacks use known vulnerabilities for which fixes already exist. Least privilege: give each person and program only the access it truly needs, so a compromised account can do limited damage.

Defence in depth means several independent layers, firewalls, MFA, encryption, monitoring, backups, so an attacker who gets through one meets the next.

## How it works

Backups are the answer to ransomware, but only if they are recent, tested and kept separate from the main systems, so attackers cannot encrypt them too. A common rule is 3-2-1: three copies, on two kinds of media, one off-site.

Secrets such as API keys and database passwords belong in environment variables or a secrets manager, never in code. Bots scan public code repositories constantly, and a key pushed to a public GitHub repository can be abused within minutes.

## A closer look

Developers can check their own projects: tools like GitHub's secret scanning and Dependabot warn when keys are committed or when a library you depend on has a known vulnerability. Adding a .env file to .gitignore before the first commit, and keeping only placeholder values in a shared .env.example, prevents the most common leak.

## Watch out for

If a secret does leak, deleting it from the latest code is not enough: it stays in the git history. Revoke and replace the key immediately.
## Questions

Type: recall
Q: What is the principle of least privilege?
A: Giving each user and program only the access it truly needs.
Why: Limits damage if compromised.

Type: recall
Q: What is the 3-2-1 backup rule?
A: Three copies of data, on two kinds of media, with one copy off-site.
Why: Protects against ransomware and disasters.

Type: recall
Q: You accidentally pushed an API key to a public GitHub repository. Is deleting it in the next commit enough?
A: No; it remains in the git history and may already be copied, so revoke it and issue a new key.
Why: Treat it as compromised.

Type: recall
Q: What is defence in depth?
A: Using several independent layers of protection so one failure does not expose everything.
Why: Firewalls, MFA, encryption, monitoring, backups.

Type: explain
Q: In two to four sentences of your own, explain defending systems, with one specific example.
Model: Patch promptly: most attacks use known vulnerabilities for which fixes already exist. Least privilege: give each person and program only the access it truly needs, so a compromised account can do limited damage.
