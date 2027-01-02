---
title: Wait for the tour data
lang: js
goal: `getTour(id)` and `getGuide(id)` are slow and return promises. Write `tourSummary(id)` so it returns text like `Waterfront with Noor`, or `Tour not found` if the lookup fails. Write `loadAll(ids)` to fetch several tours at the same time and return them as an array.
---

## Setup
```
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const TOURS = { 1: { title: "Waterfront", guideId: 10 }, 2: { title: "Old Town", guideId: 11 }, 3: { title: "Ghost Stories", guideId: 10 } };
const GUIDES = { 10: { name: "Noor" }, 11: { name: "Theo" } };
async function getTour(id) { await wait(100); if (!TOURS[id]) throw new Error("No tour " + id); return TOURS[id]; }
async function getGuide(id) { await wait(100); return GUIDES[id]; }
```

## Start
```
async function tourSummary(id) {
  // get the tour, then its guide
}

async function loadAll(ids) {
  // fetch them all at once
}

console.log(await tourSummary(1));
```

## Solution
```
async function tourSummary(id) {
  try {
    const tour = await getTour(id);
    const guide = await getGuide(tour.guideId);
    return `${tour.title} with ${guide.name}`;
  } catch (error) {
    return "Tour not found";
  }
}

async function loadAll(ids) {
  return Promise.all(ids.map((id) => getTour(id)));
}

console.log(await tourSummary(1));
```

## Checks
- Tour 1 reads Waterfront with Noor => (await tourSummary(1)) === "Waterfront with Noor"
- Another tour gets its own guide => (await tourSummary(2)) === "Old Town with Theo"
- A missing tour gives Tour not found => (await tourSummary(99)) === "Tour not found"
- `loadAll` returns the tours in order => (await loadAll([3, 1])).map((t) => t.title).join() === "Ghost Stories,Waterfront"
- `loadAll` fetches them at the same time => await (async () => { const t = Date.now(); const a = await loadAll([1, 2, 3, 1, 2]); return a.length === 5 && Date.now() - t < 350; })()

## Hint
Put both `await` lines inside `try`. For `loadAll`, turn the ids into promises with `map` and hand them to `Promise.all`.
