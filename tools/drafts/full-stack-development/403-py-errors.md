---
id: py-errors
title: Functions, errors and files
unit: python
visuals: cmap:Exception ; try and except ; raise ; with ; JSON | links
builds_on: py-collections
sources: Errors and Exceptions, Python documentation => https://docs.python.org/3/tutorial/errors.html ;; Input and Output, Python documentation => https://docs.python.org/3/tutorial/inputoutput.html ;; json, Python documentation => https://docs.python.org/3/library/json.html
---

## Why it matters

In this lesson: raising errors, catching them, reading and writing files, and JSON.

Servers receive nonsense: a guest count of "two", a missing file, a date that does not exist. Your code has to refuse bad input clearly and keep running for everyone else.

## The basic idea

When Python cannot carry on, it **raises an exception**. The exception travels up through the functions that called yours until something **catches** it with `try` and `except`. If nothing does, the program stops and prints a **traceback**, the list of calls that led there. Read its last line first.

## How it works

```python
def parse_guests(text):
    guests = int(text)
    if guests < 1 or guests > 12:
        raise ValueError("Guests must be from 1 to 12")
    return guests
try:
    count = parse_guests("two")
except ValueError as error:
    print("Could not book:", error)
else:
    print("Booking for", count)
```

`int("two")` raises a `ValueError` by itself. Your own `raise` uses the same type for a number out of range, so one `except` handles both. The `else` part runs only when nothing was raised, and a `finally` part, if you add one, runs either way.

Catch the narrow type you expect. `except ValueError` lets a real bug, such as a misspelled name, still show itself.

A `with` block opens a file and closes it for you, even if something fails halfway. The `json` module turns lists and dictionaries into text and back:

```python
import json
with open("bookings.json", "w", encoding="utf-8") as file:
    json.dump([{"name": "Ava", "guests": 2}], file)
with open("bookings.json", encoding="utf-8") as file:
    bookings = json.load(file)
```

`"w"` means write, and it replaces whatever was there. `"a"` adds to the end, and leaving the mode out means read.

Example: The form sends `"15"`. `int` succeeds and gives 15, the range check fails, and your `raise` runs. Control jumps to the `except` line, which prints "Could not book: Guests must be from 1 to 12". The `else` part is skipped.

## Watch out for

A bare `except:` followed by `pass` hides every failure, including your own typos. The booking silently vanishes and nobody knows why. Catch specific types, and either handle the problem or let it rise.

Do not store live bookings in a JSON file. Two requests writing at once can overwrite each other. Files are fine for settings and exports, and a database, coming in the next unit, is the place for records.

## Questions

Type: short
Q: Which exception does int("two") raise?
A: ValueError
Choices: TypeError ; KeyError ; NameError
Why: The argument is the right type, text, but its value cannot be read as a number.

Type: short
Q: Which keyword reports a problem from inside your own function?
A: raise
Choices: throw ; except ; return error
Why: raise stops the function and sends the exception to whoever called it.

Type: short
Q: When does the else part of a try statement run?
A: Only when nothing was raised
Choices: Only after an error ; Every time ; Only when there is no except
Why: else holds the work that depends on the try part succeeding.

Type: short
Q: Why open a file inside a with block?
A: The file is closed for you, even if an error happens
Choices: The file is encrypted ; Errors are ignored inside it ; The file can never be overwritten
Why: with guarantees the clean-up runs however the block ends.

Type: short
Q: What does opening an existing file with mode "w" do to its contents?
A: Replaces them
Also: erases them ; overwrites them
Choices: Adds to the end ; Keeps them and reads only ; Raises an error
Why: Write mode starts from an empty file, so use "a" to append.

Type: short
Q: Which function reads JSON from an open file into Python objects?
A: json.load
Choices: json.dump ; json.open ; json.stringify
Why: load reads from a file, while dump writes to one.

Type: explain
Q: A booking handler is wrapped in except: pass so the site never crashes. What goes wrong?
Model: Every failure is swallowed, including bugs in your own code, so bookings can be lost while the guest thinks all is well. Catch only the errors you expect, tell the user, and let the rest be reported.
Why: An error you never see is one you cannot fix.
