---
id: deep-dive-more-tech-2
title: Phishing, multi-factor authentication and zero trust
unit: deep-dive-more-tech
visuals: cmap:Phishing ; Multi-factor authentication ; Zero trust ; Encryption in transit ; Ransomware ; DevOps ; Agile ; Open source | links
builds_on: deep-dive-more-tech-1
photo_from: software-cloud-cybersecurity/deep-dive-more-tech-2
sources: Phishing, Wikipedia => https://en.wikipedia.org/wiki/Phishing ;; Google: Security Keys Neutralized Employee Phishing, Krebs on Security => https://krebsonsecurity.com/2018/07/google-security-keys-neutralized-employee-phishing/ ;; BeyondCorp, Wikipedia => https://en.wikipedia.org/wiki/BeyondCorp ;; Manifesto for Agile Software Development, agilemanifesto.org => https://agilemanifesto.org/
---

## Why it matters

In this lesson: phishing, multi-factor authentication, zero trust, encryption in transit, ransomware, DevOps, Agile and open source.

Most break-ins don't start with clever code. They start with a convincing email and a person who clicks. The defences in this lesson are the ones that work even when someone is fooled.

## The basic idea

**Phishing** is tricking someone into giving up a password, approving a payment or opening malware, usually through a message that looks like it comes from a bank, a boss or IT support. **Spear phishing** targets one person using details about their life or job. Many ransomware attacks begin this way.

**Multi-factor authentication** (MFA) asks for two or more kinds of proof: something you **know** (a password), something you **have** (a phone or a hardware security key) and something you **are** (a fingerprint or face). A stolen password alone is then not enough. Not all second factors are equal: text-message codes can be intercepted or phished, app codes are better, and hardware keys using the FIDO standard are strongest because they check the real website's address before answering.

**Zero trust** drops the old idea that anything inside the office network is safe. Every request has to prove who is asking, from what device, and whether they need that resource, each time. Google rebuilt its internal access this way in a project called BeyondCorp, begun after a 2009 attack on its network.

The rest of the lesson's terms describe how software gets built. **Agile**, named in a 2001 manifesto signed by 17 developers in Snowbird, Utah, means working in short cycles with frequent feedback. **DevOps** joins the people who write software with those who run it. **Open source** software, such as Linux, publishes its code for anyone to read, use and improve.

## How it works

Example: In early 2017 Google began requiring physical security keys for its more than 85,000 employees to log in to work accounts. In July 2018 the company told security journalist Brian Krebs that since then, not one employee's work account had been taken over by phishing. A fake login page can copy every pixel of the real one, but a FIDO key signs the login only for the real google.com address, so a password typed into a fake site is useless without it.

## Watch out for

MFA can still be beaten by **MFA fatigue**: an attacker with your password triggers approval prompts on your phone again and again, hoping you tap "Approve" to make them stop. Never approve a sign-in you didn't start. If prompts arrive unexpectedly, someone has your password; change it.

## Questions

Type: short
Q: What is spear phishing?
A: Phishing aimed at one specific person using details about them
Also: targeted phishing
Choices: Phishing sent to millions of random people ; A virus that spreads by USB ; Guessing passwords by trying every combination
Why: Personal details make the message far more convincing.

Type: short
Q: A fingerprint is which kind of authentication factor?
A: Something you are
Also: biometric ; inherence
Choices: Something you know ; Something you have ; Somewhere you are
Why: Passwords are something you know; phones and keys are something you have.

Type: short
Q: Which second factor is strongest against phishing?
A: A hardware security key
Also: FIDO key ; security key
Choices: A text-message code ; A security question ; A second password
Why: The key checks the real website's address before it will sign in.

Type: short
Q: What does zero trust assume about devices inside the company network?
A: They are not automatically trusted
Also: nothing is trusted by default
Choices: They are always safe ; They need no passwords ; They can see all data
Why: Every request must prove who and what it is, wherever it comes from.

Type: short
Q: What was Google's internal zero-trust project called?
A: BeyondCorp
Also: Beyond Corp
Choices: Project Zero ; Chromium ; Borg
Why: Google started it after a 2009 attack on its network.

Type: short
Q: Where was the Agile Manifesto written in 2001?
A: Snowbird, Utah
Also: Snowbird ; Utah
Choices: Silicon Valley, California ; Seattle, Washington ; Waterloo, Ontario
Why: Seventeen software developers met at a ski resort there.

Type: explain
Q: How should you respond to a sudden string of sign-in approval prompts you did not start, and why?
Model: In an MFA fatigue attack, the attacker keeps sending approval prompts hoping you tap Approve to end them. If you refuse every prompt you didn't start and change your password, the attacker never gets the second factor and the stolen password alone is useless.
Why: MFA only works if people refuse sign-ins they didn't begin.
