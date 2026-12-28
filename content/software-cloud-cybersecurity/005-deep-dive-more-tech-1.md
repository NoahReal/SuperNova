---
id: deep-dive-more-tech-1
title: How modern software fits together
unit: deep-dive-more-tech
visuals: cmap:Version control ; API ; REST ; Database indexing ; SQL vs NoSQL ; Cloud models ; Containers ; CDN | links
sources: REST, Wikipedia => https://en.wikipedia.org/wiki/REST ;; Database index, Wikipedia => https://en.wikipedia.org/wiki/Database_index ;; Git, Wikipedia => https://en.wikipedia.org/wiki/Git ;; What is a container?, Docker => https://www.docker.com/resources/what-container/
---

## Why it matters

In this lesson: Version control, API, REST, Database indexing, SQL vs NoSQL, Cloud models, Containers and CDN.

Open a food delivery app and you've used all eight of these within ten seconds. Knowing what each part does helps you read a job posting, follow a technical meeting, or work out why your own project is slow.

## The basic idea

Software is built from parts that talk to each other through agreed rules. That agreement is an **API**: a list of requests one program may make of another and the replies it can expect. The delivery app doesn't draw its own maps. It asks a mapping company's API.

**REST** is the most common style for web APIs. Everything is a *resource* with an address, such as `/orders/512`, and standard HTTP methods act on it: GET reads, POST creates, PUT replaces, DELETE removes. Roy Fielding described the style in his 2000 PhD thesis.

## How it works

- **Version control**: Git records every saved change, so a team can work in parallel and undo mistakes. Linus Torvalds began it in April 2005.
- **SQL databases** keep data in linked tables with a fixed structure and strong consistency. **NoSQL** databases use looser shapes, such as documents or key-value pairs, and often spread across many machines more easily.
- **Containers** package an app with everything it needs, so it runs the same on a laptop and a server.
- **Cloud models**: *infrastructure* as a service rents you machines, *platform* as a service runs your code, *software* as a service gives you the finished product, like webmail.
- **CDN**: servers around the world hold copies of images and video close to users.

Example: A shop has 1,000,000 customers in a table and wants the one with a given email. With no index, the database may check every row: up to 1,000,000 checks. An **index** keeps the emails in sorted order with pointers to the rows. Now each check can halve what's left: 500,000, 250,000, 125,000 and so on. Since 2²⁰ is 1,048,576, about 20 checks are enough. That's 50,000 times fewer. The price is storage, plus extra work on every insert, because the index must be updated too.

## Watch out for

Don't index every column. A table that's written to constantly slows down with each index, so add them where you actually search. "NoSQL is newer, so it's better" is another trap. Orders, payments and bookings usually fit SQL very well. Finally, Git and GitHub aren't the same thing: Git is the tool on your computer, and GitHub is one company's site for hosting Git projects.

## Questions

Type: short
Q: What is an API?
A: An agreed way for one program to make requests of another
Also: a defined interface between programs
Choices: A programming language for websites ; A type of database ; A company that hosts code
Why: It lets programs work together without seeing each other's inner workings.

Type: short
Q: In a REST API, which HTTP method normally reads a resource?
A: GET
Choices: POST ; DELETE ; PUT
Why: GET should only fetch data, not change it.

Type: short
Q: About how many checks does a sorted index need to find one row in a million?
A: About 20
Also: 20
Choices: About 1,000 ; About 100,000 ; About 500,000
Why: Each check halves what is left, and 2²⁰ is just over a million.

Type: short
Q: What is the cost of adding an index to a table?
A: Slower writes and extra storage
Also: slower inserts ; more storage
Choices: Less accurate search results ; Fewer rows allowed ; Loss of older records
Why: Each insert or update has to change the index as well.

Type: short
Q: You use webmail in a browser and manage no servers or code. Which cloud model is that?
A: Software as a service
Also: SaaS
Choices: Infrastructure as a service ; Platform as a service ; On-premises hosting
Why: You use the finished product and the provider runs everything beneath it.

Type: short
Q: What problem do containers solve?
A: Software behaving differently on different machines
Also: it works on my machine ; consistent environments
Choices: Files being too large to email ; Users forgetting passwords ; Slow typing by developers
Why: The app travels with the libraries and settings it needs.

Type: explain
Q: A ticket-selling site must never sell the same seat twice. Would you lean toward a SQL or a NoSQL database, and why?
Model: A SQL database is a natural fit. It supports transactions, so checking that the seat is free and marking it sold happen as one step, and a second buyer is refused. Some NoSQL databases offer this as well, but strict consistency is where SQL systems are traditionally strongest.
Why: The choice depends on what must never go wrong, not on which technology is newer.
