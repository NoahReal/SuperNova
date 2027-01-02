---
title: Turn plain boxes into landmarks
lang: html
goal: This page is all `div` boxes. Swap them for `header`, `nav`, `main` and `footer`, make Tours and Contact into links inside the `nav`, and give the picture alt text that says what it shows (a guide beside a lighthouse).
---

## Start
```
<div>
  <h1>Harbour Lane Walks</h1>
  <div>Tours Contact</div>
</div>
<div>
  <h2 id="tours">Our tours</h2>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='90'%3E%3Crect width='240' height='90' fill='%231f5f63'/%3E%3Crect x='170' y='15' width='20' height='75' fill='white'/%3E%3C/svg%3E">
  <p id="contact">Find us at the ferry dock.</p>
</div>
<div>Harbour Lane Walks, open daily</div>
```

## Solution
```
<header>
  <h1>Harbour Lane Walks</h1>
  <nav><a href="#tours">Tours</a> <a href="#contact">Contact</a></nav>
</header>
<main>
  <h2 id="tours">Our tours</h2>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='90'%3E%3Crect width='240' height='90' fill='%231f5f63'/%3E%3Crect x='170' y='15' width='20' height='75' fill='white'/%3E%3C/svg%3E" alt="A guide beside the harbour lighthouse">
  <p id="contact">Find us at the ferry dock.</p>
</main>
<footer>Harbour Lane Walks, open daily</footer>
```

## Checks
- There is a `header` and a `footer` => !!$('header') && !!$('footer')
- There is exactly one `main`, holding the tours heading => $$('main').length === 1 && !!$('main h2')
- The `nav` holds two links that go somewhere => $$('nav a[href]').length >= 2 && $$('nav a[href]').every((a) => a.getAttribute('href').length > 1)
- The picture has alt text that describes it => (() => { const a = ($('img') || {}).alt || ''; return a.length > 8 && /lighthouse|guide/i.test(a); })()

## Hint
A link is `<a href="#tours">Tours</a>`. The `alt` attribute goes inside the `img` tag, next to `src`.
