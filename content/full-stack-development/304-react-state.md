---
id: react-state
title: State
unit: react
visuals: cmap:State ; useState ; Render ; Snapshot ; Updater function | links
builds_on: react-components
sources: Adding Interactivity, React => https://react.dev/learn/adding-interactivity ;; State as a Snapshot, React => https://react.dev/learn/state-as-a-snapshot ;; Updating Objects in State, React => https://react.dev/learn/updating-objects-in-state ;; Managing State, React => https://react.dev/learn/managing-state
---

## Why it matters

In this lesson: useState, re-rendering, updating objects and arrays, and sharing state.

A guest presses plus and the total should follow. An ordinary variable will not do it: changing one tells React nothing, and it starts over on the next draw. **State** is the memory a component keeps between draws.

## The basic idea

When state changes, React calls your component again and updates the screen to match. You never edit the page yourself. You change the state, and the screen follows.

## How it works

`useState` takes the starting value and gives back two things, the current value and a function that sets a new one:

```tsx
import { useState } from "react";
function Booking() {
  const [guests, setGuests] = useState(1);
  return (
    <div>
      <button onClick={() => setGuests(guests - 1)} disabled={guests === 1}>-</button>
      <span>{guests} guests, ${guests * 20}</span>
      <button onClick={() => setGuests(guests + 1)}>+</button>
    </div>
  );
}
```

The total is not state. It is worked out from `guests` on every draw, so the two can never disagree. Keep as little state as you can.

Inside one click, `guests` is a **snapshot** that does not change. Calling `setGuests(guests + 1)` twice adds only 1. When the new value depends on the old one several times over, pass a function: `setGuests((g) => g + 1)`.

For objects and arrays, make a new one instead of editing the old. Write `setBooking({ ...booking, guests: 3 })` or `setNames([...names, "Mei"])`. React compares the old value with the new, and the same object looks unchanged.

Example: Ava's booking starts at 2 guests. A "bring two friends" button runs `setGuests(guests + 1)` twice and shows 3, because both lines read 2. With `setGuests((g) => g + 1)` twice, the first turns 2 into 3 and the second turns 3 into 4, and the total reads $80.

State belongs to one copy of a component. Draw two `Booking` components and each keeps its own count, so pressing plus on the Waterfront card leaves the Ghost Stories card alone.

When two components need the same value, move the state up to their closest shared parent and pass it down as props, along with a function to change it.

Ask two questions before adding state. Does this value change over time? Can it be worked out from something you already have? Only a yes to the first and a no to the second earns a `useState`.

## Watch out for

`names.push("Mei")` followed by `setNames(names)` often shows nothing new, because the array is still the same one.

Call `useState` at the top level of a component, never inside an `if` or a loop. React matches each call by its order.

## Questions

Type: short
Q: Which hook gives a component memory between draws?
A: useState
Choices: useMemory ; useProps ; setState
Why: useState returns the current value and the function that changes it.

Type: short
Q: guests is 2. One click runs setGuests(guests + 1) twice. What shows next?
A: 3
Choices: 4 ; 2 ; 5
Why: Both calls read the same snapshot, so both ask for 3.

Type: short
Q: guests is 2. One click runs setGuests((g) => g + 1) twice. What shows next?
A: 4
Choices: 3 ; 2 ; 6
Why: Each updater receives the result of the one before it.

Type: short
Q: Which line correctly adds a name to state?
A: setNames([...names, "Mei"])
Choices: names.push("Mei") ; names = [...names, "Mei"] ; setNames(names.push("Mei"))
Why: It passes a new array to the setter, so React can see the change.

Type: short
Q: Two sibling components need the selected tour. Where should that state live?
A: In their closest shared parent
Also: in the parent ; the shared parent
Choices: In both siblings separately ; In a global variable ; In the CSS file
Why: One owner passes it down, so the two cannot drift apart.

Type: short
Q: A total can be worked out from guests and price. Should it be state?
A: No, calculate it while rendering
Also: no
Choices: Yes, with its own useState ; Yes, stored in the DOM ; Only in production
Why: A stored copy can fall out of step with the values it came from.

Type: explain
Q: Why does changing a plain let variable inside a React component fail to update the screen?
Model: Changing it tells React nothing, so the component is not called again. Even if it were, the variable would be created afresh and lose the change, while state is kept by React and setting it asks for a new render.
Why: State is both remembered and watched, and a plain variable is neither.
