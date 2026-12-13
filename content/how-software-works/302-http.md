---
id: http
title: HTTP: requests, methods and status codes
unit: web
visuals: cmap:HTTP ; GET ; POST ; Status codes ; Headers | links
builds_on: api
---

## Why it matters

Every click on the web is an HTTP request. Knowing the methods and status codes lets you read error messages and debug apps.

## The basic idea

HTTP is the language browsers and servers use. Each request has a method saying what you want to do: GET to read, POST to create, PUT or PATCH to update, DELETE to remove. Each response has a status code: 200 means OK, 401 means not signed in, 403 means not allowed, 404 means not found, 500 means the server broke.

## In your app

Family Table's routers use all the methods. In `routers/admin.py`: `GET /deals` lists deals, `POST /deals` creates one, `PUT /deals/{id}` updates it, `DELETE /deals/{id}` removes it. That set of four is called CRUD: create, read, update, delete.

`api.js` turns status codes into plain messages for shoppers. A 401 means the session ended, so the app signs the person out gracefully; a 500 or a network failure shows "We couldn't reach the server just now".

## Going deeper

Requests also carry headers, extra labels such as the language (`X-Lang` in this app) or the type of data being sent (`Content-Type: application/json`).

## In context

You see these codes in everyday life: "404 page not found" is HTTP's most famous error.
## Questions

Type: short
Q: Which HTTP method is used to create something new?
A: POST
Choices: GET ; DELETE
Why: GET reads, POST creates, PUT/PATCH updates, DELETE removes.

Type: short
Q: What does status code 401 mean?
A: Not signed in
Also: unauthorized ; not authenticated
Choices: Page not found ; Server error
Why: 401 is unauthorised; 404 not found; 500 server error.

Type: short
Q: What does CRUD stand for?
A: Create, read, update, delete
Also: create read update delete
Choices: Code, run, upload, deploy ; Client, router, user, database
Why: The four basic data operations.

Type: explain
Q: Explain to a friend, in two to four sentences: hTTP: requests, methods and status codes. Use Family Table as your example.
Model: HTTP is the language browsers and servers use. Each request has a method saying what you want to do: GET to read, POST to create, PUT or PATCH to update, DELETE to remove. Each response has a status code: 200 means OK, 401 means not signed in, 403 means not allowed, 404 means not found, 500 means the server broke.
