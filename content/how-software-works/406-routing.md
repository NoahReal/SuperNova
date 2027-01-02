---
id: routing
title: Pages and routing in a single-page app
unit: inside
visuals: cmap:SPA ; Router ; URLs ; Deep links ; Fallback | links
builds_on: react-state
sources: Single-page application, Wikipedia => https://en.wikipedia.org/wiki/Single-page_application ;; Gmail, Wikipedia => https://en.wikipedia.org/wiki/Gmail ;; URI fragment, Wikipedia => https://en.wikipedia.org/wiki/URI_fragment
---

## Why it matters

In this lesson: single-page apps, routers, deep links, the server fallback and hash routing.

Many web apps feel instant because they don't reload the whole page on every click. Each screen can still have its own address that you can bookmark, share and open with the back button, and routing takes care of that.

## The basic idea

A **single-page app** (SPA) loads one HTML page and its JavaScript once. After that, JavaScript swaps the content as you move around, instead of asking the server for a new page each time. Gmail, launched in 2004, was one of the first big apps to feel this way, and Google Maps, most dashboards and Family Table work like it today.

A **router** maps each address path, like `/plan` or `/list`, to a page component. When you click a link, the router changes the address bar using the browser's history feature and draws the matching page, with no reload.

A **deep link** is opening one of those addresses directly, by typing it, refreshing or following a shared link. That one needs the server's help.

## How it works

Family Table uses React Router (`BrowserRouter` in `main.jsx`). `App.jsx` lists the routes and wraps role-specific ones in `Guard`. If someone opens `atlanticgroceryproject.food/plan` directly, the server has no file called `plan`. `DEPLOY.md` explains the fix: FastAPI serves `index.html` for any unknown path, then React Router reads `/plan` and shows the right page. A test, `test_spa.py`, checks this fallback.

Example: This JavaScript, runnable in Node, models both halves: the server's fallback and the frontend's router.

```js
const routes = {
  "/": "HomePage",
  "/plan": "PlanPage",
  "/list": "ShoppingListPage",
};

function router(path) {
  return routes[path] ?? "NotFoundPage";
}

// The server's side: real files exist only for the built app.
const files = new Set(["/index.html", "/assets/app.js"]);
function server(path) {
  return files.has(path) ? path : "/index.html"; // SPA fallback
}

for (const path of ["/plan", "/list", "/recipes"]) {
  console.log(path, "->", server(path), "->", router(path));
}
```

It prints `/plan -> /index.html -> PlanPage`, then the same for `/list` with `ShoppingListPage`, and `/recipes -> /index.html -> NotFoundPage`. The server always hands back the app; the router decides what to show, including a friendly "not found" page.

Supernova uses a simpler **hash router**, with addresses like `#/c/history`. The part after `#` is called the fragment, and browsers never send it to the server, so the server only ever sees a request for the main page and needs no fallback at all. The cost is slightly less tidy addresses.

## Watch out for

"It works when I click, but refreshing gives a 404" is the classic SPA bug. Clicking uses the router in the browser; refreshing asks the server, which has no such file. The fix is the fallback to `index.html`, and it has to be set up on every host you deploy to.

## Questions

Type: short
Q: What is a single-page app?
A: An app that loads one page, then swaps content with JavaScript
Also: SPA ; one page that changes with JavaScript
Choices: A website with only one screen ; An app with no JavaScript ; A page printed on one sheet
Why: After the first load, moving around doesn't reload the page.

Type: short
Q: What does a router do in an SPA?
A: Maps each address path to a page component
Also: matches URLs to pages
Choices: Connects your laptop to Wi-Fi ; Stores passwords ; Builds the database
Why: `/plan` shows `PlanPage`, `/list` shows the shopping list.

Type: short
Q: What is a deep link?
A: Opening an inner address like /plan directly
Also: a direct link to an inner page
Choices: A link at the bottom of the page ; A link to a database ; A broken link
Why: Typing, refreshing or sharing `/plan` asks the server for it directly.

Type: short
Q: What does Family Table's server send for an unknown path like `/plan`?
A: index.html
Also: the main page ; the app
Choices: A 404 error ; An empty page ; The README
Why: The fallback hands back the app so React Router can draw the right page.

Type: short
Q: Which test checks Family Table's SPA fallback?
A: test_spa.py
Choices: test_auth.py ; ci.yml ; vite.config.js
Why: It confirms deep links return the app instead of an error.

Type: short
Q: Why does Supernova's hash router need no server fallback?
A: The part after # is never sent to the server
Also: the fragment stays in the browser
Choices: Hash addresses are encrypted ; The server stores every page ; GitHub Pages runs JavaScript
Why: The server only sees the main page; the browser handles the rest.

Type: explain
Q: Why does refreshing `/plan` give a 404 on a badly configured host, even though clicking to it works?
Model: Clicking a link is handled by the router in the browser, so the server isn't asked. Refreshing sends a fresh request for `/plan` to the server, and if it has no such file and no fallback to `index.html`, it answers 404.
Why: In-app navigation and a fresh page load take different paths.
