---
title: Build a tour company's front page
lang: html
goal: Finish this page for Harbour Lane Walks. Set the language to `en`, give the tab the title Harbour Lane Walks, add the viewport meta tag, write one `h1` heading and turn the three walks into a `ul` list.
---

## Start
```
<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
  </head>
  <body>
    <p>Walks: Waterfront, Old Town, Ghost Stories</p>
  </body>
</html>
```

## Solution
```
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbour Lane Walks</title>
  </head>
  <body>
    <h1>Harbour Lane Walks</h1>
    <ul>
      <li>Waterfront</li>
      <li>Old Town</li>
      <li>Ghost Stories</li>
    </ul>
  </body>
</html>
```

## Checks
- The page says it is in English => document.documentElement.lang.startsWith("en")
- The tab title is Harbour Lane Walks => /harbour lane walks/i.test(document.title)
- There is a viewport meta tag => /width\s*=\s*device-width/.test($('meta[name="viewport"]').content)
- There is exactly one `h1` with words in it => $$('h1').length === 1 && text('h1').length > 0
- The three walks are separate items in a list => $$('ul > li').length === 3 && /waterfront/i.test(text('ul')) && /ghost/i.test(text('ul'))

## Hint
`lang` goes on the `html` tag. `title` and `meta` go in the `head`. Each walk needs its own `li` inside one `ul`.
