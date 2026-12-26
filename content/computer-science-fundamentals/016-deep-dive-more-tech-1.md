---
id: deep-dive-more-tech-1
title: Version control, APIs, REST and CDNs
unit: deep-dive-more-tech
visuals: cmap:Version control ; API ; REST ; Database indexing ; SQL vs NoSQL ; Cloud models ; Containers ; CDN | links
photo_from: software-cloud-cybersecurity/deep-dive-more-tech-1
sources: Representational state transfer, Wikipedia => https://en.wikipedia.org/wiki/REST ;; Git, Wikipedia => https://en.wikipedia.org/wiki/Git ;; Content delivery network, Wikipedia => https://en.wikipedia.org/wiki/Content_delivery_network ;; HTTP request methods, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods
---

## Why it matters

In this lesson: version control, APIs, REST, cloud service models, containers and content delivery networks.

Almost every app you use is stitched together from other services: maps from one company, payments from another, login from a third. The glue is APIs, the safety net is version control, and the reason a video starts quickly from across the world is a CDN.

## The basic idea

**Version control** records every change to a project's files, who made it and why. **Git**, the most widely used system, stores history as a chain of **commits**, each a snapshot with a message. You can compare versions, undo a mistake from months ago, and let many people work at once on separate **branches** that are later **merged**. GitHub and GitLab host Git projects online.

An **API** (application programming interface) is a contract for how one program asks another for something. A weather app doesn't measure weather; it calls a weather service's API and gets data back, usually as **JSON**, a simple text format of names and values.

**REST** is the most common style for web APIs, described by Roy Fielding in his 2000 doctoral dissertation. Everything is a **resource** with its own URL, and standard HTTP methods say what to do with it: **GET** reads, **POST** creates, **PUT** or **PATCH** updates, **DELETE** removes. Each request carries everything the server needs, so the server doesn't have to remember earlier requests. That **statelessness** makes it easy to spread requests across many servers.

Cloud providers rent computing in three main models: **IaaS** (raw virtual machines), **PaaS** (a platform that runs your code) and **SaaS** (finished software such as Gmail). **Containers** package code so it runs the same anywhere.

A **content delivery network** (CDN) keeps copies of images, videos and pages on servers in many cities. Your request goes to a nearby copy instead of a faraway origin server, cutting the distance and the delay.

## How it works

Example: A library app exposes a REST API for its books.

- `GET /books` lists the books.
- `GET /books/42` returns book 42, perhaps as `{"id": 42, "title": "Anne of Green Gables", "year": 1908}`.
- `POST /books` with a new book's details in the body creates it, and the server answers `201 Created`.
- `PATCH /books/42` with `{"year": 1908}` changes one field.
- `DELETE /books/42` removes it.

The URL names the thing and the method names the action. Any program in any language that speaks HTTP can use this API, which is why REST spread so widely.

## Watch out for

GET requests should never change anything. Browsers, caches and search-engine crawlers assume GET is safe to repeat, and some will happily prefetch links. An API that deletes a record on a GET request can lose data just because something followed a link.

## Questions

Type: short
Q: In Git, what is a commit?
A: A saved snapshot of the project with a message
Also: snapshot ; a recorded change
Choices: A deleted file ; A running server ; A type of database
Why: Commits form the history you can compare, undo and branch from.

Type: short
Q: Who described REST, and in what kind of document?
A: Roy Fielding, in his doctoral dissertation
Also: Roy Fielding ; Fielding
Choices: Tim Berners-Lee, in a newspaper article ; Linus Torvalds, in an email ; Vint Cerf, in a patent
Why: Fielding's 2000 dissertation set out REST's principles.

Type: short
Q: Which HTTP method should a REST API use to create a new resource?
A: POST
Also: post
Choices: GET ; DELETE ; HEAD
Why: POST creates; GET only reads.

Type: short
Q: What does it mean that REST requests are stateless?
A: Each request carries everything the server needs
Also: the server doesn't remember past requests
Choices: The server has no database ; Requests never change data ; Responses are never cached
Why: Any server can handle any request, which makes scaling easier.

Type: short
Q: What text format do most REST APIs use to send data?
A: JSON
Also: JavaScript Object Notation
Choices: PDF ; MP3 ; CSV only
Why: JSON is simple names and values that almost every language can read.

Type: short
Q: Which cloud model is finished software you just use, like Gmail?
A: SaaS
Also: Software as a Service
Choices: IaaS ; PaaS ; CDN
Why: With SaaS, the provider runs everything and you only use the app.

Type: explain
Q: Why should an API never delete data in response to a GET request?
Model: Browsers, caches and crawlers treat GET as safe to repeat and may fetch links automatically. If GET deleted things, simply following or prefetching a link could destroy data no one meant to remove.
Why: HTTP methods carry promises that other software relies on.
