---
id: backend
title: The backend: the kitchen
unit: picture
visuals: cmap:Server ; Python ; FastAPI ; Routes ; Business logic | links
builds_on: webapp
---

## Why it matters

The backend is where the real work happens: rules, calculations and decisions. It's also where security lives, because users can't change code that runs on the server.

## The basic idea

If the frontend is the dining room, the backend is the kitchen. It receives orders (requests), follows the recipes (business logic), fetches ingredients from the pantry (the database), and sends back plates (responses). It runs on a server, a computer that is always on and connected to the internet.

## In your app

Family Table's backend is written in Python using a framework called FastAPI. `backend/app/main.py` creates the app and plugs in five groups of routes, called routers: `auth` (signing in), `customer` (plans and lists), `team` (store staff), `admin` (head office) and `assistant` (the chat helper).

The planning logic, which picks recipes from deals while respecting budget and allergies, lives in `backend/app/planner`. That's the business logic: the part that makes this app different from any other.

## Going deeper

Keeping important rules on the backend matters. If the allergy check ran only in the browser, a clever user could switch it off. On the server, nobody but you can change it.

## In context

Popular backend languages include Python, JavaScript (Node.js), Java, Go and C#. They all do the same job.
## Questions

Type: short
Q: Which programming language is Family Table's backend written in?
A: Python
Choices: JavaScript ; Java
Why: The backend uses Python with the FastAPI framework.

Type: recall
Q: Why should important rules, like allergy checks, run on the backend?
A: Users cannot change code that runs on the server
Also: security ; users cannot tamper with it
Choices: The backend is faster to load ; Browsers cannot do maths
Why: Anything in the browser can be changed by the user; the server is under your control.

Type: recall
Q: What is a server?
A: A computer that is always on and connected to the internet, running the backend
Also: a computer that runs the backend
Choices: A type of database ; A web browser
Why: Servers host the backend so it can answer requests at any time.

Type: explain
Q: Explain to a friend, in two to four sentences: the backend: the kitchen. Use Family Table as your example.
Model: If the frontend is the dining room, the backend is the kitchen. It receives orders (requests), follows the recipes (business logic), fetches ingredients from the pantry (the database), and sends back plates (responses). It runs on a server, a computer that is always on and connected to the internet.
