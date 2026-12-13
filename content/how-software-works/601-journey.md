---
id: journey
title: One tap, start to finish
unit: together
visuals: cmap:DNS ; HTTPS ; Router ; Planner ; Database ; Response | links
builds_on: a11y
---

## Why it matters

Putting every lesson together in one journey is the best test of understanding, and exactly how senior developers debug.

## The basic idea

Follow one action through the whole system: a shopper taps "Generate my week". Every layer from this course plays a part, and each one is a place where things can go wrong and be checked.

## In your app

1. DNS turns atlanticgroceryproject.food into Railway's address. 2. HTTPS encrypts the connection; the certificate proves it's the real site. 3. React's click handler calls `api('/plans/generate', { method: 'POST' })`, which sends a POST with the session cookie and language header. 4. Railway forwards it to the container, where uvicorn passes it to FastAPI.

5. FastAPI's router reads the JWT from the cookie, checks the signature and role. 6. The planner loads the household profile, this week's deals and verified allergen tags from SQLite, and picks five dinners within budget. 7. The plan is saved in the `MealPlan` and `MealPlanItem` tables. 8. The backend replies 200 with JSON. 9. React stores it in state and draws the week, and the summary is written by Claude or the template.

## Going deeper

When something breaks, you now know where to look: the browser's network tab shows the request and status code, the server logs show the backend side, and the tests show which rule failed.

## In context

Every app you use, from food delivery to banking, runs this same loop millions of times a day.
## Questions

Type: order
Q: Put these steps of "Generate my week" in order.
Items: DNS finds the server ; HTTPS connection is set up ; The frontend sends a POST to /api/plans/generate ; The backend checks the JWT ; The planner reads the database and builds the plan ; React draws the plan
Why: Network first, then the request, security check, logic and display.

Type: short
Q: Where would you look first to see the status code of a failing request?
A: The browser's network tab
Also: network tab ; developer tools
Choices: The README ; The Dockerfile
Why: Developer tools show every request and response.

Type: recall
Q: In this journey, which component checks who is signing in on each request?
A: The backend, by verifying the JWT
Also: the backend ; fastapi checks the token ; jwt check
Choices: The DNS server ; The CSS file
Why: The server verifies the signed token every time.

Type: explain
Q: Explain to a friend, in two to four sentences: one tap, start to finish. Use Family Table as your example.
Model: Follow one action through the whole system: a shopper taps "Generate my week". Every layer from this course plays a part, and each one is a place where things can go wrong and be checked.
