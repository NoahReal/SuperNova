---
id: internet-phones-1
title: What happens when you load a page
unit: internet-phones
visuals: photo:Content delivery network | links
photo_from: how-modern-tech-works/internet-phones-1
sources: Packet switching, Wikipedia => https://en.wikipedia.org/wiki/Packet_switching ;; Content delivery network, Wikipedia => https://en.wikipedia.org/wiki/Content_delivery_network ;; Fastly, Wikipedia => https://en.wikipedia.org/wiki/Fastly ;; Transport Layer Security, Wikipedia => https://en.wikipedia.org/wiki/Transport_Layer_Security
---

## Why it matters

In this lesson: packet switching, DNS, undersea cables, cell networks, HTTPS encryption and content delivery networks.

Tapping a link feels instant, but in that half-second your request may cross an ocean, pass through a dozen machines and be encrypted and decrypted along the way. Understanding the trip explains why some sites are fast, why outages spread, and what the padlock really promises.

## The basic idea

The internet chops every message into small **packets**. Each packet carries the destination address, and routers forward each one independently by whatever path is free, so no line is reserved for one conversation, the way old phone calls were. Packets can arrive out of order or get lost, so a protocol called TCP numbers them, reorders them and asks for missing ones again.

Before any of that, **DNS** turns a name like cbc.ca into an IP address, using a hierarchy of servers that cache answers so most lookups are quick. If DNS fails, sites become unreachable even though their servers are fine.

## How it works

Over long distances, packets travel as light through glass. **Undersea fibre-optic cables** carry the vast majority of data between continents, with huge bandwidth and little signal loss. They are also fragile: ship anchors, earthquakes and sabotage can cut them, and the places where cables land are chokepoints.

On your phone, the first hop is radio to a **cell tower**. Networks are divided into cells so the same frequencies can be reused in cells that don't touch, letting limited spectrum serve millions. Higher 5G frequencies carry more data but reach shorter distances, so cities need many more cells.

**HTTPS** encrypts the trip. In the TLS handshake, the site proves who it is with a certificate, and public-key cryptography lets your browser and the server agree on a shared secret key without ever sending it.

Finally, **content delivery networks (CDNs)** store copies of popular content in data centres near users, because distance costs time.

Example: Light in fibre travels about 200,000 km per second. From Halifax to a server in California, roughly 5,000 km away, one round trip takes at least 10,000 ÷ 200,000 = 0.05 seconds, or 50 ms. A page needing 20 round trips spends a full second just waiting. A CDN copy in Montreal, about 800 km away, cuts each round trip to 8 ms. The downside of relying on a few CDNs showed on June 8, 2021: a single customer's settings change triggered a hidden bug at the CDN company Fastly, and sites including Amazon, Reddit, The New York Times and the UK government's site went down worldwide for about an hour.

## Watch out for

The padlock means the connection is encrypted and the certificate matches the domain, nothing more. Phishing sites can get valid certificates too. Always check that the domain is the one you meant before trusting a page.

## Questions

Type: short
Q: Why does the internet split messages into packets?
A: So they can take different routes and share links efficiently
Choices: To make the data encrypted ; To keep one line reserved per conversation ; To reduce the size of photos
Why: Packet switching lets many users share the same links without dedicated circuits.

Type: short
Q: Which protocol reorders packets and asks for lost ones again?
A: TCP
Choices: DNS ; HTTP ; Wi-Fi
Why: TCP numbers packets so the receiver can rebuild the message correctly.

Type: short
Q: Why are cellular networks divided into many cells?
A: So the same frequencies can be reused in cells that don't touch
Choices: To make phones lighter ; To stop people using too much data ; Because towers can only send text
Why: Frequency reuse lets limited radio spectrum serve millions of users.

Type: short
Q: What does the site's certificate do during the HTTPS handshake?
A: Proves the server is who it claims to be
Choices: Speeds up the download ; Stores your password ; Blocks advertisements
Why: Then public-key cryptography sets up a shared secret key for encryption.

Type: short
Q: At 200,000 km per second, how long is a round trip over 5,000 km each way?
A: About 50 ms
Also: 50 milliseconds ; 0.05 seconds
Choices: About 5 ms ; About 25 ms ; About 500 ms
Why: 10,000 km ÷ 200,000 km per second = 0.05 seconds.

Type: short
Q: What caused the global Fastly outage on June 8, 2021?
A: A customer's settings change triggered a hidden bug
Also: a software bug
Choices: An undersea cable was cut ; A cyberattack by a botnet ; A power failure at one data centre
Why: One change exposed a bug that spread across Fastly's network, taking down major sites.

Type: explain
Q: Why do content delivery networks make popular websites load faster around the world?
Model: Data in fibre can't travel faster than about 200,000 km per second, so a distant server adds delay to every round trip. A CDN keeps copies of the content in data centres close to users, cutting the distance, the number of slow long-haul trips and the load on the main server.
Why: When speed is limited by physics, moving data closer is the main fix.
