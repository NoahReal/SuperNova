---
title: Load tours and survive failure
lang: js
goal: Write `getTours(url)` so it returns `{ ok: true, tours }` on success. On a bad status return `{ ok: false, message: "Server error 500" }` (with the real status), and if the network fails return `{ ok: false, message: "No connection" }`. The `fetch` here is a pretend one.
---

## Setup
```
const PAGES = { "/api/tours": [{ title: "Waterfront" }, { title: "Old Town" }], "/api/night": [{ title: "Ghost Stories" }] };
const fetch = async (url) => {
  await new Promise((r) => setTimeout(r, 20));
  if (url === "/api/offline") throw new TypeError("Failed to fetch");
  const status = url === "/api/broken" ? 500 : PAGES[url] ? 200 : 404;
  return { ok: status === 200, status, json: async () => (status === 200 ? PAGES[url] : { detail: "error" }) };
};
```

## Start
```
async function getTours(url) {
  const response = await fetch(url);
  const tours = await response.json();
  return { ok: true, tours };
}

console.log(await getTours("/api/tours"));
```

## Solution
```
async function getTours(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { ok: false, message: `Server error ${response.status}` };
    }
    const tours = await response.json();
    return { ok: true, tours };
  } catch (error) {
    return { ok: false, message: "No connection" };
  }
}

console.log(await getTours("/api/tours"));
```

## Checks
- A good request returns the tours => await (async () => { const r = await getTours("/api/tours"); return r.ok === true && r.tours.length === 2; })()
- A different address returns its own tours => await (async () => { const r = await getTours("/api/night"); return r.ok === true && r.tours[0].title === "Ghost Stories"; })()
- A broken server gives Server error 500 => await (async () => { const r = await getTours("/api/broken"); return r.ok === false && r.message === "Server error 500"; })()
- A wrong address gives Server error 404 => await (async () => { const r = await getTours("/api/nothing"); return r.ok === false && r.message === "Server error 404"; })()
- A dead network gives No connection => await (async () => { const r = await getTours("/api/offline"); return r.ok === false && r.message === "No connection"; })()

## Hint
Wrap everything in `try`. Before reading the body, check `if (!response.ok)`. The `catch` handles the network failure.
