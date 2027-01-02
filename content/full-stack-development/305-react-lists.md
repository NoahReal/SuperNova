---
id: react-lists
title: Lists, keys and conditional views
unit: react
visuals: cmap:map ; Key ; Conditional rendering ; Filtering ; Empty state | links
builds_on: react-state
sources: Rendering Lists, React => https://react.dev/learn/rendering-lists ;; Conditional Rendering, React => https://react.dev/learn/conditional-rendering ;; Preserving and Resetting State, React => https://react.dev/learn/preserving-and-resetting-state
---

## Why it matters

In this lesson: drawing lists with map, choosing keys, filtering and showing the right view.

Tours, guides, bookings: most of an app is lists. The list may be long, short or empty, and it changes while someone is looking at it. Handle it well and rows stay put. Handle it badly and a typed note jumps to the wrong guest.

## The basic idea

You turn an array of data into an array of elements with `map`. Each element gets a **key**, a stable label that tells React which row is which from one draw to the next.

## How it works

Here is a tour list with a switch to hide full tours:

```tsx
function TourList({ tours }: { tours: Tour[] }) {
  const [openOnly, setOpenOnly] = useState(false);
  const shown = openOnly ? tours.filter((t) => t.spots > 0) : tours;
  return (
    <div>
      <button onClick={() => setOpenOnly(!openOnly)}>Open tours only</button>
      {shown.length === 0 && <p>Nothing to show.</p>}
      <ul>
        {shown.map((t) => <li key={t.id}>{t.title}: {t.spots} left</li>)}
      </ul>
    </div>
  );
}
```

`Tour` here is a type with `id`, `title` and `spots`. `shown` is not state. It is calculated from the tours and the switch on every draw. The key goes on the outermost element that `map` returns, and it must be unique among its neighbours. An ID from your database is ideal.

To choose between views, use ordinary JavaScript. `condition && <p />` shows something or nothing, and `a ? <X /> : <Y />` picks one of two. For several cases, such as loading, failed and ready, use an early `return` for each.

Example: Three bookings, Ava, Liam and Mei, each have a box for a guide's note, and you used the position, 0, 1, 2, as the key. The guide types "late" beside Ava. A new booking is added at the top. Position 0 now belongs to the newcomer, so "late" appears beside the wrong name. With `key={booking.id}` the note stays with Ava, because her ID did not move.

Plan the empty case on purpose. "No bookings yet" tells a guide the page works, where a blank space looks broken.

Notice that the filter never removes anything from `tours`. Flip the switch back and every tour returns, because you only changed which ones you show.

## Watch out for

Do not make keys with `Math.random()`. A new key on every draw makes React throw the row away and build it again, losing whatever was typed in it.

`{count && <p>...</p>}` prints a stray `0` when `count` is zero. Write `{count > 0 && <p>...</p>}` instead.

## Questions

Type: short
Q: Which array method turns data into a list of elements?
A: map
Choices: forEach ; reduce ; find
Why: map returns a new array with one element for each item, which React can draw.

Type: short
Q: What makes the best key for a booking row?
A: The booking's ID
Also: its ID ; a database ID ; booking.id
Choices: Its position in the array ; A random number ; The guest's first name
Why: An ID stays with the same booking however the list is sorted or changed.

Type: short
Q: Rows can be added at the top and the key is the index. What can happen?
A: Typed text ends up beside the wrong row
Also: state moves to the wrong row
Choices: The list stops updating for good ; The browser deletes the array ; Every row turns into one row
Why: React keeps a row's state by key, and the index now points at a different booking.

Type: short
Q: count is 0. What does {count && <p>Bookings</p>} show?
A: 0
Choices: Nothing ; Bookings ; false
Why: The expression gives back 0 itself, and React draws numbers.

Type: short
Q: You want to show a spinner or else the list. Which JavaScript form picks between two?
A: The conditional operator, a ? b : c
Also: a ternary ; the ternary operator ; ternary
Choices: A for loop ; The spread operator ; A template literal
Why: The ternary is an expression, so it can sit inside JSX.

Type: short
Q: A filtered list depends on all tours and one checkbox. How should you get it?
A: Calculate it during render
Also: filter it while rendering
Choices: Keep a second copy in state ; Delete tours from the original ; Read it back from the page
Why: Calculating it means it can never disagree with its two sources.

Type: explain
Q: A guide reports that ticking "arrived" and then sorting the list moves the tick to another guest. What is the likely cause and fix?
Model: The rows are keyed by their position, so React keeps each tick with a position and not with a person. Key each row by the booking's ID.
Why: Keys are how React matches the old rows to the new ones.
