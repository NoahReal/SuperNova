---
id: systems-databases-networ-5
title: Load balancing, Latency vs throughput and 2 more
unit: systems-databases-networ
visuals: cmap:Load balancing ; Latency vs throughput ; Loading a web page ; ACID properties | links
builds_on: systems-databases-networ-4
---

## The basic idea

What does a load balancer do? It spreads incoming requests across multiple servers.

What is the difference between latency and throughput? Latency is time for one operation; throughput is operations completed per unit of time.

What is the order of events when you load a web page? DNS lookup, TCP connection, TLS handshake, HTTP request, response, render.

Which are the ACID properties? Atomicity, consistency, isolation and durability.

## How it works

Load balancing: It improves capacity and availability by routing around failed servers.

Latency vs throughput: A system can have high throughput and still high latency, like a long pipeline.

Loading a web page: Each step depends on the one before.

ACID properties: They guarantee reliable transactions.

## Watch out for

Load balancing: It can itself become a single point of failure unless duplicated.

Latency vs throughput: Optimizing one can hurt the other.

Loading a web page: Caching can skip some steps.

ACID properties: Strict ACID can limit scale.

## Questions

Type: recall
Q: What does a load balancer do?
A: It spreads incoming requests across multiple servers.
Choices: Data in tables with rows and columns linked by keys. ; It stores sorted references to rows so lookups avoid scanning the whole table.
Why: It improves capacity and availability by routing around failed servers. It can itself become a single point of failure unless duplicated.

Type: recall
Q: What is the difference between latency and throughput?
A: Latency is time for one operation, throughput is operations completed per unit of time.
Choices: One that stores data in tables with rows and columns linked by keys. ; A defined interface through which software components or services communicate.
Why: A system can have high throughput and still high latency, like a long pipeline. Optimizing one can hurt the other.

Type: recall
Q: What is the order of events when you load a web page?
A: DNS lookup, TCP connection, TLS handshake, HTTP request, response, render.
Choices: One that stores data in tables with rows and columns linked by keys. ; A technique giving each process its own address space, mapped to physical RAM or disk by the OS.
Why: Each step depends on the one before. Caching can skip some steps.

Type: short
Q: Which are the ACID properties?
A: Atomicity, consistency, isolation and durability.
Choices: Translates domain names into IP addresses. ; Encryption and server authentication.
Why: They guarantee reliable transactions. Strict ACID can limit scale.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Load balancing, Latency vs throughput, Loading a web page, ACID properties).
Model: What does a load balancer do? It spreads incoming requests across multiple servers. What is the difference between latency and throughput? Latency is time for one operation, throughput is operations completed per unit of time. What is the order of events when you load a web page? DNS lookup, TCP connection, TLS handshake, HTTP request, response, render.
