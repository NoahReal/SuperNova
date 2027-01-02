---
id: react-styling
title: Styling a React app
unit: react
visuals: cmap:className ; CSS module ; Tailwind ; Component library ; Conditional class | links
builds_on: react-app
sources: CSS Modules and CSS features, Vite => https://vite.dev/guide/features ;; Installing with Vite, Tailwind CSS => https://tailwindcss.com/docs/installation/using-vite
---

## Why it matters

In this lesson: class names, CSS modules, Tailwind, component libraries and styles that follow state.

Your app now works, and it should look as if one person designed it. That gets harder as it grows, because two files both using `.card` can restyle each other without anyone noticing. Teams solve this in a few standard ways.

## The basic idea

React does not replace CSS. Everything you know about boxes, flexbox and grid still applies. What changes is how you attach styles to components and stop them colliding.

## How it works

The simplest way is a CSS file you `import`, with `className` on elements. Its class names are global. A **CSS module**, a file ending `.module.css`, makes them local to whoever imports it:

```tsx
import styles from "./TourCard.module.css";
export function TourCard({ soldOut }: { soldOut: boolean }) {
  const look = soldOut ? `${styles.card} ${styles.faded}` : styles.card;
  return <article className={look}>Waterfront</article>;
}
```

The build renames `.card` to something unique, so another file's `.card` cannot touch it. Vite supports this with no setup.

**Tailwind** takes another route. You add small ready-made classes directly in the markup:

```tsx
<button className="rounded-lg bg-teal-700 px-4 py-2 text-white hover:bg-teal-800">
  Book
</button>
```

`px-4` is padding left and right, and `hover:` applies on mouse over. To set it up with Vite, install `tailwindcss` and `@tailwindcss/vite`, add the plugin to `vite.config`, and put `@import "tailwindcss";` in your CSS.

A **component library**, such as MUI or shadcn/ui, gives you finished buttons, dialogs and menus. Good ones handle keyboard use and focus, which are hard to get right yourself. MUI is installed as a package, while shadcn/ui copies component code into your project for you to edit.

Example: On a sold out Ghost Stories card, `soldOut` is `true`, so `look` holds both the card class and the faded class. When a guest cancels and a place opens, the prop turns `false` and the faded class is gone. You changed no CSS, only the data.

## Watch out for

Tailwind finds classes by reading your files as plain text. Building a name in pieces, such as `bg-${colour}-700`, produces no style. Write each full class name and choose between them.

Do not rely on colour alone. A faded card should also say "Sold out", and a clickable thing should be a real `button` or link so that a keyboard can reach it. Pick one approach per project and stay with it.

## Questions

Type: short
Q: Which file ending makes Vite treat class names as local?
A: .module.css
Also: module.css
Choices: .local.js ; .scoped.html ; .private.json
Why: A CSS module's class names are rewritten so they cannot collide.

Type: short
Q: How do you use the card class from import styles from "./TourCard.module.css"?
A: className={styles.card}
Also: styles.card
Choices: className="styles.card" ; class="card" ; style="card"
Why: The import is an object that maps your names to the generated ones, so you read it in braces.

Type: short
Q: In Tailwind, what does px-4 add?
A: Padding on the left and right
Also: horizontal padding
Choices: A four pixel border ; Margin above and below ; A font four sizes larger
Why: p stands for padding and x for the horizontal axis.

Type: short
Q: Why does the class name bg-${colour}-700 fail to produce a Tailwind style?
A: Tailwind never sees the full name in your files
Also: the class name is built dynamically
Choices: Tailwind does not support colours ; Template literals are banned in JSX ; Numbers cannot appear in class names
Why: It scans source text for complete class names and does not run your code.

Type: short
Q: What is a common reason to use a component library for a dialog?
A: It handles keyboard and focus behaviour
Also: accessibility
Choices: It removes the need for a server ; It encrypts the form ; It writes your database
Why: Focus trapping and keyboard support take care and testing.

Type: short
Q: A card should look faded when sold out. What should decide the class?
A: The soldOut prop or state
Also: soldOut ; the data
Choices: A timer ; The card's position ; A second copy of the component
Why: The look then follows the data automatically.

Type: explain
Q: Two developers each write a .card class and one page suddenly looks wrong. What happened, and how do CSS modules prevent it?
Model: Plain CSS classes are global, so both rules matched the same elements and one overrode the other. A CSS module renames each file's classes to unique names, so a rule reaches only the components that import it.
Why: Local names let people work without tracking every class in the app.
