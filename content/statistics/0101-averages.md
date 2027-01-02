---
id: averages
title: Types of data and averages
unit: data
visuals: photo:Data type | cmap:Categorical and numerical data ; Mean ; Median ; Mode ; Skew
photo_from: pre-course-statistics-probabilit/core-ideas-iii-1
sources: Mean, Wikipedia => https://en.wikipedia.org/wiki/Mean ;; Median, Wikipedia => https://en.wikipedia.org/wiki/Median ;; Census 2021: income of Canadian households, Statistics Canada => https://www150.statcan.gc.ca/n1/daily-quotidien/220713/dq220713d-eng.htm
---

## Why it matters

In this lesson: types of data, the mean, the median, the mode and skew.

News reports, sports stats and your own grades all boil a pile of numbers down to one "average". There are several kinds of average, though, and the wrong one can mislead you badly. Sometimes that's done on purpose.

## The basic idea

Start by asking what kind of data you have. **Categorical** data are labels, like province, blood type or favourite team. **Numerical** data are measurements or counts, like height or income. Numerical data can be **discrete**, counted in whole steps (goals scored, children in a family), or **continuous**, measured on a scale (time, weight).

Numerical data have three common averages. The **mean** adds every value and divides by how many there are. The **median** is the middle value once the data are sorted; with an even count, it is halfway between the two middle values. The **mode** is the value that appears most often. Each answers a slightly different question: the mean is the "fair share" if everything were pooled, the median is the typical case, and the mode is the most common case.

## How it works

The mean feels every value, so one extreme number can drag it a long way. The median only cares about order, so it barely moves. Take 2, 3, 3, 5 and 17: the sum is 30, so the mean is 30 / 5 = 6, but the median and the mode are both 3. One large value, 17, pulled the mean above four of the five numbers.

When a few very large values stretch the data out to the right, the data are **right-skewed** and the mean sits above the median. Incomes, house prices and city populations all look like this. When the mean and median are close, the data are roughly symmetric.

Example: Statistics Canada's 2021 Census reported that the median Canadian household had an after-tax income of about $73,000 in 2020. The agency reports medians on purpose. Picture five households earning $40,000, $55,000, $73,000, $90,000 and $1,000,000. The median is $73,000, the middle one. The mean is $1,258,000 / 5 = $251,600, more than three times what four of the five households earn. One high earner changed the mean completely and left the median alone.

That is why a politician or advertiser can "honestly" quote whichever average suits the argument. A union might cite the median wage; a company might cite the mean.

## Watch out for

Using the mean on skewed data is the classic mistake. Before you trust an average, ask which one it is and whether a few extreme values could be pulling it. Also remember that only the mode works for categorical data: you can name the most common blood type, but there is no mean blood type.

## Questions

Type: short
Q: Is "province of birth" categorical or numerical data?
A: Categorical
Also: categorical data
Choices: Continuous numerical ; Discrete numerical ; Numerical
Why: It is a label, so you can count it but not average it.

Type: short
Q: Is the number of goals a team scores in a game discrete or continuous?
A: Discrete
Also: discrete data
Choices: Continuous ; Categorical ; Skewed
Why: Goals come in whole steps; you cannot score 2.4 goals.

Type: short
Q: What is the mean of 4, 4, 6, 10 and 21?
A: 9
Also: nine
Choices: 6 ; 4 ; 10
Why: The values add to 45, and 45 divided by 5 is 9.

Type: short
Q: What is the median of 4, 4, 6, 10 and 21?
A: 6
Also: six
Choices: 9 ; 4 ; 10
Why: Sorted, the middle (third) value is 6.

Type: short
Q: In right-skewed data such as incomes, which is usually larger, the mean or the median?
A: The mean
Also: mean
Choices: The median ; The mode ; They are always equal
Why: A few very large values pull the mean up but do not move the middle value.

Type: short
Q: Why does Statistics Canada report median household income rather than the mean?
A: A few very high incomes would pull the mean far above the typical household
Also: the median resists outliers ; outliers distort the mean
Choices: The median is always larger ; The mean cannot be calculated for money ; The median includes more households
Why: The median shows the typical household, whatever the richest few earn.

Type: short
Q: Which average is the only one you can use for categorical data?
A: The mode
Also: mode
Choices: The mean ; The median ; The weighted mean
Why: You can name the most common category, but labels cannot be added or sorted by size.
