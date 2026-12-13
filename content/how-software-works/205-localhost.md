---
id: localhost
title: Running it locally: localhost and ports
unit: tools
visuals: cmap:localhost ; Ports ; Dev server ; Proxy ; Hot reload | links
builds_on: cli
---

## Why it matters

Developers build and test on their own computer before anything goes live. Understanding localhost and ports explains those strange addresses like localhost:5174.

## The basic idea

`localhost` means "this computer". A port is a numbered door on a computer; each running program listens at its own door, so several can run at once. A dev server runs your app locally and reloads it instantly when you change code.

## In your app

Family Table runs two programs while you develop. The backend listens on port 8001; the React dev server (Vite) on port 5174. You open http://localhost:5174 in your browser.

```js
server: { port: 5174, proxy: { '/api': 'http://localhost:8001' } }
```

This line from `vite.config.js` is a proxy: any request the frontend makes to `/api` is forwarded to the backend's door. The ports were picked so it can run alongside LocalLink, which uses 5173 and 8000.

## Going deeper

On the live site there's only one door: the built frontend and the API are served by the same backend, so the proxy isn't needed.

## In context

Common ports: 80 for normal web traffic (HTTP), 443 for secure web traffic (HTTPS).
## Questions

Type: short
Q: What does localhost mean?
A: This computer
Also: your own computer ; the local machine
Choices: A free web host ; The nearest server
Why: localhost always points back to the machine you're on.

Type: short
Q: Which port does Family Table's backend use when running locally?
A: 8001
Choices: 5174 ; 443
Why: The frontend uses 5174; the backend 8001.

Type: recall
Q: What does the Vite proxy do?
A: Forwards /api requests from the frontend to the backend
Also: sends api requests to the backend
Choices: Hides your IP address ; Speeds up the internet
Why: It connects the two local programs.

Type: explain
Q: Explain to a friend, in two to four sentences: running it locally: localhost and ports. Use Family Table as your example.
Model: `localhost` means "this computer". A port is a numbered door on a computer; each running program listens at its own door, so several can run at once. A dev server runs your app locally and reloads it instantly when you change code.
