---
id: performance
title: Making it fast
unit: ship
visuals: cmap:Measure first ; Core Web Vitals ; N+1 queries ; Caching ; Pagination | links
builds_on: deploy-app
sources: Web Vitals, web.dev => https://web.dev/articles/vitals ;; How the Core Web Vitals metrics thresholds were defined, web.dev => https://web.dev/articles/defining-core-web-vitals-thresholds ;; Optimize Largest Contentful Paint, web.dev => https://web.dev/articles/optimize-lcp
---

## Why it matters

In this lesson: measuring first, page speed targets, fewer queries, caching and pagination.

A visitor on a phone by the harbour will not wait long for your tour list. Slow pages lose bookings, and the cause is often one or two things you can find and fix.

## The basic idea

Measure, change one thing, measure again. Guessing wastes days on code that was never slow. Most wins come from doing **less work**: fewer requests, fewer queries and fewer bytes.

## How it works

For the front end, Google's **Core Web Vitals** give targets, met for at least 75% of visits: the main content appears within 2.5 seconds (LCP), the page responds to input within 200 milliseconds (INP), and the layout shifts very little, a score of 0.1 or less (CLS). **Lighthouse**, in Chrome's developer tools, runs a test and suggests fixes. Compress images and size them for the screen, give them a width and height, and load the ones further down with `loading="lazy"`.

On the server, look for **N+1 queries**: one query for the list, then one more for every row. Fetch what you need together:

```js
const ids = [...new Set(tours.map((t) => t.guideId))];
const guides = await fetchGuides(ids);
const byId = new Map(guides.map((g) => [g.id, g]));
const rows = tours.map((t) => ({ ...t, guide: byId.get(t.guideId).name }));
```

The same idea works in SQL with a join. An index helps the database find rows without reading them all. **Pagination** sends 20 bookings instead of every booking ever made. A **cache** keeps a copy of an answer that is read often and changes rarely.

Example: The page lists 40 tours and asks for each guide separately, at 30 milliseconds a request, one after another. That is 40 × 30, or 1200 milliseconds, on guides alone. One request for the 6 different guides might take 40 milliseconds, saving more than a second without a faster server.

The browser needs less work too. Send only the JavaScript a page uses, remove libraries you barely need and let a content delivery network serve files from somewhere near the visitor. The Network panel shows which file or request is taking the time.

## Watch out for

Your laptop on fast Wi-Fi hides problems. In the developer tools, slow the network and processor, and try a real phone.

A cache can show old data. Never serve a cached count of free places to decide a booking, and never let a shared cache hand one guest another's page. Decide how long a copy may live before you add one.

## Questions

Type: short
Q: What should you do before trying to speed something up?
A: Measure it
Also: measure
Choices: Rewrite it in another language ; Buy a bigger server ; Add a cache everywhere
Why: Measuring shows where the time really goes.

Type: short
Q: Which measure covers how quickly the main content appears?
A: LCP
Also: Largest Contentful Paint
Choices: INP ; CLS ; CSRF
Why: Largest Contentful Paint times the biggest item in view.

Type: short
Q: A list of 50 tours causes 1 query for tours and 50 for guides. What is this called?
A: An N+1 problem
Also: N+1 ; N+1 queries
Choices: A race condition ; SQL injection ; A merge conflict
Why: The number of queries grows with the number of rows.

Type: short
Q: 40 requests of 30 milliseconds run one after another. How long do they take together?
A: 1200 milliseconds
Also: 1200 ms ; 1.2 seconds ; 1200
Choices: 30 milliseconds ; 70 milliseconds ; 120 milliseconds
Why: Each waits for the one before, so the times add up.

Type: short
Q: What is pagination?
A: Sending results a page at a time
Also: returning a limited batch
Choices: Storing a copy in memory ; Adding an index ; Compressing images
Why: The work stays small however large the table grows.

Type: short
Q: Which is a poor thing to cache when taking a booking?
A: The number of places left
Also: available spots ; free places
Choices: The tour's photo ; The guide's short biography ; The meeting point's address
Why: An old count could sell the same place twice.

Type: explain
Q: Your tour page is fast on your computer and slow for visitors. Why might that be?
Model: You likely have a faster processor and network, a warm cache and a small test database close by. Testing with throttling, a real phone and realistic data shows what visitors get.
Why: Speed depends on the conditions, and yours are unusually kind.
