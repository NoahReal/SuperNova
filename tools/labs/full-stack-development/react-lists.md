---
title: Filter the tour list
lang: react
goal: Draw one `li` for each tour, reading like `Waterfront: 4 left`, with the tour's `id` as its `key`. The button switches between all tours and only those with spots left. When nothing is left to show, add a `p` saying `Nothing to show.`
---

## Start
```
import { useState } from "react";

const TOURS = [
  { id: 1, title: "Waterfront", spots: 4 },
  { id: 2, title: "Old Town", spots: 0 },
  { id: 3, title: "Ghost Stories", spots: 2 },
];

function TourList({ tours }) {
  const [openOnly, setOpenOnly] = useState(false);

  return (
    <div>
      <button onClick={() => setOpenOnly(!openOnly)}>Open tours only</button>
      <ul></ul>
    </div>
  );
}

function App() {
  return <TourList tours={TOURS} />;
}
```

## Solution
```
import { useState } from "react";

const TOURS = [
  { id: 1, title: "Waterfront", spots: 4 },
  { id: 2, title: "Old Town", spots: 0 },
  { id: 3, title: "Ghost Stories", spots: 2 },
];

function TourList({ tours }) {
  const [openOnly, setOpenOnly] = useState(false);
  const shown = openOnly ? tours.filter((t) => t.spots > 0) : tours;

  return (
    <div>
      <button onClick={() => setOpenOnly(!openOnly)}>Open tours only</button>
      {shown.length === 0 && <p>Nothing to show.</p>}
      <ul>
        {shown.map((t) => (
          <li key={t.id}>{t.title}: {t.spots} left</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <TourList tours={TOURS} />;
}
```

## Checks
- All three tours show at first => $$('li').length === 3 && text('li') === 'Waterfront: 4 left'
- The button hides the full tour, and shows it again => (async () => { await click('button'); const two = $$('li').length === 2 && !$('#root').textContent.includes('Old Town'); await click('button'); return two && $$('li').length === 3; })()
- Each `li` has the tour's id as its key => /key=\{[^}]*\bid\b/.test(src)
- A list with no open tours says so => (async () => { const d = document.createElement('div'); document.body.append(d); ReactDOM.createRoot(d).render(React.createElement(TourList, { tours: [{ id: 9, title: 'Night Walk', spots: 0 }] })); await sleep(80); const before = d.textContent.includes('Night Walk: 0 left') && !d.textContent.includes('Nothing to show.'); d.querySelector('button').click(); await sleep(80); const ok = before && d.textContent.includes('Nothing to show.') && !d.querySelector('li'); d.remove(); return ok; })()

## Hint
Make `shown` first: `openOnly ? tours.filter((t) => t.spots > 0) : tours`. Then `shown.map(...)` inside the `ul`, and `{shown.length === 0 && <p>Nothing to show.</p>}`.
