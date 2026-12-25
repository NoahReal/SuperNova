---
id: journey
title: One tap, start to finish
unit: together
visuals: cmap:DNS ; HTTPS ; Router ; Planner ; Database ; Response | links
builds_on: a11y
sources: URL, Wikipedia => https://en.wikipedia.org/wiki/URL ;; Domain Name System, Wikipedia => https://en.wikipedia.org/wiki/Domain_Name_System ;; HTTPS, Wikipedia => https://en.wikipedia.org/wiki/HTTPS ;; Client-server model, Wikipedia => https://en.wikipedia.org/wiki/Client%E2%80%93server_model
---

## Why it matters

In this lesson: following one tap through DNS, HTTPS, the frontend, the server, sign-in, the database and back, and using that map to debug.

Following one action through the whole system is the best test of whether the pieces of this course fit together in your head. It's also how experienced developers debug: walk the path until you find the layer that broke.

## The basic idea

Every tap in a web app is a round trip. The request leaves the browser, finds the server, proves who sent it, gets worked on, touches the database and comes back to be drawn. Each layer does one job on that trip, and each is a place where something can fail.

The address itself already tells you several layers. This Python splits a request address into its parts:

```python
from urllib.parse import urlsplit

url = urlsplit("https://atlanticgroceryproject.food/api/plans/generate?week=2026-12-28")
print("Scheme:", url.scheme)    # HTTPS: encrypt with TLS, port 443
print("Host:  ", url.hostname)  # DNS turns this into an IP address
print("Path:  ", url.path)      # FastAPI's router picks the handler
print("Query: ", url.query)     # extra details for the handler
```

It prints `https`, `atlanticgroceryproject.food`, `/api/plans/generate` and `week=2026-12-28`.

## How it works

Example: Priya taps "Generate my week" in Family Table. (1) DNS turns `atlanticgroceryproject.food` into Railway's address. (2) HTTPS encrypts the connection, and the certificate proves it's the real site. (3) React's click handler calls `api('/plans/generate', { method: 'POST' })`, which sends a POST with the `ft_session` cookie and the `X-Lang` language header. (4) Railway forwards it to the container, where uvicorn hands it to FastAPI. (5) The router reads the JWT from the cookie and checks its signature, its 12-hour expiry and Priya's role. (6) The planner loads her household profile, this week's deals and the human-verified allergen tags from SQLite, and picks five dinners within budget. (7) The plan is saved in the `MealPlan` and `MealPlanItem` tables. (8) The backend replies 200 with JSON. (9) React puts the plan in state and draws the week, with a summary written by Claude or, without an AI key, by the template.

Nine steps, at least six technologies, usually in well under a second.

The map tells you where to look when it breaks. A browser error about the site not being found is DNS (step 1). A certificate warning is HTTPS (step 2). In the browser's network tab, a 401 points to the session (step 5), a 403 to roles, a 500 to the backend's code or database (steps 6 and 7), and the server logs say which line failed. If the request returns 200 but the screen looks wrong, the problem is back in React (step 9).

## Watch out for

Don't guess and start changing code. Find the first step where the request went wrong, using the status code, the network tab and the logs, and fix that layer.

## Questions

Type: short
Q: What is the first thing that happens when the browser needs to reach `atlanticgroceryproject.food`?
A: DNS turns the name into an IP address
Also: a DNS lookup
Choices: The planner runs ; The JWT is checked ; React draws the plan
Why: The browser can't connect until it knows the server's address.

Type: short
Q: Which part of the address does FastAPI's router use to pick the handler?
A: The path
Also: /api/plans/generate
Choices: The scheme ; The host ; The port
Why: The path, `/api/plans/generate`, maps to the code that builds plans.

Type: short
Q: At which step is Priya's role checked?
A: When the router reads and verifies the JWT from her cookie
Also: step 5 ; the session check
Choices: During the DNS lookup ; When React draws the plan ; When the certificate is checked
Why: The backend verifies the token's signature, expiry and role before doing any work.

Type: short
Q: Where does the plan get saved?
A: In the MealPlan and MealPlanItem tables
Also: in the database ; SQLite
Choices: In the browser's cookie ; In the JWT ; In the DNS record
Why: Saved plans live in the database so they're there next time.

Type: short
Q: The network tab shows a 500 for the generate request. Where should you look?
A: The backend's code or database, using the server logs
Also: the server logs ; the backend
Choices: The DNS settings ; The certificate ; The React state
Why: 5xx codes mean the server failed while handling the request.

Type: order
Q: Put these steps of "Generate my week" in order.
Items: DNS finds Railway's address ; HTTPS secures the connection ; The frontend sends a POST with the session cookie ; The backend checks the JWT ; The planner reads SQLite and builds the plan ; React draws the week
Why: Find the server, secure the line, send the request, check identity, do the work, show the result.

Type: explain
Q: The request returns 200 with a correct plan, but the week shows up blank. Which layer is most likely at fault, and why?
Model: The frontend, probably React's state or drawing code. A 200 with correct JSON shows that DNS, HTTPS, sign-in, the planner and the database all did their jobs, so the problem is after the response arrives, in how the app stores or displays it.
Why: The status code and response body tell you which half of the trip worked.
