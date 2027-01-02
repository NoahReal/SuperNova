---
id: case-interview
title: The analyst interview
unit: work
visuals: cmap:Case question ; Clarify ; Assumptions ; SQL test ; Think aloud | links
builds_on: ai-analyst
sources: Joins Between Tables, PostgreSQL documentation => https://www.postgresql.org/docs/current/tutorial-join.html ;; Aggregate Functions, PostgreSQL documentation => https://www.postgresql.org/docs/current/tutorial-agg.html ;; Built-in Aggregate Functions, SQLite documentation => https://www.sqlite.org/lang_aggfunc.html
---

## Why it matters

In this lesson: clarifying the question, planning aloud, writing the query, checking it and saying what it means.

Many analyst interviews include a case question or a short SQL test. Formats differ between employers, so ask what to expect. In each, people want to see how you think, not only whether you finish.

## The basic idea

Slow down at the start. Restate the question, ask what is unclear, say your plan, then do it and check it out loud.

## How it works

A useful order:

1. Restate: "You want to know which tour earned most in August?"
2. Clarify: do cancelled bookings count? Is it money taken or profit?
3. Plan: name the tables, the join, the filter and the grouping.
4. Write the simplest version first, then add to it.
5. Check: is the row count sensible, and does the total match?
6. Answer in a sentence, with what you would look at next.

Here are two invented tables, `tours(id, name, price)` and `bookings(id, tour_id, guests, status)`:

```sql
SELECT t.name, SUM(b.guests * t.price) AS sales
FROM bookings b
JOIN tours t ON t.id = b.tour_id
WHERE b.status = 'completed'
GROUP BY t.name
ORDER BY sales DESC;
```

The join brings each booking its price, `WHERE` drops cancellations, and `GROUP BY` gives one line per tour.

Example: Waterfront at 20 dollars has completed bookings of 4 and 9 guests, so 260. Food at 60 has one of 6, so 360. Ghosts at 25 has one of 7, so 175, and a cancelled booking of 8 that is left out. You might say, "Food brought in most, 360 against 260. That rests on a single booking, and food tours likely cost more to run, so I would check profit before pushing it."

Some cases have no data at all, such as "bookings fell last month, what would you look at?" Use the same order. Check that the fall is real, then split it by tour, day and channel, and say what each result would point to.

## Watch out for

Silence is the usual mistake. If you are stuck, say what you are trying and what you expected. Interviewers can often help only when they can hear where you are.

Don't bluff. "I haven't used window functions much, but here is how I would find out" is a good answer. Inventing a function is not.

Practise with a timer on public data, then explain your answer to a friend in under a minute.

## Questions

Type: short
Q: What should you do first with a case question?
A: Restate it and ask what is unclear
Also: clarify the question ; ask questions
Choices: Start typing the longest query you can ; Ask how much the job pays ; Draw a pie chart
Why: Answering the wrong question well still fails.

Type: short
Q: In the lesson's query, which clause leaves out cancelled bookings?
A: WHERE
Also: where
Choices: ORDER BY ; GROUP BY ; SELECT
Why: WHERE filters rows before they are added up.

Type: short
Q: Food tickets are 60 dollars and one completed booking has 6 guests. What are the sales?
A: 360
Also: 360 dollars
Choices: 66 ; 10 ; 260
Why: Sales are guests multiplied by price.

Type: short
Q: What does GROUP BY t.name produce?
A: One result row for each tour name
Choices: One row for each booking ; A single row for everything ; The rows sorted by name only
Why: Rows with the same name are gathered and summed together.

Type: short
Q: You don't know a function the interviewer mentions. What is the best reply?
A: Say so and explain how you would find out
Choices: Invent how it works ; Say nothing ; Change the subject
Why: Honesty plus a method shows how you would behave on the job.

Type: order
Q: Put these interview steps in order.
Items: Restate the question ; Clarify definitions ; Plan ; Write the query ; Check ; Answer
Why: Understanding comes before code, and checking comes before you claim a result.

Type: explain
Q: Your query shows Food earned the most from a single booking. Why would you say more than "Food is best"?
Model: One booking is too little to rely on, and money taken is not profit. Give the figure, name both limits and say what you would check next.
Why: Interviewers look for judgement about what a result can support.
