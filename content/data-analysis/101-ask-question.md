---
id: ask-question
title: Turning a vague request into a question you can answer
unit: ask
visuals: cmap:Decision ; Measure ; Comparison ; Time window ; Answer | links
sources: Determining business objectives, IBM => https://www.ibm.com/docs/SS3RA7_sub/modeler_crispdm_ddita/clementine/crisp_help/crisp_business_objectives.html ;; Phase 1 of the CRISP-DM process model - business understanding, Dummies => https://www.dummies.com/article/technology/information-technology/data-science/general-data-science/phase-1-of-the-crisp-dm-process-model-business-understanding-148161/
---

## Why it matters

In this lesson: the decision, the measure, the comparison and the time window.

Someone will ask you, "How are the ghost tours doing?" You can spend two days on that and hand back a pile of charts nobody uses. Ten minutes spent sharpening the question saves the two days.

## The basic idea

A question you can answer names a **decision**, a **measure**, a **comparison** and a **time window**. The decision is what someone will do differently once they know. The measure is what you will count. The comparison is what makes a number high or low. The time window says which dates are in.

"Are ghost tours doing well?" has none of the four. "Should we add a Friday ghost tour next July, given how full the Saturday ones were this July and August?" has all of them.

## How it works

Start by asking the person a few plain questions:

- What will you do if the answer is yes? And if it is no?
- What would you count as "well"?
- Compared with what: last year, another tour, your plan?
- Which dates, and by when do you need this?

Then write the question in one sentence and send it back. If they correct it, you have just saved yourself the wrong analysis. This first step has a formal name in **CRISP-DM**, a widely used outline for data projects: business understanding.

Finally, check that the data exists. A question about people who wanted to book but could not needs someone to have written them down.

Example: A tour company owner asks about a second ghost tour (all numbers here are invented data). You agree on the question: "Were our Saturday ghost tours in July and August 2026 full enough to justify a Friday one?" You also agree in advance that "full enough" means at least 80 per cent of seats. There were 8 Saturdays with 20 seats each, so 160 seats. Guests booked 136. 136 divided by 160 is 0.85, or 85 per cent, which clears the line. Your answer is: "Yes, try a Friday tour. Saturdays ran 85 per cent full. We do not know whether Friday people are new guests or Saturday guests moving over, so review it after four weeks."

## Watch out for

The common mistake is answering the question you wish they had asked, because you have data for it. Website visits are easy to count, but they do not tell you whether to hire a second guide. Another trap is choosing what counts as success after seeing the numbers. Agree on the line first, so the result can surprise you.

## Questions

Type: short
Q: Which four things does a question you can answer name?
A: A decision, a measure, a comparison and a time window
Choices: A chart, a database, a tool and a deadline ; A mean, a median, a range and a total ; A customer, a price, a product and a profit
Why: With all four, you know what to count and why anyone cares.

Type: short
Q: The owner asks, "Is the food tour popular?" What should you do first?
A: Ask what decision the answer will feed
Choices: Build a dashboard of every booking ; Count visits to the food tour web page ; Compare it with the price of other food tours
Why: The decision tells you which meaning of "popular" matters.

Type: short
Q: Which is the best-formed question?
A: Did paid guests on the food tour rise from June 2025 to June 2026?
Choices: How is the food tour going these days? ; Why do people like food? ; Can you look into our booking numbers?
Why: It names a measure, a comparison and dates.

Type: short
Q: Why agree on what counts as "full enough" before looking at the numbers?
A: So the result cannot quietly move the target
Choices: So the spreadsheet calculates faster ; So you can skip collecting data ; So every tour gets the same price
Why: A line chosen afterwards tends to land wherever it supports the favourite answer.

Type: short
Q: 136 of 160 seats were booked. What share is that?
A: 85 per cent
Choices: 136 per cent ; 76 per cent ; 24 per cent
Why: 136 divided by 160 is 0.85.

Type: short
Q: The question is about people turned away from sold-out tours, but nobody recorded them. What do you do?
A: Say the data cannot answer it yet and start recording them
Choices: Estimate zero, since there is no record ; Use website visits and call them turned-away guests ; Invent a typical figure and present it as measured
Why: An honest gap plus a plan to fill it beats a made-up number.

Type: short
Q: In CRISP-DM, what is the first phase called?
A: Business understanding
Choices: Modelling ; Deployment ; Data preparation
Why: You learn what the organisation needs before touching the data.
