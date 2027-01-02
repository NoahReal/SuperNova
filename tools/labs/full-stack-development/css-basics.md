---
title: Win the specificity fight
lang: html
goal: Edit only the CSS. Make the `h1` teal, `rgb(31, 95, 99)`, give every `.tour` a 4px left border, and make the price in a sold out tour maroon. One rule is blocking you. Do not use `!important`.
---

## Start
```
<style>
  body { font-family: system-ui; }
  #tours .price { color: dimgray; }
  .soldout .price { color: maroon; }
</style>

<h1>Harbour Lane Walks</h1>
<div id="tours">
  <div class="tour"><h2>Waterfront</h2><p class="price">$20</p></div>
  <div class="tour soldout"><h2>Ghost Stories</h2><p class="price">$25, sold out</p></div>
</div>
```

## Solution
```
<style>
  body { font-family: system-ui; }
  h1 { color: rgb(31, 95, 99); }
  .tour { border-left: 4px solid teal; padding-left: 12px; }
  .price { color: dimgray; }
  .soldout .price { color: maroon; }
</style>

<h1>Harbour Lane Walks</h1>
<div id="tours">
  <div class="tour"><h2>Waterfront</h2><p class="price">$20</p></div>
  <div class="tour soldout"><h2>Ghost Stories</h2><p class="price">$25, sold out</p></div>
</div>
```

## Checks
- The heading is teal => css('h1', 'color') === 'rgb(31, 95, 99)'
- Every tour has a 4px left border => $$('.tour').length === 2 && $$('.tour').every((t) => css(t, 'border-left-width') === '4px' && css(t, 'border-left-style') !== 'none')
- The sold out price is maroon and the other is not => css('.soldout .price', 'color') === 'rgb(128, 0, 0)' && css('.tour:not(.soldout) .price', 'color') !== 'rgb(128, 0, 0)'
- A new sold out tour added later gets the same styles => (() => { const d = document.createElement('div'); d.className = 'tour soldout'; d.innerHTML = '<p class="price">$30</p>'; $('#tours').append(d); const r = css(d.firstChild, 'color') === 'rgb(128, 0, 0)' && css(d, 'border-left-width') === '4px'; d.remove(); return r; })()
- No `!important` and no inline styles => !/!\s*important|style\s*=/i.test(src)

## Hint
`#tours .price` has an id in it, so it beats `.soldout .price`. Make that rule weaker.
