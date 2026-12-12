---
id: systems-databases-networ-4
title: IP address, DNS and TCP vs UDP
unit: systems-databases-networ
visuals: cmap:IP address ; DNS ; TCP vs UDP ; HTTP ; Public-key cryptography ; Hashing vs encryption ; Password storage ; API | links
builds_on: systems-databases-networ-3
---

## Why it matters

In this lesson: IP address, DNS, TCP vs UDP, HTTP, Public-key cryptography, Hashing vs encryption, Password storage and API.

## The basic idea

What does an IP address do? It identifies a device on a network so data can be routed to it.

What is DNS? The system that translates domain names into IP addresses.

How do TCP and UDP differ? TCP is reliable and ordered with handshakes; UDP is connectionless and faster with no guarantees.

What is HTTP? The request-response protocol browsers and servers use to exchange web content.

How does public-key encryption work? Data encrypted with a public key can only be decrypted with the matching private key.

What is the difference between hashing and encryption? Hashing is one-way and cannot be reversed; encryption is reversible with a key.

How should passwords be stored? As salted hashes using a slow algorithm like bcrypt or Argon2.

What is an API? A defined interface through which software components or services communicate.

## How it works

IP address: Routers forward packets based on destination addresses.

DNS: Resolvers query a hierarchy of name servers and cache answers.

TCP vs UDP: TCP retransmits lost packets; UDP leaves loss to the application.

HTTP: A client sends a request with a method like GET and the server returns a status and body.

Public-key cryptography: Security relies on math problems that are hard to reverse.

Hashing vs encryption: Hashes verify integrity and store passwords.

Password storage: Salt makes identical passwords hash differently and slowness limits guessing.

API: It specifies requests and responses so callers need not know internals.

## Watch out for

IP address: IPv4 addresses are scarce, which led to IPv6 and NAT.

DNS: DNS failures make sites unreachable even if servers are up.

TCP vs UDP: TCP adds latency, and UDP can lose or reorder data.

HTTP: It is stateless, so cookies or tokens are needed to remember users.

Public-key cryptography: It is slower than symmetric encryption, so it is used to exchange symmetric keys.

Hashing vs encryption: Unsalted fast hashes of weak passwords can be cracked by guessing.

Password storage: Slow hashing costs server time, and weak passwords remain weak.

API: Breaking changes to an API break everything that depends on it.

## Questions

Type: recall
Q: What does an IP address do?
A: It identifies a device on a network so data can be routed to it.
Choices: A distributed system cannot guarantee consistency, availability and partition tolerance all at once. ; It delivers data reliably and in order over an unreliable network.
Why: Routers forward packets based on destination addresses. IPv4 addresses are scarce, which led to IPv6 and NAT.

Type: recall
Q: What is DNS?
A: The system that translates domain names into IP addresses.
Choices: Two or more tasks each wait for a resource the other holds, so none can continue. ; A compiler translates a program ahead of time, an interpreter executes it step by step.
Why: Resolvers query a hierarchy of name servers and cache answers. DNS failures make sites unreachable even if servers are up.

Type: recall
Q: How do TCP and UDP differ?
A: TCP is reliable and ordered with handshakes, UDP is connectionless and faster with no guarantees.
Choices: A primary key uniquely identifies a row, a foreign key references a primary key in another table. ; Fast small memory near the CPU hides the slowness of main memory.
Why: TCP retransmits lost packets, UDP leaves loss to the application. TCP adds latency, and UDP can lose or reorder data.

Type: recall
Q: What is HTTP?
A: The request-response protocol browsers and servers use to exchange web content.
Choices: A process has its own memory space, threads share the memory of their process. ; It delivers data reliably and in order over an unreliable network.
Why: A client sends a request with a method like GET and the server returns a status and body. It is stateless, so cookies or tokens are needed to remember users.

Type: recall
Q: How does public-key encryption work?
A: Data encrypted with a public key can only be decrypted with the matching private key.
Choices: A public key encrypts and only the matching private key decrypts. ; A technique giving each process its own address space, mapped to physical RAM or disk by the OS.
Why: Security relies on math problems that are hard to reverse. It is slower than symmetric encryption, so it is used to exchange symmetric keys.

Type: recall
Q: What is the difference between hashing and encryption?
A: Hashing is one-way and cannot be reversed, encryption is reversible with a key.
Choices: Latency is time for one operation, throughput is operations completed per unit of time. ; A process has its own memory space, threads share the memory of their process.
Why: Hashes verify integrity and store passwords. Unsalted fast hashes of weak passwords can be cracked by guessing.

Type: recall
Q: How should passwords be stored?
A: As salted hashes using a slow algorithm like bcrypt or Argon2.
Choices: When you need flexible schemas or huge horizontal scale for simple access patterns. ; Manages hardware, memory, processes and files for programs.
Why: Salt makes identical passwords hash differently and slowness limits guessing. Slow hashing costs server time, and weak passwords remain weak.

Type: recall
Q: What is an API?
A: A defined interface through which software components or services communicate.
Choices: The CPU fetches an instruction, decodes it and executes it, repeatedly. ; A distributed system cannot guarantee consistency, availability and partition tolerance all at once.
Why: It specifies requests and responses so callers need not know internals. Breaking changes to an API break everything that depends on it.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (IP address, DNS, TCP vs UDP, HTTP).
Model: What does an IP address do? It identifies a device on a network so data can be routed to it. What is DNS? The system that translates domain names into IP addresses. How do TCP and UDP differ? TCP is reliable and ordered with handshakes, UDP is connectionless and faster with no guarantees.

Type: explain
Q: Compare IP address and DNS. What is each one, and what is the key difference between them?
Model: What does an IP address do? It identifies a device on a network so data can be routed to it. What is DNS? The system that translates domain names into IP addresses.

Type: explain
Q: Compare TCP vs UDP and HTTP. What is each one, and what is the key difference between them?
Model: How do TCP and UDP differ? TCP is reliable and ordered with handshakes, UDP is connectionless and faster with no guarantees. What is HTTP? The request-response protocol browsers and servers use to exchange web content.
