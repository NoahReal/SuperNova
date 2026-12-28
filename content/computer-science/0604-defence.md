---
id: defence
title: Defending systems
unit: security
visuals: cmap:Patching ; Least privilege ; Defence in depth ; Backups ; Secrets management
builds_on: attacks
sources: 2017 cyberattacks on Ukraine (NotPetya), Wikipedia => https://en.wikipedia.org/wiki/2017_cyberattacks_on_Ukraine ;; Defense in depth (computing), Wikipedia => https://en.wikipedia.org/wiki/Defense_in_depth_(computing) ;; Principle of least privilege, Wikipedia => https://en.wikipedia.org/wiki/Principle_of_least_privilege ;; About secret scanning, GitHub Docs => https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
---

## Why it matters

In this lesson: patching, least privilege, defence in depth, backups and the 3-2-1 rule, keeping secrets out of code, and tools that scan your projects.

Perfect security does not exist, so defenders stack protections so that one failure does not become a disaster. The same principles protect a student's side project, a small business and a national government.

## The basic idea

**Patch promptly.** Most attacks use known vulnerabilities for which fixes already exist. **Least privilege** means giving each person and program only the access it truly needs, so a compromised account can do limited damage. **Defence in depth** means several independent layers, such as firewalls, multi-factor authentication, encryption, monitoring and backups, so an attacker who gets through one layer meets the next.

**Backups** are the answer to ransomware, but only if they are recent, tested and kept separate from the main systems, so attackers cannot encrypt them too. A common rule is **3-2-1**: three copies of your data, on two kinds of storage, with one copy off-site or offline.

**Secrets** such as API keys and database passwords belong in environment variables or a secrets manager, never in code. Bots scan public code repositories constantly, and a key pushed to a public GitHub repository can be abused within minutes. Tools like GitHub's secret scanning and Dependabot warn you when a key is committed or a library you use has a known flaw. Adding your `.env` file to `.gitignore` before the first commit keeps real keys out of your history.

## How it works

Example: In June 2017 the NotPetya malware spread worldwide in hours, wiping computers while pretending to be ransomware. The Danish shipping giant Maersk lost most of its network, including the domain controllers that managed every user account. Its recovery depended on luck: one domain controller in Ghana had been offline during a power outage, so it held an untouched copy. Staff flew that machine's data to the recovery team in England. Over about 10 days, Maersk rebuilt roughly 4,000 servers and 45,000 PCs, and estimated its losses at US$250 to $300 million. A tested offline backup, the "1" in 3-2-1, would have made recovery planned rather than lucky.

## Watch out for

If a secret leaks, deleting it from your latest code is not enough. It stays in the git history, where anyone who copied the repository can still find it. Revoke the key and issue a new one immediately.

## Questions

Type: short
Q: What does the principle of least privilege mean?
A: Give each user and program only the access it needs
Also: minimum necessary access ; only the access needed
Choices: Give everyone administrator access ; Use the cheapest software ; Store as little data as possible
Why: A compromised account can then do only limited damage.

Type: short
Q: What does the 3-2-1 backup rule call for?
A: Three copies, on two kinds of storage, one off-site
Also: 3 copies, 2 media, 1 off-site
Choices: Three passwords, two firewalls, one server ; Backups every 3 days for 2 weeks ; Three servers in two cities and one cloud
Why: Separate and offline copies survive attacks that hit the main system.

Type: short
Q: What is defence in depth?
A: Several independent layers of protection
Also: layered security ; multiple layers
Choices: One very strong firewall ; Hiding servers underground ; Encrypting data twice
Why: An attacker who gets past one layer meets the next.

Type: short
Q: Where should API keys and database passwords be stored?
A: In environment variables or a secrets manager
Also: environment variables ; a secrets manager
Choices: In the source code ; In a public README ; In front-end JavaScript
Why: Code is often shared, and bots scan public repositories for keys.

Type: short
Q: What saved Maersk's recovery after NotPetya in 2017?
A: An offline domain controller in Ghana
Also: a server in Ghana that was offline ; one untouched domain controller
Choices: A ransom payment ; A cloud backup in Denmark ; A government decryption key
Why: A power outage had kept it disconnected when the malware spread.

Type: short
Q: What should you do first if an API key is pushed to a public repository?
A: Revoke it and issue a new one
Also: revoke the key ; rotate the key
Choices: Delete the latest commit only ; Make the repository private and keep the key ; Rename the file
Why: The key remains in git history and may already have been copied.

Type: explain
Q: Why must ransomware backups be kept separate from the main systems?
Model: Ransomware encrypts every file it can reach, including connected backup drives and shared folders. If the backups are on the same network, they get locked along with everything else. An offline or isolated copy stays clean, so you can restore without paying.
Why: A backup the attacker can reach is not a real backup.
