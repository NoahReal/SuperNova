---
id: roles
title: Roles and permissions
unit: inside
visuals: cmap:Authentication ; Authorization ; Roles ; Guards ; Least privilege | links
builds_on: sessions
---

## Why it matters

Most data leaks aren't clever hacks; they're one user seeing another's data because a permission check was missing.

## The basic idea

Authentication answers "who are you?" (signing in). Authorisation answers "what are you allowed to do?". Apps give users roles and check them before every sensitive action. The principle of least privilege says each role gets only what it needs.

## In your app

Family Table has three roles, stored in the `role` column: `customer` (plans and lists), `teammate` (one store's restock and markdowns) and `admin` (head office: deals, products, analytics). The backend checks the role on every team and admin endpoint, and teammates only see their own `store_id`.

The frontend also has a `Guard` component in `App.jsx` that hides pages a role can't use. That's for convenience only; the real protection is the backend check, because frontend code can be bypassed.

## Going deeper

Always enforce permissions on the server, and test them: Family Table's tests sign in as each role and confirm the right doors open and close.

## In context

Your school's systems work the same way: students, instructors and administrators see different things.
## Questions

Type: recall
Q: What is the difference between authentication and authorisation?
A: Authentication checks who you are; authorisation checks what you can do
Also: who you are vs what you can do
Choices: They mean the same thing ; Authorisation is signing in
Why: Sign-in is authentication; permissions are authorisation.

Type: recall
Q: Name Family Table's three roles.
A: Customer, teammate and admin
Also: customer teammate admin ; shopper, teammate, admin
Choices: User, guest, owner ; Reader, writer, editor
Why: Stored in the User table's role column.

Type: recall
Q: Why isn't the frontend Guard enough to protect admin pages?
A: Frontend code can be bypassed, so the backend must check too
Also: the backend must enforce it ; users can bypass the frontend
Choices: React is slow ; Guards only work on phones
Why: Only server-side checks are real security.

Type: explain
Q: Explain to a friend, in two to four sentences: roles and permissions. Use Family Table as your example.
Model: Authentication answers "who are you?" (signing in). Authorisation answers "what are you allowed to do?". Apps give users roles and check them before every sensitive action. The principle of least privilege says each role gets only what it needs.
