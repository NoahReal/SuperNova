---
id: css-basics
title: Selectors, the cascade and specificity
unit: pages
visuals: cmap:Selector ; Cascade ; Specificity ; Inheritance | links
builds_on: html-forms
sources: Specificity, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity ;; Introduction to the CSS cascade, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction
---

## Why it matters

In this lesson: selectors, declarations, the cascade, specificity and inheritance.

CSS is how a plain page gets its colours, type and layout. Almost every "why won't this change?" moment comes down to one idea, which rule wins, and you can learn to work it out instead of guessing.

## The basic idea

A CSS **rule** has two parts: a **selector** that picks elements, and **declarations** that style them. Each declaration is a property and a value, such as `color: navy`. When two rules set the same property on the same element, the **cascade** picks one. The usual tie-breaker is **specificity**, a measure of how precisely the selector points.

## How it works

Put your rules in a `style` element or, better, in a `.css` file linked from the head with `<link rel="stylesheet" href="styles.css">`.

```css
p { color: dimgray; }
.tour { color: navy; border-left: 4px solid teal; }
#featured { color: maroon; }
.tour .price { font-weight: bold; }
```

`p` is a type selector and matches every paragraph. `.tour` matches elements with `class="tour"`, and you can reuse a class as often as you like. `#featured` matches the one element with `id="featured"`. `.tour .price`, with a space, matches a price anywhere inside a tour.

Specificity is counted in three columns: ids, then classes, then type names. Compare the ids first. Only if they tie do you look at classes, and then types. If all three tie, the rule written later wins.

Some properties, such as `color` and `font-family`, are **inherited**: set them on `body` and the text inside picks them up. Borders and spacing are not. This is why one line on `body` can set the typeface for the whole site, while a border stays on the element you gave it to.

Example: A paragraph has `class="tour"` and `id="featured"`. The three rules match it with scores of 0-0-1, 0-1-0 and 1-0-0. The id column decides, so the text is maroon. It still has the teal border, because only `.tour` sets one.

## Watch out for

Adding `!important` forces a rule to win, and the next person then needs another `!important` to beat yours. Find the rule that is winning instead: your browser's developer tools show the losing ones crossed out.

Styling with ids causes the same trouble, because they are so hard to override. Use classes for most styles and keep selectors short.

## Questions

Type: short
Q: Which selector matches every element with class="tour"?
A: .tour
Choices: #tour ; tour ; *tour
Why: A dot means class, while # means id and a bare word means an element type.

Type: short
Q: A p.note rule and a p rule both set color. Which wins on a paragraph with class note?
A: p.note
Choices: p ; Whichever comes first ; Neither applies
Why: p.note has a class in its score, which beats a rule made only of a type name.

Type: short
Q: Two rules with the same specificity set the same property. Which applies?
A: The one written later
Choices: The one written first ; The shorter one ; Both are mixed together
Why: When the scores tie, order in the stylesheet decides.

Type: short
Q: Which is more specific, #booking or .form .field .input?
A: #booking
Choices: .form .field .input ; They are equal ; The longer text wins
Why: The id column is compared first, and no number of classes can make up for it.

Type: short
Q: You set font-family on body. Why does paragraph text change too?
A: font-family is inherited
Choices: p is part of the body selector ; !important is on by default ; Every property spreads to children
Why: Text properties such as font and colour pass down to children, but borders and padding do not.

Type: short
Q: A style is not applying. What should you check first?
A: Which rule is winning, in the developer tools
Choices: Add !important ; Rename the HTML file ; Move the style to an id
Why: The tools show every matching rule and cross out the ones that lost.

Type: short
Q: How do you link a stylesheet?
A: A link element with rel="stylesheet" in the head
Choices: An a element with href in the body ; A script element with src ; An img element with src
Why: The link element tells the browser to fetch the CSS and apply it to the page.
