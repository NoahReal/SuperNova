---
id: css-flex
title: Flexbox
unit: pages
visuals: cmap:Flex container ; Main axis ; gap ; flex-wrap | links
builds_on: css-box
sources: Basic concepts of flexbox, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts ;; CSS layout, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout
---

## Why it matters

In this lesson: flex containers, the two axes, alignment, gap and wrapping.

A logo on the left with links on the right, a row of buttons, a message centred in a box: these are everyday jobs, and **flexbox** does them in a few lines. It is the tool for arranging things along one line.

## The basic idea

Put `display: flex` on a parent, and its direct children line up in a row and share the space. The parent is the **flex container** and the children are **flex items**.

The direction they run is the **main axis**. The direction across it is the **cross axis**. Most of flexbox is saying how to place items along one or the other.

## How it works

Here is a top bar and a row of tour cards:

```css
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.cards > .card { flex: 1 1 200px; }
```

`justify-content` places items along the main axis. `space-between` pushes the first and last to the edges. `align-items` places them across it, so `center` lines up a tall logo and short links by their middles.

`justify-content` also takes `center` and `flex-start`, which packs items at the beginning. `gap` puts space between items without margins. `flex-wrap: wrap` lets items move to a new line when they run out of room.

`flex: 1 1 200px` sets three things: an item may grow, may shrink, and starts from 200px wide. `flex-direction: column` turns the main axis downwards, and then `justify-content` works vertically.

Example: The row of cards is 500px wide and holds three cards. Two cards and one gap need 416px, but three would need 632px. So two sit on the first line and grow to 242px each, and the third takes the whole second line.

## Watch out for

The names swap meaning when you change direction. In a column, `justify-content` is vertical and `align-items` is horizontal. Think "main axis" and "cross axis" rather than "across" and "down".

Flexbox only affects direct children, which surprises almost everyone once. To lay out the things inside a card, make the card a flex container too.

A wrapped last line can look uneven, as the single wide card above shows. If you want strict columns, use grid, which is the next lesson.

## Questions

Type: short
Q: Which line turns an element into a flex container?
A: display: flex
Choices: position: flex ; flex: 1 ; float: flex
Why: display sets how an element lays out its children.

Type: short
Q: In a normal row, which property moves items left and right?
A: justify-content
Choices: align-items ; flex-wrap ; text-indent
Why: justify-content works along the main axis, which runs across the page in a row.

Type: short
Q: A tall logo and small links should share a middle line. Which declaration helps?
A: align-items: center
Choices: justify-content: center ; gap: center ; flex-wrap: wrap
Why: align-items places items on the cross axis, which is vertical in a row.

Type: short
Q: What does flex-wrap: wrap allow?
A: Items to move onto a new line
Choices: Text to curve around images ; Items to overlap ; The container to scroll sideways
Why: Without it, items are squeezed into one line.

Type: short
Q: With flex-direction: column, what does justify-content control?
A: Vertical placement
Choices: Horizontal placement ; Text size ; The order of the HTML
Why: justify-content follows the main axis, which now points down.

Type: short
Q: Which property adds space only between items?
A: gap
Choices: padding ; border-spacing ; margin: auto
Why: gap sits between neighbours and never before the first or after the last.

Type: short
Q: You set display: flex on a section, but paragraphs inside a card in it do not move. Why?
A: Only direct children become flex items
Choices: Flexbox cannot hold text ; The card needs an id ; gap must be set first
Why: The paragraphs are grandchildren, so the card itself would need to be a flex container.
