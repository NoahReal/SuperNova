---
id: backend
title: The backend: the kitchen
unit: picture
visuals: cmap:Server ; Python ; FastAPI ; Routes ; Business logic | links
builds_on: webapp
sources: Frontend and backend, Wikipedia => https://en.wikipedia.org/wiki/Frontend_and_backend ;; Business logic, Wikipedia => https://en.wikipedia.org/wiki/Business_logic ;; FastAPI, Wikipedia => https://en.wikipedia.org/wiki/FastAPI
---

## Why it matters

In this lesson: servers, business logic, routes and why rules belong on the backend.

The backend is where an app applies its rules, does its calculations and makes its decisions. Security has to live here too, because users can read and change code in their browser but can't touch code running on your server.

## The basic idea

If the frontend is the dining room, the backend is the kitchen. It receives orders (requests), follows the recipes (**business logic**), fetches ingredients from the pantry (the database) and sends back plates (responses). It runs on a **server**, a computer that is always on and connected to the internet, waiting for requests.

Each kind of order has its own door, called a **route**: one address for signing in, another for listing deals, another for saving a plan. The backend matches each incoming request to its route and runs the code behind it.

Popular backend languages include Python, JavaScript (with Node.js), Java, Go and C#. They all do the same job; teams pick the one they know best.

## How it works

Family Table's backend is written in Python using a framework called FastAPI. `backend/app/main.py` creates the app and plugs in five groups of routes, called routers: `auth` (signing in), `customer` (plans and lists), `team` (store staff), `admin` (head office) and `assistant` (the chat helper). The planning logic, which picks recipes from deals while respecting budget and allergies, lives in `backend/app/planner`. That's the business logic: the part that makes this app different from any other.

Example: Here is a tiny piece of business logic in Python. It keeps only the recipes that are safe for the household's allergies and fit the budget for one meal.

```python
recipes = [
    {"name": "Chicken stir-fry", "cost": 18.50, "allergens": {"peanut"}},
    {"name": "Lentil soup", "cost": 9.75, "allergens": set()},
    {"name": "Salmon and rice", "cost": 24.00, "allergens": {"fish"}},
]

def safe_recipes(recipes, allergies, budget):
    return [r["name"] for r in recipes
            if not (r["allergens"] & allergies) and r["cost"] <= budget]

print(safe_recipes(recipes, {"peanut"}, 20))
```

It prints `['Lentil soup']`. The stir-fry is out because it contains peanut, and the salmon is out because $24.00 is over the $20 limit. A route would call this function and send the answer back to the browser.

## Watch out for

Don't rely on the frontend to enforce a rule. It's tempting to hide a peanut recipe with JavaScript and call it done, but a user can switch that code off. The frontend may check things for speed and convenience; the backend must check them again for safety.

## Questions

Type: short
Q: Which programming language is Family Table's backend written in?
A: Python
Choices: JavaScript ; Java ; Go
Why: The backend uses Python with the FastAPI framework.

Type: short
Q: What is a server?
A: A computer that is always on and connected to the internet, running the backend
Also: a computer that runs the backend
Choices: A type of database ; A web browser ; A CSS file
Why: Servers host the backend so it can answer requests at any time.

Type: short
Q: In the kitchen comparison, what plays the part of the recipes?
A: Business logic
Also: the business logic ; the rules
Choices: The database ; The browser ; The response
Why: Business logic is the set of rules the backend follows to turn a request into an answer.

Type: short
Q: What is a route on a backend?
A: An address that runs a particular piece of code when a request arrives
Also: an endpoint ; an address
Choices: A cable between two servers ; A table in the database ; A colour theme
Why: Each route, like the sign-in address, has its own handler code.

Type: short
Q: Why should important rules, like allergy checks, run on the backend?
A: Users cannot change code that runs on the server
Also: security ; users cannot tamper with it
Choices: The backend is faster to load ; Browsers cannot do maths ; It saves on design work
Why: Anything in the browser can be changed by the user; the server is under your control.

Type: short
Q: In the Python example, why is "Salmon and rice" left out?
A: It costs more than the $20 budget
Also: over budget ; too expensive
Choices: It contains peanut ; It is listed first ; It has no allergens
Why: $24.00 is more than the $20 limit, so the cost check fails.

Type: short
Q: Which folder holds Family Table's meal-planning logic?
A: backend/app/planner
Also: planner ; the planner folder
Choices: frontend/src ; backend/tests ; docs
Why: The planner is the business logic that picks recipes from deals.
