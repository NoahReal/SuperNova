---
id: systems-databases-networ-2
title: TCP/IP, DNS, HTTPS and public-key cryptography
unit: systems-databases-networ
visuals: photo:Public-key cryptography | links
builds_on: systems-databases-networ-1
sources: Internet protocol suite, Wikipedia => https://en.wikipedia.org/wiki/Internet_protocol_suite ;; Domain Name System, Wikipedia => https://en.wikipedia.org/wiki/Domain_Name_System ;; HTTPS, Wikipedia => https://en.wikipedia.org/wiki/HTTPS ;; Public-key cryptography, Wikipedia => https://en.wikipedia.org/wiki/Public-key_cryptography
---

## Why it matters

In this lesson: TCP/IP, DNS, HTTP and HTTPS, and public-key cryptography.

Every message, video call and online payment you make rides on a handful of agreements called protocols. Knowing them helps you understand why a site "can't be reached", what the padlock in your browser means, and how strangers can exchange secrets over a public network.

## The basic idea

The internet runs on the **TCP/IP** family of protocols, designed by Vint Cerf and Bob Kahn in 1974. The ARPANET, the network that grew into the internet, switched to it on January 1, 1983. **IP** (Internet Protocol) gives every device an address and moves packets of data toward it, hop by hop, with no guarantee they arrive. **TCP** (Transmission Control Protocol) sits on top and makes the connection reliable: it numbers the packets, puts them back in order and resends any that go missing.

People don't remember addresses like 208.80.154.224, so the **Domain Name System** (DNS), created by Paul Mockapetris in 1983, works like the internet's phone book. Your device asks a DNS resolver for a name such as en.wikipedia.org and gets back the IP address.

**HTTP** is the language browsers and web servers speak, created by Tim Berners-Lee at CERN starting in 1989. A browser sends a request such as `GET /wiki/Halifax`, and the server sends back a status code (200 means OK, 404 means not found) and the page. **HTTPS** is HTTP wrapped in TLS encryption, so people on the same café Wi-Fi can't read or quietly change what you send. Plain HTTP uses port 80 and HTTPS uses port 443.

**Public-key cryptography** makes HTTPS possible. Each server has a pair of keys. The **public key** can be shared with anyone and is used to set up encryption or check signatures; only the matching **private key**, kept secret, can do the other half. Whitfield Diffie and Martin Hellman published the idea in 1976, and RSA followed in 1977.

## How it works

Example: You type en.wikipedia.org/wiki/Halifax and press Enter. First, DNS turns the name into an IP address. Second, your computer opens a TCP connection to port 443 at that address with a three-step handshake: SYN, SYN-ACK, ACK. Third, TLS starts. The server sends a certificate containing its public key, signed by a certificate authority your browser already trusts, and the two sides agree on a fresh shared secret key. Fourth, the browser sends the HTTP request, encrypted, and gets back a 200 status and the page. All of this usually takes a fraction of a second.

## Watch out for

The padlock means the connection is encrypted and you are talking to the site named in the address bar. It does not mean the site is honest. A scam site can get a valid certificate for its own look-alike domain, so always read the domain itself.

## Questions

Type: short
Q: Which protocol makes internet connections reliable by reordering packets and resending lost ones?
A: TCP
Also: Transmission Control Protocol
Choices: IP ; DNS ; HTTP
Why: IP only moves packets; TCP checks that they all arrive in order.

Type: short
Q: What job does DNS do?
A: Turns domain names into IP addresses
Also: translates names to IP addresses ; looks up IP addresses
Choices: Encrypts web pages ; Stores your passwords ; Speeds up your Wi-Fi
Why: It works like a phone book for the internet.

Type: short
Q: Who created HTTP and the World Wide Web?
A: Tim Berners-Lee
Also: Berners-Lee
Choices: Vint Cerf ; Bill Gates ; Paul Mockapetris
Why: He began the project at CERN in 1989.

Type: short
Q: What does the HTTP status code 404 mean?
A: Not found
Also: page not found
Choices: OK ; Server error ; Redirect
Why: 200 means OK; 404 means the server has nothing at that address.

Type: short
Q: Which port does HTTPS use by default?
A: 443
Also: port 443
Choices: 80 ; 53 ; 22
Why: Plain HTTP uses port 80, and DNS uses port 53.

Type: short
Q: In public-key cryptography, which key must be kept secret?
A: The private key
Also: private key
Choices: The public key ; Both keys ; Neither key
Why: The public key can be shared freely; security depends on the private key staying private.

Type: short
Q: What does the padlock in your browser's address bar tell you?
A: The connection is encrypted to the site named in the address bar
Also: encrypted connection
Choices: The site is honest ; The site has been checked by the government ; The site contains no viruses
Why: Scam sites can have valid certificates too, so check the domain itself.
