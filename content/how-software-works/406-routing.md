---
id: routing
title: Pages and routing in a single-page app
unit: inside
visuals: cmap:SPA ; Router ; URLs ; Deep links ; Fallback | links
builds_on: react-state
---

## Why it matters

Modern web apps feel instant because they don't reload the page. Routing is how they still give every screen its own address you can bookmark.

## The basic idea

A single-page app (SPA) loads once, then JavaScript swaps the content as you move around. A router maps each URL path, like `/plan` or `/list`, to a page component. A deep link is opening a URL like `/plan` directly, which needs the server's help.

## In your app

Family Table uses React Router (`BrowserRouter` in `main.jsx`). `App.jsx` lists the routes and wraps role-specific ones in `Guard`.

If someone opens atlanticgroceryproject.food/plan directly, the server has no file called `plan`. DEPLOY.md explains the fix: FastAPI serves `index.html` for any unknown path, React Router reads `/plan` and shows the right page. A test, `test_spa.py`, checks this fallback.

## Going deeper

Supernova uses a simpler hash router (`#/c/history`), which needs no server help because the part after `#` never reaches the server.

## In context

Gmail, Google Maps and most dashboards are single-page apps.
## Questions

Type: recall
Q: What is a single-page app?
A: An app that loads once and swaps content with JavaScript instead of reloading pages
Also: spa ; no page reloads
Choices: A website with one page of text ; An app with one user
Why: It feels faster because it avoids full reloads.

Type: recall
Q: Why does the server send index.html for unknown paths like /plan?
A: So React Router can show the right page for deep links
Also: deep links ; spa fallback
Choices: To hide errors ; To save bandwidth
Why: The router, not the server, knows the pages.

Type: short
Q: Which library handles routing in Family Table?
A: React Router
Also: react-router-dom ; react router
Choices: Leaflet ; Recharts
Why: BrowserRouter wraps the app in main.jsx.

Type: explain
Q: Explain to a friend, in two to four sentences: pages and routing in a single-page app. Use Family Table as your example.
Model: A single-page app (SPA) loads once, then JavaScript swaps the content as you move around. A router maps each URL path, like `/plan` or `/list`, to a page component. A deep link is opening a URL like `/plan` directly, which needs the server's help.
