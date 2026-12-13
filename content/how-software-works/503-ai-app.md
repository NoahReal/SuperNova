---
id: ai-app
title: Using AI responsibly inside an app
unit: quality
visuals: cmap:LLM ; API call ; Grounding ; Fallbacks ; Human oversight | links
builds_on: ci
---

## Why it matters

Adding AI is easy; adding it safely is the hard part. Family Table is a good model of how to do it.

## The basic idea

Large language models (LLMs) like Claude are called through an API: send text, get text back. They're good at writing and explaining, but can be wrong. Responsible apps ground the model in facts the app already knows, keep decisions that matter (prices, safety) in normal code, and work even when the AI is unavailable.

## In your app

Family Table's assistant (`backend/app/assistant.py`) is "deterministic first": common requests like "swap Thursday" or "am I under budget?" are handled by rules that call the same planner the site uses, so answers are exact and work with no AI key, in English or French.

Only open questions go to Claude, with just that household's plan facts as context. The plan summary works the same way: Claude rewrites facts the planner produced, and allergy rulings always come from human-verified product data, never from the model. Without a key, a template writes the summary.

## Going deeper

This pattern, AI for language and code for decisions, with a fallback, is how serious companies ship AI features.

## In context

The same idea applies to Supernova's tutor: it explains and grades explanations, but the lessons and answers come from checked content.
## Questions

Type: recall
Q: What does "deterministic first" mean in Family Table's assistant?
A: Common requests are handled by exact rules before any AI is used
Also: rules first ; rules before ai
Choices: The AI answers everything ; Only experts can use it
Why: Rules give exact, reliable answers.

Type: recall
Q: Which decisions does Family Table never leave to the AI?
A: Allergy rulings and prices
Also: allergies ; safety and prices ; allergy rulings
Choices: The wording of summaries ; Greeting messages
Why: Safety and money stay in verified code and data.

Type: short
Q: What happens to the plan summary if no AI key is set?
A: A template writes it
Also: template ; uses a template
Choices: The page breaks ; It is left blank
Why: Every AI feature needs a fallback.

Type: explain
Q: Explain to a friend, in two to four sentences: using AI responsibly inside an app. Use Family Table as your example.
Model: Large language models (LLMs) like Claude are called through an API: send text, get text back. They're good at writing and explaining, but can be wrong. Responsible apps ground the model in facts the app already knows, keep decisions that matter (prices, safety) in normal code, and work even when the AI is unavailable.
