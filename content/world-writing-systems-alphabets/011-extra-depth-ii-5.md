---
id: extra-depth-ii-5
title: Two ways to type café: scripts, spelling and Unicode
unit: extra-depth-ii
visuals: photo:Geʽez | links
builds_on: extra-depth-ii-4
sources: Unicode, Wikipedia => https://en.wikipedia.org/wiki/Unicode ;; Unicode equivalence, Wikipedia => https://en.wikipedia.org/wiki/Unicode_equivalence ;; Geʽez script, Wikipedia => https://en.wikipedia.org/wiki/Ge%CA%BDez_script ;; Tifinagh, Wikipedia => https://en.wikipedia.org/wiki/Tifinagh
---

## Why it matters

In this lesson: Ethiopic, Tifinagh, writing direction, orthography, digraphs, diacritics, printing and Unicode.

Have you ever had a name with an accent rejected by a form, or opened a message full of empty boxes? Those are the seams between human writing and the machines that store it. To see why they show, you need to know how varied writing is and how computers try to cover all of it.

## The basic idea

**Ethiopic**, also called Geʽez script, writes Amharic, Tigrinya and other languages of Ethiopia and Eritrea. It is an **abugida**: each sign is a consonant with a vowel built in, changed slightly for each of seven vowels. So ለ is lä and ላ is la. **Tifinagh** writes Amazigh (Berber) languages. The Tuareg of the Sahara kept a traditional form alive, and Morocco adopted a modern version in 2003.

**Direction** varies. English runs left to right, Arabic and Hebrew right to left. Some ancient Greek texts, such as the law code carved on a wall at Gortyn in Crete, change direction on every line, called **boustrophedon**, "as the ox turns" when ploughing. The letters in the reversed lines are mirrored as well.

**Orthography** is a language's agreed spelling system. A **digraph** is two letters working as a unit, like *sh* or *th*. A **diacritic** is a mark added to a letter, as in é, ñ or ü. After **printing** spread through Europe in the 1400s, spelling slowly settled down, because printers needed consistent habits. English pronunciation kept moving, though, which is why *knight* has letters nobody says any more.

**Unicode** gives every character a number, its **code point**. Version 18.0, released in September 2026, defines 172,808 characters in 175 scripts. **UTF-8**, the most common way to store them, uses one to four bytes for each.

## How it works

Example: Type "café" in two ways and ask Python about it.

```python
import unicodedata

one = "caf\u00e9"       # é as a single character
two = "cafe\u0301"      # plain e, then a combining accent
print(one, two, one == two)
print(len(one), len(two))
print(unicodedata.normalize("NFC", two) == one)
```

Both look like café on screen. Python prints `False` for the comparison, then `4 5`, because the first has four code points and the second has five. A search for one could miss the other. The fix is **normalization**, which rewrites text into one standard form; after it, the last line prints `True`.

The two versions exist for a reason. Older character sets already had é as one unit, so Unicode kept it. Separate accents let you build letters for languages that never got ready-made ones.

In bytes, the first version takes five in UTF-8 (one each for c, a and f, two for é), while each Tifinagh or Ethiopic letter takes three.

## Watch out for

Unicode decides which characters exist, and a **font** draws them. An empty box usually means your font has no picture for that code point, not that the message is damaged. And a diacritic is not decoration. In French, *ou* means "or" and *où* means "where," so dropping the accent changes the word.

## Questions

Type: short
Q: What does boustrophedon writing do at the end of each line?
A: It changes direction
Also: it reverses ; switches direction
Choices: It skips a line ; It repeats the last word ; It changes to a different script
Why: The name compares it to an ox turning at the end of a furrow.

Type: short
Q: What is a digraph?
A: Two letters working as a unit, like sh
Also: two letters for one sound
Choices: A mark above a letter ; A letter with two meanings ; A word spelled in two ways
Why: English also uses th, ch and ph this way.

Type: short
Q: Why can two copies of "café" look the same but fail to match?
A: One may use a single é and the other an e plus a separate accent
Also: different code points ; é can be encoded two ways
Choices: One is in capital letters ; One is written right to left ; One uses a larger font
Why: The computer compares code points, and here the two lists differ.

Type: short
Q: What is it called when text is rewritten into one standard Unicode form?
A: Normalization
Also: normalisation ; NFC
Choices: Romanization ; Compilation ; Encryption
Why: Searches and comparisons become reliable once both texts are normalized.

Type: short
Q: In Ethiopic script, what is built into each basic consonant sign?
A: A vowel
Also: an inherent vowel
Choices: A tone ; A number ; A capital form
Why: That is what makes it an abugida, like many scripts of South Asia.

Type: short
Q: Which country officially adopted a modern form of Tifinagh in 2003?
A: Morocco
Choices: Ethiopia ; Egypt ; Eritrea
Why: It is used there for Standard Moroccan Amazigh.

Type: short
Q: You receive a message with empty boxes in place of letters. What is the most likely cause?
A: Your font has no picture for those characters
Also: missing font ; the font lacks those glyphs
Choices: The sender used the wrong language ; Unicode has too few numbers ; The message was sent twice
Why: The code points arrived correctly, and only the drawing is missing.

Type: explain
Q: Why does English spelling often match pronunciation so badly?
Model: Printers and later dictionaries settled the spelling of many words while pronunciation went on changing. Letters that were once spoken, such as the k in knight, stayed on the page after people stopped saying them. The spelling is a snapshot of older speech.
Why: Writing is easier to freeze than speech.
