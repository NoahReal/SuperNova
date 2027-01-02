---
id: ts-basics
title: Why TypeScript, and everyday types
unit: react
visuals: cmap:TypeScript ; Type annotation ; Inference ; Type checker ; Strict mode | links
builds_on: js-tools
sources: The TypeScript Handbook, TypeScript => https://www.typescriptlang.org/docs/handbook/ ;; Everyday Types, TypeScript Handbook => https://www.typescriptlang.org/docs/handbook/2/everyday-types.html ;; Announcing TypeScript 7.0, Microsoft => https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/
---

## Why it matters

In this lesson: what TypeScript checks, type annotations, inference and object types.

In plain JavaScript, a booking with `"2"` guests instead of `2` causes no complaint until a total comes out wrong in front of a customer. TypeScript points at that mistake while you are still typing. Many teams expect you to use it.

## The basic idea

**TypeScript** is JavaScript with types added. A type says what kind of value belongs somewhere. A checker reads your code and reports mismatches before it runs. The types are then removed, and what runs is ordinary JavaScript.

## How it works

You write a type after a colon. This is a **type annotation**:

```ts
type Booking = {
  name: string;
  guests: number;
  paid: boolean;
};
function total(booking: Booking, price: number): number {
  return booking.guests * price;
}
const ava = { name: "Ava", guests: 2, paid: true };
console.log(total(ava, 20));
```

`string`, `number` and `boolean` cover most single values. A list adds square brackets, so `string[]` is a list of text and `Booking[]` is a list of bookings. `type` gives an object shape a name you can reuse. The `: number` after the brackets is what the function gives back.

Notice that `ava` has no annotation. TypeScript **infers** its shape from the value. A good habit is to annotate function parameters and shared shapes, and let inference handle the rest.

Your editor shows errors as you work. To check a whole project, install the compiler with `npm install --save-dev typescript`, then run `npx tsc --noEmit`. That checks without writing any files. A Vite project removes types but does not check them, so run this check yourself or in CI. Keep **strict** mode on. It is the default since TypeScript 6, and it makes you deal with values that might be missing.

Example: Liam's guest count arrives from a form as the text `"4"`. In JavaScript, `"4" + 1` gives `"41"`. In TypeScript, passing `{ name: "Liam", guests: "4", paid: false }` to `total` is an error that says type `string` is not assignable to type `number`. You fix it with `Number("4")`, and 4 guests at $20 comes to $80.

## Watch out for

Types vanish when the code runs. They cannot check what a server or a visitor actually sends you, so data from outside still needs a check in your code.

The type `any` switches checking off for that value, and the silence spreads to whatever you do with it. When you do not know a type yet, use `unknown`, which makes you check before you use it.

## Questions

Type: short
Q: When does TypeScript report a type mistake?
A: Before the code runs
Also: while you write the code ; when it is type checked
Choices: Only after a customer triggers it ; When the database saves the value ; Each time the browser draws the page
Why: The checker reads the source, so you hear about the problem without running that line.

Type: short
Q: Which type describes a list of text values?
A: string[]
Choices: string ; [number] ; text
Why: Square brackets after a type mean a list of that type.

Type: short
Q: You write const seats = 12 with no annotation. What type does TypeScript give seats?
A: A number type it infers from the value
Also: number ; 12
Choices: any ; string ; No type at all
Why: Inference reads the value, and for a const it can even narrow the type to exactly 12.

Type: short
Q: Which command checks a project's types without writing output files?
A: npx tsc --noEmit
Also: tsc --noEmit
Choices: npm run dev ; npm audit ; npm install typescript
Why: noEmit asks the compiler to report errors and produce nothing else.

Type: short
Q: A value from outside has a shape you do not know yet. Which type is the careful choice?
A: unknown
Choices: any ; string ; boolean
Why: unknown forces a check before use, while any lets everything through.

Type: short
Q: A function is declared as total(price: number). What does calling total("20") cause?
A: A type error from the checker
Also: a type error ; an error
Choices: The text is silently converted by TypeScript ; The browser checks the type while running ; The function is skipped
Why: TypeScript reports the mismatch and never converts values for you.

Type: explain
Q: Your code is fully typed, yet a server sends guests as text and the total is wrong. How is that possible?
Model: Types are removed before the code runs, so nothing checks the real data as it arrives. The type was only a promise you wrote, and outside data has to be checked or converted in code.
Why: TypeScript checks your code against itself, not the world against your code.
