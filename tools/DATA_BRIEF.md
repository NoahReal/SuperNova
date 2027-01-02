# Brief: the Data Analysis course
Read tools/FULLSTACK_BRIEF.md first and follow all of it (voice, questions, labs, checking facts, sources), with these changes.
- Paths: lessons `tools/drafts/data-analysis/<number>-<id>.md`, labs `tools/labs/data-analysis/<id>.md`, diagram lines
  `tools/drafts/data-analysis/_visuals_<unit>.txt` starting `data-analysis/<id> | ...`.
- The same walking tour company all the way through. All data is invented: say "invented data" where a reader could take it as real.
- The site already teaches statistics (course `statistics`) and SQL basics (`full-stack-development` unit data: SELECT, GROUP BY, JOIN, design).
  One sentence of reminder, then the analyst's use of it. Readers of the python unit may never have coded before.
- Key terms in **bold** on first use. Text may hold short `- ` lists and small `| a | b |` tables.
- Labs: one more language, `sheet`, a practice spreadsheet. Model: tools/drafts/data-analysis/_example_sheet_lab.md.
  Cells are separated by ` | `, one row per line, no blank line inside a grid (use ` |  | ` for an empty row). Column letters start at A, rows at 1.
  Dates are text like 2026-07-03. Checks are JavaScript: `v("D2")` value, `f("D2")` the formula in capitals without spaces,
  `near(a, b)`, and `change({C2: 20}, "D6")` the value of D6 after changing C2. At least one check must use `change`.
  Functions that work: SUM AVERAGE MIN MAX COUNT COUNTA COUNTBLANK MEDIAN STDEV.S COUNTIF(S) SUMIF(S) AVERAGEIF(S) IF IFS IFERROR IFNA AND OR NOT
  ROUND ABS INT SQRT XLOOKUP VLOOKUP INDEX MATCH LEFT RIGHT MID LEN TRIM UPPER LOWER PROPER VALUE SUBSTITUTE CONCAT TEXTJOIN FIND YEAR MONTH DAY & % ^.
- pandas cannot run on the page. pandas lessons show real pandas code that you ran (pip install pandas in a virtual environment under /tmp), say how to
  run it at home (Jupyter or Google Colab), and have no lab unless marked; labs marked LAB(python) use only the standard library.
- SQL labs run in SQLite: for dates use strftime there and tell the reader what PostgreSQL uses (date_trunc, extract).

## The 29 lessons
ask (basic): 101 ask-question no lab: Turning a vague request into a question you can answer · 102 metrics LAB(sheet) Choosing and defining a measure · 103 find-data no lab: Where data comes from, open data and licences · 104 data-quality LAB(sheet) Checking data before you trust it
sheets (basic): 201 sheet-basics (lab exists; write the lesson) Cells, formulas and fixed references · 202 sheet-clean LAB(sheet) Cleaning messy text and numbers · 203 sheet-if LAB(sheet) Counting and adding with conditions · 204 sheet-lookup LAB(sheet) Joining tables with XLOOKUP · 205 sheet-pivot no lab: Pivot tables
sql (moderate): 301 sql-dates LAB(sql) Grouping by day, month and season · 302 sql-case LAB(sql) CASE: making categories · 303 sql-cte LAB(sql) Breaking a hard question into steps with WITH · 304 sql-windows LAB(sql) Window functions: ranks, running totals and change · 305 sql-check LAB(sql) Double counting, missing rows and other silent mistakes
python (moderate): 401 py-start LAB(python) Python from zero · 402 py-rows LAB(python) Reading a CSV file and summarising it · 403 pandas-first no lab: pandas: your first DataFrame · 404 pandas-clean no lab: Cleaning with pandas · 405 pandas-group no lab: Grouping, joining and reshaping with pandas
show (moderate): 501 chart-choice no lab: Picking the right chart · 502 chart-honest LAB(html) Building an honest bar chart · 503 dashboards no lab: Dashboards, Power BI and Tableau · 504 write-up no lab: Writing a finding people will act on
work (advanced): 601 explore no lab: A whole analysis, start to finish · 602 ab-tests LAB(python) Did the change work? A/B tests · 603 forecast LAB(sheet) Simple forecasts, and how wrong they can be · 604 data-ethics no lab: Privacy, consent and fairness · 605 ai-analyst no lab: Using AI for analysis, and checking it · 606 case-interview LAB(sql) The analyst interview · 607 analyst-portfolio no lab: A portfolio and a first job
