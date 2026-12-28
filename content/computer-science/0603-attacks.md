---
id: attacks
title: How systems are attacked
unit: security
visuals: cmap:Phishing ; Malware and ransomware ; SQL injection ; Cross-site scripting ; Social engineering
builds_on: passwords
sources: Colonial Pipeline ransomware attack, Wikipedia => https://en.wikipedia.org/wiki/Colonial_Pipeline_ransomware_attack ;; 2017 Equifax data breach, Wikipedia => https://en.wikipedia.org/wiki/2017_Equifax_data_breach ;; SQL injection, Wikipedia => https://en.wikipedia.org/wiki/SQL_injection ;; Cross-site scripting, Wikipedia => https://en.wikipedia.org/wiki/Cross-site_scripting
---

## Why it matters

In this lesson: phishing, malware and ransomware, SQL injection, cross-site scripting and unpatched software.

Most successful attacks do not involve genius hackers breaking encryption. They exploit people, unpatched software and simple coding mistakes. Knowing the common attacks is the first step to defending against them, at work or in your own projects.

## The basic idea

**Phishing** tricks people into giving away passwords or installing malicious software, usually with fake emails or texts that create urgency: your account is locked, a package is waiting, your boss needs gift cards. It is the most common starting point of breaches.

**Malware** is malicious software. **Ransomware** encrypts a victim's files and demands payment for the key, and it has shut down hospitals, pipelines and city governments.

**SQL injection** happens when a program builds a database query by pasting in what a user typed. Entering something like `' OR '1'='1` into a login box can change the meaning of the query so that it is always true, bypassing the password check. The fix is **parameterized queries**, which keep data separate from code.

**Cross-site scripting** (XSS) happens when a site shows user input without cleaning it, letting an attacker run their own JavaScript in other people's browsers and steal their logged-in sessions.

## How it works

Big breaches usually start with something small.

Example: In 2017, attackers broke into Equifax, the credit-reporting company, through a flaw in a web framework called Apache Struts. A fix had been released in March, but Equifax had not applied it, and the attackers got in about two months later. Personal data on about 147 million people was exposed. In May 2021, the Colonial Pipeline, which carries about 45 percent of the fuel used on the US East Coast, was hit by ransomware. Investigators said the attackers got in through an old remote-access account protected only by a password, with no second factor, and the password had appeared in an earlier leak. The company shut the pipeline for several days, causing panic buying, and paid a ransom of about US$4.4 million in bitcoin, part of which the FBI later recovered.

## Watch out for

Never build SQL by joining strings with user input. Every language has a safe, parameterized way, such as `cursor.execute('SELECT * FROM users WHERE email = ?', (email,))` in Python, where the database treats the email strictly as data.

## Questions

Type: short
Q: What is the most common starting point of data breaches?
A: Phishing
Also: phishing emails ; phishing messages
Choices: Breaking encryption ; Stealing servers ; Power outages
Why: Tricking a person is usually easier than defeating technology.

Type: short
Q: What does ransomware do?
A: Encrypts a victim's files and demands payment
Also: locks files for ransom ; encrypts files for ransom
Choices: Deletes spam emails ; Speeds up a computer ; Backs up data automatically
Why: Victims are told to pay for the key that unlocks their files.

Type: short
Q: What is the main fix for SQL injection?
A: Parameterized queries
Also: prepared statements ; parameterised queries
Choices: Longer passwords ; Faster servers ; Turning off the database
Why: They keep user input as data so it cannot change the query.

Type: short
Q: What does cross-site scripting let an attacker do?
A: Run their own JavaScript in other users' browsers
Also: inject scripts into a page ; run scripts in victims' browsers
Choices: Read the server's hard drive directly ; Change DNS records ; Crack encryption keys
Why: Unescaped user input gets treated as code by visitors' browsers.

Type: short
Q: Why was the 2017 Equifax breach possible?
A: A known software flaw had not been patched
Also: unpatched software ; it didn't apply a fix
Choices: An employee sold the data ; Quantum computers broke its encryption ; A fire destroyed its backups
Why: A fix was available months before the attack.

Type: short
Q: How did attackers reportedly get into Colonial Pipeline's network?
A: A leaked password on an account without multi-factor authentication
Also: leaked password ; an old VPN account with no MFA
Choices: SQL injection ; A stolen laptop ; A cross-site scripting bug
Why: One password with no second factor was enough.

Type: explain
Q: Why are simple attacks like phishing and unpatched software more common than breaking encryption?
Model: Modern encryption is extremely hard to break, but people can be tricked and busy IT teams fall behind on updates. Attackers choose the cheapest way in, and a convincing email or a known, unfixed flaw costs far less effort. That is why defenders focus on training, patching and multi-factor authentication.
Why: Attackers target the weakest link, which is rarely the maths.
