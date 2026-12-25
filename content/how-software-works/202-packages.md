---
id: packages
title: Packages and dependencies
unit: tools
visuals: cmap:Libraries ; pip ; npm ; Versions ; Lock files | links
builds_on: cli
sources: npm left-pad incident, Wikipedia => https://en.wikipedia.org/wiki/Npm_left-pad_incident ;; npm, Wikipedia => https://en.wikipedia.org/wiki/Npm ;; pip (package manager), Wikipedia => https://en.wikipedia.org/wiki/Pip_(package_manager)
---

## Why it matters

In this lesson: packages, dependencies, package managers, lock files and the risks of other people's code.

Nobody writes everything from scratch. A modern app is mostly other people's code, glued together with a smaller amount of your own. Managing that borrowed code well is a core skill, and managing it badly can break your app overnight.

## The basic idea

A **package**, or library, is reusable code someone else wrote and shared, like a ready-made window you fit into your house instead of building one. Your project's **dependencies** are the packages it needs to run.

A **package manager** downloads them for you: **pip** for Python and **npm** for JavaScript. A dependency list says what you need, often with a range of versions. A **lock file** records the exact versions that were actually installed, so everyone on the team, and the server, gets exactly the same set.

## How it works

Family Table's backend lists seven Python packages in `backend/requirements.txt`, including `fastapi` (the web framework), `uvicorn` (the server), `sqlmodel` (the database layer), `PyJWT` (sign-in tokens) and `anthropic` (the Claude AI library). The frontend lists its packages in `frontend/package.json`: `react`, `react-router-dom` (pages), `leaflet` (the store map), `recharts` (charts) and more. `package-lock.json` pins every exact version, so `npm ci` installs the identical set on any computer.

The downloaded code itself, in `node_modules` and `.venv`, is never saved in the repo. It's big and can be rebuilt from the lists, which is why `.gitignore` names those folders.

Example: On March 22, 2016, a developer named Azer Koçulu removed his packages from npm after a dispute over a package name. One of them was `left-pad`, about 11 lines of JavaScript that adds characters to the start of a string. Thousands of projects depended on it, many without knowing, through other packages, and builds for tools as big as React and Babel suddenly failed. npm restored the package from a backup about two hours later, then changed its rules: a package more than 24 hours old that other projects depend on can no longer simply be unpublished. Here is what all that fuss was about:

```js
function leftPad(str, len, ch = " ") {
  str = String(str);
  while (str.length < len) str = ch + str;
  return str;
}
console.log(leftPad(42, 5, "0"));
console.log(String(42).padStart(5, "0"));
```

Both lines print `00042`. The second uses `padStart`, which was added to JavaScript itself in 2017, so today you don't need a package for this at all.

## Watch out for

Every package you add is code you're trusting, along with all of its own dependencies. A short list is easier to keep safe. Before adding one, ask whether a few lines of your own, or a built-in feature, would do. Update regularly, because old versions can have known security holes.

## Questions

Type: short
Q: What is a dependency?
A: A package your project needs to run
Also: a package you depend on ; a library you need
Choices: A bug in your code ; A copy of your database ; A setting in the browser
Why: Your app depends on that code, so it must be installed for the app to work.

Type: short
Q: Which package manager installs Python packages?
A: pip
Choices: npm ; git ; vite
Why: pip installs Python packages; npm installs JavaScript ones.

Type: short
Q: What does a lock file such as `package-lock.json` record?
A: The exact versions of every package installed
Also: exact versions ; pinned versions
Choices: The passwords of each user ; Which files Git should ignore ; The order of the pages
Why: Pinning exact versions means every computer installs the identical set.

Type: short
Q: Which file lists Family Table's backend packages?
A: requirements.txt
Also: backend/requirements.txt
Choices: package.json ; .gitignore ; README.md
Why: pip reads `requirements.txt`; npm reads `package.json`.

Type: short
Q: Why is `node_modules` left out of the repo?
A: It is large and can be rebuilt from the package list
Also: it can be reinstalled ; it is generated
Choices: It contains passwords ; Git can't store JavaScript ; It is the same on every project
Why: Saving only the list keeps the repo small, and `npm ci` rebuilds the folder.

Type: short
Q: In 2016, removing which tiny npm package broke builds across the JavaScript world?
A: left-pad
Choices: React ; jQuery ; Babel
Why: About 11 lines of code, but thousands of projects relied on it through other packages.

Type: short
Q: What built-in JavaScript method now does the job of left-pad?
A: padStart
Also: String.prototype.padStart
Choices: toFixed ; slice ; trim
Why: `String(42).padStart(5, "0")` gives `00042` with no package needed.
