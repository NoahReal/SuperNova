---
id: extra-depth-ii-2
title: The internet, the web, IP addresses, DNS, packets, routers and Wi-Fi
unit: extra-depth-ii
visuals: cmap:Internet ; Web ; IP address ; DNS ; Packet ; Router ; Wi-Fi | links
builds_on: extra-depth-ii-1
sources: A short history of the Web, CERN => https://home.cern/science/computing/the-birth-of-the-web/short-history-web/ ;; IPv4 address exhaustion, Wikipedia => https://en.wikipedia.org/wiki/IPv4_address_exhaustion ;; Packet switching, Wikipedia => https://en.wikipedia.org/wiki/Packet_switching
---

## Why it matters

In this lesson: the internet, the web, IP addresses, DNS, packets, routers and Wi-Fi.

People use "the internet", "the web" and "Wi-Fi" as if they were one thing. They are separate layers, and knowing which is which helps you troubleshoot a dead connection, understand privacy settings and follow news about outages.

## The basic idea

The **internet** is a global network of networks: millions of home, business, university and phone-company networks that agree to pass each other's traffic using the same rules, the Internet Protocol (IP). It grew from ARPANET, a US research network first switched on in 1969.

The **World Wide Web** is one service that runs on top of the internet: pages linked by addresses and viewed in a browser. Tim Berners-Lee proposed it at CERN, the European physics lab, in 1989. Email, video calls and online games also use the internet without being "the web".

Every device on the internet needs an **IP address**, a numeric label such as 142.250.72.14 (IPv4) that tells packets where to go. The **Domain Name System (DNS)** turns names people can remember into those numbers.

## How it works

Data travels in **packets**, small chunks with a header holding the sender's and receiver's addresses. A **router** reads each header and sends the packet one step closer to its destination. Your home router does this for your household, and the internet's backbone routers do it for whole countries.

**Wi-Fi** is only the last few metres: a radio link between your device and your router. If your laptop shows full Wi-Fi bars but nothing loads, the problem is often beyond the router, in the internet connection itself.

Example: Running out of addresses. IPv4 addresses are 32 bits long, so there are 2 to the power 32, or 4,294,967,296 of them. With more than 8 billion people, many owning several devices, that is less than one address per person. The central pool, managed by the Internet Assigned Numbers Authority, ran out in 2011. The fix is IPv6, with 128-bit addresses: 2 to the power 128, about 340 undecillion (3.4 x 10^38). Meanwhile, your home router shares one public IPv4 address among all your devices, a trick called network address translation (NAT).

## Watch out for

The web is not the internet. When a browser says "server not found", DNS may simply have failed to look up the name while the internet connection works fine. Switching to a different DNS resolver sometimes brings sites back.

## Questions

Type: short
Q: What is the internet?
A: A global network of networks
Also: network of networks
Choices: A single giant computer ; The collection of websites ; A satellite system
Why: Separate networks agree to exchange traffic using the Internet Protocol.

Type: short
Q: Who proposed the World Wide Web, and where?
A: Tim Berners-Lee at CERN
Also: Berners-Lee ; Tim Berners-Lee
Choices: Vint Cerf at Stanford ; Bill Gates at Microsoft ; Steve Jobs at Apple
Why: He wrote the proposal in 1989 to help physicists share documents.

Type: short
Q: How many IPv4 addresses are there?
A: About 4.3 billion
Also: 4,294,967,296 ; 2 to the power 32
Choices: About 256 ; About 8 billion ; About 340 undecillion
Why: 32-bit addresses allow 2 to the power 32 combinations.

Type: short
Q: When did the central pool of unassigned IPv4 addresses run out?
A: 2011
Also: in 2011
Choices: 1995 ; 2001 ; 2020
Why: Regional registries then handed out what they had left, and IPv6 adoption became urgent.

Type: short
Q: What does a router do?
A: Forwards packets toward their destination network
Also: directs packets between networks ; routes packets
Choices: Stores web pages ; Turns names into IP addresses ; Charges your devices
Why: It reads each packet's address and passes it one hop closer.

Type: short
Q: What lets many home devices share one public IPv4 address?
A: Network address translation
Also: NAT
Choices: DNS ; IPv6 ; Bluetooth
Why: The router rewrites addresses so the outside world sees just one.

Type: explain
Q: Your laptop shows full Wi-Fi bars but no websites load. Why is the Wi-Fi signal probably not the problem?
Model: Wi-Fi only connects the laptop to the router a few metres away, and full bars show that link is strong. The fault is more likely beyond the router, such as the internet provider's connection or a DNS failure, so restarting the modem or trying another DNS resolver makes more sense than moving closer.
Why: Each layer can fail on its own, so find which one broke.
