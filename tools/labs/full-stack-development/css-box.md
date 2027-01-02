---
title: Size and space two tour cards
lang: html
goal: Style `.card` so each card is exactly 300px wide including its padding and border, with 16px padding, a 2px solid border and a 24px gap below it.
---

## Start
```
<style>
  body { font-family: system-ui; }
  .card { width: 300px; background: #eef5f5; }
  .card h2 { margin: 0; }
</style>

<div class="card"><h2>Waterfront</h2>Two hours, $20</div>
<div class="card"><h2>Old Town</h2>Ninety minutes, $25</div>
```

## Solution
```
<style>
  body { font-family: system-ui; }
  *, *::before, *::after { box-sizing: border-box; }
  .card { width: 300px; background: #eef5f5; padding: 16px; border: 2px solid teal; margin-bottom: 24px; }
  .card h2 { margin: 0; }
</style>

<div class="card"><h2>Waterfront</h2>Two hours, $20</div>
<div class="card"><h2>Old Town</h2>Ninety minutes, $25</div>
```

## Checks
- Each card has 16px of padding on every side => $$('.card').every((c) => ['top', 'right', 'bottom', 'left'].every((s) => css(c, 'padding-' + s) === '16px'))
- Each card has a 2px solid border => $$('.card').every((c) => css(c, 'border-top-width') === '2px' && css(c, 'border-top-style') === 'solid')
- Each card is exactly 300px wide on screen => $$('.card').every((c) => c.getBoundingClientRect().width === 300) && css('.card', 'padding-left') === '16px'
- There are 24px between the two cards => (() => { const [a, b] = $$('.card'); return b.getBoundingClientRect().top - a.getBoundingClientRect().bottom === 24; })()

## Hint
Add `box-sizing: border-box` so that `width` includes padding and border. The gap can be a bottom margin.
