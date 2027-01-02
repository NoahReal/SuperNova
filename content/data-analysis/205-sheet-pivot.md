---
id: sheet-pivot
title: Pivot tables
unit: sheets
visuals: cmap:Pivot table ; Rows ; Columns ; Values ; Refresh | links
builds_on: sheet-lookup
sources: Create a PivotTable to analyze worksheet data, Microsoft Support => https://support.microsoft.com/en-us/Excel/get-started/create-a-pivottable-to-analyze-worksheet-data ;; Refresh PivotTable data, Microsoft Support => https://support.microsoft.com/en-US/Excel/refresh-pivottable-data ;; Create and use pivot tables, Google Docs Editors Help => https://support.google.com/docs/answer/1272900
---

## Why it matters

In this lesson: rows, columns, values and keeping the result up to date.

Your manager asks for guests by tour. Then by month. Then by tour and month, paid only. Writing new formulas each time is slow. A pivot table rearranges the same data in a few clicks.

## The basic idea

A **pivot table** groups a long list and calculates one number for each group. You choose what goes down the side, what goes across the top and what gets calculated. It does the same job as a table of COUNTIFS and SUMIFS, without writing any of them.

## How it works

Start with a tidy table: one header row, one record per row, no blank rows or totals inside it. Click in the data, then choose Insert and PivotTable in Excel, or Insert and Pivot table in Google Sheets. Then place your fields:

- **Rows**: the groups down the side, such as Tour.
- **Columns**: a second split across the top, such as Paid.
- **Values**: what to calculate, such as the sum of Guests.
- **Filters**: which records to include, such as July only.

Check the calculation each value uses. A count of bookings and a sum of guests can both look reasonable and mean different things.

Example: Take six bookings (invented data): three for Ghosts with 9, 4 and 14 guests, two for Food with 6 and 8, and one for Waterfront with 12. The bookings of 4 and 8 are unpaid. With Tour in Rows, Paid in Columns and sum of Guests in Values, you get:

| Tour | No | Yes | Total |
| Food | 8 | 6 | 14 |
| Ghosts | 4 | 23 | 27 |
| Waterfront | 0 | 12 | 12 |
| Total | 12 | 41 | 53 |

A real pivot table may leave the empty cell blank where this shows 0. The grand total, 53, matches a plain SUM of the guest column, which is your check that nothing was left out.

From here you can drag fields around to ask new questions. Move Paid to Filters and choose yes to see paid guests only. Change the calculation to Average to see the typical booking size instead of the total. The source list never changes, so you can experiment freely.

## Watch out for

A pivot table may not update the moment the data changes. Some recent versions of Excel can refresh it for you, but in many you right-click the table and choose **Refresh**. New rows added below the original range can be missed too. Turning your data into a table first (Insert, then Table, in Excel) lets the range grow. And check the spellings: "Ghost" and "Ghosts" become two rows.

## Questions

Type: short
Q: What does a pivot table do?
A: Groups records and calculates a number for each group
Choices: Corrects spelling in the raw data ; Draws a map of the tours ; Locks the file with a password
Why: It is a summary built from your list without hand-written formulas.

Type: short
Q: You want one line per tour down the side. Where does the Tour field go?
A: Rows
Choices: Values ; Filters ; Columns
Why: Rows makes the groups that run downward.

Type: short
Q: You want total guests, not the number of bookings. Which calculation do you need?
A: Sum of Guests
Choices: Count of Guests ; Count of Tour ; Average of Date
Why: A count says how many rows, while a sum adds what is in them.

Type: short
Q: Which source table is ready for a pivot?
A: One header row and one record per row
Choices: A total after every few rows ; Two header rows and merged cells ; A blank row between weeks
Why: Totals and gaps inside the data get counted or cut off.

Type: short
Q: You corrected a booking but the pivot shows the old total. What should you try?
A: Refresh the pivot table
Choices: Retype the total by hand ; Delete the header row ; Sort the raw data twice
Why: Many versions keep the old summary until refreshed.

Type: short
Q: How can you check that a pivot left nothing out?
A: Compare its grand total with a SUM of the source column
Choices: Count the colours used ; Check the file size ; Make sure the columns are wide
Why: The two should agree when every record is included.

Type: short
Q: Ghosts has 23 paid and 4 unpaid guests. What is its row total?
A: 27
Choices: 19 ; 23 ; 53
Why: The row total adds across both columns.
