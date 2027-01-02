---
title: Draw a list of tours
lang: html
goal: Finish `showTours(list)` so that `#tours` holds one `li` per tour, reading like `Waterfront: $20`. Calling it again must replace the old items, and a tour name must always show as plain text.
---

## Start
```
<h1>Today's walks</h1>
<ul id="tours"></ul>

<script>
  const tours = [
    { name: "Waterfront", price: 20 },
    { name: "Old Town", price: 25 },
    { name: "Ghost Stories", price: 30 },
  ];

  function showTours(list) {
    const ul = document.querySelector("#tours");
    // empty the list, then add one li for each tour
  }

  showTours(tours);
</script>
```

## Solution
```
<h1>Today's walks</h1>
<ul id="tours"></ul>

<script>
  const tours = [
    { name: "Waterfront", price: 20 },
    { name: "Old Town", price: 25 },
    { name: "Ghost Stories", price: 30 },
  ];

  function showTours(list) {
    const ul = document.querySelector("#tours");
    ul.replaceChildren();
    for (const tour of list) {
      const li = document.createElement("li");
      li.textContent = `${tour.name}: $${tour.price}`;
      ul.append(li);
    }
  }

  showTours(tours);
</script>
```

## Checks
- The list shows the three tours => $$('#tours li').length === 3 && text('#tours li') === 'Waterfront: $20'
- A new set of tours replaces the old one => (() => { showTours([{ name: 'Night Walk', price: 35 }]); const ok = $$('#tours li').length === 1 && text('#tours li') === 'Night Walk: $35'; showTours(tours); return ok; })()
- A name with HTML in it stays as text => (() => { showTours([{ name: '<b>Bold</b>', price: 1 }]); const ok = !$('#tours b') && text('#tours li') === '<b>Bold</b>: $1'; showTours(tours); return ok; })()

## Hint
Start with `ul.replaceChildren();`. Then loop over `list`, make an `li`, set its `textContent` and `append` it.
