---
id: how-tech-works-4
title: Staying secure, crypto, touchscreens and batteries
unit: how-tech-works
visuals: photo:Key derivation function | links
builds_on: how-tech-works-3
sources: Cryptographic hash function, Wikipedia => https://en.wikipedia.org/wiki/Cryptographic_hash_function ;; WannaCry ransomware attack, Wikipedia => https://en.wikipedia.org/wiki/WannaCry_ransomware_attack ;; Bitcoin, Wikipedia => https://en.wikipedia.org/wiki/Bitcoin ;; Lithium-ion battery, Wikipedia => https://en.wikipedia.org/wiki/Lithium-ion_battery
---

## Why it matters

In this lesson: encryption, password hashing, two-factor authentication, malware, phishing and ransomware, blockchain, Bitcoin, touchscreens and lithium-ion batteries.

Your accounts, money and photos are only as safe as the habits around them. The same lesson covers the two parts of your phone you touch all day: the screen and the battery.

## The basic idea

**Encryption** scrambles data so only someone with the right key can read it. The web relies on public-key cryptography, where you can lock a message with a key anyone may know, but only the owner's private key unlocks it.

Good websites never store your actual password. They store a **hash**: a scrambled fingerprint made by a one-way function. When you log in, the site hashes what you typed and compares fingerprints. If hackers steal the database, they get fingerprints, not passwords.

**Two-factor authentication (2FA)** adds a second proof, such as a code from an app or a physical security key, so a stolen password alone isn't enough.

## How it works

Attackers mostly go after people, not maths. **Malware** is any malicious software. **Phishing** is a fake message, often an email or text pretending to be your bank, that tricks you into handing over a login. **Ransomware** locks your files and demands payment, usually in cryptocurrency.

**Bitcoin**, launched in 2009 by someone using the name Satoshi Nakamoto, was the first cryptocurrency, with supply capped at 21 million coins. It runs on a **blockchain**: a shared ledger copied across thousands of computers, with each block of transactions locked to the one before by cryptography, so history can't be quietly rewritten.

Your **touchscreen** is capacitive: a grid of electrodes senses the tiny electrical change your finger makes. Your **lithium-ion battery** stores energy as lithium ions shuttle between two electrodes when charging and discharging. Its inventors, John Goodenough, Stanley Whittingham and Akira Yoshino, shared the 2019 Nobel Prize in Chemistry.

Example: Password length matters more than you'd think. A password of 8 lowercase letters has 26 to the power of 8, about 209 billion, possibilities. A cracking rig testing 10 billion guesses per second against a weak hash tries them all in about 209 ÷ 10 = 21 seconds. A 4-word passphrase is far harder. In May 2017 the WannaCry ransomware spread to more than 200,000 computers in about 150 countries, including hospitals in Britain's National Health Service, demanding US$300 to $600 in Bitcoin per machine. It spread through a Windows flaw that already had a patch; the victims simply hadn't installed it.

## Watch out for

Blockchains make records hard to alter, but that doesn't make the information true or a coin's value safe. Scams, hacked exchanges and wild price swings are common. And SMS codes are the weakest form of 2FA, because criminals can hijack phone numbers; an authenticator app or security key is stronger.

## Questions

Type: short
Q: What do well-run websites store instead of your actual password?
A: A hash of the password
Also: a hash ; hashed password
Choices: An encrypted photo of you ; Your password in plain text ; Your IP address
Why: A hash is a one-way fingerprint, so a stolen database doesn't reveal the passwords.

Type: short
Q: An email pretending to be your bank asks you to "confirm your login" on a link. What is this?
A: Phishing
Choices: Ransomware ; A firewall ; Two-factor authentication
Why: Phishing tricks people into revealing credentials through fake messages.

Type: short
Q: What is the maximum number of bitcoins that will ever exist?
A: 21 million
Also: 21,000,000
Choices: 1 million ; 100 million ; 1 billion
Why: The supply cap is built into Bitcoin's rules, set out by Satoshi Nakamoto.

Type: short
Q: A password of 8 lowercase letters has about 209 billion possibilities. At 10 billion guesses a second, how long to try them all?
A: About 21 seconds
Also: 21 seconds
Choices: About 21 minutes ; About 2 days ; About 21 years
Why: 209 billion ÷ 10 billion per second ≈ 21 seconds, which is why longer passphrases matter.

Type: short
Q: How did WannaCry spread in 2017?
A: Through a Windows flaw that already had a patch
Choices: Through fake app store downloads ; Through a broken Bitcoin wallet ; Through stolen Wi-Fi passwords
Why: Computers that had installed the update were protected; unpatched ones were hit.

Type: short
Q: What does a capacitive touchscreen sense?
A: The small electrical change from your finger
Choices: The heat of your finger ; The pressure of your nail ; The light blocked by your hand
Why: That's why a normal glove, which doesn't conduct, stops the screen from responding.

Type: short
Q: Which is the weakest common form of two-factor authentication?
A: SMS text-message codes
Also: SMS codes ; text message codes
Choices: A physical security key ; An authenticator app ; A passkey
Why: Criminals can hijack a phone number through SIM swapping and receive the codes.
