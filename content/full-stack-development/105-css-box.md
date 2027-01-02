---
id: css-box
title: The box model and spacing
unit: pages
visuals: cmap:Content ; Padding ; Border ; Margin | links
builds_on: css-basics
sources: Introduction to the CSS box model, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction ;; box-sizing, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing
---

## Why it matters

In this lesson: content, padding, border, margin and box-sizing.

Every element on a page is a rectangle, and layout is the art of sizing and spacing those rectangles. When something is a few pixels too wide or two blocks sit oddly far apart, the box model tells you why.

## The basic idea

Each box has four layers, from the inside out. The **content** is the text or picture. **Padding** is the space inside the box around the content, and it takes the background colour. The **border** is the line around the padding. **Margin** is the space outside the border that keeps other boxes away.

## How it works

Here is a card for one tour:

```css
*, *::before, *::after { box-sizing: border-box; }
.card {
  width: 300px;
  padding: 16px;
  border: 2px solid teal;
  margin: 0 auto 24px;
}
```

The first line is used on most modern sites. Without it, `width` measures the content only, and padding and border are added on top. With `border-box`, `width` covers content, padding and border together, so a 300px card is 300px wide.

Shorthand values go clockwise from the top. `margin: 0 auto 24px` means 0 on top, `auto` on the left and right, and 24px on the bottom. `auto` splits the spare room evenly, which centres a block that has a width.

Margins are not counted in `width`, even with `border-box`. To see all four layers of any element, right-click it, choose Inspect and look for the coloured box diagram in the developer tools.

Example: Take the card without `border-box`. The content is 300px, padding adds 16px on each side and the border 2px on each side: 300 + 32 + 4 = 336px. With `border-box`, the outside stays 300px and the content shrinks to 264px.

For spacing that grows with the reader's chosen text size, use `rem`. One `rem` is the font size of the page's root element, usually 16px.

## Watch out for

Vertical margins of neighbouring blocks **collapse**: they overlap instead of adding. A paragraph with a 24px bottom margin above one with a 16px top margin gives a 24px gap, not 40px. This does not happen between the items of a flex or grid container.

Fixed heights are the other trap. Text that wraps onto more lines than you planned will spill out, so let the content set the height.

## Questions

Type: short
Q: Which layer is the space between the content and the border?
A: Padding
Choices: Margin ; Outline ; Gap
Why: Padding is inside the border and shows the element's background.

Type: short
Q: Without border-box, how wide is a box with width 200px, padding 10px and border 5px?
A: 230px
Choices: 200px ; 215px ; 170px
Why: Padding and border are added on both sides, so 200 + 20 + 10 = 230.

Type: short
Q: The same box with box-sizing: border-box is how wide?
A: 200px
Choices: 230px ; 170px ; 215px
Why: border-box makes width include the padding and the border.

Type: short
Q: In margin: 10px 20px 30px, what is the bottom margin?
A: 30px
Choices: 10px ; 20px ; 0
Why: Three values mean top, then left and right together, then bottom.

Type: short
Q: Two stacked paragraphs have margins of 30px and 20px facing each other. How big is the gap?
A: 30px
Choices: 50px ; 20px ; 10px
Why: Vertical margins between blocks collapse to the larger one.

Type: short
Q: What centres a block with a set width?
A: Left and right margins set to auto
Choices: Padding set to auto ; text-align: center on the block itself ; A border on both sides
Why: auto shares the leftover space equally between the two side margins.

Type: short
Q: A card's text spills out of its bottom edge. What is the likely cause?
A: A fixed height
Choices: A border-box setting ; A margin that is too large ; A class selector
Why: A fixed height cannot grow when the text wraps onto more lines.
