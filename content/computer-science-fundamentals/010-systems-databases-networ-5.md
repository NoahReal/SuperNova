---
id: systems-databases-networ-5
title: Load balancing, Latency vs throughput and Loading a web page
unit: systems-databases-networ
visuals: cmap:Load balancing ; Latency vs throughput ; Loading a web page ; ACID properties | links
builds_on: systems-databases-networ-4
---

## Why it matters

In this lesson: Load balancing, Latency vs throughput, Loading a web page and ACID properties.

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
Choices: A technique giving each process its own address space, mapped to physical RAM or disk by the OS. ; RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power.
Why: It improves capacity and availability by routing around failed servers. It can itself become a single point of failure unless duplicated.

Type: recall
Q: What is the difference between latency and throughput?
A: Latency is time for one operation, throughput is operations completed per unit of time.
Choices: RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power. ; A bug where results depend on the timing of concurrent operations on shared data.
Why: A system can have high throughput and still high latency, like a long pipeline. Optimizing one can hurt the other.

Type: recall
Q: What is the order of events when you load a web page?
A: DNS lookup, TCP connection, TLS handshake, HTTP request, response, render.
Choices: Small fast memory near the CPU holds recently used data to avoid slow trips to main memory. ; It stores sorted references to rows so lookups avoid scanning the whole table.
Why: Each step depends on the one before. Caching can skip some steps.

Type: short
Q: Which are the ACID properties?
A: Atomicity, consistency, isolation and durability.
Choices: Encryption and server authentication. ; Translates domain names into IP addresses.
Why: They guarantee reliable transactions. Strict ACID can limit scale.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Load balancing, Latency vs throughput, Loading a web page, ACID properties).
Model: What does a load balancer do? It spreads incoming requests across multiple servers. What is the difference between latency and throughput? Latency is time for one operation, throughput is operations completed per unit of time. What is the order of events when you load a web page? DNS lookup, TCP connection, TLS handshake, HTTP request, response, render.

Type: explain
Q: Compare Load balancing and Latency vs throughput. What is each one, and what is the key difference between them?
Model: What does a load balancer do? It spreads incoming requests across multiple servers. What is the difference between latency and throughput? Latency is time for one operation, throughput is operations completed per unit of time.

Type: explain
Q: Compare Loading a web page and ACID properties. What is each one, and what is the key difference between them?
Model: What is the order of events when you load a web page? DNS lookup, TCP connection, TLS handshake, HTTP request, response, render. Which are the ACID properties? Atomicity, consistency, isolation and durability.
