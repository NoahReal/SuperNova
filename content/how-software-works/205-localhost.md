---
id: localhost
title: Running it locally: localhost and ports
unit: tools
visuals: cmap:localhost ; Ports ; Dev server ; Proxy ; Hot reload | links
builds_on: cli
sources: localhost, Wikipedia => https://en.wikipedia.org/wiki/Localhost ;; Port (computer networking), Wikipedia => https://en.wikipedia.org/wiki/Port_(computer_networking) ;; Server Options, Vite => https://vite.dev/config/server-options
---

## Why it matters

In this lesson: localhost, ports, dev servers and the dev proxy.

Developers build and test on their own computer long before anything goes live. Knowing what localhost and ports are explains those odd addresses like `localhost:5174`, and the most common error you'll meet when starting a server.

## The basic idea

`localhost` is a name that always means "this computer". It points to the address `127.0.0.1`, so a request to localhost never leaves your machine.

A **port** is a numbered door on a computer, from 0 to 65535. Each running program listens at its own door, so several can run at once without mixing up their messages. A full address like `http://localhost:5174` means "this computer, door 5174". Some doors have standard uses: 80 for normal web traffic (HTTP) and 443 for secure web traffic (HTTPS). That's why you never type a port for ordinary websites; the browser assumes one.

A **dev server** runs your app locally and reloads it the moment you change the code, so you see your edit in about a second.

## How it works

Family Table runs two programs while you develop. The backend listens on port 8001, and the React dev server (Vite) on port 5174. You open `http://localhost:5174` in your browser. In `vite.config.js`, the line `server: { port: 5174, proxy: { '/api': 'http://localhost:8001' } }` sets up a **proxy**: any request the frontend makes to `/api` is passed along to the backend's door. The ports were picked so Family Table can run alongside LocalLink, which uses 5173 and 8000. On the live site there's only one door, because the built frontend and the API are served by the same backend, so no proxy is needed.

Example: Only one program can hold a door at a time. This Python script grabs port 8001 the way a backend does, then tries to grab it a second time:

```python
import socket

backend = socket.socket()
backend.bind(("127.0.0.1", 8001))
backend.listen()

second = socket.socket()
try:
    second.bind(("127.0.0.1", 8001))
except OSError as e:
    print("Port 8001:", e.strerror)

second.bind(("127.0.0.1", 8002))
print("Port 8002 is free")
```

It prints `Port 8001: Address already in use`, then `Port 8002 is free`. That first message is exactly what you see when you start the backend twice or forget an old one is still running in another terminal.

## Watch out for

`localhost` on your laptop is not reachable by anyone else. Sending a friend `http://localhost:5174` won't work: on their computer, localhost means their computer, where your app isn't running. To share it, you deploy it to a real server.

## Questions

Type: short
Q: What does `localhost` mean?
A: This computer
Also: your own computer ; 127.0.0.1
Choices: The nearest server ; The company's main website ; The Wi-Fi router
Why: Localhost always points back to the machine you're using.

Type: short
Q: What is a port?
A: A numbered door that one program listens on
Also: a numbered door ; a network door
Choices: A cable for the screen ; A type of database ; A folder for code
Why: Different ports let several programs run on one computer at once.

Type: short
Q: On which port does Family Table's backend listen during development?
A: 8001
Choices: 5174 ; 443 ; 8000
Why: The backend uses 8001; the Vite dev server uses 5174.

Type: short
Q: Which port does secure web traffic (HTTPS) use by default?
A: 443
Choices: 80 ; 8001 ; 5174
Why: Port 80 is plain HTTP; 443 is HTTPS.

Type: short
Q: What does the proxy in `vite.config.js` do?
A: Forwards requests for /api to the backend on port 8001
Also: forwards /api to the backend
Choices: Hides the app from search engines ; Encrypts the database ; Speeds up the user's internet
Why: The frontend calls `/api`, and the dev server passes those calls to the backend's door.

Type: short
Q: You see "Address already in use" when starting your server. What is the likely cause?
A: Another program is already using that port
Also: the server is already running ; port taken
Choices: The internet is down ; The database is full ; Git has not been installed
Why: Only one program can listen on a port at a time, often an old copy of your own server.

Type: short
Q: Why can't a friend open your `http://localhost:5174` link?
A: On their computer, localhost means their own machine
Also: localhost points to their computer
Choices: The port number is too high ; Links expire after an hour ; Browsers block all ports
Why: Localhost is never your machine from someone else's point of view.
