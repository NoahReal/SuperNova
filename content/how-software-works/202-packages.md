---
id: packages
title: Packages and dependencies
unit: tools
visuals: cmap:Libraries ; pip ; npm ; Versions ; Lock files | links
builds_on: cli
---

## Why it matters

No one writes everything from scratch. Modern apps are mostly other people's code, and managing it is a core skill.

## The basic idea

A package (or library) is reusable code someone else wrote, like a toolkit. Your project's dependencies are the packages it needs. Package managers download them: pip for Python and npm for JavaScript. A dependency list says what you need; a lock file records the exact versions installed, so everyone gets the same thing.

## In your app

Family Table's backend lists seven Python packages in `backend/requirements.txt`, such as `fastapi`, `uvicorn` (the server), `sqlmodel` (the database layer), `PyJWT` (sign-in tokens) and `anthropic` (the Claude AI library).

The frontend lists its packages in `frontend/package.json`: `react`, `react-router-dom` (pages), `leaflet` (the store map), `recharts` (charts) and more. `package-lock.json` pins every exact version, so `npm ci` installs the same set on any computer.

## Going deeper

Packages can have security holes or disappear, so serious teams update them regularly and keep the list short. The downloaded packages themselves (`node_modules`, `.venv`) are never saved in the repo, which is why `.gitignore` lists them.

## In context

This is like building a house with ready-made windows and doors instead of making your own.
## Questions

Type: short
Q: Which package manager installs JavaScript packages?
A: npm
Choices: pip ; git
Why: npm is the Node package manager; pip is for Python.

Type: recall
Q: What is a lock file for?
A: To record the exact versions installed so everyone gets the same set
Also: exact versions ; pins versions
Choices: To lock the app with a password ; To stop anyone editing code
Why: `package-lock.json` pins every exact version.

Type: recall
Q: Why is `node_modules` not saved in the repository?
A: It can be downloaded again from the dependency list, and it is huge
Also: it is downloaded ; too big ; can be reinstalled
Choices: It holds secrets ; GitHub forbids it
Why: The list is saved; the downloaded files are rebuilt with npm install.

Type: explain
Q: Explain to a friend, in two to four sentences: packages and dependencies. Use Family Table as your example.
Model: A package (or library) is reusable code someone else wrote, like a toolkit. Your project's dependencies are the packages it needs. Package managers download them: pip for Python and npm for JavaScript. A dependency list says what you need; a lock file records the exact versions installed, so everyone gets the same thing.
