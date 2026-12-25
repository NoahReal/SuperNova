---
id: roles
title: Roles and permissions
unit: inside
visuals: cmap:Authentication ; Authorization ; Roles ; Guards ; Least privilege | links
builds_on: sessions
sources: A01:2025 Broken Access Control, OWASP => https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/ ;; First American Financial Corp. Leaked Hundreds of Millions of Title Insurance Records, Krebs on Security => https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/ ;; Role-based access control, Wikipedia => https://en.wikipedia.org/wiki/Role-based_access_control
---

## Why it matters

In this lesson: authentication versus authorization, roles, least privilege and checking every request on the server.

Most data leaks aren't clever hacks. They're one person seeing another person's data because a single permission check was missing. The OWASP Top 10, the best-known list of web security risks, put broken access control at number one in both its 2021 and 2025 editions.

## The basic idea

Two different questions guard every app. **Authentication** asks "who are you?", and signing in answers it. **Authorization** asks "what are you allowed to do?", and it has to be answered again for every sensitive action.

Most apps group permissions into **roles**: a customer can do these things, an admin those. That's called role-based access control. The **principle of least privilege** says each role gets only what it needs for its job and nothing more, so a mistake or a stolen account does as little damage as possible.

## How it works

Family Table has three roles, stored in the `role` column: `customer` (plans and lists), `teammate` (one store's restock and markdowns) and `admin` (head office: deals, products, analytics). The backend checks the role on every team and admin endpoint, and teammates only see their own `store_id`. The frontend also has a `Guard` component in `App.jsx` that hides pages a role can't use, but that's for convenience. The real protection is the backend check, because frontend code can be bypassed.

Here is that logic as a small Python function:

```python
PERMISSIONS = {
    "customer": {"view_plan"},
    "teammate": {"view_plan", "restock"},
    "admin": {"view_plan", "restock", "edit_deals"},
}

def can(user, action, store_id=None):
    if action not in PERMISSIONS[user["role"]]:
        return False
    if user["role"] == "teammate" and store_id != user["store_id"]:
        return False
    return True

sam = {"name": "Sam", "role": "teammate", "store_id": 3}
print(can(sam, "restock", store_id=3))
print(can(sam, "restock", store_id=5))
print(can(sam, "edit_deals"))
```

It prints `True`, `False`, `False`. Sam can restock his own store, not store 5, and can't edit deals at all. The second check is the one people forget: having the right role isn't enough, the record must also belong to you.

Example: In May 2019, security journalist Brian Krebs reported that First American Financial, a large US title insurance company, had left about 885 million documents reachable on its website, going back to 2003. They included bank account numbers and Social Security numbers. Each document had a web address ending in a number, and the site never checked who was asking: change the number by one and you saw a stranger's mortgage papers. No password cracking was needed, only a missing authorization check.

## Watch out for

Hiding a button is not a permission check. If the backend endpoint still answers, anyone can call it directly. Enforce every rule on the server, and test it: Family Table's tests sign in as each role and confirm the right doors open and close.

## Questions

Type: short
Q: Which question does authentication answer?
A: Who are you?
Also: who you are ; identity
Choices: What are you allowed to do? ; Which page is open? ; How fast is the server?
Why: Authentication is signing in; authorization is permission.

Type: short
Q: Which question does authorization answer?
A: What are you allowed to do?
Also: what you may do ; permissions
Choices: Who are you? ; Where is the server? ; What is your password?
Why: It's checked before each sensitive action, not just once.

Type: short
Q: What does the principle of least privilege say?
A: Each role gets only the access it needs
Also: give the minimum access needed
Choices: Admins should have every permission ; New users get admin by default ; Everyone shares one account
Why: Less access means less damage from a mistake or a stolen account.

Type: short
Q: Which Family Table role can see only one store's data?
A: teammate
Choices: customer ; admin ; guest
Why: Teammates are limited to their own `store_id`.

Type: short
Q: In the Python example, why is Sam refused at store 5?
A: He is a teammate for store 3, not store 5
Also: wrong store ; it's not his store
Choices: Teammates can't restock ; Sam isn't signed in ; Store 5 doesn't exist
Why: The role allows restocking, but the record must belong to his store.

Type: short
Q: What was missing at First American Financial in 2019?
A: A check of who was allowed to see each document
Also: an authorization check ; access control
Choices: Password hashing ; HTTPS ; A backup of the documents
Why: Changing a number in the address showed other people's records.

Type: explain
Q: Why isn't Family Table's frontend `Guard` component enough to protect the admin pages?
Model: The Guard only decides what the browser shows, and the user controls the browser. Someone can skip the page and call the admin endpoints directly, so the backend must check the role on every request.
Why: The server is the only place a rule can't be switched off by the user.
