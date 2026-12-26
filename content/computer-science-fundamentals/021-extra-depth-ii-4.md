---
id: extra-depth-ii-4
title: Ransomware, zero-days and defence in depth
unit: extra-depth-ii
visuals: photo:Ransomware | links
builds_on: extra-depth-ii-3
photo_from: software-cloud-cybersecurity/extra-depth-ii-4
sources: WannaCry ransomware attack, Wikipedia => https://en.wikipedia.org/wiki/WannaCry_ransomware_attack ;; Zero-day vulnerability, Wikipedia => https://en.wikipedia.org/wiki/Zero-day_vulnerability ;; Log4Shell, Wikipedia => https://en.wikipedia.org/wiki/Log4Shell ;; Defense in depth (computing), Wikipedia => https://en.wikipedia.org/wiki/Defense_in_depth_(computing)
---

## Why it matters

In this lesson: ransomware, zero-day vulnerabilities, SQL injection and XSS, the CIA triad, least privilege, defence in depth and firewalls.

Hospitals have turned away ambulances and cities have lost their email for weeks because of ransomware. Understanding how these attacks spread shows why boring habits, such as installing updates, matter more than any single security product.

## The basic idea

Security people judge every threat against the **CIA triad**: **confidentiality** (only the right people can read data), **integrity** (data isn't changed without permission) and **availability** (systems work when needed). A data leak breaks confidentiality; tampered records break integrity; a crashed hospital system breaks availability.

**Ransomware** attacks availability. It encrypts a victim's files and demands payment, usually in cryptocurrency, for the key. Many gangs now also steal the data first and threaten to publish it, adding a hit to confidentiality.

A **zero-day** is a flaw the software's maker doesn't yet know about, so there are "zero days" of warning and no fix. In December 2021, **Log4Shell** was found in Log4j, a free logging library hidden inside thousands of Java products. Sending a crafted line of text was enough to make a server run an attacker's code. Most security holes, though, are not zero-days. They are known flaws with patches that simply haven't been installed.

Since no single defence is perfect, **defence in depth** stacks several. A **firewall** filters network traffic by rules, such as blocking outside access to a file-sharing port. **Least privilege** gives each account only the access it needs. Parameterized queries stop SQL injection, escaping stops XSS, MFA protects logins, and offline backups let you recover without paying.

## How it works

Example: On May 12, 2017, the WannaCry ransomware spread to more than 200,000 computers in about 150 countries in a few days. It used EternalBlue, an exploit for a flaw in Windows file sharing, developed by the US National Security Agency and leaked by a group called the Shadow Brokers. Britain's National Health Service was hit hard, with appointments cancelled and some ambulances diverted. But Microsoft had released a patch for the flaw, MS17-010, two months earlier, in March 2017. Computers that had installed it were safe. The outbreak slowed when a researcher, Marcus Hutchins, registered a web domain the code checked before running, which worked as an accidental kill switch.

Every layer would have helped: patching closed the hole, a firewall blocking the file-sharing port from the internet stopped the spread, and backups made recovery possible.

## Watch out for

Don't confuse a zero-day with an unpatched known flaw. WannaCry was not a zero-day when it struck; the fix had existed for two months. Most organizations are breached through old, known holes, not secret new ones.

## Questions

Type: short
Q: What do the letters of the CIA triad stand for?
A: Confidentiality, integrity and availability
Also: confidentiality integrity availability
Choices: Control, identity and access ; Cyber, intelligence and analysis ; Code, input and authentication
Why: Every security threat damages at least one of these three.

Type: short
Q: Ransomware that locks a hospital's files mainly attacks which part of the CIA triad?
A: Availability
Also: available
Choices: Confidentiality ; Integrity ; Authentication
Why: Staff can't use systems they need, though data theft may also hit confidentiality.

Type: short
Q: What makes a vulnerability a zero-day?
A: The maker doesn't know about it yet, so no fix exists
Also: no patch exists ; unknown to the vendor
Choices: It was found on January 1 ; It takes zero days to patch ; It only affects new computers
Why: Defenders have had zero days of warning.

Type: short
Q: Which widely used Java library had the Log4Shell flaw in 2021?
A: Log4j
Also: Apache Log4j
Choices: OpenSSL ; jQuery ; WordPress
Why: Log4j was hidden inside thousands of products, so the flaw was everywhere.

Type: short
Q: About how many computers did WannaCry infect in May 2017?
A: More than 200,000
Also: 200,000 ; over 200,000
Choices: About 2,000 ; About 20 million ; About 2 billion
Why: It spread across about 150 countries in a few days.

Type: short
Q: When did Microsoft release the patch that protected against WannaCry?
A: March 2017, two months before the attack
Also: March 2017 ; two months earlier
Choices: The day after the attack ; In 2020 ; It never released one
Why: Unpatched machines were the victims; patched ones were safe.

Type: explain
Q: How would defence in depth have limited the damage from WannaCry at a hospital?
Model: Installing the March 2017 patch would have closed the hole, and a firewall blocking file-sharing traffic from outside would have slowed the spread. Even where machines were infected, recent offline backups would have let the hospital restore files without paying.
Why: When one layer fails, the next one still stands.
