---
id: react-components
title: Components and props
unit: react
visuals: cmap:Component ; JSX ; Props ; children ; Composition | links
builds_on: ts-shapes
sources: Your First Component, React => https://react.dev/learn/your-first-component ;; Passing Props to a Component, React => https://react.dev/learn/passing-props-to-a-component ;; Describing the UI, React => https://react.dev/learn/describing-the-ui
---

## Why it matters

In this lesson: components, JSX, props and building a screen from small pieces.

A tour site shows the same card for every walk. With plain DOM code you repeat the steps that build it and hunt through them when the design changes. With **React** you describe the card once and use it as often as you like.

## The basic idea

A **component** is a function that returns what should appear on screen. Its inputs are called **props**. You build a page by putting components inside other components.

## How it works

The markup inside the function is **JSX**, which looks like HTML but lives in JavaScript or TypeScript:

```tsx
type Tour = { title: string; price: number; soldOut?: boolean };
function TourCard({ title, price, soldOut = false }: Tour) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>${price} per guest</p>
      {soldOut && <p>Sold out</p>}
    </article>
  );
}
```

A component's name starts with a capital letter, which is how React tells it apart from an HTML tag. Curly braces let you drop in any JavaScript value. Because JSX is not quite HTML, you write `className` instead of `class`, close every tag, and return one outer element, or an empty pair `<>...</>` to group several.

You pass props like attributes. Text can go in quotation marks, and everything else goes in braces:

```tsx
function App() {
  return (
    <main>
      <TourCard title="Waterfront" price={20} />
      <TourCard title="Ghost Stories" price={30} soldOut />
    </main>
  );
}
```

Whatever you put between a component's opening and closing tags arrives as a prop called `children`. That lets you make a `Panel` that draws a border around any content you give it.

The type `Tour` is the component's contract. Leave out `price`, or pass it as text, and TypeScript complains at the line that uses the card. `soldOut = false` is the value used when nobody passes that prop, and writing `soldOut` on its own, as in the second card, means `true`.

Each component usually lives in its own file, such as `TourCard.tsx`, which you `export` and then `import` where you need it. Start with one big component if you like, and split it when a piece repeats or grows hard to read.

Example: The price changes to show tax. Your site lists 6 tours, all drawn by `TourCard`. You edit one line, `<p>${price} per guest plus tax</p>`, and all 6 cards change together. The first `$` there is ordinary text, and `{price}` is the value.

## Watch out for

Props are read-only. A component must not change what it was given, and given the same props it should return the same thing. To change what is on screen, you use state, which is the next lesson.

Write `onClick={book}`, not `onClick={book()}`. The second calls the function while the card is being drawn.

## Questions

Type: short
Q: What is a React component?
A: A function that returns what should appear on screen
Also: a function that returns JSX ; a function
Choices: A database table for the page ; A CSS file with one class ; A server that sends HTML
Why: You call it by writing it as a tag, and React shows what it returns.

Type: short
Q: How do you pass the number 25 to a price prop?
A: price={25}
Also: {25}
Choices: price="25" ; price=(25) ; price:25
Why: Braces pass a JavaScript value, while quotation marks pass text.

Type: short
Q: What must a component's name start with?
A: A capital letter
Choices: A lowercase letter ; The word use ; An underscore
Why: React treats lowercase tags as HTML elements.

Type: short
Q: Which JSX attribute sets an element's CSS class?
A: className
Choices: class ; cssClass ; styleName
Why: JSX uses the DOM's property name, because class is a reserved word in JavaScript.

Type: short
Q: In <Panel><p>Hello</p></Panel>, which prop holds the paragraph?
A: children
Choices: content ; body ; inner
Why: React passes whatever sits between the tags as children.

Type: short
Q: A button has onClick={book()}. What goes wrong?
A: book runs while drawing, not on the click
Also: book is called during render ; the function runs immediately
Choices: The button disappears from the page ; The click runs book twice ; React renames the function
Why: The brackets call the function at once and hand its result to onClick.

Type: explain
Q: Your site shows the same tour card in three places. Why is one TourCard component better than three copies of the markup?
Model: A change to the design or the wording is made once and appears everywhere. Copies drift apart, and each one is another place to fix the same bug.
Why: One source for one piece of screen keeps the pages consistent.
