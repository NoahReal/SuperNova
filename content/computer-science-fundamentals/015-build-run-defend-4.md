---
id: build-run-defend-4
title: Encryption at rest and in transit, rate limiting and incident response
unit: build-run-defend
visuals: cmap:Encryption at rest and transit ; Incident response ; Rate limiting ; Observability | links
builds_on: build-run-defend-3
photo_from: software-cloud-cybersecurity/build-run-defend-4
sources: Token bucket, Wikipedia => https://en.wikipedia.org/wiki/Token_bucket ;; NIST Revises SP 800-61, NIST => https://csrc.nist.gov/news/2025/nist-revises-sp-800-61 ;; Data at rest, Wikipedia => https://en.wikipedia.org/wiki/Data_at_rest ;; Observability (software), Wikipedia => https://en.wikipedia.org/wiki/Observability_(software)
---

## Why it matters

In this lesson: encryption at rest and in transit, rate limiting, observability and incident response.

No system is ever perfectly secure, so serious teams plan for the day something goes wrong. These four practices decide whether a stolen laptop is a non-event, whether a password-guessing bot gets anywhere, and how fast a company notices and recovers from an attack.

## The basic idea

Data needs protecting in two states. **In transit** means moving across a network, and **TLS** (the S in HTTPS) encrypts it so anyone listening on the way sees only scrambled bytes. **At rest** means sitting on a disk, in a database or in a backup. Full-disk encryption such as BitLocker on Windows or FileVault on macOS means a stolen laptop's drive is unreadable without the key. You need both: encrypting traffic does nothing for a backup tape left in a taxi.

**Rate limiting** caps how many requests a user, account or IP address can make in a period of time. It slows password-guessing bots, keeps one heavy user from starving everyone else and softens some floods of traffic. When a client goes over the limit, web APIs commonly reply with HTTP status **429 Too Many Requests**.

**Observability** is being able to tell what a running system is doing from the outside. It rests on three kinds of data: **logs** (records of events), **metrics** (numbers over time, such as errors per minute) and **traces** (the path of one request through many services). You can't respond to an attack you can't see.

**Incident response** is the plan for when something does go wrong. The US National Institute of Standards and Technology (NIST) long described it in four phases: preparation; detection and analysis; containment, eradication and recovery; and post-incident activity, where you learn from what happened. In April 2025 NIST revised its guide, SP 800-61, to fold these steps into its wider Cybersecurity Framework 2.0.

## How it works

The **token bucket** is a common way to rate-limit. Each user has a bucket holding up to a set number of tokens. Each request spends one token, and tokens drip back in at a steady rate.

Example: Allow bursts of up to 5 requests, refilling 1 token per second.

```python
class TokenBucket:
    def __init__(self, capacity, refill_per_sec):
        self.capacity = capacity
        self.tokens = capacity
        self.rate = refill_per_sec
        self.last = 0.0

    def allow(self, now):
        self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False

bucket = TokenBucket(capacity=5, refill_per_sec=1)
burst = [bucket.allow(0.0) for _ in range(8)]
print(burst)
print(bucket.allow(2.0), bucket.allow(2.0), bucket.allow(2.0))
```

Eight instant requests give five `True` and three `False`. Two seconds later, two tokens have dripped back, so two requests pass and the third is refused.

## Watch out for

Encryption at rest doesn't protect data from someone using the running system. If an attacker logs in with a stolen password, the database decrypts records for them just as it would for you. Encryption has to be paired with strong logins and least privilege.

## Questions

Type: short
Q: Which technology encrypts data in transit on the web?
A: TLS
Also: HTTPS ; SSL/TLS
Choices: BitLocker ; FileVault ; RAID
Why: TLS protects data moving between your browser and the server.

Type: short
Q: A stolen laptop's drive can't be read because of full-disk encryption. Which kind of protection is that?
A: Encryption at rest
Also: at rest
Choices: Encryption in transit ; Rate limiting ; Observability
Why: The data was stored on a disk, not moving across a network.

Type: short
Q: Which HTTP status code means a client has sent too many requests?
A: 429
Also: 429 Too Many Requests
Choices: 200 ; 404 ; 500
Why: A 429 tells the client to slow down and try later.

Type: short
Q: In the token bucket example, how many of eight instant requests are allowed?
A: Five
Also: 5
Choices: One ; Eight ; Zero
Why: The bucket starts full with 5 tokens and none have refilled yet.

Type: short
Q: Which three kinds of data make up observability?
A: Logs, metrics and traces
Also: logs metrics traces
Choices: Keys, salts and hashes ; Tables, rows and columns ; Branches, commits and merges
Why: Together they show what a running system is doing.

Type: order
Q: Put NIST's classic incident response phases in order.
Items: Preparation ; Detection and analysis ; Containment, eradication and recovery ; Post-incident activity
Why: You prepare, spot the problem, stop and fix it, then learn from it.

Type: explain
Q: Why doesn't encrypting a database at rest stop an attacker who has stolen an employee's login?
Model: Encryption at rest protects the stored files if the disk or backup is taken. When someone logs in through the normal system, the database decrypts data for them automatically, so the attacker sees what the employee could see.
Why: Each defence covers a specific threat, so they must be layered.
