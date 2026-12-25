---
id: testing
title: Automated testing
unit: quality
visuals: cmap:Unit tests ; Integration tests ; End-to-end tests ; pytest ; Assertions | links
builds_on: roles
sources: Software testing, Wikipedia => https://en.wikipedia.org/wiki/Software_testing ;; Unit testing, Wikipedia => https://en.wikipedia.org/wiki/Unit_testing ;; Ariane flight V88, Wikipedia => https://en.wikipedia.org/wiki/Ariane_flight_V88
---

## Why it matters

In this lesson: assertions, unit tests, integration tests, end-to-end tests and edge cases.

Every change risks breaking something that used to work. Automated tests catch it in seconds on your own machine, instead of weeks later in front of a client, or in the sky.

## The basic idea

A **test** is code that runs your code and checks the result with **assertions**: statements like "the total should be 15.27" that fail loudly if they're false.

Tests come in three sizes. **Unit tests** check one small function on its own and run in milliseconds. **Integration tests** check parts working together, such as a request travelling through the API to the database and back. **End-to-end tests** drive the real app in a real browser, clicking and typing like a user. You want many unit tests, fewer integration tests and a handful of end-to-end tests.

The most valuable tests guard **edge cases**, the boundaries where bugs hide: an empty list, exactly on budget, a huge number.

## How it works

Family Table has all three kinds. `backend/tests/test_planner.py` tests the planner. `test_api.py` signs in as each role and walks through the app; one check generates a plan and asserts that no meal contains `peanut_butter`, which proves Priya's peanut allergy is respected in every generated plan. `frontend/e2e/smoke.mjs` uses Playwright to click through the real site in English and French, on desktop and phone sizes. Supernova has its own suite in `tests/run_tests.py`.

Here are three unit tests in Python. Run them with `pytest`, or directly with `python3`:

```python
def weekly_total(prices):
    return round(sum(prices), 2)

def under_budget(prices, budget):
    return weekly_total(prices) <= budget

def test_total_adds_prices():
    assert weekly_total([4.99, 6.29, 3.99]) == 15.27

def test_exactly_on_budget_counts_as_under():
    assert under_budget([100.00, 50.00], 150)

def test_over_budget():
    assert not under_budget([100.00, 50.01], 150)

if __name__ == "__main__":
    for t in [test_total_adds_prices, test_exactly_on_budget_counts_as_under, test_over_budget]:
        t()
        print("passed:", t.__name__)
```

All three pass. The second and third pin down the edge: $150.00 is fine, $150.01 is not. If someone later "tidies" `<=` into `<`, the second test fails at once.

Example: On June 4, 1996, the first Ariane 5 rocket broke up about 37 seconds after launch. Its guidance software had been reused from the smaller Ariane 4. Ariane 5 flew faster sideways, so one velocity value grew too big to convert into a 16-bit number, and the conversion crashed the guidance computers. The code had worked for years; nobody had tested it with Ariane 5's numbers.

## Watch out for

Passing tests only prove what they check. A test that never asserts anything, or only tries the easy middle case, gives false comfort. Ask "what input would break this?" and write that test first.

## Questions

Type: short
Q: What is an assertion in a test?
A: A check that fails if a result is not what you expect
Also: a check ; assert
Choices: A comment explaining the code ; A list of users ; A database backup
Why: `assert weekly_total(...) == 15.27` fails loudly if the total is wrong.

Type: short
Q: Which kind of test checks one small function on its own?
A: A unit test
Also: unit test
Choices: An end-to-end test ; An integration test ; A load test
Why: Unit tests are small, fast and focused on one piece.

Type: short
Q: Which kind of test drives the real app in a browser like a user?
A: An end-to-end test
Also: end-to-end ; e2e
Choices: A unit test ; A type check ; A code review
Why: Family Table's Playwright smoke test clicks through the real site.

Type: short
Q: Which safety rule does Family Table's API test prove in every generated plan?
A: The peanut allergy is respected
Also: no peanut butter ; allergies are respected
Choices: Prices are in euros ; Plans have ten meals ; Admins can see every store
Why: It asserts no meal contains `peanut_butter`.

Type: short
Q: What is an edge case?
A: An input at the boundary where bugs tend to hide
Also: a boundary case
Choices: The first line of a file ; A test that always passes ; A feature for admins only
Why: Exactly $150 against a $150 budget is an edge case.

Type: short
Q: What caused the first Ariane 5 to fail in 1996?
A: A number from reused code was too big to convert
Also: an overflow ; untested reused software
Choices: A fuel leak ; A lightning strike ; A typo in the launch date
Why: Ariane 4 software met Ariane 5's larger values and crashed.

Type: explain
Q: Why are tests for safety rules, like allergies or permissions, the most valuable ones an app can have?
Model: A broken safety rule can hurt people or expose data, and it's easy to break by accident while changing something else. A test that checks the rule on every change turns "we think it's safe" into "we check it's safe", and stops the mistake before users see it.
Why: Tests protect the things that matter most from silent regressions.
