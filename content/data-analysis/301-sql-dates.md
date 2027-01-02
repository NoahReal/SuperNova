---
id: sql-dates
title: Grouping by day, month and season
unit: sql
visuals: cmap:strftime ; date_trunc ; Month ; Weekday ; Date range | links
builds_on: sheet-pivot
sources: Date And Time Functions, SQLite => https://www.sqlite.org/lang_datefunc.html ;; Date/Time Functions and Operators, PostgreSQL => https://www.postgresql.org/docs/current/functions-datetime.html
---

## Why it matters

In this lesson: months, weekdays, date ranges and seasons.

Almost every business question has time in it. Which month was busiest? Do Saturdays beat Fridays? Was this summer better than last? A table holds single dates, so you have to group them into the periods people ask about. The grouping you pick decides which patterns you can see, and which ones stay hidden.

## The basic idea

You know `GROUP BY` collects rows that share a value. To group by month, first **turn each date into its month**, then group by that.

## How it works

The function depends on the database. SQLite, which runs the practice labs here, uses `strftime`: you give it a pattern and a date.

| Pattern | Gives |
| %Y-%m | 2026-07 |
| %Y | 2026 |
| %m | 07 |
| %w | Weekday, 0 for Sunday to 6 for Saturday |

PostgreSQL uses `date_trunc('month', day)` to round a date down to the start of its month, and `extract(month from day)` or `extract(dow from day)` to pull out one part.

A **season** is just a range. Filter from the first day included to the first day excluded: `day >= '2026-06-01' AND day < '2026-09-01'`. You never have to remember whether a month has 30 or 31 days.

Example: A bookings table has one row per booking with `day`, `guests` and `status` (invented data). This counts guests by month, leaving out cancellations:

```
SELECT strftime('%Y-%m', day) AS month,
       SUM(guests) AS guests
FROM bookings
WHERE status <> 'cancelled'
GROUP BY month
ORDER BY month;
```

With six paid bookings, June shows 4 guests, July 6 + 9 + 12 = 27, and August 5 + 14 = 19. A cancelled booking of 2 in July is left out.

The same data answers the weekday question. Group by `strftime('%w', day)` instead and the six bookings split into two groups: 18 guests on Fridays (code 5) and 32 on Saturdays (code 6). Before you call Saturday better, count how many Fridays and Saturdays had tours at all. A day with more departures will usually have more guests.

## Watch out for

Grouping by month number alone, `%m`, adds July 2025 to July 2026. Keep the year in the label unless you truly want all Julys together. A month with no bookings also vanishes from the result and does not show as 0, so a chart can quietly skip it. And if times are stored in UTC, an evening tour can land on the next day. Convert to local time before grouping.

## Questions

Type: short
Q: Which SQLite function turns a date into its year and month?
A: strftime
Choices: date_trunc ; substring_month ; month_of
Why: strftime formats a date by the pattern you give it.

Type: short
Q: What does the pattern %Y-%m give for 2026-07-31?
A: 2026-07
Choices: 07-2026 ; 2026-31 ; July
Why: %Y is the four-digit year and %m the two-digit month.

Type: short
Q: In PostgreSQL, what does `date_trunc('month', day)` return for a day in August 2026?
A: The start of August 2026
Choices: The number 8 ; The last day of August ; The name August
Why: Truncating rounds down to the beginning of the period.

Type: short
Q: Which condition selects all of June, July and August 2026?
A: day >= '2026-06-01' AND day < '2026-09-01'
Choices: day >= '2026-06-01' AND day < '2026-08-01' ; day > '2026-06-01' AND day < '2026-08-31' ; day = '2026-06' OR day = '2026-08'
Why: Include the first day and stop before the day after the period.

Type: short
Q: What goes wrong if you group two years of data by `%m` only?
A: The same months from both years are added together
Choices: The query refuses to run ; Every month shows zero ; The days are sorted backwards
Why: Without the year, both Julys share the label 07.

Type: short
Q: A month had no bookings. How does it appear in this GROUP BY result?
A: It is missing altogether
Choices: As a row with 0 ; As a row with an error ; As the previous month repeated
Why: A group only exists if at least one row belongs to it.

Type: explain
Q: Why should you filter out cancelled bookings before you sum guests by month, and say so in your report?
Model: Cancelled guests never came, so counting them makes busy months look busier than they were. Saying so lets a reader compare your number with others and understand any difference.
Why: The rows you leave out are part of the definition of the number.
