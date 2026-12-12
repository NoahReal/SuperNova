---
id: systems-databases-networ-2
title: TCP/IP, DNS and HTTP and HTTPS
unit: systems-databases-networ
visuals: cmap:TCP/IP ; DNS ; HTTP and HTTPS ; Public key cryptography ; CPU, RAM, disk ; Caching hierarchy ; Process vs thread ; Race condition | links
builds_on: systems-databases-networ-1
---

## Why it matters

In this lesson: TCP/IP, DNS, HTTP and HTTPS, Public key cryptography, CPU, RAM, disk, Caching hierarchy, Process vs thread and Race condition.

## The basic idea

What is the role of TCP? It delivers data reliably and in order over an unreliable network.

What does DNS do? Translates domain names into IP addresses.

What does HTTPS add to HTTP? Encryption and server authentication.

How does public key cryptography let strangers communicate securely? A public key encrypts and only the matching private key decrypts.

Why is RAM faster than disk but not permanent? RAM is volatile electronic storage with nanosecond access; disk is slower but keeps data without power.

Why do computers use cache memory? Small fast memory near the CPU holds recently used data to avoid slow trips to main memory.

What is the difference between a process and a thread? A process has its own memory space; threads share the memory of their process.

What is a race condition? A bug where results depend on the timing of concurrent operations on shared data.

## How it works

TCP/IP: IP handles addressing and routing.

DNS: Works like a phone book.

HTTP and HTTPS: Uses TLS.

Public key cryptography: Used to exchange session keys.

CPU, RAM, disk: Programs load from disk into RAM so the CPU can reach them quickly.

Caching hierarchy: Programs tend to reuse nearby data, called locality.

Process vs thread: Threads switch cheaply because they share data.

Race condition: Two threads read and write the same value without coordination.

## Watch out for

TCP/IP: UDP trades reliability for speed.

DNS: Attacks can redirect users.

HTTP and HTTPS: Does not guarantee a site is trustworthy.

Public key cryptography: Quantum computers threaten some schemes.

CPU, RAM, disk: Data in RAM is lost on power failure unless written out.

Caching hierarchy: Cache misses and coherence overhead can dominate performance.

Process vs thread: Shared memory risks race conditions.

Race condition: Locks fix it but can cause deadlocks and slowdowns.

## Questions

Type: recall
Q: What is the role of TCP?
A: It delivers data reliably and in order over an unreliable network.
Choices: Manages hardware, memory, processes and files for programs. ; It identifies a device on a network so data can be routed to it.
Why: IP handles addressing and routing. UDP trades reliability for speed.

Type: short
Q: What does DNS do?
A: Translates domain names into IP addresses.
Choices: Encryption and server authentication. ; Atomicity, consistency, isolation and durability.
Why: Works like a phone book. Attacks can redirect users.

Type: short
Q: What does HTTPS add to HTTP?
A: Encryption and server authentication.
Choices: Atomicity, consistency, isolation and durability. ; Translates domain names into IP addresses.
Why: Uses TLS. Does not guarantee a site is trustworthy.

Type: recall
Q: How does public key cryptography let strangers communicate securely?
A: A public key encrypts and only the matching private key decrypts.
Choices: It delivers data reliably and in order over an unreliable network. ; A primary key uniquely identifies a row, a foreign key references a primary key in another table.
Why: Used to exchange session keys. Quantum computers threaten some schemes.

Type: recall
Q: Why is RAM faster than disk but not permanent?
A: RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power.
Choices: Data in tables with rows and columns linked by keys. ; The system that translates domain names into IP addresses.
Why: Programs load from disk into RAM so the CPU can reach them quickly. Data in RAM is lost on power failure unless written out.

Type: recall
Q: Why do computers use cache memory?
A: Small fast memory near the CPU holds recently used data to avoid slow trips to main memory.
Choices: A defined interface through which software components or services communicate. ; The CPU fetches an instruction, decodes it and executes it, repeatedly.
Why: Programs tend to reuse nearby data, called locality. Cache misses and coherence overhead can dominate performance.

Type: recall
Q: What is the difference between a process and a thread?
A: A process has its own memory space, threads share the memory of their process.
Choices: Atomicity, consistency, isolation and durability of transactions. ; The CPU fetches an instruction, decodes it and executes it, repeatedly.
Why: Threads switch cheaply because they share data. Shared memory risks race conditions.

Type: recall
Q: What is a race condition?
A: A bug where results depend on the timing of concurrent operations on shared data.
Choices: A primary key uniquely identifies a row, a foreign key references a primary key in another table. ; It stores sorted references to rows so lookups avoid scanning the whole table.
Why: Two threads read and write the same value without coordination. Locks fix it but can cause deadlocks and slowdowns.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (TCP/IP, DNS, HTTP and HTTPS, Public key cryptography).
Model: What is the role of TCP? It delivers data reliably and in order over an unreliable network. What does DNS do? Translates domain names into IP addresses. What does HTTPS add to HTTP? Encryption and server authentication.

Type: explain
Q: Compare TCP/IP and DNS. What is each one, and what is the key difference between them?
Model: What is the role of TCP? It delivers data reliably and in order over an unreliable network. What does DNS do? Translates domain names into IP addresses.

Type: explain
Q: Compare HTTP and HTTPS and Public key cryptography. What is each one, and what is the key difference between them?
Model: What does HTTPS add to HTTP? Encryption and server authentication. How does public key cryptography let strangers communicate securely? A public key encrypts and only the matching private key decrypts.
