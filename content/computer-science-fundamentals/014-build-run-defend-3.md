---
id: build-run-defend-3
title: SQL injection, cross-site scripting and least privilege
unit: build-run-defend
visuals: photo:SQL injection | links
builds_on: build-run-defend-2
photo_from: software-cloud-cybersecurity/build-run-defend-3
sources: SQL injection, Wikipedia => https://en.wikipedia.org/wiki/SQL_injection ;; Cross-site scripting, Wikipedia => https://en.wikipedia.org/wiki/Cross-site_scripting ;; OWASP Top Ten, OWASP => https://owasp.org/www-project-top-ten/ ;; Principle of least privilege, Wikipedia => https://en.wikipedia.org/wiki/Principle_of_least_privilege
---

## Why it matters

In this lesson: SQL injection, cross-site scripting (XSS), password hashing, least privilege, zero trust, ransomware and DDoS.

Many of the biggest data breaches didn't need genius hackers. They used mistakes that have been well known for over 25 years and take one line of code to prevent. If you ever build a website, these are the holes you are most likely to leave open.

## The basic idea

Both of the classic web attacks come from the same root error: treating text a user typed as if it were code.

**SQL injection** happens when a program builds a database query by pasting user input into it. An attacker types something that closes the intended text and adds their own SQL, which can read, change or delete data. The fix is a **parameterized query**: the query and the data are sent separately, so the input is always treated as a value, never as SQL. In 2015 the UK telecom company TalkTalk had the personal data of about 157,000 customers stolen through SQL injection on an old web page, and the UK's data regulator fined it £400,000.

**Cross-site scripting** (XSS) happens when a site shows user input on a page without making it safe. If a comment contains a `<script>` tag and the page displays it raw, every visitor's browser runs the attacker's script, which can steal their login session. The fix is to **escape** output so `<` shows as a character instead of starting a tag, and to use a Content Security Policy that limits which scripts may run.

**Least privilege** means every account and program gets only the access it needs. A web app that only reads product listings shouldn't log in to its database as an administrator. **Zero trust** extends that idea: check every request, even from inside the company network. Passwords should be stored with slow, salted hashes. **Ransomware** encrypts files and demands payment, and a **DDoS** attack floods a service with traffic from many machines at once.

## How it works

Example: A login search pastes what the user typed straight into SQL.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, balance INTEGER)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("ana", 50), ("ben", 900)])

typed = "nobody' OR '1'='1"
unsafe = f"SELECT * FROM users WHERE name = '{typed}'"
print(db.execute(unsafe).fetchall())
safe = "SELECT * FROM users WHERE name = ?"
print(db.execute(safe, (typed,)).fetchall())
```

The unsafe query becomes `WHERE name = 'nobody' OR '1'='1'`, which is true for every row, so it prints both users and their balances. The parameterized query looks for a user literally named `nobody' OR '1'='1` and prints `[]`.

## Watch out for

Trying to filter out "dangerous" characters yourself is not a fix. Attackers know dozens of encodings and tricks to slip past homemade filters. Use parameterized queries for SQL and your framework's built-in escaping for HTML, every time.

## Questions

Type: short
Q: What is the shared root cause of SQL injection and XSS?
A: Treating user input as code
Also: trusting user input ; mixing data and code
Choices: Weak Wi-Fi passwords ; Slow servers ; Using too many databases
Why: In both, text an attacker typed ends up being run.

Type: short
Q: What is the standard fix for SQL injection?
A: Parameterized queries
Also: prepared statements ; placeholders
Choices: Longer passwords ; Faster servers ; Hiding the database's name
Why: The input is sent separately and is always treated as a value.

Type: short
Q: In the example, why does the unsafe query return every user?
A: The added OR '1'='1' is true for every row
Also: the condition is always true
Choices: The database ignores the WHERE clause ; Ana and Ben share a password ; SQLite always returns all rows
Why: The injected text turned the filter into a condition that always holds.

Type: short
Q: In an XSS attack, whose browser runs the attacker's script?
A: Other visitors to the page
Also: visitors ; the victims
Choices: Only the attacker's ; The database server's ; Nobody's
Why: The script is stored in the page and runs for everyone who views it.

Type: short
Q: What does escaping output do to stop XSS?
A: Makes characters like < display as text instead of starting code
Also: turns tags into plain text
Choices: Deletes the whole comment ; Encrypts the page ; Speeds up the page
Why: An escaped script tag is shown on screen but never runs.

Type: short
Q: About how many TalkTalk customers had data stolen in the 2015 SQL injection attack?
A: About 157,000
Also: 157,000 ; 156,959
Choices: About 1,500 ; About 15 million ; About 1.5 billion
Why: The UK regulator fined TalkTalk £400,000 for failing to fix a known weakness.

Type: explain
Q: Why should a web app that only displays products connect to its database with a read-only account?
Model: If an attacker finds a flaw such as SQL injection, they can only do what that account is allowed to do. A read-only account can't delete tables or change prices, so least privilege limits the damage even when another defence fails.
Why: Security works in layers, so one mistake shouldn't hand over everything.
