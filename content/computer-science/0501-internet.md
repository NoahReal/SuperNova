---
id: internet
title: How the internet works
unit: networks
visuals: cmap:Packets ; IP addresses ; TCP ; Routers ; Fibre and wireless
builds_on: databases
sources: Internet protocol suite, Wikipedia => https://en.wikipedia.org/wiki/Internet_protocol_suite ;; IPv4 address exhaustion, Wikipedia => https://en.wikipedia.org/wiki/IPv4_address_exhaustion ;; Submarine communications cable, Wikipedia => https://en.wikipedia.org/wiki/Submarine_communications_cable ;; ARPANET, Wikipedia => https://en.wikipedia.org/wiki/ARPANET
---

## Why it matters

In this lesson: packets, IP addresses, routers, TCP and UDP, fibre-optic and undersea cables, and the origins of the internet.

When you send a message, it crosses dozens of machines, and possibly an ocean, in a fraction of a second. Understanding how makes sense of everyday problems like lag in online games, dropped video calls and why your router has an "IP address."

## The basic idea

Data sent over the internet is split into small **packets**, each labelled with the address of its destination, much like envelopes in the mail. Every device online has an **IP address**. Older IPv4 addresses look like 192.168.1.1 and allow 2³², about 4.3 billion, combinations. That was not enough for a world of phones and laptops, and the central pool of IPv4 addresses ran out in 2011. Newer **IPv6** addresses are much longer, with room for about 3.4 × 10³⁸ addresses.

**Routers** pass packets from network to network, each choosing the next hop toward the destination. Packets from the same message can take different routes and arrive out of order.

**TCP**, the Transmission Control Protocol, sits on top of IP. It numbers the packets, puts them back in order and resends any that get lost, so web pages and emails arrive complete. Live video calls and many games use **UDP** instead, which skips resending, because a packet that arrives late is useless anyway.

## How it works

Physically, most long-distance traffic travels as pulses of light in fibre-optic cables, including hundreds of undersea cables linking the continents. Wi-Fi and cell networks usually carry only the last stretch to your device.

Example: Halifax and London are about 4,600 km apart in a straight line. Light in glass fibre travels at about 200,000 km per second, about two-thirds of its speed in a vacuum. So the fastest possible one-way trip is 4,600 ÷ 200,000 = 0.023 seconds, or 23 milliseconds, and a round trip is at least 46 ms. Real cables do not run in straight lines, and every router adds a little delay, so a real "ping" is higher. No upgrade can beat the speed of light, which is why game servers and video services place copies of their data close to their users.

The internet grew from **ARPANET**, a US research network that sent its first message in 1969. TCP/IP, designed by Vint Cerf and Bob Kahn, became its standard on January 1, 1983.

## Watch out for

The internet and the web are not the same thing. The internet is the network of connected networks. The web is one service that runs on it, alongside email, online games and video calls.

## Questions

Type: short
Q: What are the small pieces that data is split into for travel across the internet?
A: Packets
Also: packet ; data packets
Choices: Cookies ; Pixels ; Frames of video
Why: Each packet carries its destination address.

Type: short
Q: About how many addresses does IPv4 allow?
A: About 4.3 billion
Also: 2^32 ; 4.3 billion ; about 4 billion
Choices: About 4.3 million ; About 430 billion ; Unlimited
Why: 32-bit addresses give 2³² combinations, which ran out in 2011.

Type: short
Q: Which protocol puts packets back in order and resends lost ones?
A: TCP
Also: Transmission Control Protocol
Choices: UDP ; IPv6 ; DNS
Why: TCP makes sure web pages and emails arrive complete.

Type: short
Q: Why do video calls often use UDP instead of TCP?
A: A late packet is useless, so resending wastes time
Also: speed matters more than resending ; resending would add delay
Choices: UDP is more secure ; UDP compresses video ; TCP cannot carry sound
Why: For live media, skipping a lost packet beats waiting for it.

Type: short
Q: What is the fastest possible one-way time for a signal in fibre from Halifax to London, about 4,600 km?
A: About 23 milliseconds
Also: 23 ms ; 0.023 seconds
Choices: About 2.3 milliseconds ; About 230 milliseconds ; About 2.3 seconds
Why: 4,600 km ÷ 200,000 km per second = 0.023 seconds.

Type: short
Q: Who designed TCP/IP?
A: Vint Cerf and Bob Kahn
Also: Cerf and Kahn
Choices: Tim Berners-Lee and Robert Cailliau ; Bill Gates and Paul Allen ; Larry Page and Sergey Brin
Why: Their protocols became ARPANET's standard in 1983.

Type: explain
Q: Why can't a faster internet plan make a video call to London lag-free?
Model: A faster plan increases bandwidth, how much data you can move per second, but not latency, how long each packet takes to arrive. Latency is limited by distance and the speed of light in fibre, plus delays at routers. A round trip across the Atlantic always takes at least about 46 ms, no matter how much you pay.
Why: Bandwidth and latency are different limits.
