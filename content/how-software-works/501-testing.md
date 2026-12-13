---
id: testing
title: Automated testing
unit: quality
visuals: cmap:Unit tests ; Integration tests ; End-to-end tests ; pytest ; Assertions | links
builds_on: roles
---

## Why it matters

Every change risks breaking something that used to work. Automated tests catch it in seconds instead of in front of a client.

## The basic idea

A test is code that runs your code and checks the result with assertions. Unit tests check one small function; integration tests check parts working together, such as a request through the API to the database; end-to-end tests drive the real app in a browser like a user would.

## In your app

Family Table has all three. `backend/tests/test_planner.py` tests the planner; `test_api.py` signs in as each role and walks through the app:

```python
plan = c.post("/api/plans/generate", json={}).json()
assert len(plan["meals"]) == 5
for m in plan["meals"]:
    assert all(i["key"] != "peanut_butter" for i in m["ingredients"])
```

That second check proves Priya's peanut allergy is respected in every generated plan. `frontend/e2e/smoke.mjs` uses Playwright to click through the real site in English and French, on desktop and phone sizes.

## Going deeper

Tests for safety rules, like allergies or permissions, are the most valuable: they turn "we think it's safe" into "we check it's safe on every change".

## In context

Supernova has the same kind of suite in `tests/run_tests.py`.
## Questions

Type: recall
Q: What is an assertion in a test?
A: A check that a result is what you expect
Also: a check ; expected result check
Choices: A comment in the code ; An error message
Why: If an assertion fails, the test fails.

Type: recall
Q: What does Family Table's allergy test check?
A: No peanut ingredient appears in a peanut-allergic household's plan
Also: no peanuts in priya plan ; allergy respected
Choices: That plans load quickly ; That prices are low
Why: Safety rules deserve automatic checks.

Type: short
Q: Which kind of test drives the real app in a browser?
A: End-to-end test
Also: end to end ; e2e ; smoke test
Choices: Unit test ; Lint check
Why: smoke.mjs uses Playwright to click through the site.

Type: explain
Q: Explain to a friend, in two to four sentences: automated testing. Use Family Table as your example.
Model: A test is code that runs your code and checks the result with assertions. Unit tests check one small function; integration tests check parts working together, such as a request through the API to the database; end-to-end tests drive the real app in a browser like a user would.
