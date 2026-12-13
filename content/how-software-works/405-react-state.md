---
id: react-state
title: React components and state
unit: inside
visuals: cmap:Components ; Props ; State ; Effects ; Context | links
builds_on: frontend
---

## Why it matters

Modern interfaces change constantly as you click and type. React's idea of state is what keeps the screen in sync with the data.

## The basic idea

A React component is a function that returns what to draw. Props are inputs passed in from outside; state is data the component remembers and can change (with `useState`). When state changes, React redraws only what changed. Effects (`useEffect`) run code after drawing, such as loading data. Context shares state across many components.

## In your app

`frontend/src/lib/app.jsx` holds the app-wide state in a context: who's signed in (`me`), the theme and large-text setting.

```jsx
const [theme, setTheme] = useState(() => readPref('ft-theme', 'light'))
useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
```

When the user toggles dark mode, `setTheme` updates the state; the effect then applies the new theme to the page and saves it, and every component using the context redraws.

## Going deeper

Thinking in state ("what data decides what's on screen?") is the key mental shift in front-end work, and it applies to Vue, Svelte and mobile frameworks too.

## In context

React was released by Facebook (Meta) in 2013 and is now the most widely used front-end library.
## Questions

Type: recall
Q: What is state in React?
A: Data a component remembers and can change, which redraws the screen when it changes
Also: remembered data ; data that changes
Choices: The CSS file ; The server's database
Why: useState creates state.

Type: short
Q: Which React hook runs code after drawing, such as saving the theme?
A: useEffect
Choices: useState ; useRouter
Why: Effects handle side effects after render.

Type: recall
Q: What does a React context do?
A: Shares state across many components
Also: shares data across the app ; global state
Choices: Connects to the database ; Translates text
Why: app.jsx shares the signed-in user and theme.

Type: explain
Q: Explain to a friend, in two to four sentences: react components and state. Use Family Table as your example.
Model: A React component is a function that returns what to draw. Props are inputs passed in from outside; state is data the component remembers and can change (with `useState`). When state changes, React redraws only what changed. Effects (`useEffect`) run code after drawing, such as loading data. Context shares state across many components.
