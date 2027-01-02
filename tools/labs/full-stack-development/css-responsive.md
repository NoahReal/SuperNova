---
title: Make a wide page fit a phone
lang: html
width: 380
goal: This preview is as wide as a phone and the page does not fit. Stop the sideways scrolling, keep `.tours` in one column when narrow, and add a media query that gives it two columns from `40rem` up.
---

## Start
```
<style>
  body { font-family: system-ui; margin: 0; }
  .page { width: 700px; padding: 16px; }
  .tours { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .card { border: 1px solid #999; padding: 12px; }
</style>

<div class="page">
  <h1>Harbour Lane Walks</h1>
  <div class="tours">
    <div class="card">Waterfront</div>
    <div class="card">Old Town</div>
  </div>
</div>
```

## Solution
```
<style>
  body { font-family: system-ui; margin: 0; }
  .page { max-width: 60rem; margin: 0 auto; padding: 16px; }
  .tours { display: grid; gap: 12px; }
  .card { border: 1px solid #999; padding: 12px; }
  @media (width >= 40rem) {
    .tours { grid-template-columns: 1fr 1fr; }
  }
</style>

<div class="page">
  <h1>Harbour Lane Walks</h1>
  <div class="tours">
    <div class="card">Waterfront</div>
    <div class="card">Old Town</div>
  </div>
</div>
```

## Checks
- Nothing scrolls sideways on a phone => document.documentElement.scrollWidth <= innerWidth
- The page can shrink and has no fixed 700px width => $('.page').getBoundingClientRect().width <= innerWidth && !/[^-]width\s*:\s*700px/.test(src)
- The two tours are stacked on a phone => (() => { const [a, b] = $$('.card'); return b.getBoundingClientRect().top >= a.getBoundingClientRect().bottom; })()
- A media query gives wider screens two columns => [...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r instanceof CSSMediaRule && /width/.test(r.conditionText) && /grid-template-columns|grid-template\s*:|grid\s*:|flex/.test(r.cssText))

## Hint
Use `max-width` in place of `width`. Remove the two columns from the plain `.tours` rule and put them inside `@media (width >= 40rem) { ... }`.
