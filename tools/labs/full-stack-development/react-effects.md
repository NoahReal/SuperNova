---
title: Load tours for a city
lang: react
goal: Finish `ToursFor`. Use `useEffect` to call `fetchTours(city)`, which returns a promise of tour names. Show `Loading...` while waiting, one `li` per tour after, or `Could not load tours.` if it fails. A slow reply for an old city must never replace a newer one.
---

## Setup
```
function fetchTours(city) {
  const data = { Charlottetown: ['Waterfront', 'Ghost Stories'], Summerside: ['Boardwalk'] };
  const ms = city === 'Charlottetown' ? 200 : 40;
  return new Promise((resolve, reject) => setTimeout(() => {
    if (city === 'Souris') reject(new Error('offline'));
    else resolve(data[city] || [city + ' Walk']);
  }, ms));
}
```

## Start
```
import { useState, useEffect } from "react";

function ToursFor({ city }) {
  const [result, setResult] = useState(null);

  // load the tours here, and ignore replies that are out of date

  return <p>Loading...</p>;
}

function App() {
  const [city, setCity] = useState("Charlottetown");
  return (
    <div>
      {["Charlottetown", "Summerside", "Souris"].map((c) => (
        <button key={c} id={c} onClick={() => setCity(c)}>{c}</button>
      ))}
      <ToursFor city={city} />
    </div>
  );
}
```

## Solution
```
import { useState, useEffect } from "react";

function ToursFor({ city }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetchTours(city)
      .then((tours) => { if (!ignore) setResult({ city, tours }); })
      .catch(() => { if (!ignore) setResult({ city }); });
    return () => { ignore = true; };
  }, [city]);

  if (!result || result.city !== city) return <p>Loading...</p>;
  if (!result.tours) return <p>Could not load tours.</p>;
  return (
    <ul>
      {result.tours.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function App() {
  const [city, setCity] = useState("Charlottetown");
  return (
    <div>
      {["Charlottetown", "Summerside", "Souris"].map((c) => (
        <button key={c} id={c} onClick={() => setCity(c)}>{c}</button>
      ))}
      <ToursFor city={city} />
    </div>
  );
}
```

## Checks
- The first city's tours appear after loading => (async () => { await click('#Charlottetown'); await sleep(260); return $$('li').map((li) => li.textContent).join() === 'Waterfront,Ghost Stories'; })()
- It says `Loading...` while a new city is on its way => (async () => { await click('#Summerside'); await sleep(80); await click('#Charlottetown'); const waiting = $('#root').textContent.includes('Loading...'); await sleep(260); return waiting && $$('li').length === 2; })()
- A slow old reply is ignored => (async () => { await click('#Summerside'); await sleep(80); await click('#Charlottetown'); await click('#Summerside'); await sleep(300); return $$('li').map((li) => li.textContent).join() === 'Boardwalk'; })()
- A failure shows `Could not load tours.` => (async () => { await click('#Souris'); await sleep(120); return $('#root').textContent.includes('Could not load tours.') && $$('li').length === 0; })()
- `ToursFor` works for a city it has not seen => (async () => { const d = document.createElement('div'); ReactDOM.createRoot(d).render(React.createElement(ToursFor, { city: 'Cavendish' })); await sleep(160); return d.textContent === 'Cavendish Walk'; })()

## Hint
Inside `useEffect`, set `let ignore = false;`, call `fetchTours(city).then(...)`, and return a function that sets `ignore = true`. Store the city with the result, so you know when it is out of date.
