---
title: A gallery with a featured tour
lang: html
goal: Make `.tours` a grid with three equal columns and a 12px gap, then make the `.featured` card span two columns.
---

## Start
```
<style>
  body { font-family: system-ui; }
  .card { background: #e3efef; padding: 16px; }
</style>

<div class="tours">
  <div class="card featured">Waterfront, guest favourite</div>
  <div class="card">Old Town</div>
  <div class="card">Ghost Stories</div>
  <div class="card">Gardens</div>
</div>
```

## Solution
```
<style>
  body { font-family: system-ui; }
  .card { background: #e3efef; padding: 16px; }
  .tours { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .featured { grid-column: span 2; }
</style>

<div class="tours">
  <div class="card featured">Waterfront, guest favourite</div>
  <div class="card">Old Town</div>
  <div class="card">Ghost Stories</div>
  <div class="card">Gardens</div>
</div>
```

## Checks
- `.tours` is a grid with three equal columns => (() => { const w = css('.tours', 'grid-template-columns').split(' ').map(parseFloat); return css('.tours', 'display') === 'grid' && w.length === 3 && Math.max(...w) - Math.min(...w) < 1; })()
- The gap is 12px both ways => css('.tours', 'column-gap') === '12px' && css('.tours', 'row-gap') === '12px'
- The featured card is as wide as two columns and the gap between them => (() => { const [f, a] = $$('.card'); const w = parseFloat(css('.tours', 'grid-template-columns')); return Math.abs(f.getBoundingClientRect().width - (2 * w + 12)) < 1.5 && f.getBoundingClientRect().top === a.getBoundingClientRect().top; })()
- A new card added later lines up under a column => (() => { const d = document.createElement('div'); d.className = 'card'; d.textContent = 'Night'; $('.tours').append(d); const w = parseFloat(css('.tours', 'grid-template-columns')); const r = css('.tours', 'display') === 'grid' && Math.abs(d.getBoundingClientRect().width - w) < 1.5; d.remove(); return r; })()

## Hint
On the parent use `display: grid`, `grid-template-columns: repeat(3, 1fr)` and `gap`. On the featured card use `grid-column: span 2`.
