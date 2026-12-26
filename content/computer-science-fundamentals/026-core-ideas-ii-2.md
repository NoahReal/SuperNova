---
id: core-ideas-ii-2
title: Hash tables at work, from Python dictionaries to Git
unit: core-ideas-ii
visuals: photo:Hash table | links
builds_on: core-ideas-ii-1
photo_from: pre-course-computer-science/core-ideas-ii-2
sources: Hash table, Wikipedia => https://en.wikipedia.org/wiki/Hash_table ;; Git Internals: Git Objects, Pro Git (git-scm.com) => https://git-scm.com/book/en/v2/Git-Internals-Git-Objects ;; Hash function transition, Git documentation => https://git-scm.com/docs/hash-function-transition
---

## Why it matters

In this lesson: arrays vs linked lists, hash tables, recursion, Git, HTTP and databases.

Hashing is one of those ideas that, once you see it, you find everywhere: in every Python dictionary, in database indexes, in web caches and at the very heart of Git. Understanding it explains why some lookups are instant and how Git can tell in a blink whether any file in a huge project changed.

## The basic idea

An **array** gives instant access by position, but you rarely know the position of what you want. You know a name, an email or a product code. A **hash table** bridges the gap. A **hash function** turns the key into a number, and that number, reduced to the size of an underlying array, picks a slot. Lookup becomes: hash the key, jump to the slot, check. That is O(1) on average, whether the table holds ten items or ten million.

Two keys can share a slot, a **collision**. Tables keep collisions rare by growing: when they get too full (the **load factor** passes a threshold), they allocate a bigger array and move every item. Each move is costly, but it happens rarely enough that inserts stay O(1) on average. A **linked list** of items per slot is one classic way to handle the collisions that remain.

A good hash function spreads keys evenly and always gives the same output for the same input. **Cryptographic** hashes such as SHA-1 and SHA-256 add a stronger promise: it should be practically impossible to find two inputs with the same hash.

That promise is what **Git** relies on. Git doesn't name stored files by their filenames. It names each piece of content by its hash, and folders are lists of those hashes, so a commit's hash depends on every file inside it, found by walking the folder tree recursively. **HTTP** caches and **databases** use the same trick to spot whether data has changed.

## How it works

Example: Compute the ID Git gives a file containing `hello` and a newline. Git hashes a short header, the word `blob`, the size in bytes and a zero byte, followed by the content.

```python
import hashlib

def git_blob_id(text):
    data = text.encode()
    header = f"blob {len(data)}\0".encode()
    return hashlib.sha1(header + data).hexdigest()

print(git_blob_id("hello\n"))
print(git_blob_id("hello!\n"))
```

The first line prints `ce013625030ba8dba906f756967f9e9ca394464a`, exactly what the command `git hash-object` gives for the same file. Adding one exclamation mark gives a completely different ID beginning `4effa19f`. Because identical content always gets the same ID, Git stores a file once even if it appears in a thousand commits, and comparing two versions of a project starts by comparing a few hashes.

## Watch out for

SHA-1 is no longer considered safe against deliberate attack. In 2017, Google and CWI Amsterdam published two different PDF files with the same SHA-1 hash. Git added defences against that technique and supports SHA-256 for new repositories, but most repositories still use SHA-1.

## Questions

Type: short
Q: How does a hash table find the slot for a key?
A: It runs the key through a hash function to get a slot number
Also: hashes the key ; hash function picks the slot
Choices: It searches every slot in order ; It sorts the keys first ; It asks the database
Why: Jumping straight to the slot is what makes lookups about O(1).

Type: short
Q: What does a hash table do when its load factor gets too high?
A: Grows into a bigger array and moves the items
Also: resizes ; rehashes
Choices: Deletes the oldest items ; Stops accepting new keys ; Switches to binary search
Why: More slots keep collisions rare.

Type: short
Q: Which property must every hash function have?
A: The same input always gives the same output
Also: deterministic
Choices: It must be reversible ; It must output text only ; It must be slow
Why: Otherwise you could never find a key where you stored it.

Type: short
Q: How does Git name the content it stores?
A: By a hash of the content
Also: by its SHA-1 hash ; content hash
Choices: By the filename ; By the date it was saved ; By a random number
Why: Identical content always gets the same ID, so it is stored once.

Type: short
Q: What does Git hash, together with the file's content, to make a blob ID?
A: A header with the word blob and the size in bytes
Also: blob header ; "blob" and the length
Choices: The author's email address ; The current time ; The filename and folder
Why: The example adds "blob 6" and a zero byte before "hello" and a newline.

Type: short
Q: What happened to SHA-1 in 2017?
A: Researchers published two different files with the same SHA-1 hash
Also: a collision was found ; SHAttered
Choices: It was proven unbreakable ; It became the standard for passwords ; It was replaced by MD5
Why: Google and CWI Amsterdam's collision showed SHA-1 is no longer safe against attack.

Type: explain
Q: Why can Git quickly tell whether anything changed between two commits of a huge project?
Model: Each folder is stored as a list of the hashes of its contents, and the commit points to the hash of the top folder. If any file changes, its hash changes, which changes every folder hash above it, so comparing two top-level hashes shows at once whether anything differs and where to look.
Why: Hashes summarize large data in a small, comparable fingerprint.
