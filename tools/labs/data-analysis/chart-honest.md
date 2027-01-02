---
title: Fix a misleading chart
lang: html
goal: This chart of August guests (invented data) cuts its scale at 200, so Food looks far bigger than it is. Set the widths of `#food`, `#waterfront` and `#ghosts` so each is true to its value from zero, and change the `h2` so it includes the word `August`.
---

## Start
```
<style>
  .bar { height: 22px; background: teal; }
</style>

<h2>Food crushes everything</h2>
<p>Food: 360 guests</p>
<div class="bar" id="food" style="width: 100%"></div>
<p>Waterfront: 240 guests</p>
<div class="bar" id="waterfront" style="width: 25%"></div>
<p>Ghosts: 225 guests</p>
<div class="bar" id="ghosts" style="width: 15.6%"></div>
<p>Invented data.</p>
```

## Solution
```
<style>
  .bar { height: 22px; background: teal; }
</style>

<h2>Food had the most guests in August</h2>
<p>Food: 360 guests</p>
<div class="bar" id="food" style="width: 100%"></div>
<p>Waterfront: 240 guests</p>
<div class="bar" id="waterfront" style="width: 66.7%"></div>
<p>Ghosts: 225 guests</p>
<div class="bar" id="ghosts" style="width: 62.5%"></div>
<p>Invented data.</p>
```

## Checks
- The Waterfront bar is two thirds as long as Food => Math.abs($('#waterfront').getBoundingClientRect().width / $('#food').getBoundingClientRect().width - 240 / 360) < 0.01
- The Ghosts bar matches 225 against 360 => Math.abs($('#ghosts').getBoundingClientRect().width / $('#food').getBoundingClientRect().width - 225 / 360) < 0.01
- The Food bar is still wide enough to read => $('#food').getBoundingClientRect().width > 150
- The title says which month => /august/i.test(text('h2'))
- All three values are still written on the page => /360/.test(document.body.textContent) && /240/.test(document.body.textContent) && /225/.test(document.body.textContent)

## Hint
Divide each value by 360 and multiply by 100 to get its width as a percentage.
