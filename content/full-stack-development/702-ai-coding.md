---
id: ai-coding
title: Working with AI coding tools, and checking their work
unit: work
visuals: cmap:AI assistant ; Prompt ; Test ; Code review ; Secrets | links
builds_on: system-design
sources: Responsible use of GitHub Copilot features, GitHub Docs => https://docs.github.com/en/copilot/responsible-use ;; Best practices for using GitHub Copilot, GitHub Docs => https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/best-practices
---

## Why it matters

In this lesson: what AI tools do well, where they fail, how to check their work and what never to paste.

AI coding tools can write a function in seconds, and many workplaces use them. The speed is real. So is the risk of shipping code that looks right, is wrong and has your name on it.

## The basic idea

Treat the assistant like a fast new teammate who has not seen your business and sometimes states guesses as facts. Ask for small pieces, read every line and prove it works. **You** are responsible for what you commit, whoever typed it.

## How it works

These tools tend to be good at routine code, explaining an unfamiliar error, drafting tests and translating between languages. They are weaker at rules nobody told them, security details, large changes across many files and anything recent. They can invent a function or package name that does not exist.

Give context and a clear limit: "Write a function that totals paid bookings. Prices are in cents. Do not add libraries." Then check the answer against cases you worked out yourself:

```js
const total = (list) => list.filter((b) => b.paid)
  .reduce((sum, b) => sum + b.guests * b.cents, 0);
console.assert(total([]) === 0, "empty day");
console.assert(total([{ paid: false, guests: 4, cents: 2000 }]) === 0, "unpaid");
console.assert(total([{ paid: true, guests: 3, cents: 2500 }]) === 7500, "paid");
```

The three checks cover nothing, something to leave out and something to count. Before installing a suggested package, look it up: confirm it exists, is the one you meant and is maintained.

Example: An assistant suggests `"SELECT * FROM bookings WHERE email = '" + email + "'"`. It runs, and it works for `ava@example.com`. It also lets anyone type text that becomes part of the query. You reject it and ask for a parameterised query, where the value travels separately from the SQL.

## Watch out for

Do not paste passwords, API keys, private code you may not share or real guest details into a tool. What happens to your text depends on the product, the plan and the settings. Use made-up data, such as `guest@example.com`, and if a key slips out, replace it.

Follow your employer's or school's rules. Some ban certain tools, some require you to say when you used one, and some assignments allow none. If you cannot find the rule, ask before you use it.

And if you cannot explain a piece of code, you are not ready to ship it. Ask the tool to explain, then confirm the explanation in the official documentation.

## Questions

Type: short
Q: Who is responsible for AI-written code that you commit?
A: You
Also: you are ; the developer who commits it
Choices: The tool ; The company that made the model ; Nobody
Why: Committing code says you stand behind it.

Type: short
Q: Which job is an AI assistant usually weakest at without help?
A: Following a business rule nobody told it
Also: an unstated business rule ; rules nobody told it
Choices: Writing routine code ; Explaining a common error ; Drafting a simple test
Why: It only knows what is in front of it and what it learned in training.

Type: short
Q: An assistant suggests a package you have never heard of. What do you do before installing it?
A: Check that it exists, is the right one and is maintained
Also: look it up ; check it exists
Choices: Install it and see ; Rename it ; Add it to the README
Why: Tools can invent names, and an attacker can publish a package under a likely one.

Type: short
Q: You want help with a bug that involves a real guest's record. What do you paste?
A: A made-up record with the same shape
Also: fake data ; made up data
Choices: The real record ; The whole database ; The database password
Why: The shape is what matters for the bug, and private details stay private.

Type: short
Q: In the sample checks, why test an unpaid booking?
A: To prove it is left out of the total
Also: to make sure unpaid bookings are not counted
Choices: To make the code faster ; To charge the guest ; To sort the list
Why: A test should cover what the code must ignore as well as what it must count.

Type: short
Q: Your course says nothing clear about AI tools for an assignment. What is the safe move?
A: Ask before using one
Also: ask the instructor ; ask first
Choices: Use it and say nothing ; Use it only at night ; Copy a classmate's approach
Why: Rules differ, and asking costs far less than breaking one.

Type: explain
Q: An assistant wrote your booking cancellation function and it works when you click the button once. What else would you check before merging it?
Model: Read every line, then test cancelling twice, cancelling someone else's booking, a booking that does not exist and a failure partway through. Confirm the spots are returned exactly once and only for a person who is allowed to cancel.
Why: Working once on the happy path says little about the cases that cause real damage.
