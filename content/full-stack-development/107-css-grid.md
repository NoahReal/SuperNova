---
id: css-grid
title: Grid
unit: pages
visuals: cmap:Columns ; fr unit ; gap ; grid-template-areas | links
builds_on: css-flex
sources: Common grid layouts, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts ;; grid-template-columns, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns ;; minmax(), MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/minmax
---

## Why it matters

In this lesson: grid columns, the fr unit, spanning, auto-fit and named areas.

Photo galleries, price tables and whole page layouts need rows and columns that line up with each other. **CSS grid** lets you draw that structure once on the parent, and the children fall into it.

## The basic idea

Flexbox arranges things along one line. Grid works in **two directions** at once. You describe the columns, and often the rows, and each child takes the next free cell unless you say otherwise.

## How it works

Here is a wall of tour cards:

```css
.tours {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.tours .featured { grid-column: span 2; }
```

`1fr` means one share of the free space, so `repeat(3, 1fr)` makes three equal columns. You can mix units: `200px 1fr` gives a fixed sidebar and a main column that takes the rest. `span 2` makes one item cover two columns. Rows are created as they are needed, each as tall as its tallest item, so a fifth card simply starts a new row.

To let the number of columns follow the screen, use this single line:

```css
.tours { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
```

It fits as many columns of at least 220px as it can, then stretches them to fill the row. For a whole page, you can name areas and draw the layout as text:

```css
body { display: grid; grid-template-columns: 200px 1fr; grid-template-areas: "top top" "side content"; }
header { grid-area: top; }
nav { grid-area: side; }
main { grid-area: content; }
```

Example: With `auto-fit`, a 220px minimum and a 16px gap, a 750px container holds three columns, because three need 660 + 32 = 692px and four would need 928px. The spare 58px is shared out, so each column is about 239px wide.

## Watch out for

A `1fr` column refuses to shrink below its widest content, so one long unbroken web address can push the grid off the screen. Writing `minmax(0, 1fr)` allows it to shrink.

Do not use grid placement to reorder things that have a logical order. The keyboard and screen readers still follow the HTML, so a card shown first but written last will confuse people.

Grid and flexbox work together. A common page uses grid for the large layout and flexbox inside each card.

## Questions

Type: short
Q: What does repeat(3, 1fr) create?
A: Three equal columns
Choices: Three rows of 1px ; One column repeated on three pages ; Three columns sized only by their text
Why: Each column gets one equal share of the free space.

Type: short
Q: What is the main difference between grid and flexbox?
A: Grid lays out in rows and columns at once
Choices: Grid only works on images ; Flexbox cannot use gap ; Grid needs JavaScript
Why: Flexbox is built around one line, while grid lines items up in two directions.

Type: short
Q: Which declaration makes one card twice as wide as a column?
A: grid-column: span 2
Choices: width: 2fr ; grid-gap: 2 ; flex: 2
Why: span says how many column tracks the item covers.

Type: short
Q: With grid-template-columns: 200px 1fr in a 900px box with no gap, how wide is the second column?
A: 700px
Choices: 450px ; 900px ; 200px
Why: The fixed column takes 200px first and 1fr receives what is left.

Type: short
Q: A 500px grid uses repeat(auto-fit, minmax(220px, 1fr)) with no gap. How many columns fit?
A: 2
Choices: 1 ; 3 ; 4
Why: Two columns need 440px, but three would need 660px.

Type: short
Q: What does grid-template-areas let you do?
A: Draw a layout using names for its parts
Choices: Measure the screen in metres ; Colour every other cell ; Sort the items by text
Why: Each element is then placed with grid-area and the matching name.

Type: short
Q: Why avoid moving a booking button far from its place in the HTML?
A: Keyboard and screen reader order stays with the HTML
Choices: Grid deletes moved items ; It doubles the file size ; Colours stop working
Why: Visual placement does not change the order people tab or listen through.
