---
id: concepts-consequences-2
title: Security, privacy, automation and the plumbing of software
unit: concepts-consequences
visuals: photo:Automation | links
builds_on: concepts-consequences-1
sources: Mirai (malware), Wikipedia => https://en.wikipedia.org/wiki/Mirai_(malware) ;; 2016 Dyn cyberattack, Wikipedia => https://en.wikipedia.org/wiki/2016_Dyn_cyberattack ;; Data minimization, Wikipedia => https://en.wikipedia.org/wiki/Data_minimization ;; Multi-factor authentication, Wikipedia => https://en.wikipedia.org/wiki/Multi-factor_authentication
---

## Why it matters

In this lesson: phishing, two-factor authentication, data privacy, automation and jobs, the Internet of Things, quantum computing, version control and APIs.

These topics decide whether your accounts get hacked, how much companies know about you, and how your future job might change. They also explain the hidden tools that let software teams and apps work together.

## The basic idea

Most hacks start with people, not code. **Phishing** uses fake emails, texts or sites to trick you into giving up a password. **Two-factor authentication (2FA)** limits the damage: even with your password, an attacker also needs your phone app, code or security key. Not all second factors are equal; text-message codes can be stolen by hijacking your phone number, while app codes and hardware keys are much stronger.

**Data privacy** rests on a simple rule called **data minimisation**: collect only the data you truly need. Data that is never stored can never leak. The pull runs the other way, though, because businesses profit from knowing more about customers.

**Automation**, including AI, usually changes tasks rather than whole jobs. It raises productivity and creates new roles, but the gains are uneven, and workers whose tasks disappear can be hurt badly during the transition.

## How it works

The **Internet of Things** connects cheap chips and sensors in cameras, thermostats and appliances to the internet. **Quantum computers** use qubits, which can hold a superposition of 0 and 1 and become linked through entanglement, to speed up certain calculations; for now, high error rates limit how big they can get.

Two pieces of plumbing hold modern software together. **Version control** systems like Git track every change, and branches let people work in parallel, though merge conflicts sometimes need a human to settle. **APIs** define standard requests and responses so programs can talk; change an API carelessly and every app relying on it breaks.

Example: In 2016, the Mirai malware scanned the internet for IoT devices such as security cameras and home routers that still used factory passwords like "admin". It took control of hundreds of thousands of them. On October 21, 2016, Mirai devices flooded Dyn, a company providing DNS for major websites, and Twitter, Netflix, Reddit and others became unreachable for many users in North America and Europe. Dyn reported up to 100,000 attacking devices, and reports put the traffic as high as 1.2 terabits per second. Divide: 1.2 terabits ÷ 100,000 devices is about 12 megabits per second each, a modest amount for one camera, but overwhelming all together.

## Watch out for

"Smart" devices are often the weakest computers in your home. Change default passwords on cameras and routers, install updates, and don't connect gadgets you don't need online. A single cheap camera can become part of an attack on the whole internet.

## Questions

Type: short
Q: Why does two-factor authentication stop many attacks?
A: A stolen password alone is not enough to log in
Choices: It makes passwords longer automatically ; It hides your IP address ; It deletes phishing emails
Why: The attacker also needs your code, app or physical key.

Type: short
Q: Which second factor is the weakest?
A: Text-message codes
Also: SMS codes
Choices: A hardware security key ; An authenticator app ; A passkey on your phone
Why: Criminals can hijack your phone number and receive the texts.

Type: short
Q: What does data minimisation mean?
A: Collecting only the data you truly need
Choices: Compressing data to save space ; Deleting backups every day ; Storing data on smaller drives
Why: Data that is never collected can never be leaked or misused.

Type: short
Q: How did Mirai take over IoT devices?
A: It logged in with factory default passwords
Also: default passwords
Choices: It broke strong encryption ; It used quantum computers ; It sent phishing emails to owners
Why: Many cameras and routers still used passwords like "admin".

Type: short
Q: About 100,000 devices sent 1.2 terabits per second. About how much did each send?
A: About 12 megabits per second
Also: 12 Mbps
Choices: About 1.2 megabits per second ; About 120 megabits per second ; About 12 gigabits per second
Why: 1,200,000 megabits ÷ 100,000 = 12 megabits per second.

Type: short
Q: What currently limits the size of quantum computers?
A: High error rates in qubits
Also: errors ; error rates
Choices: A shortage of programmers ; Slow internet connections ; Laws banning them
Why: Qubits are fragile, and noise causes errors that grow as machines get bigger.

Type: explain
Q: Why does automation tend to change tasks within jobs rather than wipe out whole jobs at once?
Model: Most jobs are bundles of many tasks, and technology usually handles only some of them well, such as routine data entry. Workers spend more time on the remaining tasks, like judgment and dealing with people, though if enough tasks are automated, fewer workers may be needed.
Why: Thinking in tasks gives a clearer picture of how AI affects work than "robots take jobs".
