---
title: Styles that follow the data
lang: react
goal: Finish `TourCard`. Every `article` gets the class `card`, and a sold out one also gets `faded` and shows `Sold out`. Its button is disabled when sold out. The lab has one file, so plain class names stand in for a CSS module.
---

## Start
```
const CSS = `
  .card { border: 2px solid #1f5f63; border-radius: 12px; padding: 12px; margin-bottom: 8px; }
  .faded { opacity: 0.5; }
`;

function TourCard({ title, soldOut }) {
  return (
    <article>
      <h2>{title}</h2>
      <button>Book</button>
    </article>
  );
}

function App() {
  return (
    <main>
      <style>{CSS}</style>
      <TourCard title="Waterfront" soldOut={false} />
      <TourCard title="Ghost Stories" soldOut={true} />
    </main>
  );
}
```

## Solution
```
const CSS = `
  .card { border: 2px solid #1f5f63; border-radius: 12px; padding: 12px; margin-bottom: 8px; }
  .faded { opacity: 0.5; }
`;

function TourCard({ title, soldOut }) {
  return (
    <article className={soldOut ? "card faded" : "card"}>
      <h2>{title}</h2>
      {soldOut && <p>Sold out</p>}
      <button disabled={soldOut}>Book</button>
    </article>
  );
}

function App() {
  return (
    <main>
      <style>{CSS}</style>
      <TourCard title="Waterfront" soldOut={false} />
      <TourCard title="Ghost Stories" soldOut={true} />
    </main>
  );
}
```

## Checks
- Both cards have the `card` class => $$('article.card').length === 2
- Only the sold out card is faded => $$('article.faded').length === 1 && css('article.faded', 'opacity') === '0.5' && !$$('article')[0].classList.contains('faded')
- The sold out card says so and its button is disabled => $$('article')[1].textContent.includes('Sold out') && $$('button')[1].disabled && !$$('button')[0].disabled && !$$('article')[0].textContent.includes('Sold out')
- `TourCard` follows new data => (async () => { const d = document.createElement('div'); ReactDOM.createRoot(d).render(React.createElement(TourCard, { title: 'Night Walk', soldOut: true })); await sleep(80); const a = d.querySelector('article'); return !!a && a.classList.contains('card') && a.classList.contains('faded') && d.querySelector('button').disabled; })()

## Hint
Use `className={soldOut ? "card faded" : "card"}` on the `article`, `{soldOut && <p>Sold out</p>}` for the label, and `disabled={soldOut}` on the button.
