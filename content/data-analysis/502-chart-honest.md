---
id: chart-honest
title: Building an honest bar chart
unit: show
visuals: cmap:Zero baseline ; Scale ; Labels ; Title ; Source note | links
builds_on: chart-choice
sources: Bar charts, Office for National Statistics => https://service-manual.ons.gov.uk/data-visualisation/chart-types/bar-charts ;; Axes and gridlines, Office for National Statistics => https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines ;; Data visualisation: charts, Government Analysis Function => https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts
---

## Why it matters

In this lesson: the zero baseline, true bar lengths, labels, units and a source note.

A bar chart can be built from correct numbers and still mislead. You saw cut-off axes in the statistics course. Here you are the one drawing the chart, so it is yours to get right.

## The basic idea

The length of a bar **is** the value. A bar for twice as much must be twice as long, which only happens when the scale starts at zero.

## How it works

Work out each width as a share of the largest value: width = value ÷ largest × 100%. In a web page, each bar is a box with that width:

```html
<h2>Ghost walks had the fewest guests in August</h2>
<p>Food <span>360</span></p>
<div style="width: 100%; height: 20px; background: teal"></div>
<p>Waterfront <span>240</span></p>
<div style="width: 66.7%; height: 20px; background: teal"></div>
<p>Ghosts <span>225</span></p>
<div style="width: 62.5%; height: 20px; background: teal"></div>
<p>Guests per tour, August. Invented data.</p>
```

The title states the finding. The number sits beside each bar, so nobody has to guess from gridlines. The last line says what was counted, over what period, and where it came from.

Example: Waterfront had 240 guests and Ghosts 225, invented figures. Waterfront is 15 higher, which is about 7% more than Ghosts. Now start the axis at 200. The visible bars are 40 and 25 units long, so Waterfront looks 60% longer. Every number on the chart is still correct, and the picture is wrong.

Line charts are different. A line shows movement by its height and slope, not by a filled length, so its axis may start above zero when that is clearly marked.

Text matters as much as bars. Write the unit, such as guests or dollars, and keep labels horizontal so they can be read without tilting your head. Use one colour for all the bars unless a colour means something, such as the one tour you are discussing.

## Watch out for

Software often picks the axis for you, and it may not pick zero. Check the bottom of every bar chart before you share it.

Other traps do the same damage. 3D effects make the front bars look bigger. Two different vertical scales on one chart can make unrelated lines seem to move together. Choosing a start date just after a bad month can turn a flat year into growth. If you leave something out, say so on the chart.

## Questions

Type: short
Q: Where should the value axis of a bar chart start?
A: Zero
Also: 0 ; at zero
Choices: At the smallest value ; Just below the smallest value ; At the average
Why: Bar length stands for the value, so it has to be measured from zero.

Type: short
Q: The largest value is 400 and another is 100. What width should the second bar be?
A: 25%
Also: 25 percent ; 25
Choices: 100% ; 40% ; 75%
Why: 100 divided by 400 is one quarter.

Type: short
Q: An axis starts at 200 and the values are 225 and 240. How long are the visible bars?
A: 25 and 40
Choices: 225 and 240 ; 15 and 0 ; 200 and 215
Why: Only the part above 200 is drawn, which exaggerates the gap.

Type: short
Q: Which title helps a reader most?
A: Ghost walks had the fewest guests in August
Choices: Chart 1 ; Data ; Bar chart of column C
Why: A title that states the finding tells the reader what to look for.

Type: short
Q: Which chart may reasonably start above zero, if clearly marked?
A: A line chart
Also: line chart ; line
Choices: A bar chart ; A stacked bar chart ; A column chart
Why: A line is read by its position and slope, not by a length from the base.

Type: short
Q: What does a source note under a chart tell the reader?
A: Where the numbers came from and what they cover
Choices: Which software drew the chart ; Who chose the colours ; How long the work took
Why: Readers need the origin and period to judge whether to trust the figures.

Type: explain
Q: A manager asks you to start a bar axis at 200 so that a small gain looks impressive. What would you say and offer instead?
Model: Say that the bars would suggest a far bigger gain than really happened, which could lead to a poor decision. Offer a zero-based chart with the change written as a number and a percentage.
Why: You can make a real change clear without distorting its size.
