---
id: systems-databases-networ-5
title: Load balancing, latency vs throughput and ACID
unit: systems-databases-networ
visuals: cmap:Load balancing ; Latency vs throughput ; Loading a web page ; ACID properties | links
builds_on: systems-databases-networ-4
sources: Latency (engineering), Wikipedia => https://en.wikipedia.org/wiki/Latency_(engineering) ;; Load balancing (computing), Wikipedia => https://en.wikipedia.org/wiki/Load_balancing_(computing) ;; ACID, Wikipedia => https://en.wikipedia.org/wiki/ACID
---

## Why it matters

In this lesson: load balancing, latency vs throughput, what happens when a web page loads, and ACID transactions.

When a concert goes on sale and the ticket site crashes, or an online game feels laggy on fast internet, these are the ideas at work. They also explain why your bank can't lose half of a transfer.

## The basic idea

**Latency** is how long one piece of data takes to make the trip. **Throughput** (often loosely called bandwidth) is how much data gets through per second. They are different. A highway can carry thousands of cars an hour (high throughput) while each car still takes three hours to arrive (high latency). Fast internet plans raise throughput; they can't beat the distance a signal must travel.

A popular website runs on many servers, not one. A **load balancer** sits in front and hands each incoming request to one of them, in turn (**round robin**) or to whichever is least busy. It also runs **health checks** and stops sending traffic to a server that has failed, so users never notice.

Loading a web page combines everything: a DNS lookup to find the server, a TCP connection, a TLS handshake for HTTPS, the HTTP request, then the HTML, which tells the browser to fetch dozens more files such as images, styles and scripts. Each round trip adds latency, which is why sites use caches and content delivery networks placed close to users.

Databases protect important changes with **ACID** transactions. **Atomic**: all of a transaction happens or none of it does. **Consistent**: it moves the database from one valid state to another, never breaking its rules. **Isolated**: transactions running at once don't see each other's half-finished work. **Durable**: once confirmed, a change survives a crash or power cut.

## How it works

Example: Work out the fastest possible round trip from Halifax to Vancouver, about 4,400 km in a straight line. Light in optical fibre travels about 200,000 km per second, roughly two-thirds of its speed in a vacuum. One way takes 4,400 ÷ 200,000 = 0.022 seconds, or 22 milliseconds. A round trip is at least 44 ms, and real cables don't run in straight lines, so expect more. No internet plan can make that faster. Now throughput: on a 1 gigabit per second connection, a 1 gigabyte file (8 gigabits) takes about 8 seconds, latency aside.

For ACID, think of moving $500 from chequing to savings. Atomicity means you can't end up with the money taken out of chequing but never added to savings, even if the server crashes in between.

## Watch out for

Doubling your internet speed won't fix lag in a game. Lag is mostly latency, set by distance and routing. Throughput helps with big downloads; low latency helps with anything interactive.

## Questions

Type: short
Q: What does latency measure?
A: How long one piece of data takes to arrive
Also: delay ; travel time
Choices: How much data arrives per second ; How many servers a site has ; How big a file is
Why: Latency is delay; throughput is volume per second.

Type: short
Q: What does a load balancer do?
A: Spreads incoming requests across several servers
Also: distributes traffic ; shares requests among servers
Choices: Stores passwords ; Compresses images ; Translates domain names
Why: It also stops sending requests to servers that fail health checks.

Type: short
Q: About how fast does light travel in optical fibre?
A: About 200,000 km per second
Also: 200,000 km/s ; two-thirds the speed of light
Choices: About 300 km per second ; About 3,000 km per second ; About 3 million km per second
Why: Glass slows light to roughly two-thirds of its speed in a vacuum.

Type: short
Q: What is the minimum round-trip time for a signal over 4,400 km of fibre?
A: About 44 milliseconds
Also: 44 ms ; 44
Choices: About 4 milliseconds ; About 22 seconds ; About 440 milliseconds
Why: 22 ms each way at 200,000 km per second, doubled for the return trip.

Type: short
Q: Which ACID property means a transaction happens completely or not at all?
A: Atomicity
Also: atomic
Choices: Consistency ; Isolation ; Durability
Why: A transfer can't stop halfway with money vanished.

Type: short
Q: Which ACID property means a confirmed change survives a power cut?
A: Durability
Also: durable
Choices: Atomicity ; Isolation ; Consistency
Why: The database writes confirmed changes to lasting storage before saying they're done.

Type: short
Q: Your online game lags even though downloads are fast. What is most likely the problem?
A: High latency
Also: latency ; ping
Choices: Low throughput ; Too little disk space ; An old monitor
Why: Interactive apps suffer from delay, which a faster plan doesn't remove.
