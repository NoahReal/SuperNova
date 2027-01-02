---
id: ai-analyst
title: Using AI for analysis, and checking it
unit: work
visuals: cmap:AI model ; Prompt ; Hallucination ; Verification ; Private data | links
builds_on: data-ethics
sources: Generative AI Profile (NIST AI 600-1), National Institute of Standards and Technology => https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf ;; Privacy regulators launch generative AI principles, Office of the Privacy Commissioner of Canada => https://www.priv.gc.ca/en/opc-news/news-and-announcements/2023/nr-c_231207/
---

## Why it matters

In this lesson: what to hand to AI, how to ask, what goes wrong and how to check.

AI tools can write a formula, a query or a pandas script in seconds. They can also give a wrong answer in the same confident voice as a right one. Your name is on the result, so checking is your job.

## The basic idea

Treat the AI as a fast assistant whose work you review. Let it draft the method, then prove the result yourself with something you can see.

## How it works

AI is useful for explaining an error message, drafting SQL, suggesting checks and tightening a paragraph. It is weak wherever it lacks facts about your data, such as what "guests" means or whether cancelled bookings are still in the table.

So give it the facts: the column names and types, a few invented sample rows, the definition of each measure and what you expect back. Then ask for the code, not just the number, so you can read it and run it again.

A **hallucination** is content that sounds right and is false. NIST calls this confabulation. In analysis it can look like a column that does not exist, a made-up function or a total that was never computed.

Check in layers:

- Run it on a tiny case whose answer you can work out by hand.
- Compare row counts before and after each join or filter.
- Match a total against another source.
- Read every line, and ask about any you can't explain.

Example: You ask for August sales per tour, with invented data, and the query joins bookings to a table of tour prices. It returns 1,940 in total, but the booking system says 970. The total is exactly double. The price table holds two rows for each tour, last year's and this year's, and the query matched both. Nothing raised an error. One comparison with a known total caught it.

Keep what worked. Save the checked query with a note of what you asked, what you changed and how you tested it, so next month starts from something proven.

## Watch out for

Don't paste guest names, emails, payment details or health notes into a tool unless your organisation has approved it for that data. Canadian privacy regulators have published principles for generative AI, and privacy duties still apply when a tool does the work. Invented rows with the same columns are usually enough.

An AI's assurance that it checked its answer is not a check. Neither is asking the same tool again and getting the same reply.

## Questions

Type: short
Q: What should you ask an AI for so that you can verify its result?
A: The code it used
Also: the code ; the query ; the formula
Choices: A more confident tone ; Only the final number ; A longer summary
Why: Code can be read, tested and run again, while a bare number cannot.

Type: short
Q: What is a hallucination in AI output?
A: Content that sounds right but is false
Choices: A very slow reply ; An error message in red ; A chart with bright colours
Why: The danger is that nothing about the wording warns you.

Type: short
Q: What is the best first test of an AI-written query?
A: Run it on a tiny case you can work out by hand
Also: a small known example ; test it on a small case
Choices: Check that it is long ; Ask the AI if it is sure ; Run it on the largest table
Why: You know the right answer in advance, so a mistake shows at once.

Type: short
Q: A report shows sales of 1,940 and the booking system shows 970. What likely happened in the join?
A: Each booking matched two rows and was counted twice
Also: double counting ; rows were duplicated
Choices: Half the bookings were dropped ; The prices were in another currency ; The dates were sorted backwards
Why: A total that is exactly double points to duplicated rows.

Type: short
Q: What can you usually share in place of real guest records?
A: Invented rows with the same columns
Also: fake sample rows ; made-up data
Choices: The real rows with one name removed ; A photo of the screen ; The database password
Why: The tool only needs the shape of the data to write code.

Type: short
Q: Who is responsible for a wrong figure that an AI produced and you sent?
A: You
Also: the analyst ; me
Choices: Nobody ; The reader ; The price table
Why: Sending a result is saying you stand behind it.

Type: explain
Q: An AI gives you a churn query that runs without errors. Why is that not enough, and what would you check?
Model: Running shows only that the syntax is valid, not that it answers your question. Check the definitions it assumed, compare row counts and totals, and test it on a few records whose result you know.
Why: Silent logic mistakes are far more dangerous than ones that stop the program.
