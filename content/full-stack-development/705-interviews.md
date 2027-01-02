---
id: interviews
title: Technical interviews
unit: work
visuals: cmap:Clarify ; Example ; Brute force ; Map ; Big O | links
builds_on: portfolio
sources: Tech Interview Handbook => https://techinterviewhandbook.org/ ;; Map, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
---

## Why it matters

In this lesson: the steps of a coding question, thinking aloud, using a Map and telling a project story.

In a technical interview, someone watches you solve a problem against a clock. It's a strange setting, and having a routine leaves more of your attention for the problem. Formats differ from company to company, so ask what yours will involve.

## The basic idea

The interviewer is judging how you work as well as whether you finish. Say what you are thinking. Ask before you assume, get a simple answer working, then improve it. Silence gives them nothing to go on.

## How it works

Use the same steps every time:

1. Repeat the question in your own words and ask about edge cases.
2. Work one small example by hand.
3. Describe a plain solution and its cost.
4. Improve it if you can, then write the code.
5. Test it aloud, including an empty input.

Here is a typical question. A boat has 10 spots left: are there two waiting groups that fill it exactly? Trying every pair works, but for n groups it is O(n²). A `Map` that remembers sizes you have seen needs one pass, O(n):

```js
const seen = new Map();
for (let i = 0; i < groups.length; i++) {
  const need = spots - groups[i];
  if (seen.has(need)) return [seen.get(need), i];
  seen.set(groups[i], i);
}
return null;
```

For each group, `need` is the partner it wants. If that size appeared earlier, you are done. If not, record this one and move on.

Example: With groups `[4, 7, 3, 6]` and 10 spots, 4 wants 6 and nothing is stored. 7 wants 3, not there yet. 3 wants 7, which is at position 1, so the answer is `[1, 2]`.

When you get stuck, say where. "I can find one size, but I am not sure how to remember the others" invites a hint, and using a hint well counts in your favour.

Many interviews also ask about your work. Prepare two short stories: the situation, what you did, what happened and what you learned. A bug you tracked down is a good one.

## Watch out for

Memorising answers. A small change to the question exposes it. Practise the reasoning on fresh problems, out loud, with a timer.

Do not bluff either. "I have not used that, but here is how I would find out" is a fine answer. In a take-home or live task, follow the stated rules about search and AI tools.

## Questions

Type: short
Q: What should you do first with a coding question?
A: Restate it and ask about edge cases
Also: clarify the question ; ask questions
Choices: Start typing at once ; Name your favourite library ; Wait in silence for a hint
Why: Solving the wrong problem well still fails.

Type: short
Q: What is the time cost of checking every pair in a list of n items?
A: O(n²)
Also: O(n^2) ; quadratic
Choices: O(1) ; O(log n) ; O(n)
Why: Each item is compared with almost every other, so the work grows with the square.

Type: short
Q: In the sample code, what does need hold?
A: The size that would pair with this group
Also: the partner size
Choices: The number of groups ; The position in the list ; The total of all sizes
Why: Subtracting the current size from the free spots gives the partner you are looking for.

Type: short
Q: With groups [2, 5, 8] and 10 spots, which positions does the function return?
A: [0, 2]
Also: 0 and 2
Choices: [1, 2] ; [0, 1] ; null
Why: 2 and 8 make 10, and they sit at positions 0 and 2.

Type: short
Q: Why does the code check seen before storing the current group?
A: So a group cannot be paired with itself
Also: to stop using the same group twice
Choices: So the list gets sorted ; So the map stays empty ; So negative sizes are allowed
Why: With 5 in the list once and 10 spots, storing first would match that 5 with itself.

Type: short
Q: You are asked about a tool you have never used. What is a good reply?
A: Say so, and explain how you would learn it
Also: be honest
Choices: Claim years of experience ; Change the subject ; Say it is a bad tool
Why: Interviewers can check a bluff with one follow-up question.

Type: explain
Q: Why is it worth saying the slower solution aloud before writing the faster one?
Model: It shows you understand the problem and gives you a correct fallback if the faster idea fails. It also lets you explain the gain, such as going from O(n²) to O(n) at the cost of some memory.
Why: The reasoning behind a choice is much of what is being assessed.
