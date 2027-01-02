---
id: deploy-app
title: Putting it online, with CI/CD
unit: ship
visuals: cmap:Deployment ; Environment variable ; CI/CD ; HTTPS ; Rollback | links
builds_on: docker-app
sources: Building and testing Python, GitHub Docs => https://docs.github.com/actions/guides/building-and-testing-python ;; Deploying a Static Site, Vite => https://vite.dev/guide/static-deploy ;; Deployments Concepts, FastAPI => https://fastapi.tiangolo.com/deployment/concepts/
---

## Why it matters

In this lesson: hosting each part, environment variables, automatic checks, releases and rollback.

Until it is online, only you can use your app. And when something breaks on a busy Saturday, you want a fix to be a few calm steps, not a nervous copy of files onto a server.

## The basic idea

A web app is usually three things hosted in their own ways: the **front end** as static files, the **API** as a running program, and the **database**. **CI** checks every change automatically, and **CD** releases what passed.

## How it works

For the front end, `npm run build` writes a `dist` folder, which any static host can serve. The API goes to a service that runs your container or your Python code. For the database, a managed service handles much of the upkeep. Each host gives you HTTPS or helps you set it up, and you point your domain name at it.

Settings that differ between your laptop and the live site, such as the database address, are **environment variables**, typed into the host's settings. Secrets never go in Git.

You know what CI is. Here is a small one for GitHub Actions, saved as `.github/workflows/check.yml`:

```yaml
name: check
on: [push, pull_request]
jobs:
  web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24 }
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npx vitest run
      - run: npm run build
```

`npm ci` installs the exact versions in your lock file. If any step fails, the run turns red. Add a second job for the Python tests. Many hosts can then deploy automatically when `main` changes, after the checks pass.

Example: Liam's fix changes the price rule. He opens a pull request, the discount test fails at 6 guests, and the merge is blocked. He corrects it, the run turns green, the change merges and goes live. A visitor never saw the wrong price.

Many teams also keep a **staging** copy, a second deployment with its own database and test payment keys. You try the release there before guests see it. It costs a little more and catches the problems that only appear on a real server.

## Watch out for

Decide before a release how you will go back. Most hosts can redeploy the previous version. Database changes are harder to undo, so back up first and make changes the old code can live with, such as adding a column before you rely on it.

After releasing, open the live site and make a test booking. Set a spending alert, because usage-priced services can surprise you.

## Questions

Type: short
Q: What does npm run build produce for a Vite front end?
A: Static files in a dist folder
Also: a dist folder ; static files
Choices: A database ; A running Python server ; A domain name
Why: The browser only needs the finished files.

Type: short
Q: Where should the live database password be set?
A: In the host's environment variable or secret settings
Also: environment variables ; the host's secrets
Choices: In the repository ; In the React code ; In the workflow file as plain text
Why: It stays out of the code and can differ between environments.

Type: short
Q: What does npm ci install?
A: The exact versions in the lock file
Choices: The newest version of everything ; Only the testing tools ; Nothing until you confirm
Why: The checks then run against the same packages as everyone else.

Type: short
Q: A test fails in CI on a pull request, and merging is protected. What happens?
A: The change cannot merge until it passes
Also: merging is blocked
Choices: It deploys anyway ; The test is deleted ; The database is reset
Why: Required checks are a gate in front of main.

Type: order
Q: Put a safe release in order.
Items: Open a pull request ; Let the checks run ; Merge to main ; Deploy ; Try the live site
Why: Problems are caught before merging, and the last step confirms the real thing works.

Type: short
Q: A release breaks bookings. What is the quickest safe move?
A: Roll back to the previous version
Also: redeploy the last version ; rollback
Choices: Edit files directly on the server ; Delete the database ; Wait until Monday
Why: Restore service first, then find the cause calmly.

Type: explain
Q: Why add a new database column in one release and start requiring it in a later one?
Model: The old code can keep running beside the new column, so a rollback or a half-finished release does not break. Requiring it at once would make older code fail as soon as the database changed.
Why: Code can be rolled back in a moment, and data changes often cannot.
