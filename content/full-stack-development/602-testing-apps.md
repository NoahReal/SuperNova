---
id: testing-apps
title: Testing an app at every level
unit: ship
visuals: cmap:Unit test ; Integration test ; End-to-end test ; Edge case ; Vitest | links
builds_on: git-team
sources: Writing Tests, Vitest => https://vitest.dev/guide/learn/writing-tests ;; Writing tests, Playwright => https://playwright.dev/docs/writing-tests ;; Testing, FastAPI => https://fastapi.tiangolo.com/tutorial/testing/
---

## Why it matters

In this lesson: unit, integration and end-to-end tests, edge cases and what is worth testing.

You change the discount rule and break the total on the booking page without noticing. A test is code that checks your code, so you find out in seconds instead of from an angry guest.

## The basic idea

Test at three sizes. A **unit test** checks one function. An **integration test** checks parts working together, such as an API and its database. An **end-to-end test** drives a real browser through a whole task. Have many of the small fast ones and a few of the big slow ones.

## How it works

Each test sets something up, does one thing and states what should happen. With **Vitest**, installed with `npm install -D vitest` and run with `npx vitest run`:

```js
import { test, expect } from "vitest";
import { total } from "./pricing.js";
test("groups of 6 get 10% off", () => {
  expect(total(6, 20)).toBe(108);
});
test("refuses zero guests", () => {
  expect(() => total(0, 20)).toThrow();
});
```

Python teams often use **pytest**. FastAPI's `TestClient` calls your API without starting a server, so you can check that a full tour returns 409. Use a separate test database, never the real one.

**Playwright** covers the top level. It opens a real browser, finds things the way a person would, by role and label, then clicks and checks:

```js
import { test, expect } from "@playwright/test";
test("a guest can book", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await page.getByLabel("Name").fill("Ava");
  await page.getByRole("button", { name: "Book" }).click();
  await expect(page.getByText("Booking confirmed")).toBeVisible();
});
```

Example: The rule is 10% off for 6 guests or more. Testing only 2 guests and 10 guests passes even if the code says "more than 6". A test with exactly 6 expects $108, gets $120 and catches it. Test the **edges**: 5, 6, zero, an empty list, the last free place.

When you fix a bug, first write a test that fails because of it. It stops that bug from returning.

Run the tests automatically on every pull request, so nobody has to remember. Spend your effort where a mistake costs money or trust, such as prices, capacity and who may see a booking.

## Watch out for

A test that cannot fail proves nothing. Break the code once on purpose and check that the test turns red.

Check what the code does, not how it is written inside. Otherwise every tidy-up breaks the tests. A high coverage number only says lines ran, not that the results were checked.

## Questions

Type: short
Q: Which kind of test drives a real browser through a whole task?
A: An end-to-end test
Also: end-to-end ; e2e
Choices: A unit test ; A type check ; A lint rule
Why: It exercises the page, the server and the database together, as a user would.

Type: short
Q: Which kind should you have the most of?
A: Unit tests
Also: unit
Choices: End-to-end tests ; Manual clicking ; Load tests
Why: They are quick and point straight at the broken function.

Type: short
Q: The rule is a discount for 6 or more. Which guest count is most likely to expose a mistake?
A: 6
Also: exactly 6
Choices: 2 ; 10 ; 50
Why: Off-by-one errors live at the boundary.

Type: short
Q: In Vitest, which function states the result you expect?
A: expect
Choices: test ; import ; describe
Why: expect wraps the real value, and a matcher such as toBe compares it.

Type: short
Q: Which database should integration tests use?
A: A separate test database
Also: a test database
Choices: The live one ; A teammate's personal one ; The production backup as it arrives
Why: Tests create and delete data, which must never touch real customers.

Type: short
Q: You found a bug. What is a good first step before fixing it?
A: Write a test that fails because of it
Also: write a failing test
Choices: Delete the old tests ; Rewrite the whole file ; Turn off the test run
Why: Seeing it fail and then pass proves the fix and guards against its return.

Type: explain
Q: Every test passes, yet guests cannot press Book on their phones. How is that possible?
Model: The tests only check what someone wrote them to check, and unit tests never see the screen. A layout covering the button needs a browser test at phone width or a person trying it.
Why: Passing tests show that the tested cases work, not that everything does.
