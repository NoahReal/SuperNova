---
id: build-run-defend-3
title: Common attacks: injection, XSS, stolen passwords, ransomware and DDoS
unit: build-run-defend
visuals: photo:SQL injection | links
builds_on: build-run-defend-2
sources: Samy (computer worm), Wikipedia => https://en.wikipedia.org/wiki/Samy_(computer_worm) ;; Cross-Site Scripting Worm Hits MySpace, BetaNews => https://betanews.com/2005/10/13/cross-site-scripting-worm-hits-myspace/ ;; What was the WannaCry ransomware attack?, Cloudflare => https://workers.cloudflare.com/learning/security/ransomware/wannacry-ransomware
---

## Why it matters

In this lesson: SQL injection, cross-site scripting (XSS), hashing passwords, least privilege, zero trust, ransomware and DDoS attacks.

These are the attacks behind most of the data breaches in the news. If you build anything with a login box or a database, you need to know how they work, because the fixes are usually simple and the cost of skipping them is huge.

## The basic idea

Most attacks work by getting a system to treat attacker-supplied data as trusted instructions, or by abusing access it never needed to give.

**SQL injection** happens when an app pastes user input straight into a database query. Typing a crafted string into a login or search box can change the query to dump or delete data. The fix is **parameterized queries**, which keep input as data, never code. **Cross-site scripting (XSS)** happens when a site shows user input on a page without cleaning it, so an attacker's script runs in other visitors' browsers. The fix is to escape output and restrict scripts.

## How it works

Passwords should never be stored in plain text. Store a **salted, slow hash** using an algorithm built for passwords, such as bcrypt or Argon2. The salt, a random value per user, stops attackers from cracking many accounts at once; the slowness makes each guess expensive.

**Least privilege** gives every user and program only the access it needs, so one stolen account cannot reach everything. **Zero trust** means no request is trusted just because it comes from inside the network; each one is verified.

**Ransomware** encrypts a victim's files and demands payment for the key. The WannaCry outbreak of May 2017 hit more than 200,000 computers in about 150 countries, including hospitals in Britain's National Health Service. A **DDoS** (distributed denial-of-service) attack floods a service with traffic from many machines, often hijacked devices, until real users cannot get through.

Example: On 4 October 2005, a 19-year-old named Samy Kamkar found a way to slip JavaScript into his MySpace profile despite the site's filters. Anyone who viewed it unknowingly added Samy as a friend and copied the script into their own profile. Because each new victim infected their own visitors, the count roughly doubled again and again: more than one million users within about 20 hours. MySpace had to go offline to clean it up, and Kamkar later pleaded guilty and was sentenced to probation.

## Watch out for

Encryption is not the right tool for stored passwords. Encrypted data can be decrypted by anyone who gets the key; a proper password hash is one-way. When you log in, the site hashes what you typed and compares hashes, so it never needs your actual password.

## Questions

Type: short
Q: What is the standard fix for SQL injection?
A: Parameterized queries
Also: prepared statements
Choices: Longer passwords ; A faster database ; Hiding the login page
Why: Parameters keep user input as data so it can never change the query.

Type: short
Q: In an XSS attack, where does the attacker's script run?
A: In other users' browsers
Also: the victim's browser
Choices: On the database server ; On the attacker's own computer only ; Inside the network firewall
Why: The site serves the attacker's script to whoever views the page.

Type: short
Q: How should a site store user passwords?
A: As salted, slow hashes such as bcrypt
Also: salted hashes ; bcrypt ; Argon2
Choices: In plain text ; Encrypted with one shared key ; Base64 encoded
Why: A slow one-way hash with a unique salt makes stolen passwords hard to crack.

Type: short
Q: Roughly how many users did the Samy worm reach?
A: More than one million
Also: about a million ; over 1 million
Choices: About ten thousand ; About one hundred ; About one billion
Why: It spread itself through profile views in about 20 hours in 2005.

Type: short
Q: What does ransomware do?
A: Encrypts files and demands payment for the key
Also: encrypts data for ransom
Choices: Floods a site with traffic ; Steals passwords from browsers only ; Slows down a computer's fan
Why: Victims lose access to their own data until it is restored or ransom is paid.

Type: short
Q: What is the principle of least privilege?
A: Give each user or program only the access it needs
Also: minimum necessary access
Choices: Give administrators all access ; Trust everyone inside the network ; Use the shortest passwords allowed
Why: Limited access limits the damage from any one compromised account.

Type: short
Q: What makes a denial-of-service attack "distributed"?
A: Traffic comes from many machines at once
Also: many sources ; a botnet
Choices: It targets many websites ; It spreads by email ; It uses encryption
Why: Many sources make it hard to block by address and easy to overwhelm a target.
