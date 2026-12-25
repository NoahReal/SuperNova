---
id: http
title: HTTP: requests, methods and status codes
unit: web
visuals: cmap:HTTP ; GET ; POST ; Status codes ; Headers | links
builds_on: api
sources: HTTP, Wikipedia => https://en.wikipedia.org/wiki/HTTP ;; List of HTTP status codes, Wikipedia => https://en.wikipedia.org/wiki/List_of_HTTP_status_codes ;; Create, read, update and delete, Wikipedia => https://en.wikipedia.org/wiki/Create,_read,_update_and_delete
---

## Why it matters

In this lesson: HTTP requests and responses, methods, CRUD, status codes and headers.

Every click on the web is an HTTP request. If you know the methods and status codes, error messages stop being mysterious: you can tell at a glance whether the problem is you, your permissions or the server.

## The basic idea

**HTTP** (Hypertext Transfer Protocol) is the language browsers and servers use. Tim Berners-Lee created it at CERN around 1990, alongside the first web pages. Every exchange is one **request** and one **response**.

Each request has a **method** saying what you want: **GET** to read, **POST** to create, **PUT** or **PATCH** to update, **DELETE** to remove. Those four jobs are called **CRUD**: create, read, update, delete.

Each response starts with a **status code**, grouped by first digit. 2xx means success (200 OK, 201 Created). 3xx means "look elsewhere" (a redirect). 4xx means the request was the problem: 401 not signed in, 403 signed in but not allowed, 404 not found. 5xx means the server broke (500).

Requests and responses also carry **headers**, extra labels such as `Content-Type: application/json` for the kind of data being sent.

## How it works

Family Table's routers use all the methods. In `routers/admin.py`, `GET /deals` lists deals, `POST /deals` creates one, `PUT /deals/{id}` updates it and `DELETE /deals/{id}` removes it. The frontend's `api.js` turns status codes into plain messages: a 401 means the session ended, so the app signs the person out gracefully, while a 500 or a network failure shows "We couldn't reach the server just now". The app also sends its own header, `X-Lang`, with the shopper's language.

Example: This Python script runs a tiny server that knows one deal, then sends it two GET requests.

```python
import http.client, json, threading
from http.server import BaseHTTPRequestHandler, HTTPServer

deals = {1: {"product": "Milk 4 L", "price": 6.29}}

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        deal_id = int(self.path.rsplit("/", 1)[-1])
        if deal_id in deals:
            self.send_response(200)
            body = json.dumps(deals[deal_id]).encode()
        else:
            self.send_response(404)
            body = b'{"detail": "Not found"}'
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 8001), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()

for path in ["/api/deals/1", "/api/deals/7"]:
    conn = http.client.HTTPConnection("127.0.0.1", 8001)
    conn.request("GET", path)
    res = conn.getresponse()
    print("GET", path, res.status, res.reason, res.read().decode())
server.shutdown()
```

It prints `200 OK` with the milk deal for `/api/deals/1`, and `404 Not Found` for `/api/deals/7`, because deal 7 doesn't exist.

## Watch out for

401 and 403 are easy to mix up. 401 means "I don't know who you are": sign in again. 403 means "I know who you are, and you're not allowed": signing in again won't help.

## Questions

Type: short
Q: Which HTTP method is used to create something new?
A: POST
Choices: GET ; DELETE ; PATCH
Why: GET reads, POST creates, PUT or PATCH updates, DELETE removes.

Type: short
Q: What does status code 401 mean?
A: Not signed in
Also: unauthorized ; not authenticated
Choices: Page not found ; Server error ; Created successfully
Why: 401 means the server doesn't know who you are yet.

Type: short
Q: What does status code 403 mean?
A: Signed in but not allowed
Also: forbidden ; not allowed
Choices: Not signed in ; Page not found ; Server error
Why: The server knows you, but your account lacks permission.

Type: short
Q: What does CRUD stand for?
A: Create, read, update, delete
Also: create read update delete
Choices: Code, run, upload, deploy ; Client, router, user, database ; Cache, request, update, download
Why: These are the four basic things you can do to data.

Type: short
Q: Which family of status codes means the server itself failed?
A: 5xx
Also: 500s ; 500
Choices: 2xx ; 3xx ; 4xx
Why: 4xx blames the request; 5xx blames the server.

Type: short
Q: In the Python example, why does `/api/deals/7` return 404?
A: There is no deal with ID 7
Also: deal 7 doesn't exist
Choices: The server crashed ; GET is not allowed ; The user is not signed in
Why: The handler only finds deal 1, so anything else is not found.

Type: short
Q: What is the job of the `Content-Type` header?
A: It says what kind of data is being sent
Also: the type of data ; the format of the body
Choices: It encrypts the request ; It chooses the HTTP method ; It sets the user's password
Why: `application/json` tells the other side to read the body as JSON.

Type: explain
Q: Family Table signs a shopper out on a 401 but not on a 403. Why does that make sense?
Model: A 401 means the server no longer recognizes the shopper, usually because the session expired, so signing in again fixes it. A 403 means the server knows exactly who they are but they lack permission, so signing them out wouldn't help; the app should explain they can't do that action.
Why: The two codes describe different problems, so they need different responses.
