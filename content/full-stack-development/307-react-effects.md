---
id: react-effects
title: Effects and loading data
unit: react
visuals: cmap:Effect ; useEffect ; Dependencies ; Cleanup ; Race condition | links
builds_on: react-forms
sources: Synchronizing with Effects, React => https://react.dev/learn/synchronizing-with-effects ;; Escape Hatches, React => https://react.dev/learn/escape-hatches ;; You Might Not Need an Effect, React => https://react.dev/learn/you-might-not-need-an-effect
---

## Why it matters

In this lesson: useEffect, dependencies, cleanup, and showing loading and failure.

Your tour list lives on a server. The page appears first and the data arrives later, or never. A visitor on weak phone signal should see that something is happening, not a blank screen or last week's city.

## The basic idea

An **effect** is code that keeps your component in step with something outside React, such as a server, a timer or a browser feature. It runs after React has updated the screen.

## How it works

You give `useEffect` a function and a list of **dependencies**. The effect runs after the first draw, and again after a draw where something on that list changed:

```tsx
const [result, setResult] = useState<{ city: string; tours?: Tour[] } | null>(null);
useEffect(() => {
  let ignore = false;
  async function load() {
    const res = await fetch(`/api/tours?city=${encodeURIComponent(city)}`);
    if (!res.ok) throw new Error("Request failed");
    const tours = await res.json();
    if (!ignore) setResult({ city, tours });
  }
  load().catch(() => { if (!ignore) setResult({ city }); });
  return () => { ignore = true; };
}, [city]);
```

The function you return is the **cleanup**. React runs it before the next run of the effect and when the component leaves the screen. Here it marks the old request as out of date.

Inside, `res.ok` matters because `fetch` does not fail on an error status such as 404 or 500. `encodeURIComponent` keeps a city name from breaking the address.

Below the effect, choose the view. If `result` is `null` or `result.city` is not the current `city`, show "Loading". If `tours` is missing, show "Could not load tours". Otherwise draw the list.

Example: A guest picks Charlottetown, then at once picks Summerside. The Charlottetown reply takes 900 milliseconds and the Summerside reply takes 100. Without cleanup, the slow reply lands last and the page shows Charlottetown tours under a Summerside heading. This is a **race condition**. With the `ignore` flag, the late reply is thrown away.

In development, React's Strict Mode mounts each component, cleans up and mounts again, so you may see two requests. That is a test of your cleanup, and it does not happen in production.

## Watch out for

Many effects are not needed. A total or a filtered list belongs in the render, and a booking sent because someone clicked belongs in the click handler.

Leaving a dependency off the list means the effect keeps using an old value. Setting state in an effect that has no list at all can loop forever.

Writing this by hand in every screen gets old. Frameworks and data libraries, covered next, handle it for you.

## Questions

Type: short
Q: When does an effect with an empty dependency list run in production?
A: Once, after the component first appears
Also: once on mount ; on mount
Choices: After every render ; Before the first render ; Only when a button is clicked
Why: Nothing in an empty list can change, so there is no reason to run it again.

Type: short
Q: An effect loads tours for the selected city. What belongs in its dependency list?
A: city
Also: the city
Choices: Nothing at all ; setResult only ; fetch
Why: The effect reads city, so it must run again when city changes.

Type: short
Q: What is the function returned from an effect called?
A: The cleanup function
Also: cleanup
Choices: The reducer ; The renderer ; The key
Why: React runs it to undo or ignore what the previous run started.

Type: short
Q: An old request finishes after a newer one and overwrites the screen. What is this called?
A: A race condition
Choices: A memory leak ; A type error ; A merge conflict
Why: The result depends on which reply happens to arrive last.

Type: short
Q: fetch gets a 500 response. What must your code check to notice?
A: res.ok
Also: res.status ; ok
Choices: res.city ; The catch block alone ; The dependency list
Why: fetch only rejects when no response arrives, so an error status must be checked.

Type: short
Q: A guest clicks Book. Where should the POST request go?
A: In the click or submit handler
Also: in the event handler
Choices: In an effect with no list ; In the component body ; In a CSS rule
Why: The request is caused by that action, not by the component being on screen.

Type: explain
Q: Your city picker sometimes shows the previous city's tours. Why does that happen, and how does cleanup stop it?
Model: Replies can arrive out of order, so a slow earlier request may set the state after the newer one. The cleanup marks the earlier run as ignored before the new one starts, so its late reply changes nothing.
Why: The order requests are sent in does not decide the order they return in.
