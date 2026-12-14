---
id: internet
title: How the internet works
unit: networks
visuals: cmap:Packets ; IP addresses ; TCP ; Routers ; Fibre and wireless
builds_on: databases
---

## Why it matters

When you send a message, it crosses dozens of machines and possibly an ocean in a fraction of a second. The internet works by breaking everything into small packets and letting a network of networks pass them along.

## The basic idea

Data sent over the internet is split into small packets, each with the address of its destination. Every device online has an IP address; IPv4 addresses look like 192.168.1.1, and newer IPv6 addresses are much longer, because the world ran out of IPv4 ones.

Routers pass packets from network to network, each choosing the next hop toward the destination. Packets of the same message can take different routes and arrive out of order.

## How it works

TCP, the Transmission Control Protocol, sits on top of IP. It numbers packets, puts them back in order, and resends any that get lost, so web pages and emails arrive complete. Live video calls often use UDP instead, which skips resending, because a late packet is useless anyway.

Physically, most long-distance traffic travels as light in fibre-optic cables, including hundreds of undersea cables linking continents. Wi-Fi and cell networks carry only the last stretch to your device.

## A closer look

The internet grew from ARPANET, a US research network that sent its first message in 1969. TCP/IP, designed by Vint Cerf and Bob Kahn, became its standard in 1983. Because no single computer controls routing, the network routes around damage, a design goal from the start.

## Watch out for

The internet and the web are not the same: the internet is the network; the web is one service running on it, alongside email, games and video calls.
## Questions

Type: recall
Q: Why is data split into packets?
A: Small packets can be routed independently and efficiently through the network, and lost ones can be resent individually.
Why: They are reassembled at the destination.

Type: recall
Q: What does TCP add on top of IP?
A: Ordering, error checking and resending lost packets, so data arrives complete and in order.
Why: Reliable delivery.

Type: recall
Q: Why do video calls often use UDP instead of TCP?
A: Resending late packets is pointless for live audio and video, so skipping it keeps delay low.
Why: Speed over completeness.

Type: recall
Q: What is the difference between the internet and the web?
A: The internet is the global network; the web is one service of linked pages running on it.
Why: Email is another.

Type: explain
Q: In two to four sentences of your own, explain how the internet works, with one specific example.
Model: Data sent over the internet is split into small packets, each with the address of its destination. Every device online has an IP address; IPv4 addresses look like 192.168.1.1, and newer IPv6 addresses are much longer, because the world ran out of IPv4 ones.
