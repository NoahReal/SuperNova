---
id: build-run-defend-4
title: Encryption at rest and transit, Incident response and Rate limiting
unit: build-run-defend
visuals: cmap:Encryption at rest and transit ; Incident response ; Rate limiting ; Observability | links
builds_on: build-run-defend-3
photo_from: software-cloud-cybersecurity/build-run-defend-4
---

## Why it matters

In this lesson: Encryption at rest and transit, Incident response, Rate limiting and Observability.

## The basic idea

What is the difference between at rest and in transit encryption? At rest protects stored data; in transit protects data moving over networks.

What are incident response steps? Prepare, detect, contain, eradicate, recover and review.

What is rate limiting? Capping requests per client to prevent abuse.

What is observability? Understanding system state from logs, metrics and traces.

## How it works

Encryption at rest and transit: TLS covers transit.

Incident response: Speed limits damage.

Rate limiting: Protects availability.

Observability: Rich telemetry helps debugging.

## Watch out for

Encryption at rest and transit: Keys must be managed well.

Incident response: Skipping lessons-learned repeats failures.

Rate limiting: Legitimate bursts can be blocked.

Observability: Data volume is costly.

## Questions

Type: recall
Q: What is the difference between at rest and in transit encryption?
A: At rest protects stored data, in transit protects data moving over networks.
Choices: Overwhelming a service with traffic from many sources. ; Never trust by network location, verify every request.
Why: TLS covers transit. Keys must be managed well.

Type: recall
Q: What are incident response steps?
A: Prepare, detect, contain, eradicate, recover and review.
Choices: Catches bugs, spreads knowledge and keeps standards. ; A distributed system facing a partition must choose between consistency and availability.
Why: Speed limits damage. Skipping lessons-learned repeats failures.

Type: recall
Q: What is rate limiting?
A: Capping requests per client to prevent abuse.
Choices: Atomicity, consistency, isolation and durability for transactions. ; Storing results near the user avoids repeated expensive work.
Why: Protects availability. Legitimate bursts can be blocked.

Type: recall
Q: What is observability?
A: Understanding system state from logs, metrics and traces.
Choices: Storing results near the user avoids repeated expensive work. ; It encrypts files and demands payment for the key.
Why: Rich telemetry helps debugging. Data volume is costly.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Encryption at rest and transit, Incident response, Rate limiting, Observability).
Model: What is the difference between at rest and in transit encryption? At rest protects stored data, in transit protects data moving over networks. What are incident response steps? Prepare, detect, contain, eradicate, recover and review. What is rate limiting? Capping requests per client to prevent abuse.

Type: explain
Q: Compare Encryption at rest and transit and Incident response. What is each one, and what is the key difference between them?
Model: What is the difference between at rest and in transit encryption? At rest protects stored data, in transit protects data moving over networks. What are incident response steps? Prepare, detect, contain, eradicate, recover and review.

Type: explain
Q: Compare Rate limiting and Observability. What is each one, and what is the key difference between them?
Model: What is rate limiting? Capping requests per client to prevent abuse. What is observability? Understanding system state from logs, metrics and traces.
