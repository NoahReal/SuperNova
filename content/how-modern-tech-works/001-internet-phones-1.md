---
id: internet-phones-1
title: Packets, DNS, undersea cables and the trip a message takes
unit: internet-phones
visuals: photo:Content delivery network | links
sources: Packet switching, Wikipedia => https://en.wikipedia.org/wiki/Packet_switching ;; Donald Davies, Wikipedia => https://www.Wikipedia.org/wiki/Donald_Davies ;; Do Submarine Cables Account For Over 99% of Intercontinental Data Traffic?, TeleGeography => https://resources.telegeography.com/2023-mythbusting-part-3
---

## Why it matters

In this lesson: packet switching, DNS, undersea cables, cell networks, HTTPS encryption and content delivery networks.

Every time you send a text or open a website, your data crosses several networks in a fraction of a second. Knowing the route explains why some sites feel instant, why outages can knock out half the web at once, and what the padlock in your browser really promises.

## The basic idea

The internet does not open a private line between you and a website. It chops your data into small **packets**, each labelled with where it is going. Routers pass each packet along on its own, and the receiving computer puts them back in order. This idea, **packet switching**, was worked out in the 1960s by Paul Baran in the United States and Donald Davies in Britain, who coined the word "packet".

Computers find each other by numeric IP addresses, but people remember names. The **Domain Name System (DNS)** is the internet's phone book: when you type a web address, a DNS resolver looks up the matching IP address and remembers the answer for a while so the next lookup is quicker.

Between continents, your packets almost never go to space. TeleGeography, a telecom research firm, estimates that **undersea fibre-optic cables** carry over 99% of intercontinental traffic. Satellites carry only a sliver.

## How it works

On land, your phone reaches the network through a **cell**: a tower covering a small area. Neighbouring cells use different frequencies, and cells far apart reuse the same ones, so a limited slice of radio spectrum can serve millions of people.

When the site address starts with https, your browser and the server run a **TLS handshake**. The server shows a certificate proving who it is, and the two sides use public-key maths to agree on a secret key without ever sending it. Everything after that is encrypted.

Light in glass fibre travels at about 200,000 km per second, two-thirds of its speed in a vacuum. That is fast, but distance still costs time, so big sites use **content delivery networks (CDNs)** that keep copies of pages on servers near users.

Example: A reader in New York loads a page stored in London, about 5,570 km away. The round trip is at least 2 x 5,570 / 200,000 = 0.0557 seconds, or about 56 milliseconds, before any processing. If a CDN server 50 km away holds a copy, the round trip drops to 2 x 50 / 200,000 = 0.0005 seconds, half a millisecond. A page that needs dozens of round trips feels much faster.

## Watch out for

The padlock means the connection is encrypted and the site owns its name, not that the site is honest. Phishing sites can get valid certificates too, so check the address itself before you type a password.

## Questions

Type: short
Q: Why does the internet split your data into packets?
A: So pieces can travel separately and share network links efficiently
Also: to share links ; so packets can take different routes
Choices: So the data can be encrypted ; So each user gets a dedicated line ; So files are compressed
Why: Routers forward each packet on its own, so no circuit has to be reserved for one conversation.

Type: short
Q: What does DNS do when you type a web address?
A: Looks up the IP address that matches the name
Also: translates names into IP addresses ; finds the IP address
Choices: Encrypts the page ; Stores a copy of the page nearby ; Assigns your phone to a cell tower
Why: Computers route by numbers, so a name like a web address has to be turned into an IP address first.

Type: short
Q: About what share of intercontinental internet traffic travels by undersea cable?
A: Over 99%
Also: 99% ; almost all
Choices: About 50% ; About 75% ; About 10%
Why: Satellites carry only a tiny share; fibre on the seabed carries almost everything between continents.

Type: short
Q: Who coined the word "packet" for chunks of network data?
A: Donald Davies
Also: Davies
Choices: Paul Baran ; Tim Berners-Lee ; Vint Cerf
Why: Davies, at Britain's National Physical Laboratory, came up with packet switching independently of Baran.

Type: short
Q: Why are mobile networks divided into many small cells?
A: So the same frequencies can be reused in cells that are far apart
Also: frequency reuse ; to reuse frequencies
Choices: Because radio waves cannot cross water ; So each phone gets its own frequency forever ; Because towers must be one kilometre apart by law
Why: Reusing spectrum in non-neighbouring cells lets limited frequencies serve many users.

Type: short
Q: During an HTTPS connection, what does the server's certificate prove?
A: That the server really owns the site's name
Also: the server's identity ; who the server is
Choices: That the site is honest ; That the page has no viruses ; That the site loads quickly
Why: A certificate ties the encryption key to the domain name, nothing more.

Type: short
Q: About how fast does light travel in optical fibre?
A: About 200,000 km per second
Also: 200,000 km/s ; two-thirds the speed of light in a vacuum
Choices: About 300,000 km per second ; About 20,000 km per second ; About 343 metres per second
Why: Glass slows light to about two-thirds of its vacuum speed, which is why distance adds delay.

Type: short
Q: How does a content delivery network make a website faster?
A: It keeps copies of the content on servers close to users
Also: caches content near users ; stores copies nearby
Choices: It sends data by satellite ; It removes encryption ; It gives the site a shorter name
Why: Shorter distances mean shorter round trips, and a page may need dozens of them.
