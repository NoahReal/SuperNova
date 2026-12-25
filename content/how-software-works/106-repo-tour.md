---
id: repo-tour
title: Files, folders and a repository
unit: picture
visuals: cmap:Repository ; Folders ; README ; Source code ; Config files | links
builds_on: api
sources: Repository (version control), Wikipedia => https://en.wikipedia.org/wiki/Repository_(version_control) ;; README, Wikipedia => https://en.wikipedia.org/wiki/README ;; Markdown, Wikipedia => https://en.wikipedia.org/wiki/Markdown
---

## Why it matters

In this lesson: repositories, the README, source code versus configuration, hidden files and where a program starts.

Opening someone else's code for the first time is intimidating: hundreds of files and no idea where to look. Most projects follow the same pattern, so once you know it you can find your way around almost any repo in minutes.

## The basic idea

A **repository**, or repo, is a project folder whose full history is tracked by Git. Inside, the files fall into a few groups. **Source code** is what people wrote by hand: the `.py`, `.js` and `.jsx` files. **Configuration** tells tools how to build, test and host the app. **Generated output**, like a `dist` folder or downloaded packages in `node_modules`, is made by tools and can be rebuilt any time, so you rarely need to read it.

At the top there is almost always a **README**, a file explaining what the project is and how to run it. READMEs are usually written in **Markdown** (`.md`), plain text with simple marks like `#` for headings, which John Gruber created in 2004 and which GitHub displays nicely.

Files whose names start with a dot, such as `.gitignore`, are hidden by default. They configure tools; `.gitignore` lists files Git should never save.

## How it works

Family Table's repo has `README.md` (what it is and how to run it), `BLUEPRINT.md` (design notes), `DEPLOY.md` (how it goes live), `frontend/` (React), `backend/` (Python), `scripts/` (one-off data tools) and `docs/` (screenshots), plus `Dockerfile`, `railway.json` and `.github/workflows/ci.yml` for building, hosting and testing. Four files are worth knowing first: `frontend/src/App.jsx` (which page to show), `backend/app/main.py` (where the server starts), `backend/app/models.py` (the database tables) and `backend/tests/` (the automatic tests).

Example: A good habit in any new repo is to find the README and the entry points first. This Python script, run from the top of a repo, lists every `README.md`, `main.py` and `main.jsx` while skipping generated folders.

```python
from pathlib import Path

repo = Path(".")
starts = {"README.md", "main.py", "main.jsx"}
for path in sorted(repo.rglob("*")):
    if "node_modules" in path.parts or ".git" in path.parts:
        continue
    if path.name in starts:
        print(path)
```

In a Family Table-style layout it prints three lines: `README.md`, `backend/app/main.py` and `frontend/src/main.jsx`. That is your reading order: what the project is, where the server starts, where the pages start. A typical `node_modules` folder holds thousands of files, which is why the script skips it.

## Watch out for

Don't start reading at the top of the file list and work down. You'll drown in configuration. Read the README, find the entry point, then follow what it imports. And never edit files in `node_modules` or `dist`: they are rebuilt from scratch, so your changes vanish.

## Questions

Type: short
Q: What is a repository?
A: A project folder whose history is tracked by Git
Also: a project folder tracked by Git ; a repo
Choices: A single backup file ; A type of database server ; A web browser plug-in
Why: The repo holds every file of the project plus the record of every saved change.

Type: short
Q: Which file should you read first in an unfamiliar repo?
A: The README
Also: README.md ; README
Choices: .gitignore ; package-lock.json ; The Dockerfile
Why: The README says what the project is and how to run it.

Type: short
Q: What does a `.md` file contain?
A: Markdown: plain text with simple formatting
Also: Markdown ; formatted plain text
Choices: Machine code ; A database ; A compressed image
Why: Markdown uses marks like `#` for headings, and GitHub shows it formatted.

Type: short
Q: What does `.gitignore` do?
A: Lists files Git should never save
Also: tells Git what to ignore
Choices: Deletes old commits ; Hides the README ; Speeds up the server
Why: It keeps things like secrets and generated folders out of the repo.

Type: short
Q: Which of these is generated output rather than source code?
A: The node_modules folder
Also: node_modules ; dist
Choices: App.jsx ; main.py ; models.py
Why: Tools download or build it, so it can always be recreated.

Type: short
Q: In Family Table, which file is where the server starts?
A: backend/app/main.py
Also: main.py
Choices: frontend/src/App.jsx ; backend/app/models.py ; DEPLOY.md
Why: `main.py` creates the backend app and plugs in its routers.

Type: order
Q: Put a good reading order for a new repo.
Items: Read the README ; Find the entry point, such as main.py ; Follow the files it imports ; Look at the tests
Why: Start with the overview, then follow the code from where it begins.
