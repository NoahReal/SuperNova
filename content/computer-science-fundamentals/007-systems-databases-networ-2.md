---
id: systems-databases-networ-2
title: TCP/IP, DNS and 6 more
unit: systems-databases-networ
visuals: cmap:TCP/IP ; DNS ; HTTP and HTTPS ; Public key cryptography ; CPU, RAM, disk ; Caching hierarchy ; Process vs thread ; Race condition | links
builds_on: systems-databases-networ-1
---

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
Choices: Data in tables with rows and columns linked by keys. ; RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power.
Why: IP handles addressing and routing. UDP trades reliability for speed.

Type: short
Q: What does DNS do?
A: Translates domain names into IP addresses.
Choices: Encryption and server authentication. ; Atomicity, consistency, isolation and durability.
Why: Works like a phone book. Attacks can redirect users.

Type: short
Q: What does HTTPS add to HTTP?
A: Encryption and server authentication.
Choices: Translates domain names into IP addresses. ; Atomicity, consistency, isolation and durability.
Why: Uses TLS. Does not guarantee a site is trustworthy.

Type: recall
Q: How does public key cryptography let strangers communicate securely?
A: A public key encrypts and only the matching private key decrypts.
Choices: A process has its own memory space, threads share the memory of their process. ; It delivers data reliably and in order over an unreliable network.
Why: Used to exchange session keys. Quantum computers threaten some schemes.

Type: recall
Q: Why is RAM faster than disk but not permanent?
A: RAM is volatile electronic storage with nanosecond access, disk is slower but keeps data without power.
Choices: A technique giving each process its own address space, mapped to physical RAM or disk by the OS. ; Manages hardware, memory, processes and files for programs.
Why: Programs load from disk into RAM so the CPU can reach them quickly. Data in RAM is lost on power failure unless written out.

Type: recall
Q: Why do computers use cache memory?
A: Small fast memory near the CPU holds recently used data to avoid slow trips to main memory.
Choices: Two or more tasks each wait for a resource the other holds, so none can continue. ; A defined interface through which software components or services communicate.
Why: Programs tend to reuse nearby data, called locality. Cache misses and coherence overhead can dominate performance.

Type: recall
Q: What is the difference between a process and a thread?
A: A process has its own memory space, threads share the memory of their process.
Choices: Hashing is one-way and cannot be reversed, encryption is reversible with a key. ; A compiler translates a program ahead of time, an interpreter executes it step by step.
Why: Threads switch cheaply because they share data. Shared memory risks race conditions.

Type: recall
Q: What is a race condition?
A: A bug where results depend on the timing of concurrent operations on shared data.
Choices: Hashing is one-way and cannot be reversed, encryption is reversible with a key. ; Manages hardware, memory, processes and files for programs.
Why: Two threads read and write the same value without coordination. Locks fix it but can cause deadlocks and slowdowns.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (TCP/IP, DNS, HTTP and HTTPS, Public key cryptography).
Model: What is the role of TCP? It delivers data reliably and in order over an unreliable network. What does DNS do? Translates domain names into IP addresses. What does HTTPS add to HTTP? Encryption and server authentication.
