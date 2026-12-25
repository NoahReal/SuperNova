---
id: frontend
title: The frontend: what people see
unit: picture
visuals: cmap:HTML ; CSS ; JavaScript ; React ; Components | links
builds_on: webapp
sources: HTML, Wikipedia => https://en.wikipedia.org/wiki/HTML ;; CSS, Wikipedia => https://en.wikipedia.org/wiki/CSS ;; JavaScript, Wikipedia => https://en.wikipedia.org/wiki/JavaScript ;; React (software), Wikipedia => https://en.wikipedia.org/wiki/React_(software)
---

## Why it matters

In this lesson: HTML, CSS, JavaScript, components and the build step.

The frontend is the part people judge an app by. If you know its three building blocks, you can talk to designers and developers in their own words and often fix small problems yourself.

## The basic idea

Every web page is made of three languages, each with one job. **HTML** is the structure: headings, buttons, lists and forms. **CSS** is the style: colours, fonts, spacing and dark mode. **JavaScript** is the behaviour: what happens when you click, type or scroll. Think of a house: HTML is the walls, CSS is the paint, JavaScript is the wiring.

Large pages get messy fast, so most teams use a framework. **React**, which Facebook released as open source in 2013, lets you build a page out of small reusable pieces called **components**. A component is a function that takes some data and returns what to draw. Write a `DealCard` once and use it for every deal in the store.

## How it works

Family Table's frontend uses React. `frontend/index.html` is a nearly empty page with one box called `root`. `frontend/src/main.jsx` tells React to fill that box with the `App` component, and `App.jsx` decides which page to show. Styles live in `styles.css`, with Tailwind for quick layout classes. Files ending in `.jsx` are JavaScript with HTML-like tags mixed in.

Example: Here is the component idea in plain JavaScript, which you can run with Node. One function turns any deal into a line of HTML, and `map` uses it for every deal in the list.

```js
function DealCard(deal) {
  return `<li class="deal">${deal.name}: $${deal.price.toFixed(2)}</li>`;
}
const deals = [{ name: "Apples", price: 3.99 }, { name: "Milk", price: 5.49 }];
console.log(deals.map(DealCard).join("\n"));
```

It prints two list items, `Apples: $3.99` and `Milk: $5.49`. Add a third deal to the list and you get a third line without writing any new HTML. React does the same thing, then puts the result on screen and redraws it when the data changes.

Before the site goes live, a build tool (Vite, in this app) bundles all the source files into a few small, fast files in a folder called `dist`. Browsers load those, not your original files.

## Watch out for

The frontend runs on the user's computer, so the user controls it. They can open the developer tools, read your JavaScript and change what it does. Never hide secrets in frontend code, and never trust it to enforce a rule like a price or a permission: the backend must check again.

## Questions

Type: short
Q: Which language controls colours, fonts and spacing on a web page?
A: CSS
Choices: HTML ; JavaScript ; JSON
Why: CSS is the style layer; HTML is structure and JavaScript is behaviour.

Type: short
Q: Which language gives a page its structure, such as headings, buttons and lists?
A: HTML
Choices: CSS ; Python ; SQL
Why: HTML marks up what each part of the page is.

Type: short
Q: What does JavaScript add to a web page?
A: Behaviour: what happens when you click, type or scroll
Also: behaviour ; interactivity
Choices: Colours and fonts ; The page structure ; The database tables
Why: JavaScript makes the page react to what you do.

Type: short
Q: In React, what is a component?
A: A reusable piece of the page, written as a function that returns what to draw
Also: a reusable piece ; a function that returns UI
Choices: A database table ; A CSS colour setting ; A server address
Why: You write a component once and reuse it wherever that piece is needed.

Type: short
Q: Which framework does Family Table use to build its pages out of components?
A: React
Choices: Django ; Flask ; Laravel
Why: `main.jsx` tells React to fill the `root` box with the `App` component.

Type: short
Q: What does a build tool such as Vite produce before a site goes live?
A: A few small, bundled files ready for browsers
Also: bundled files ; the dist folder
Choices: A new database ; A password for each user ; A copy of the backend
Why: Browsers load the bundled files in `dist`, which are smaller and faster than the source.

Type: short
Q: Why should you never put a secret key in frontend code?
A: Anyone can read the code in their browser
Also: users can see it ; it runs on the user's computer
Choices: Browsers delete secrets automatically ; It makes the page load slower ; CSS can't display it
Why: Frontend code is downloaded to every visitor, so nothing in it is private.
