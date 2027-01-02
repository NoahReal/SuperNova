---
id: react-forms
title: Forms in React
unit: react
visuals: cmap:Controlled input ; onSubmit ; Validation ; Form action ; useActionState | links
builds_on: react-lists
sources: Responding to Events, React => https://react.dev/learn/responding-to-events ;; form, React => https://react.dev/reference/react-dom/components/form ;; useActionState, React => https://react.dev/reference/react/useActionState
---

## Why it matters

In this lesson: controlled inputs, handling submit, showing errors and React's form actions.

A booking form is where a visitor becomes a guest. It has to keep what they typed, say clearly what is wrong and not send the same booking twice.

## The basic idea

In a **controlled input**, React state holds the value. The box shows the state, and every keystroke updates it, so your code always knows what is in the form.

## How it works

Give the input a `value` and an `onChange`. Handle the form's `onSubmit`, so that both the button and the Enter key work:

```tsx
function BookingForm({ onBook }: { onBook: (name: string) => void }) {
  const [name, setName] = useState("");
  const error = name.trim() === "" ? "Enter a name" : "";
  function submit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!error) { onBook(name.trim()); setName(""); }
  }
  return (
    <form onSubmit={submit}>
      <label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button disabled={error !== ""}>Book</button> {error && <span>{error}</span>}
    </form>
  );
}
```

`e.preventDefault()` stops the browser from reloading the page. The error is calculated from the name, so it needs no state of its own. A checkbox uses `checked` instead of `value`, and a number box still gives you text, so convert it with `Number`.

Example: Mei types three spaces and presses Enter. `name.trim()` is empty, so nothing is sent and the message stays. She types her name, presses Enter, `onBook("Mei")` runs once and the box clears.

React 19 added **form actions**. Pass a function to `action` and it receives the form's data, with inputs read by their `name`, so you do not need state for each one:

```tsx
<form action={(data) => onBook(String(data.get("name")))}>
  <input name="name" required />
  <button>Book</button>
</form>
```

The form resets itself after a successful action. The related hooks `useActionState` and `useFormStatus` track a result and show that sending is under way, which helps prevent double bookings. You will meet both styles in real code.

While sending to a server, disable the button and show a message. When it fails, keep what the guest typed and say what to do next. Give every input a visible `label`, so screen reader users know what each box is for.

## Watch out for

An input with `value` but no `onChange` cannot be typed in. Use `defaultValue` when you only want a starting value.

Checks in the browser help honest visitors. Anyone can skip them, so the server must validate every field again.

## Questions

Type: short
Q: In a controlled input, where does the value live?
A: In React state
Also: state ; in state
Choices: Only in the HTML file ; In a cookie ; In the CSS
Why: The input displays the state, and onChange keeps the state current.

Type: short
Q: What does e.preventDefault() stop in a submit handler?
A: The browser's page reload
Also: the page reloading ; the default form submission
Choices: The function from returning ; React from rendering ; The user from typing
Why: Without it the browser submits the form the old way and your state is lost.

Type: short
Q: A checkbox is controlled. Which prop holds whether it is ticked?
A: checked
Choices: value ; selected ; ticked
Why: For checkboxes and radio buttons the on or off state is checked.

Type: short
Q: An input has value={name} and no onChange. What does the guest see?
A: A box they cannot type in
Also: they cannot type ; it is read-only
Choices: A box that saves itself ; An empty page ; A box that clears on each key
Why: React keeps putting the unchanged state back into the box.

Type: short
Q: With a form action, how are the typed values read?
A: From the form data, by each input's name
Also: data.get ; FormData
Choices: From the button's label ; From the page address ; From the CSS class
Why: The action receives a FormData object.

Type: short
Q: Why listen for onSubmit on the form instead of onClick on the button?
A: It also catches the Enter key
Also: Enter submits the form too
Choices: It runs on the server ; It skips validation ; It makes typing faster
Why: Forms can be sent in more than one way, and submit covers them all.

Type: explain
Q: Your React form refuses an empty name. Why must the server check the name again?
Model: A request can be sent straight to the server without using your form, or with the browser code changed. Only checks on the server protect what gets stored.
Why: Browser checks are for convenience, and the server is the gate.
