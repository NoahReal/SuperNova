---
id: frontend
title: The frontend: what people see
unit: picture
visuals: cmap:HTML ; CSS ; JavaScript ; React ; Components | links
builds_on: webapp
---

## Why it matters

The frontend is the part users judge you by. Knowing its three building blocks helps you talk to designers and developers and fix things yourself.

## The basic idea

Every web page is made of three languages. HTML is the structure: headings, buttons, lists. CSS is the style: colours, fonts, spacing, dark mode. JavaScript is the behaviour: what happens when you click, type or scroll. Frameworks like React help you build big pages out of small reusable pieces called components.

## In your app

Family Table's frontend uses React. `frontend/index.html` is a nearly empty page with one box called `root`. `frontend/src/main.jsx` tells React to fill that box with the `App` component, and `App.jsx` decides which page to show. Styles live in `styles.css`, with Tailwind for quick layout classes.

```jsx
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

Files ending in `.jsx` are JavaScript with HTML-like tags mixed in, which is how React describes what to draw.

## Going deeper

Before a site goes live, a build tool (Vite, in this app) bundles all these files into a few small, fast files in a folder called `dist`. Browsers load those, not your original source files.

## In context

The same three building blocks power every site you visit; frameworks just organise them differently.
## Questions

Type: short
Q: Which language controls colours, fonts and spacing on a web page?
A: CSS
Choices: HTML ; JavaScript
Why: CSS is the style layer.

Type: recall
Q: What does JavaScript add to a web page?
A: Behaviour: what happens when you click, type or scroll
Also: behaviour ; interactivity
Choices: Colours and fonts ; The page structure
Why: HTML is structure, CSS is style, JavaScript is behaviour.

Type: short
Q: Which framework does Family Table use to build its pages out of components?
A: React
Choices: Django ; Angular
Why: `main.jsx` renders the React `App` component.

Type: explain
Q: Explain to a friend, in two to four sentences: the frontend: what people see. Use Family Table as your example.
Model: Every web page is made of three languages. HTML is the structure: headings, buttons, lists. CSS is the style: colours, fonts, spacing, dark mode. JavaScript is the behaviour: what happens when you click, type or scroll. Frameworks like React help you build big pages out of small reusable pieces called components.
