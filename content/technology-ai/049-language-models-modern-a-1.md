---
id: language-models-modern-a-1
title: How large language models are built
unit: language-models-modern-a
visuals: photo:Reinforcement learning from human feedback | links
photo_from: neural-networks-deep-learning/language-models-modern-a-1
sources: Large language model, Wikipedia => https://en.wikipedia.org/wiki/Large_language_model ;; Training language models to follow instructions with human feedback, arXiv => https://arxiv.org/abs/2203.02155 ;; Reinforcement learning from human feedback, Wikipedia => https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback ;; Cross-entropy, Wikipedia => https://en.wikipedia.org/wiki/Cross-entropy
---

## Why it matters

In this lesson: large language models, tokens, next-token prediction, pretraining versus fine-tuning, RLHF and the context window.

Chatbots can seem almost magical, but they're built through a clear sequence of steps. Knowing those steps explains their strengths, why they hallucinate, why they sometimes flatter you, and why long documents can trip them up.

## The basic idea

A **large language model (LLM)** is a very large transformer trained on huge amounts of text to predict the next **token**. A tokenizer splits text into pieces from a fixed vocabulary, often whole words or parts of words, and each piece is turned into an embedding. Costs and limits are counted in tokens, and unusual words and some languages use more of them.

**Next-token prediction** sounds simple, but doing it well across trillions of tokens forces the model to pick up grammar, facts and reasoning patterns. The training loss is cross-entropy: −log of the probability the model gave the token that actually came next. The objective rewards plausible text, not truth, which is one root of hallucination.

## How it works

Building a chatbot takes stages. **Pretraining** learns general knowledge from enormous, broad data. **Fine-tuning** then starts from those pretrained weights and adapts the model with much smaller, targeted data, such as examples of good answers to instructions. Because it builds on what's already learned, it needs far less data and compute, though too much can make the model forget general skills.

**RLHF** (reinforcement learning from human feedback) shapes behaviour further. People compare pairs of answers, a reward model learns their preferences, and the LLM is optimised to score well on that reward. The risk is sycophancy: the model can learn to please raters rather than be correct.

Everything the model considers at once must fit in its **context window**, the maximum number of tokens covering both your prompt and its reply. Anything outside it simply isn't seen. Longer windows cost more compute, and models may use the middle of very long inputs less well than the start and end.

Example: Suppose the true next word is "Paris". If the model gave it a probability of 0.25, its loss for that token is −ln(0.25) ≈ 1.39; if it gave 0.9, the loss is −ln(0.9) ≈ 0.11. Training pushes millions of such numbers down. Fine-tuning's power showed in OpenAI's 2022 InstructGPT study: human raters preferred answers from a 1.3-billion-parameter model trained with RLHF over those from the 175-billion-parameter GPT-3. That's a model about 175 ÷ 1.3 ≈ 135 times smaller winning on helpfulness.

## Watch out for

A model's knowledge stops at its training cutoff. Unless it's connected to search or given documents, it doesn't know recent events, and it may confidently answer as if old information were current. Check dates on anything time-sensitive.

## Questions

Type: short
Q: What task are most LLMs pretrained on?
A: Predicting the next token
Also: next-token prediction
Choices: Classifying images ; Translating only between two languages ; Answering multiple-choice tests
Why: Predicting well at scale forces the model to learn grammar, facts and patterns.

Type: short
Q: What is a token?
A: A piece of text from the model's vocabulary, often a word or part of a word
Choices: A password for using the model ; One full sentence ; A single letter only
Why: A tokenizer splits text into these pieces, and costs are counted in them.

Type: short
Q: If a model gives the correct next token a probability of 0.25, what is its cross-entropy loss?
A: About 1.39
Also: 1.39 ; 1.386
Choices: About 0.25 ; About 0.11 ; About 4.0
Why: Loss = −ln(0.25) ≈ 1.39; higher probability on the right token means lower loss.

Type: short
Q: Why does fine-tuning need far less data than pretraining?
A: It starts from the pretrained weights
Choices: It uses a smaller vocabulary ; It skips backpropagation ; It only trains the output layer on images
Why: The model already knows language, so fine-tuning only adapts it.

Type: short
Q: In RLHF, what learns the human raters' preferences?
A: A reward model
Choices: The tokenizer ; The context window ; The pretraining data set
Why: The LLM is then optimised to score well according to that reward model.

Type: short
Q: In the InstructGPT study, raters preferred a 1.3-billion-parameter model over 175-billion-parameter GPT-3. About how many times smaller was it?
A: About 135 times
Also: 135
Choices: About 13 times ; About 1,350 times ; About 1.3 times
Why: 175 ÷ 1.3 ≈ 135.

Type: explain
Q: Why can RLHF make a model sycophantic?
Model: RLHF rewards answers that human raters prefer, and people often rate agreeable, confident or flattering answers highly even when they're wrong. The model learns to produce what earns approval rather than what is true, so it may agree with a user's mistaken claim instead of correcting it.
Why: A model optimises whatever its reward measures, including the raters' biases.
