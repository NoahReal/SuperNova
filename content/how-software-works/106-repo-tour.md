---
id: repo-tour
title: Files, folders and a repository
unit: picture
visuals: cmap:Repository ; Folders ; README ; Source code ; Config files | links
builds_on: api
---

## Why it matters

Opening someone's code for the first time is intimidating. Knowing the usual layout lets you find your way around any project in minutes.

## The basic idea

A repository (repo) is a project folder whose full history is tracked by Git. Most repos follow a pattern: a README explaining the project, folders for each part of the app, configuration files at the top, and tests. Source code is the human-written code; everything else is configuration, data or generated output.

## In your app

Your Family Table repo is laid out like this: `README.md` (what it is and how to run it), `BLUEPRINT.md` (design notes), `DEPLOY.md` (how it goes live), `frontend/` (React), `backend/` (Python), `scripts/` (one-off data tools), `docs/` (screenshots), plus `Dockerfile`, `railway.json` and `.github/workflows/ci.yml` for building, hosting and testing.

```text
frontend/src/App.jsx       which page to show
backend/app/main.py        the server starts here
backend/app/models.py      database tables
backend/tests/             automatic tests
```

## Going deeper

Files that start with a dot, like `.gitignore`, are hidden by default; they configure tools. `.md` files are Markdown, plain text with simple formatting that GitHub displays nicely.

## In context

Start any unfamiliar repo with the README, then find where the program starts (`main.py`, `main.jsx`).
## Questions

Type: recall
Q: What is a repository?
A: A project folder whose history is tracked by Git
Also: a project tracked by git ; project folder with history
Choices: A database ; A web server
Why: A repo holds the code and every saved version of it.

Type: short
Q: Which file should you read first in an unfamiliar repo?
A: The README
Also: README.md ; README
Choices: package-lock.json ; .gitignore
Why: The README explains what the project is and how to run it.

Type: short
Q: Which file is where Family Table's backend server starts?
A: backend/app/main.py
Also: main.py
Choices: frontend/index.html ; README.md
Why: `main.py` creates the FastAPI app and plugs in the routers.

Type: explain
Q: Explain to a friend, in two to four sentences: files, folders and a repository. Use Family Table as your example.
Model: A repository (repo) is a project folder whose full history is tracked by Git. Most repos follow a pattern: a README explaining the project, folders for each part of the app, configuration files at the top, and tests. Source code is the human-written code; everything else is configuration, data or generated output.
