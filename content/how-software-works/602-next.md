---
id: next
title: Where to go from here
unit: together
visuals: cmap:Practice ; Read code ; Build ; Ship ; Learn in public | links
builds_on: journey
sources: TypeScript, Wikipedia => https://en.wikipedia.org/wiki/TypeScript ;; PostgreSQL, Wikipedia => https://en.wikipedia.org/wiki/PostgreSQL ;; Systems design, Wikipedia => https://en.wikipedia.org/wiki/Systems_design
---

## Why it matters

In this lesson: learning by changing a real project, the small-change loop, good first exercises and what to study next.

Knowing the concepts is step one; the skill comes from building. This lesson turns the course into a practical plan.

## The basic idea

The fastest way to learn software is to change a real project in small steps. Read the code, make one small change, run the tests, ship it. Each small win adds to the mental model this course started.

Every change follows the same loop: create a branch, change the code, run `pytest` and the dev servers, commit with a clear message, push, open a pull request and watch CI go green. After a few rounds it becomes automatic.

## How it works

Good first exercises on Family Table, from easiest to hardest: add a French translation for a new label; add a new question to the 10-question setup; write a new test for a planner rule; add a field to the `Household` table and show it on the profile page; add a new endpoint that returns this week's three best deals.

Example: Start the "three best deals" exercise with the business logic, and a test, before any route or screen:

```python
deals = [
    {"product": "Milk 4 L", "regular": 6.99, "sale": 6.29},
    {"product": "Apples 3 lb", "regular": 6.49, "sale": 4.99},
    {"product": "Eggs 12", "regular": 4.79, "sale": 3.99},
    {"product": "Flour 2 kg", "regular": 5.49, "sale": 4.49},
]

def best_deals(deals, n=3):
    for d in deals:
        d["percent_off"] = round(100 * (d["regular"] - d["sale"]) / d["regular"])
    return sorted(deals, key=lambda d: d["percent_off"], reverse=True)[:n]

for d in best_deals(deals):
    print(f'{d["product"]}: {d["percent_off"]}% off')

assert [d["product"] for d in best_deals(deals)][0] == "Apples 3 lb"
```

It prints `Apples 3 lb: 23% off`, `Flour 2 kg: 18% off` and `Eggs 12: 17% off`. The apples save $1.50 on $6.49: 1.50 ÷ 6.49 = 0.231, so 23%. Once this works, wrapping it in a `GET /api/deals/best` route and a small React list is the easy part, and the test keeps it honest when you change it later.

Useful next topics, in a sensible order: SQL by hand, so you understand what SQLModel writes for you; **TypeScript**, Microsoft's JavaScript with types, released in 2012, which catches many mistakes before the code runs; **PostgreSQL**, the database server most teams move to from SQLite; sign-in providers, so you don't write password storage yourself; payments with a service such as Stripe; and **system design**, how large apps split work across many servers.

Your own projects, Family Table, LocalLink and Supernova, make a stronger portfolio than any certificate: they show you can ship.

## Watch out for

Don't try to learn everything before building anything. Pick one small change, finish it end to end, and only then look up what you needed.

## Questions

Type: short
Q: What is the best way to learn software, according to this lesson?
A: Change a real project in small steps
Also: build ; make small changes to a real project
Choices: Read every tutorial first ; Memorize every command ; Watch videos without coding
Why: Small, finished changes build understanding layer by layer.

Type: order
Q: Put the change loop in order.
Items: Create a branch ; Change the code ; Run the tests ; Commit and push ; Open a pull request and watch CI
Why: Work on a branch, check it, save it, then have it reviewed and tested.

Type: short
Q: In the best-deals example, what percentage off are the apples?
A: 23%
Also: 23 ; about 23 percent
Choices: 10% ; 17% ; 50%
Why: $1.50 saved on $6.49 is 0.231, or 23%.

Type: short
Q: Why write the best-deals function and its test before the route and screen?
A: The logic is the core, and the test keeps it correct as you build around it
Also: test the logic first
Choices: Routes can't be written in Python ; React needs the test to run ; It makes the database smaller
Why: Get the rule right first; the plumbing is easier and safer afterwards.

Type: short
Q: What is TypeScript?
A: JavaScript with types
Also: typed JavaScript
Choices: A database server ; A Python testing library ; A hosting service
Why: Types catch many mistakes before the code ever runs.

Type: short
Q: Which database do teams commonly move to from SQLite as an app grows?
A: PostgreSQL
Also: Postgres
Choices: Excel ; JSON files ; localStorage
Why: PostgreSQL is a database server built for many users writing at once.

Type: explain
Q: Why is "add an endpoint that returns this week's three best deals" a good learning exercise?
Model: It touches several layers in one small task: business logic to rank the deals, a test to check it, a backend route to serve it, and a frontend list to show it. Finishing it end to end exercises the whole loop from this course without being overwhelming.
Why: Small tasks that cross layers build the full mental model.
