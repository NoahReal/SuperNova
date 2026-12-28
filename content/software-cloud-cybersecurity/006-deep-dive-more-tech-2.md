---
id: deep-dive-more-tech-2
title: Trust nothing by default: accounts, attacks and teamwork
unit: deep-dive-more-tech
visuals: cmap:Phishing ; Multi-factor authentication ; Zero trust ; Encryption in transit ; Ransomware ; DevOps ; Agile ; Open source | links
builds_on: deep-dive-more-tech-1
sources: Colonial Pipeline ransomware attack, Wikipedia => https://en.wikipedia.org/wiki/Colonial_Pipeline_ransomware_attack ;; Zero Trust Architecture, NIST => https://www.nist.gov/publications/zero-trust-architecture ;; Phishing-resistant multi-factor authentication, Canadian Centre for Cyber Security => https://cyber.gc.ca/en/guidance/defending-against-adversary-middle-threats-phishing-resistant-multi-factor-authentication-itsm30031 ;; Agile software development, Wikipedia => https://en.wikipedia.org/wiki/Agile_software_development
---

## Why it matters

In this lesson: Phishing, Multi-factor authentication, Zero trust, Encryption in transit, Ransomware, DevOps, Agile and Open source.

Big break-ins often start with something small, like one reused password. The defences are just as ordinary, and several of them are things you can switch on tonight.

## The basic idea

Old security worked like a castle: a strong wall, and trust for anyone inside. It fails once an attacker steals one key. **Zero trust** drops the free pass. Every request is checked (who are you, on what device, asking for what?), whether it comes from the head office or a café. The short form is "never trust, always verify."

## How it works

- **Phishing**: a message pretending to be someone you trust, to get your password or a click.
- **Multi-factor authentication** (MFA): a second proof, such as a phone prompt or a security key. A stolen password alone no longer gets in.
- **Encryption in transit**: HTTPS scrambles data between you and a site and checks that the site's certificate matches its address.
- **Ransomware**: malware that locks files and demands payment. Many gangs also steal a copy and threaten to publish it.

Example: On May 7, 2021, ransomware hit Colonial Pipeline, which carries fuel to much of the US East Coast. The attackers had got in with one leaked password to an old remote-access account that nobody used any more. The account had no MFA. The company shut the pipeline for about six days, and drivers lined up at gas stations. It paid 75 bitcoin, about US$4.4 million, but the decryption tool was so slow that it leaned on its own backups anyway. In June the US Justice Department recovered 63.7 of those bitcoin (about 85 percent), though the price had dropped and they were worth only about US$2.3 million. Closing the unused account, or adding MFA, would have cost almost nothing.

The other three ideas are about how teams build. **Agile** (from a 2001 manifesto) means delivering in small steps and adjusting to feedback. **DevOps** has the people who write software and the people who run it share the work, with automated testing and release. **Open source** means the code is public under a licence that lets anyone use, study and change it.

## Watch out for

The padlock in your browser means the connection is private. It doesn't mean the site is honest; phishing sites use HTTPS too. MFA isn't perfect either. A fake login page can pass your code along to the real site within seconds. Passkeys and security keys resist this, because they won't answer to the wrong address. And never approve a prompt you didn't start.

## Questions

Type: short
Q: What does "zero trust" mean in security?
A: Every request is verified, wherever it comes from
Also: never trust, always verify
Choices: Employees are never given passwords ; All outside email is blocked ; The internet is switched off at night
Why: Being inside the network no longer counts as proof of anything.

Type: short
Q: How did attackers get into Colonial Pipeline in 2021?
A: A leaked password on an unused account without MFA
Also: stolen VPN password ; compromised password
Choices: By cutting a cable ; By bribing a pipeline worker ; By guessing the CEO's birthday
Why: One forgotten account was enough.

Type: short
Q: Why does multi-factor authentication help if your password is stolen?
A: The thief still needs a second proof
Also: a password alone is not enough
Choices: It changes your password every hour ; It hides your username ; It warns the police
Why: The second factor is something the thief doesn't have.

Type: short
Q: What does the padlock in a browser tell you?
A: The connection to that site is encrypted
Also: the connection is private ; HTTPS
Choices: The company is trustworthy ; The site has no viruses ; Your password is strong
Why: A scam site can have an encrypted connection too.

Type: short
Q: Which login method best resists fake login pages?
A: A passkey or security key
Also: passkey ; security key
Choices: A code sent by text ; A longer password ; A secret question
Why: It checks the site's real address before it answers.

Type: short
Q: What is the main aim of DevOps?
A: Joining development and operations through shared work and automation
Also: faster, reliable delivery
Choices: Replacing programmers with managers ; Writing all documentation first ; Keeping code secret from users
Why: Teams that build and run the software together release changes more safely.

Type: explain
Q: Colonial Pipeline paid the ransom but still leaned on its own backups. What does this teach about preparing for ransomware?
Model: Paying doesn't guarantee a quick or full recovery, since the attackers' tool may be slow or faulty. Tested backups kept out of the attackers' reach let you restore on your own terms. Simple steps such as MFA and closing old accounts can stop the attack from starting.
Why: A backup is worth more than a criminal's promise.
