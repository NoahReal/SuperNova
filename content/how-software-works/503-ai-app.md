---
id: ai-app
title: Using AI responsibly inside an app
unit: quality
visuals: cmap:LLM ; API call ; Grounding ; Fallbacks ; Human oversight | links
builds_on: ci
sources: Large language model, Wikipedia => https://en.wikipedia.org/wiki/Large_language_model ;; Hallucination (artificial intelligence), Wikipedia => https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence) ;; Air Canada chatbot error B.C. ruling, Global News => https://globalnews.ca/news/10297307/air-canada-chatbot-error-bc-ruling
---

## Why it matters

In this lesson: large language models, hallucinations, grounding, "deterministic first" design and fallbacks.

Adding AI to an app takes an afternoon. Adding it safely is the hard part, because a chatbot that sounds confident can still be wrong, and the company that runs it is responsible for what it says.

## The basic idea

**Large language models** (LLMs) such as Claude are called through an API: send text, get text back. They're good at writing and explaining. But they predict likely words rather than look facts up, so they sometimes produce fluent answers that are false, called **hallucinations**.

Responsible apps follow three rules. **Ground** the model: give it the facts it needs, from the app's own data, rather than letting it guess. **Keep decisions in normal code**: prices, permissions and safety rules come from tested code and checked data, never from the model. **Work without it**: if the AI is slow, down or switched off, the app still does its job.

## How it works

Family Table's assistant (`backend/app/assistant.py`) is "deterministic first". Common requests like "swap Thursday" or "am I under budget?" are handled by rules that call the same planner the site uses, so answers are exact and work with no AI key, in English or French. Only open questions go to Claude, with just that household's plan facts as context. The plan summary works the same way: Claude rewrites facts the planner produced, and allergy rulings always come from human-verified product data, never from the model. Without a key, a template writes the summary.

Here is the pattern in Python:

```python
import os

plan = {"total": 142.35, "budget": 150.00}

def ask_model(question):
    # Only reached for open questions, and only if a key is set.
    if not os.getenv("ANTHROPIC_API_KEY"):
        return "I can help with budget and swaps right now. Try 'am I under budget?'"
    return "(Claude would answer here, given only this household's plan facts)"

def assistant(question):
    q = question.lower()
    if "budget" in q:
        left = plan["budget"] - plan["total"]
        return f"Yes, you're ${left:.2f} under your ${plan['budget']:.2f} budget."
    return ask_model(question)

print(assistant("Am I under budget?"))
print(assistant("Any ideas for a rainy-day lunch?"))
```

With no key set, the budget question gets an exact answer, `$7.65 under`, worked out by code: 150.00 − 142.35 = 7.65. The open question gets a polite fallback instead of an error.

Example: In November 2022, Jake Moffatt asked Air Canada's website chatbot about bereavement fares after his grandmother died. It told him he could apply for the discount after travelling, which wasn't the airline's policy. When he was refused, Air Canada argued it couldn't be held liable for what the chatbot said. In February 2024, British Columbia's Civil Resolution Tribunal disagreed and ordered the airline to pay him just over $650 in damages.

## Watch out for

Never let the model be the last word on anything that matters: money, health, safety or permissions. And never send it more personal data than the question needs.

## Questions

Type: short
Q: What is a hallucination in AI?
A: A fluent, confident answer that is false
Also: a made-up answer ; a false answer
Choices: An image the AI draws ; A crash of the AI server ; A very slow reply
Why: Language models predict likely words, which isn't the same as checking facts.

Type: short
Q: What does grounding a model mean?
A: Giving it the facts it needs from your own data
Also: providing context ; giving it real facts
Choices: Turning it off at night ; Training it from scratch ; Making it answer in one word
Why: Family Table sends only that household's plan facts with each question.

Type: short
Q: In Family Table, where do allergy rulings come from?
A: Human-verified product data
Also: verified data ; the product data
Choices: Claude's answer ; The shopper's guess ; A random sample
Why: Safety decisions stay in checked data and code, never in the model.

Type: short
Q: What does "deterministic first" mean for Family Table's assistant?
A: Common requests are handled by exact rules before any AI is used
Also: rules first, AI second
Choices: The AI answers everything first ; Answers are chosen at random ; Only admins can ask questions
Why: Rules give exact, repeatable answers and work without an AI key.

Type: short
Q: What happens to Family Table's plan summary if no AI key is set?
A: A template writes it
Also: template ; it uses a template
Choices: The app crashes ; The summary is left blank forever ; It asks the user for a key
Why: A fallback keeps the feature working when the AI isn't available.

Type: short
Q: What did the tribunal decide in the 2024 Air Canada chatbot case?
A: The airline was responsible for its chatbot's wrong answer
Also: Air Canada was liable
Choices: The chatbot was a separate legal person ; The customer should have known better ; Chatbots can't give advice
Why: It ordered Air Canada to pay damages for the misinformation.

Type: explain
Q: Why should Family Table's budget check be done in code rather than by asking Claude?
Model: A budget check is simple arithmetic with one right answer, and code gets it exactly right every time. A language model might phrase it nicely but could get the number wrong, and the shopper is relying on it to spend real money.
Why: Use AI for language and code for decisions that must be correct.
