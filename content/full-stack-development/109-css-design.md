---
id: css-design
title: Custom properties, colour, type and dark mode
unit: pages
visuals: cmap:Custom property ; var() ; Contrast ; Dark mode | links
builds_on: css-responsive
sources: Using CSS custom properties, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties ;; light-dark(), MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark ;; Understanding contrast minimum, W3C => https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
---

## Why it matters

In this lesson: custom properties, readable colour, type settings and dark mode.

A page where every blue is slightly different looks unfinished, and changing the brand colour means hunting through hundreds of lines. If you name each colour once, you change it in one place, and a dark theme becomes a small job.

## The basic idea

A **custom property**, often called a CSS variable, is a value you name yourself. It starts with two dashes, and you read it with `var()`. Define your colours in one place, use the names everywhere else, and change the theme by changing the values.

## How it works

Here is a small design system for a tour company:

```css
:root {
  color-scheme: light dark;
  --bg: light-dark(#ffffff, #10191a);
  --ink: light-dark(#1b2526, #e8f0f0);
  --brand: light-dark(#1f5f63, #7fc6ca);
}
body { background: var(--bg); color: var(--ink); font: 1rem/1.5 system-ui, sans-serif; }
h1 { color: var(--brand); font-size: 2rem; line-height: 1.2; }
button { background: var(--brand); color: var(--bg); }
```

`:root` means the top of the page, so every element can use these names. `color-scheme: light dark` says the page supports both, and `light-dark()` picks the first colour in light mode and the second in dark. An older method, still common, redefines the variables inside `@media (prefers-color-scheme: dark)`.

The same trick works for spacing. Name two or three gaps, such as `--space: 1rem`, and reuse them, so that cards and sections line up without guesswork.

For type, pick a few sizes and stick to them. A line height near 1.5 suits body text, headings need less, and lines of roughly 45 to 75 characters are comfortable to read.

Colour must be readable. The accessibility guidelines ask for a contrast ratio of at least 4.5 to 1 for normal text, and 3 to 1 for large text. Developer tools report the ratio when you inspect a colour.

Example: Harbour Lane switches its brand from teal to plum. Because headings, links and buttons all say `var(--brand)`, she edits one line and the whole site follows.

## Watch out for

Never let colour carry a message alone. A red border on a bad email field means nothing to someone who cannot see the difference, so add words too.

Check both themes. A pale brand colour that reads well on black can disappear on white.

## Questions

Type: short
Q: How do you use the custom property --brand?
A: var(--brand)
Choices: $brand ; --brand() ; get(brand)
Why: var() looks up the value that was given to the name.

Type: short
Q: Where are page-wide custom properties usually defined?
A: :root
Choices: The footer ; Each element separately ; The title element
Why: Values set on :root are inherited by everything on the page.

Type: short
Q: In light-dark(#ffffff, #10191a), which colour shows in dark mode?
A: #10191a
Choices: #ffffff ; A mix of both ; Neither until a button is pressed
Why: The first value is for the light scheme and the second is for the dark one.

Type: short
Q: Which media query detects that a visitor asked for a dark theme?
A: prefers-color-scheme: dark
Choices: display-mode: dark ; color: black ; theme: night
Why: It reads the preference set in the visitor's browser or operating system.

Type: short
Q: What is the minimum contrast ratio usually required for normal body text?
A: 4.5 to 1
Choices: 2 to 1 ; 1.5 to 1 ; 10 to 1
Why: This is the level AA figure in the accessibility guidelines, with 3 to 1 allowed for large text.

Type: short
Q: Why define colours as custom properties?
A: One change updates every place that uses them
Choices: They load images faster ; They stop visitors copying colours ; They replace HTML
Why: The value lives in one spot and the rest of the stylesheet refers to it by name.

Type: short
Q: A full tour is marked only by turning its card grey. What is better?
A: Add the words Sold out
Choices: Use a darker grey ; Make the card flash ; Remove the price
Why: Information shown by colour alone is missed by some visitors.
