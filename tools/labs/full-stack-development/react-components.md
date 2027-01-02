---
title: One card, many tours
lang: react
goal: Finish `TourCard` so it shows the `title` in an `h2` and a paragraph like `$20 per guest`. When `soldOut` is true, add a second paragraph saying `Sold out`. Then make `App` show one card for `Waterfront` at 20 and one for `Ghost Stories` at 30, sold out.
---

## Start
```
function TourCard({ title, price, soldOut }) {
  return (
    <article>
    </article>
  );
}

function App() {
  return (
    <main>
      <TourCard title="Waterfront" price={20} />
    </main>
  );
}
```

## Solution
```
function TourCard({ title, price, soldOut }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>${price} per guest</p>
      {soldOut && <p>Sold out</p>}
    </article>
  );
}

function App() {
  return (
    <main>
      <TourCard title="Waterfront" price={20} />
      <TourCard title="Ghost Stories" price={30} soldOut />
    </main>
  );
}
```

## Checks
- There are two cards with the right titles => $$('article h2').map((h) => h.textContent).join() === 'Waterfront,Ghost Stories'
- Each card shows its own price => $$('article').length === 2 && text($$('article p')[0]) === '$20 per guest' && $$('article')[1].textContent.includes('$30 per guest')
- Only the sold out tour says `Sold out` => $$('article').length === 2 && !$$('article')[0].textContent.includes('Sold out') && $$('article')[1].textContent.includes('Sold out')
- `TourCard` works for a tour it has not seen => (async () => { const d = document.createElement('div'); ReactDOM.createRoot(d).render(React.createElement(TourCard, { title: 'Night Walk', price: 35 })); await sleep(80); return d.textContent.includes('Night Walk') && d.textContent.includes('$35 per guest') && !d.textContent.includes('Sold out'); })()

## Hint
Inside the `article`, use `<h2>{title}</h2>` and `<p>${price} per guest</p>`. `{soldOut && <p>Sold out</p>}` shows the paragraph only when `soldOut` is true.
