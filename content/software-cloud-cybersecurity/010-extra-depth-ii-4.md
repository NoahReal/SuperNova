---
id: extra-depth-ii-4
title: How attacks work, and the layers that stop them
unit: extra-depth-ii
visuals: photo:Ransomware | links
builds_on: extra-depth-ii-3
sources: WannaCry ransomware attack, Wikipedia => https://en.wikipedia.org/wiki/WannaCry_ransomware_attack ;; 2023 MOVEit data breach, Wikipedia => https://en.wikipedia.org/wiki/2023_MOVEit_data_breach ;; SQL injection, Wikipedia => https://en.wikipedia.org/wiki/SQL_injection ;; Cross-site scripting, Wikipedia => https://en.wikipedia.org/wiki/Cross-site_scripting
---

## Why it matters

In this lesson: Ransomware, Zero day, SQL injection, XSS, CIA triad, Least privilege, Defense in depth and Firewall.

In June 2023 the Nova Scotia government said the personal information of as many as 100,000 current and former employees may have been taken. The attackers used a bug type known since the 1990s. Understanding a few attacks and defences covers a surprising share of the news.

## The basic idea

Security protects three things, the **CIA triad**:

- **Confidentiality**: only the right people can read it.
- **Integrity**: nobody has tampered with it.
- **Availability**: it's there when you need it.

Each attack breaks at least one. Stolen records break confidentiality. Ransomware breaks availability.

## How it works

Many attacks rely on a program mistaking *data* for *instructions*.

- **SQL injection**: text typed into a form becomes part of a database command. The fix is *parameterized queries*, which keep input separate from the command.
- **Cross-site scripting (XSS)**: an attacker gets a script into a page, and it runs in other visitors' browsers. The fix is to escape anything users typed before displaying it.
- **Zero-day**: a flaw attackers use before the maker has a patch, so there have been zero days to fix it.

Example: A login page builds this command from what you type: `SELECT * FROM users WHERE name = '...'`. Someone types `' OR '1'='1` as the name. The command now reads: find users whose name is blank *or* where 1 equals 1. One always equals one, so the database returns every user. With a parameterized query, the same text is treated as a very odd name, and zero rows come back. In May 2023 a gang called Cl0p used a zero-day SQL injection in MOVEit, a file-transfer product. More than 2,700 organizations were hit, Nova Scotia's government among them.

No single defence is enough, so you use **defence in depth**, meaning layers. A **firewall** filters network traffic by rules. **Least privilege** gives each person and program only the access it needs, so one stolen account opens few doors. Add patches, backups and monitoring, and an attacker has to beat them all.

## Watch out for

Most victims aren't hit by zero-days. WannaCry, which struck about 150 countries in May 2017, used a Windows flaw that Microsoft had patched two months earlier. The machines that suffered hadn't been updated. And don't treat a firewall as a wall around everything. It lets web traffic through by design, so a malicious form entry walks right in.

## Questions

Type: short
Q: What do the letters in the CIA triad stand for?
A: Confidentiality, integrity, availability
Choices: Control, identity, access ; Code, internet, antivirus ; Cloud, intrusion, audit
Why: Every security goal fits under at least one of them.

Type: short
Q: Which part of the triad does ransomware attack first?
A: Availability
Choices: Confidentiality ; Integrity ; Identity
Why: Your files are locked, so you can't use them, and theft often follows.

Type: short
Q: What is a zero-day?
A: A flaw attackers use before a patch exists
Also: an unpatched, unknown vulnerability
Choices: A virus that deletes itself in a day ; A password with no digits ; A site that has just launched
Why: The maker has had zero days to fix it.

Type: short
Q: What is the best defence against SQL injection?
A: Parameterized queries
Also: prepared statements
Choices: A longer password ; Hiding the login page ; A faster database
Why: They keep user input from ever becoming part of the command.

Type: short
Q: Where does a cross-site scripting attack run?
A: In other visitors' browsers
Also: the victim's browser
Choices: In the site owner's phone ; In the firewall ; In the power supply
Why: The page delivers the attacker's script to everyone who opens it.

Type: short
Q: What does least privilege mean?
A: Giving only the access that's needed
Also: minimum necessary access
Choices: Giving new staff no computer ; Letting managers see everything ; Sharing one account to save money
Why: It limits the damage from any single stolen account.

Type: short
Q: Why did WannaCry spread so widely in 2017?
A: Many computers hadn't installed a patch that was already out
Also: unpatched Windows machines
Choices: No fix existed anywhere ; It was sent by post ; It targeted only phones
Why: Microsoft had released the fix in March, and the attack came in May.

Type: explain
Q: A shop owner says, "We have a good firewall, so we're safe." Give two reasons that isn't enough.
Model: A firewall must let normal web traffic through, so an SQL injection typed into a form can pass it. It also does little if an employee is tricked into giving away a password. Layers such as safe code, least privilege, updates and backups cover the gaps.
Why: Defence in depth assumes that any one layer will fail some day.
