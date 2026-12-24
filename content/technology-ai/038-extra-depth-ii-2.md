---
id: extra-depth-ii-2
title: How the internet routes your data, in depth
unit: extra-depth-ii
visuals: cmap:Internet ; Web ; IP address ; DNS ; Packet ; Router ; Wi-Fi | links
builds_on: extra-depth-ii-1
photo_from: how-modern-tech-works/extra-depth-ii-2
sources: 2021 Facebook outage, Wikipedia => https://en.wikipedia.org/wiki/2021_Facebook_outage ;; Border Gateway Protocol, Wikipedia => https://en.wikipedia.org/wiki/Border_Gateway_Protocol ;; Network address translation, Wikipedia => https://en.wikipedia.org/wiki/Network_address_translation ;; Maximum transmission unit, Wikipedia => https://en.wikipedia.org/wiki/Maximum_transmission_unit
---

## Why it matters

In this lesson: the internet, the web, IP addresses, DNS, packets, routers and Wi-Fi.

When a giant service goes down, the cause is usually not a broken server but a mistake in how traffic finds its way. Understanding the layers of the internet lets you make sense of those outages and troubleshoot your own connection.

## The basic idea

The **internet** is a network of tens of thousands of independently run networks that agree to pass traffic using the TCP/IP rules. The **web** is one application running over it, using HTTP to fetch pages; email, gaming and video calls are others.

Every device needs an **IP address**. Your home has one public address from your provider, and your router hands out private addresses (often starting 192.168) to your devices, translating between them with **NAT** (network address translation). That's one reason the world hasn't completely run out of IPv4 addresses.

**DNS** turns names into addresses in steps. Your device asks a resolver, usually your provider's. If it doesn't have the answer cached, it asks a root server, which points to the .com servers, which point to the domain's own authoritative server, which gives the address. Each answer carries a time-to-live telling resolvers how long to cache it.

## How it works

Data travels in **packets**. Each has a header with source and destination addresses and a payload. On most networks a packet can carry at most about 1,500 bytes, the maximum transmission unit. **Routers** read each destination and forward the packet using routing tables. Between the big networks, routers announce which addresses they can reach using **BGP** (Border Gateway Protocol), effectively the internet's map.

**Wi-Fi** is a shared radio channel, so devices take turns: each listens before sending and backs off for a random moment if the air is busy. With many devices, that waiting adds up.

Example: A 5 MB photo is 5,000,000 bytes. After headers, a 1,500-byte packet carries about 1,460 bytes of data, so the photo needs about 5,000,000 ÷ 1,460 ≈ 3,425 packets, each routed on its own and put back in order on arrival. When the map itself breaks, everything fails. On October 4, 2021, a faulty command during maintenance disconnected Facebook's backbone, and its DNS servers then withdrew their BGP announcements. The rest of the internet simply lost the route to Facebook, Instagram and WhatsApp for about six hours. The servers were running fine; nobody could find them, and engineers reportedly had trouble even entering buildings because their access systems depended on the same network.

## Watch out for

When a site "is down", the problem can be anywhere along the chain: your Wi-Fi, your router, your provider, DNS, routing or the site's servers. Testing another site, another device or another network helps you narrow down which link has failed.

## Questions

Type: short
Q: What does NAT on a home router do?
A: Translates between private device addresses and one public address
Choices: Encrypts all web traffic ; Blocks every incoming connection ; Speeds up DNS lookups
Why: Many devices can share one public IPv4 address this way.

Type: short
Q: In a DNS lookup that isn't cached, which server does a resolver ask first?
A: A root server
Also: root
Choices: The website's own server ; The .com server ; Your router
Why: The root points to the right top-level domain servers, which point onward.

Type: short
Q: What does a DNS record's time-to-live control?
A: How long resolvers may cache the answer
Choices: How long a web page stays online ; How fast packets travel ; How many users can visit a site
Why: Short TTLs let changes spread quickly; long ones reduce lookups.

Type: short
Q: Which protocol do the internet's big networks use to announce which addresses they can reach?
A: BGP
Also: Border Gateway Protocol
Choices: HTTP ; DNS ; NAT
Why: BGP acts as the internet's map between independent networks.

Type: short
Q: About how many 1,460-byte payloads does a 5,000,000-byte photo need?
A: About 3,425
Also: 3,425 ; 3425
Choices: About 342 ; About 34,250 ; About 1,500
Why: 5,000,000 ÷ 1,460 ≈ 3,425 packets.

Type: short
Q: Why were Facebook, Instagram and WhatsApp unreachable on October 4, 2021?
A: Their routes were withdrawn from BGP, so no one could find them
Choices: A cyberattack destroyed their servers ; An undersea cable was cut ; Their data centres lost power
Why: The servers kept running, but the internet's map no longer pointed to them.

Type: explain
Q: Why does Wi-Fi get slower when many devices share one network, even if your internet plan is fast?
Model: Wi-Fi is a single shared radio channel, so only one device can transmit at a time; each listens first and waits a random moment if the air is busy. With many devices, more time goes to waiting and to collisions, so each gets a smaller share, no matter how fast the connection beyond the router is.
Why: The local radio link, not the internet plan, is often the real bottleneck.
