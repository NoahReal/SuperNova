---
id: js-tools
title: Modules, npm, Vite and the developer tools
unit: js
visuals: cmap:Module ; npm ; Vite ; Developer tools | links
builds_on: js-fetch
sources: JavaScript modules, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules ;; Getting Started, Vite => https://vite.dev/guide/ ;; Env variables and modes, Vite => https://vite.dev/guide/env-and-mode ;; Chrome DevTools overview, Chrome for Developers => https://developer.chrome.com/docs/devtools/overview
---

## Why it matters

In this lesson: modules, npm packages, a Vite project and the browser's developer tools.

Real projects are too big for one file, and nobody writes every part themselves. These are the tools that let you split your code up, borrow other people's and find out why something broke.

## The basic idea

A **module** is a file that shares some of its contents with `export` and uses others with `import`. A **package** is code someone has published for reuse. **npm** installs packages, and **Vite** runs and builds your project.

## How it works

Install a current long-term support release of Node.js, which includes npm. As of January 2027, versions 24 and 26 both qualify. Then run these one at a time:

```
npm create vite@latest walks
cd walks
npm install
npm run dev
```

The first command asks a few questions; choose Vanilla and JavaScript. The last one starts a local server, usually at `http://localhost:5173`, that updates the page as you save.

Modules look like this. The first file is `money.js`, and the second imports from it:

```js
export function dollars(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
```

```js
import { dollars } from "./money.js";
console.log(dollars(2500));
```

`npm install date-fns` adds a date library, records it in `package.json` and pins exact versions in `package-lock.json`. Commit both files, but not the `node_modules` folder. `npm run build` makes the small, fast files you put online.

Your browser has developer tools built in. Press F12 (Cmd+Option+I on a Mac), or right-click and choose Inspect. **Console** shows errors and logs, **Elements** shows the live page and its styles, **Network** lists every request with its status, and **Sources** lets you pause code at a breakpoint and step through it.

Example: The tour list is blank. Console shows an error at line 12. Network shows `/api/tours` returning 404. The address in your code says `tour` instead of `tours`. Two panels, and you have the cause.

## Watch out for

Every package is someone else's code running in your project. Check the spelling before installing, prefer well-used packages and run `npm audit` to list known problems.

Vite puts any variable starting with `VITE_` into the code sent to browsers. Never give a password or secret key that prefix.

## Questions

Type: short
Q: Which keyword makes a function available to other files?
A: export
Choices: import ; return ; public
Why: Only exported names can be imported elsewhere.

Type: short
Q: Which file records the exact versions that were installed?
A: package-lock.json
Choices: index.html ; node_modules ; money.js
Why: The lock file pins every package so other machines get the same set.

Type: short
Q: What should you leave out of Git?
A: The node_modules folder
Choices: package.json ; package-lock.json ; Your source files
Why: It can be rebuilt from the other two files with an install.

Type: short
Q: Which command starts Vite's local server in a new project?
A: npm run dev
Choices: npm run build ; npm audit ; npm create
Why: dev serves your files and refreshes as you edit, while build makes the files for release.

Type: short
Q: A request is failing. Which developer tools panel shows its status code?
A: Network
Choices: Elements ; Sources ; Memory
Why: Network lists every request along with what came back.

Type: short
Q: Which of these is safe to put in a VITE_ variable?
A: The public address of your API
Choices: A database password ; A payment secret key ; An email service token
Why: VITE_ values end up in code that anyone can read.

Type: short
Q: You want to pause code at one line and inspect the variables. What do you set?
A: A breakpoint
Choices: A media query ; A timeout ; A lock file
Why: The browser stops there and shows what each variable holds.
