---
title: One request instead of many
lang: js
goal: `withGuides(tours)` asks for one guide at a time. Change it to call `fetchGuides(ids)` once, with each guide id only once, and still return every tour with the guide's name in `guide`.
---

## Setup
```
const calls = [];
const GUIDES = { 1: "Noor", 2: "Sam", 3: "Priya" };
async function fetchGuides(ids) {
  calls.push([...ids]);
  await sleep(10);
  return ids.map((id) => ({ id: id, name: GUIDES[id] })).reverse();
}
```

## Start
```
const tours = [
  { title: "Waterfront", guideId: 1 },
  { title: "Old Town", guideId: 2 },
  { title: "Ghost Stories", guideId: 1 },
];

async function withGuides(list) {
  const rows = [];
  for (const tour of list) {
    const [guide] = await fetchGuides([tour.guideId]);
    rows.push({ ...tour, guide: guide.name });
  }
  return rows;
}

withGuides(tours).then((rows) => console.log(rows.map((r) => r.guide)));
```

## Solution
```
const tours = [
  { title: "Waterfront", guideId: 1 },
  { title: "Old Town", guideId: 2 },
  { title: "Ghost Stories", guideId: 1 },
];

async function withGuides(list) {
  const ids = [...new Set(list.map((t) => t.guideId))];
  const guides = await fetchGuides(ids);
  const byId = new Map(guides.map((g) => [g.id, g]));
  return list.map((t) => ({ ...t, guide: byId.get(t.guideId).name }));
}

withGuides(tours).then((rows) => console.log(rows.map((r) => r.guide)));
```

## Checks
- Every tour gets the right guide => (await withGuides(tours)).map((r) => r.guide).join() === "Noor,Sam,Noor"
- It calls `fetchGuides` just once => await (async () => { await sleep(60); calls.length = 0; await withGuides(tours); return calls.length === 1; })()
- Each id is asked for only once => await (async () => { await sleep(60); calls.length = 0; await withGuides(tours); return calls.length === 1 && calls[0].slice().sort().join() === "1,2"; })()
- It works for a new list and keeps the titles => await (async () => { await sleep(60); calls.length = 0; const r = await withGuides([{ title: "Night Walk", guideId: 3 }, { title: "Garden", guideId: 2 }, { title: "Pier", guideId: 3 }]); return r.map((x) => x.title + ":" + x.guide).join() === "Night Walk:Priya,Garden:Sam,Pier:Priya" && calls.length === 1; })()

## Hint
Collect the ids with `new Set(list.map((t) => t.guideId))`. Call `fetchGuides` once, put the answers in a `Map` by id, then `map` over the list. The answers may come back in any order.
