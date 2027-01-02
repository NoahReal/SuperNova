---
title: Line up a header and some cards
lang: html
goal: Make `.bar` a flex row with the name on the left, the links on the right and both centred vertically. Make `.cards` a wrapping flex row with a 16px gap, where every `.card` grows to fill the space.
---

## Start
```
<style>
  body { font-family: system-ui; }
  .card { border: 1px solid #999; padding: 12px; }
</style>

<header class="bar"><h1>Harbour Lane</h1><nav><a href="#t">Tours</a></nav></header>
<div class="cards" id="t">
  <div class="card">Waterfront</div>
  <div class="card">Old Town</div>
  <div class="card">Ghost Stories</div>
</div>
```

## Solution
```
<style>
  body { font-family: system-ui; }
  .bar { display: flex; justify-content: space-between; align-items: center; }
  .cards { display: flex; flex-wrap: wrap; gap: 16px; }
  .card { border: 1px solid #999; padding: 12px; flex: 1 1 150px; }
</style>

<header class="bar"><h1>Harbour Lane</h1><nav><a href="#t">Tours</a></nav></header>
<div class="cards" id="t">
  <div class="card">Waterfront</div>
  <div class="card">Old Town</div>
  <div class="card">Ghost Stories</div>
</div>
```

## Checks
- The links sit at the far right of the bar => css('.bar', 'display') === 'flex' && Math.abs($('.bar').getBoundingClientRect().right - $('.bar nav').getBoundingClientRect().right) < 2
- The name and links are centred vertically => css('.bar', 'align-items') === 'center'
- The cards are a wrapping flex row => css('.cards', 'display') === 'flex' && css('.cards', 'flex-wrap') === 'wrap' && css('.cards', 'flex-direction') === 'row'
- The gap between cards is 16px => css('.cards', 'column-gap') === '16px'
- Every card can grow, including one added later => (() => { const d = document.createElement('div'); d.className = 'card'; d.textContent = 'Night'; $('.cards').append(d); const r = $$('.card').every((c) => Number(css(c, 'flex-grow')) > 0); d.remove(); return r; })()

## Hint
On `.bar` you need `display: flex`, `justify-content` and `align-items`. On `.card`, `flex: 1` or `flex-grow: 1` lets it grow.
