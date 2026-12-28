---
id: core-ideas-ii-2
title: Structures, history and requests: how a small web app fits together
unit: core-ideas-ii
visuals: photo:Hash table | links
builds_on: core-ideas-ii-1
sources: Git, Wikipedia => https://en.wikipedia.org/wiki/Git ;; Client–server model, Wikipedia => https://en.wikipedia.org/wiki/Client%E2%80%93server_model ;; Hash table, Wikipedia => https://en.wikipedia.org/wiki/Hash_table ;; sqlite3, Python documentation => https://docs.python.org/3/library/sqlite3.html
---

## Why it matters

In this lesson: arrays vs linked lists, hash tables, recursion, Git, HTTP and databases.

These sound like six separate topics, but almost any app uses all of them at once. A page is requested over HTTP, the server looks up rows in a database, the code holds them in lists and dictionaries, and Git records every change to that code. See how they connect and each one is easier to remember.

## The basic idea

Inside a program, data sits in structures. An **array** gives instant access by position. A **linked list** makes inserting easier once you are at the right spot. A **hash table** finds a value from its key, such as a student from a student number, in about the same time however large it gets. **Recursion**, a function that calls itself on a smaller piece, suits data nested inside other data, like folders within folders.

Around the program are three tools. **Git**, created by Linus Torvalds in 2005, is **version control**: it saves snapshots called **commits**, so you can compare versions, undo mistakes and combine work from several people.

**HTTP** is how browsers and servers talk. The **client** (your browser) sends a **request**, such as "GET /students/2." The **server** sends back a **response** with a status code, such as 200 for success or 404 for not found.

A **relational database** keeps data in tables. Each row has a **primary key**, a value that identifies that row and no other.

## How it works

Example: Store two students who share a name. This uses SQLite, a small database built into Python.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("INSERT INTO students VALUES (1, 'Maya Chen')")
db.execute("INSERT INTO students VALUES (2, 'Maya Chen')")

try:
    db.execute("INSERT INTO students VALUES (2, 'Omar Ali')")
except sqlite3.IntegrityError as error:
    print(error)
```

Two Mayas are fine, because names can repeat. The third insert is refused and prints `UNIQUE constraint failed: students.id`, because id 2 is taken. Now picture a web page asking for `/students/2`. The browser sends the request, the server asks the database for the row with id 2, and exactly one Maya comes back. If the server searched by name instead, it would get two rows and have to guess.

## Watch out for

A Git commit is saved on your own computer. It is not a backup until you **push** it to another machine, such as a server that hosts your repository. If your laptop dies before you push, those commits die with it. And commit only files you mean to share: a password stays in the history even after you delete it from the latest version.

## Questions

Type: short
Q: Who created Git, and in what year?
A: Linus Torvalds in 2005
Also: Torvalds, 2005
Choices: Tim Berners-Lee in 1991 ; Bill Gates in 1985 ; Grace Hopper in 1952
Why: Torvalds, who also started Linux, wrote it to manage changes to shared source code.

Type: short
Q: In HTTP, which side sends the request?
A: The client
Also: the browser ; client
Choices: The server ; The database ; The primary key
Why: The client asks and the server answers with a response.

Type: short
Q: Why is a person's name a poor primary key?
A: Two people can have the same name
Also: names can repeat ; it is not unique
Choices: Names are too short to store ; Databases cannot store text ; Names cannot be sorted
Why: A primary key must identify one row and only one.

Type: short
Q: What happened when the code tried to insert a second row with id 2?
A: The database refused it
Also: an error ; UNIQUE constraint failed
Choices: The first row was replaced ; Both rows were kept ; The id was changed to 3
Why: The database enforces the primary key for you, so duplicates cannot slip in.

Type: short
Q: Which structure would you pick to find a student from a student number quickly?
A: A hash table
Also: dictionary ; hash map
Choices: A linked list ; A stack ; An unsorted array
Why: The key leads almost directly to the value, however many students there are.

Type: short
Q: Which technique naturally fits adding up file sizes in folders within folders?
A: Recursion
Also: a recursive function
Choices: Version control ; Hashing ; A status code
Why: Each folder is a smaller version of the same problem, and a single file is the base case.

Type: short
Q: When does a Git commit become safe from your laptop breaking?
A: After you push it to another machine
Also: when it is pushed ; after git push
Choices: As soon as you save the file ; As soon as you commit ; When you write the commit message
Why: Commits stay on your own computer until you push them.
