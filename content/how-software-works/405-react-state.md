---
id: react-state
title: React components and state
unit: inside
visuals: cmap:Components ; Props ; State ; Effects ; Context | links
builds_on: frontend
sources: React (software), Wikipedia => https://en.wikipedia.org/wiki/React_(software) ;; State: A Component's Memory, React => https://react.dev/learn/state-a-components-memory ;; useState, React => https://react.dev/reference/react/useState
---

## Why it matters

In this lesson: components, props, state, effects and context.

Modern screens change constantly as you click and type: a counter goes up, a list grows, dark mode switches on. React's idea of **state** is what keeps the screen in step with the data, and it's the key idea for working on almost any modern frontend.

## The basic idea

A React component is a function that returns what to draw. It gets two kinds of data. **Props** are inputs handed in from outside, like the name on a `DealCard`. **State** is data the component remembers itself and can change, created with `useState`.

The rule that makes React work: you never edit the screen directly. You change the state, and React calls your component again and redraws only the parts that changed. The screen is always a function of the data.

Two more tools help. **Effects** (`useEffect`) run code after drawing, such as loading data or saving a setting. **Context** shares state with many components at once, so you don't pass it through every layer by hand. Facebook open-sourced React in 2013, and the `useState` and `useEffect` hooks arrived in React 16.8 in February 2019.

## How it works

`frontend/src/lib/app.jsx` holds Family Table's app-wide state in a context: who's signed in (`me`), the theme and the large-text setting. The theme line is `const [theme, setTheme] = useState(() => readPref('ft-theme', 'light'))`, and an effect, `useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])`, applies it. When the user toggles dark mode, `setTheme` updates the state, the effect applies and saves the new theme, and every component using the context redraws.

Example: You can see the state idea without React at all. This plain JavaScript runs in Node:

```js
let items = ["Milk 4 L"]; // the state

function ShoppingList() {
  // the component: data in, screen out
  return `Items: ${items.length} | ${items.join(", ")}`;
}

function setItems(next) {
  // like React's setter: change the state, then redraw
  items = next;
  console.log(ShoppingList());
}

console.log(ShoppingList());
setItems([...items, "Eggs 12"]);
setItems([...items, "Apples 3 lb"]);
```

It prints three lines: `Items: 1`, then `Items: 2`, then `Items: 3`, each with the full list. Nobody edited the heading or the count by hand; they followed from the data. `[...items, "Eggs 12"]` builds a new list rather than changing the old one, which is exactly how React wants you to update state.

## Watch out for

Changing state directly, as in `items.push("Eggs")`, looks like it should work but often doesn't redraw anything: React compares the old and new values, sees the same list object, and assumes nothing changed. Always call the setter with a new value.

## Questions

Type: short
Q: What is state in a React component?
A: Data the component remembers and can change
Also: changing data the component keeps
Choices: The CSS file ; Inputs passed in from outside ; The server's database
Why: State lives inside the component; props come from outside.

Type: short
Q: What are props?
A: Inputs passed into a component from outside
Also: inputs ; properties passed in
Choices: Data the component changes itself ; The page's URL ; A list of packages
Why: A parent hands props down, like the deal shown on a `DealCard`.

Type: short
Q: What happens when you call a state setter such as `setTheme`?
A: React updates the state and redraws what changed
Also: the component redraws
Choices: The page reloads from the server ; The database is updated ; Nothing until you refresh
Why: In React, the screen follows the data automatically.

Type: short
Q: What is `useEffect` for?
A: Running code after drawing, such as loading data or saving a setting
Also: side effects ; code after render
Choices: Styling buttons ; Creating database tables ; Signing users in on the server
Why: Family Table's effect applies the theme to the page after it changes.

Type: short
Q: How does Family Table share the signed-in user with many components?
A: With a context
Also: context ; React context
Choices: With a cookie per component ; By copying it into every file ; With a CSS variable
Why: Context makes state available everywhere without passing it through each layer.

Type: short
Q: In what year did React add hooks like `useState`?
A: 2019
Choices: 2013 ; 2005 ; 2023
Why: Hooks arrived in React 16.8 in February 2019; React itself was released in 2013.

Type: explain
Q: Why might `items.push("Eggs")` fail to update the screen in React when `setItems([...items, "Eggs"])` works?
Model: React decides whether to redraw by comparing the old state to the new one. Pushing changes the same list object, so React sees no new value and may skip the redraw. Building a new list and passing it to the setter tells React something changed.
Why: State updates must produce a new value, not edit the old one in place.
