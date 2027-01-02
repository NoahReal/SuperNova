---
id: owasp
title: The attacks every developer must stop
unit: ship
visuals: cmap:Access control ; SQL injection ; Cross-site scripting ; CSRF ; OWASP Top 10 | links
builds_on: testing-apps
sources: OWASP Top 10:2025, OWASP => https://top10.owasp.org/2025/ ;; Cross Site Scripting Prevention Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html ;; SQL Injection Prevention Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html ;; Cross-Site Request Forgery Prevention Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
---

## Why it matters

In this lesson: broken access control, injection, cross-site scripting, forged requests and risky packages.

The moment your app is online, strangers and automated tools will poke at it. It holds names, emails and bookings that people trusted you with. Most break-ins use well-known mistakes that you can prevent.

## The basic idea

Treat everything from outside as **untrusted**: forms, addresses, headers, cookies and other services. Check who may do what on the server, and never let data be read as code.

## How it works

The **OWASP Top 10** is a widely used list of web risks. In the 2025 edition, **broken access control** is first: changing `/bookings/41` to `/bookings/42` shows someone else's booking. Check ownership on every request.

**Injection** happens when input becomes part of a command. Pass values separately so the database never reads them as SQL:

Here is a safe query with psycopg, a PostgreSQL library for Python:

```python
cur.execute("SELECT * FROM bookings WHERE email = %s", (email,))
```

**Cross-site scripting**, or XSS, is input that becomes part of your page and runs in another visitor's browser. Show it as text:

```js
const item = document.createElement("li");
item.textContent = comment;
list.append(item);
```

React escapes text in braces for you. `dangerouslySetInnerHTML` switches that off, and a link built from input can carry a `javascript:` address.

**CSRF**, cross-site request forgery, is another site causing a signed-in browser to send a request to yours. `SameSite` cookies help, and frameworks offer CSRF tokens. Never change data on a GET.

Also on the list are unsafe settings, weak sign-in and risky **dependencies**. Turn off debug pages, use HTTPS, limit sign-in attempts, keep packages updated and keep secrets out of the code.

Example: A guest leaves this comment on the Ghost Stories tour: `<img src=x onerror="alert(1)">`. Put in with `innerHTML`, the broken image runs the script for every visitor, and real attack code could act as them. Put in with `textContent`, visitors just see those characters.

A **Content-Security-Policy** header is a useful second layer: it tells the browser which scripts may run. It does not replace safe output.

Before a release, walk through your app as an attacker would. Change every ID in an address, send each request while signed out and then as a different guest, and type markup into every box.

## Watch out for

Blocking a few bad words is not protection, because there are endless ways to write an attack. Use parameters for SQL and safe output for HTML.

Only test systems you own or have written permission to test. Trying these on someone else's site can be a crime.

## Questions

Type: short
Q: A guest changes the number in the address and sees another booking. What is this?
A: Broken access control
Choices: Cross-site scripting ; SQL injection ; A merge conflict
Why: The server returned the record without checking who was asking.

Type: short
Q: How should a value from a visitor get into an SQL query?
A: As a parameter, separate from the query text
Also: a parameterized query ; a placeholder ; parameters
Choices: Joined into the string ; Wrapped in quotation marks by hand ; Converted to uppercase first
Why: A parameter is always treated as data.

Type: short
Q: Which property safely puts a visitor's comment on the page?
A: textContent
Choices: innerHTML ; outerHTML ; insertAdjacentHTML
Why: The other three read the string as markup.

Type: short
Q: In React, which prop turns off automatic escaping?
A: dangerouslySetInnerHTML
Choices: className ; children ; key
Why: Its long name is a warning that the string is treated as HTML.

Type: short
Q: Another site makes your signed-in guest's browser send a cancel request. Which attack is that?
A: CSRF
Also: cross-site request forgery
Choices: XSS ; SQL injection ; Phishing by email
Why: The browser may attach the session cookie, so the request looks like the guest's.

Type: short
Q: Which request method should never change data?
A: GET
Choices: POST ; PUT ; DELETE
Why: Links and images cause GET requests without anyone meaning to act.

Type: explain
Q: Your form already blocks the characters used in attacks. Why must the server still use parameters and the page still use safe output?
Model: Anyone can send a request without your form, so browser checks can be skipped. Parameters and safe output work whatever the input contains, including text that no block list expected.
Why: The protection belongs where the data is used.
