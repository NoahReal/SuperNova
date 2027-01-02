---
id: css-responsive
title: Responsive design, units and media queries
unit: pages
visuals: cmap:Viewport ; Media query ; rem ; Mobile first | links
builds_on: css-grid
sources: Using media queries, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using ;; CSS container queries, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries ;; The length type, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length
---

## Why it matters

In this lesson: flexible units, media queries, mobile first and container queries.

The same page will be opened on a small phone, a tablet and a wide monitor. **Responsive design** means one set of HTML and CSS that fits them all, so you never build a second "mobile site".

## The basic idea

Let things be flexible by default, then change the layout only where it starts to look wrong. Start with the narrow phone layout and add rules for wider screens. This is called **mobile first**.

## How it works

The page needs the viewport meta tag from the first lesson, or a phone will pretend to be a wide screen. Then:

```css
.page { max-width: 60rem; margin: 0 auto; padding: 1rem; }
img { max-width: 100%; height: auto; }
h1 { font-size: clamp(1.75rem, 5vw, 3rem); }
.tours { display: grid; gap: 1rem; }
@media (width >= 40rem) {
  .tours { grid-template-columns: 1fr 1fr; }
}
```

`max-width` lets the page shrink but stops lines getting very long on a big monitor. The image rule keeps photos inside their boxes.

Pick units by what should drive the size. `px` is fixed. `rem` follows the reader's root font size. `%` is relative to the parent, and `vw` is one hundredth of the screen width. `clamp` takes a smallest value, a preferred value and a largest one.

There is no list of correct breakpoints. Drag the window wider until the layout looks stretched or empty, and add a query there.

A **media query** applies its rules only when the condition is true. `(width >= 40rem)` is the newer way to write `(min-width: 40rem)`. A **container query** asks about the width of a parent instead, so a card can rearrange itself in a narrow sidebar. You mark the parent with `container-type: inline-size` and then write `@container (width >= 30rem)`.

Example: With a 16px root size, 40rem is 640px. On a 390px phone the query is false, so tours sit in one column. On a 1024px tablet it is true, so they sit in two.

## Watch out for

A single fixed width, such as `width: 800px`, is enough to make a phone scroll sideways. Use `max-width` instead, and test by dragging your browser narrow or using the device view in the developer tools.

Don't block zooming in the viewport tag. Some visitors need to enlarge text to read it.

## Questions

Type: short
Q: What does mobile first mean?
A: Write the narrow layout first, then add rules for wider screens
Choices: Build a separate phone site first ; Only support phones ; Load images before text
Why: The plain rules suit small screens, and min-width queries add to them as space appears.

Type: short
Q: Which unit follows the reader's root font size?
A: rem
Choices: px ; vw ; pt
Why: One rem is the font size of the root element, so it grows when that size grows.

Type: short
Q: Which rule stops a photo spilling out of its column?
A: max-width: 100%
Choices: width: 100vw ; min-width: 100% ; overflow: visible
Why: The image can be smaller than its box but never wider.

Type: short
Q: When does @media (width >= 40rem) apply, with a 16px root size?
A: At 640px wide and up
Choices: Below 640px ; Only at exactly 640px ; At 40px and up
Why: 40 × 16 = 640, and >= means that width or anything larger.

Type: short
Q: A card should change layout based on the space its parent gives it. What do you use?
A: A container query
Choices: A media query ; A fixed width ; A second HTML file
Why: Container queries measure an ancestor, while media queries measure the screen.

Type: short
Q: A phone can scroll your page sideways. What is a likely cause?
A: An element with a large fixed width
Choices: Too many headings ; Using rem units ; A max-width on the page
Why: A fixed width cannot shrink to fit a narrow screen.

Type: short
Q: What does clamp(1.75rem, 5vw, 3rem) do?
A: Scales with the screen but stays between the two limits
Choices: Always uses 5vw ; Picks the largest of the three ; Switches size at one breakpoint only
Why: The middle value is used unless it falls below the minimum or above the maximum.
