---
id: extended-core-3
title: Strings, Booleans, arrays and return values
unit: extended-core
visuals: photo:String | links
builds_on: extended-core-2
photo_from: pre-course-computer-science/extended-core-3
sources: String (computer science), Wikipedia => https://en.wikipedia.org/wiki/String_(computer_science) ;; Boolean data type, Wikipedia => https://en.wikipedia.org/wiki/Boolean_data_type ;; Zero-based numbering, Wikipedia => https://en.wikipedia.org/wiki/Zero-based_numbering ;; Text sequence type (str), Python documentation => https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str
---

## Why it matters

In this lesson: strings, Booleans, arrays, indexes, loops, conditionals, functions and return values.

Most everyday programming is moving text and lists around: checking a postal code, sorting names, deciding whether a password is long enough. These few data types and tools do almost all of that work, in nearly every language.

## The basic idea

A **string** is a sequence of characters, written in quotes: `"Charlottetown"`. Each character has a position called an **index**. Most languages, including Python, JavaScript, Java and C, start counting at **0**, so the first character is at index 0 and the last is at index length minus 1. Python also lets you count from the end with negative indexes: `-1` is the last character. A **slice** such as `city[0:7]` takes characters from index 0 up to, but not including, index 7.

A **Boolean** has only two values, true or false, named after the English mathematician George Boole, who wrote an algebra of logic in 1847 and 1854. Comparisons such as `age >= 18` produce Booleans, and `and`, `or` and `not` combine them. **Conditionals** use Booleans to pick a path.

An **array** (a `list` in Python) holds many values in order, also numbered from 0. **Loops** walk through strings and arrays one item at a time.

A **function** takes inputs and can hand back a **return value**. Returning is different from printing: `print` shows something on screen for a person, while `return` gives a value back to the code that called the function, so it can be stored, compared or passed on.

## How it works

Example: Index a city name, then write a function that returns whether a phrase is a palindrome, reading the same both ways once you ignore case, spaces and punctuation.

```python
def is_palindrome(text):
    letters = [c.lower() for c in text if c.isalpha()]
    return letters == letters[::-1]

city = "Charlottetown"
print(city[0], city[-1], city[0:7], len(city))
print(is_palindrome("Racecar"), is_palindrome("Was it a car or a cat I saw?"), is_palindrome(city))
```

The first line prints `C n Charlot 13`: the first character, the last, the first seven and the length. The function loops through the text, keeps only letters in lower case, and builds an array. `letters[::-1]` is that array reversed. Comparing the two with `==` produces a Boolean, which the function returns. The second line prints `True True False`. The same indexing works in JavaScript: `"Charlottetown".slice(0, 7)` also gives `"Charlot"`.

## Watch out for

The most common slip is the **off-by-one error**. "Charlottetown" has 13 characters, but its last index is 12, not 13. Asking for `city[13]` raises an `IndexError` in Python; in JavaScript it quietly gives `undefined`, which can cause stranger bugs later.

## Questions

Type: short
Q: In Python and JavaScript, what index does the first character of a string have?
A: 0
Also: zero ; index 0
Choices: 1 ; -1 ; It depends on the string's length
Why: Most languages count positions from zero.

Type: short
Q: What does "Charlottetown"[-1] give in Python?
A: "n"
Also: n
Choices: "C" ; "w" ; An error
Why: Negative indexes count back from the end, so -1 is the last character.

Type: short
Q: What does the slice city[0:7] return when city is "Charlottetown"?
A: "Charlot"
Also: Charlot
Choices: "Charlott" ; "harlott" ; "Charlottetown"
Why: A slice includes the start index and stops just before the end index.

Type: short
Q: Who is the Boolean type named after?
A: George Boole
Also: Boole
Choices: Alan Turing ; Ada Lovelace ; Blaise Pascal
Why: Boole wrote an algebra of true-and-false logic in the 1840s and 1850s.

Type: short
Q: What is the difference between print and return in a function?
A: print shows text on screen, while return hands a value back to the calling code
Also: return gives the value back
Choices: They do the same thing ; return shows text and print saves it ; print ends the program
Why: Only a returned value can be stored or used by other code.

Type: short
Q: What is the last valid index of a 13-character string?
A: 12
Also: twelve
Choices: 13 ; 14 ; 0
Why: Counting from 0, the last index is the length minus 1.

Type: explain
Q: Why does is_palindrome keep only letters and lower-case them before comparing?
Model: Phrases like "Was it a car or a cat I saw?" are palindromes only if you ignore spaces, punctuation and capital letters. Without that cleanup, "W" and "w" or a question mark would make the forward and reversed versions differ and the function would wrongly return False.
Why: Cleaning input first makes the comparison test what you actually mean.
