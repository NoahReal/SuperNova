---
id: build-run-defend-4
title: Protecting data and responding to incidents
unit: build-run-defend
visuals: cmap:Encryption at rest and transit ; Incident response ; Rate limiting ; Observability | links
builds_on: build-run-defend-3
sources: 2017 Equifax data breach, Wikipedia => https://en.wikipedia.org/wiki/2017_Equifax_data_breach ;; Equifax hack lasted for 76 days, Fortune => https://fortune.com/2018/12/10/equifax-hack-lasted-for-76-days-compromised-148-million-people-government-report-says ;; The Equifax Data Breach, US House Committee on Oversight => https://oversight.house.gov:443/wp-content/uploads/2018/12/Equifax-Report.pdf
---

## Why it matters

In this lesson: encryption at rest and in transit, incident response, rate limiting and observability.

Every organization will eventually be attacked. What separates a minor incident from a headline disaster is whether data was protected, whether anyone noticed, and whether the team had a plan. This lesson covers the defensive habits that make the difference.

## The basic idea

Assume something will go wrong, and design so you can see it fast and limit the damage.

**Encryption at rest** protects stored data: databases, disks, backups. If a laptop is stolen or a storage bucket leaks, the files are unreadable without the key. **Encryption in transit** protects data moving across networks, usually with TLS, the "S" in HTTPS, so no one in between can read or change it. You need both.

**Rate limiting** caps how many requests a client can make in a period, which blunts password guessing, scraping and some denial-of-service attacks.

## How it works

**Observability** is the ability to understand what a system is doing from the outside, using three main signals: **logs** (records of events), **metrics** (numbers over time, such as error rates) and **traces** (the path of one request through many services). Good observability is how you notice an attack in hours instead of months.

**Incident response** follows a set of phases: prepare, detect and analyze, contain, eradicate, recover, and review what you learned. Containment comes before clean-up: stop the bleeding first.

Example: In 2017 attackers broke into Equifax, a US credit-reporting company, through a web application flaw that had a patch available in March. They stayed inside for 76 days and took data on about 148 million people. One reason it lasted so long: a security device that inspected encrypted outbound traffic had an expired digital certificate, so it had not been checking that traffic for about 19 months. When staff renewed the certificate on 29 July 2017, suspicious traffic showed up almost at once. On rate limiting: a 4-digit PIN has 10,000 possible values. Allowing 5 guesses an hour means 10,000 / 5 = 2,000 hours, about 83 days, to try them all, and a lockout after a few failures stops the attack completely.

## Watch out for

Encryption at rest does not help if the attacker gets in through the application itself. When software is allowed to read decrypted data, so is anyone who takes over that software. That is why patching, least privilege and monitoring still matter after you encrypt.

## Questions

Type: short
Q: A stolen laptop's disk is unreadable without a key. Which protection is that?
A: Encryption at rest
Also: at-rest encryption ; disk encryption
Choices: Encryption in transit ; Rate limiting ; Load balancing
Why: At-rest encryption protects stored data.

Type: short
Q: Which protocol usually provides encryption in transit for websites?
A: TLS
Also: HTTPS ; Transport Layer Security
Choices: FTP ; SMTP ; DNS
Why: TLS secures the connection; HTTPS is HTTP over TLS.

Type: short
Q: What does rate limiting do?
A: Caps the number of requests a client can make in a period
Also: limits requests per client
Choices: Encrypts every request ; Speeds up slow servers ; Blocks all foreign traffic
Why: Limits slow attackers who rely on huge numbers of tries.

Type: short
Q: Which three signals make up observability?
A: Logs, metrics and traces
Choices: Passwords, keys and certificates ; Servers, routers and switches ; Alerts, tickets and emails
Why: Together they show what happened, how much, and where a request went.

Type: short
Q: How long were attackers inside Equifax's network in 2017?
A: 76 days
Also: about 76 days ; about two and a half months
Choices: 76 minutes ; 7 days ; 3 years
Why: An expired certificate meant encrypted outbound traffic went unchecked.

Type: short
Q: In incident response, what comes right after detecting an attack?
A: Containment
Also: contain it
Choices: Writing the lessons-learned report ; Restoring from backup ; Deleting all logs
Why: Stop the damage spreading before you clean up and recover.

Type: short
Q: A 4-digit PIN allows 5 guesses per hour. How many hours to try every PIN?
A: 2,000
Also: 2000 hours
Choices: 10,000 ; 500 ; 50
Why: 10,000 possible PINs divided by 5 per hour is 2,000 hours.
