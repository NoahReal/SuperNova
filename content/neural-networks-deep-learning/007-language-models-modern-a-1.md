---
id: language-models-modern-a-1
title: How large language models are built: tokens, next-token prediction, fine-tuning and RLHF
unit: language-models-modern-a
visuals: photo:Reinforcement learning from human feedback | links
sources: Large language model, Wikipedia => https://en.wikipedia.org/wiki/Large_language_model ;; Reinforcement learning from human feedback, Wikipedia => https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback ;; Fine-tuning (deep learning), Wikipedia => https://en.wikipedia.org/wiki/Fine-tuning_(deep_learning)
---

## Why it matters

In this lesson: large language models, tokens, next-token prediction, pretraining versus fine-tuning, RLHF and the context window.

Chatbots and writing assistants are now part of school and work. Knowing how they are built helps you use them well, understand their prices and limits, and see why they can sound confident while being wrong.

## The basic idea

A **large language model** (LLM) is a very large transformer trained on huge amounts of text to predict the next **token**. A token is the unit of text the model reads and writes, often a word or part of a word. A tokenizer splits text into pieces from a fixed vocabulary, and each piece gets an embedding.

**Pretraining** teaches the model by **next-token prediction**: given everything so far, predict what comes next, with cross-entropy loss, repeated over trillions of tokens. Predicting well at that scale forces it to pick up grammar, facts and patterns of reasoning.

**Fine-tuning** starts from the pretrained weights and adapts the model to a task or style with much smaller, targeted data.

**RLHF**, reinforcement learning from human feedback, tunes the model toward answers people prefer. Humans compare outputs, a reward model learns their preferences, and the LLM is optimized against that reward. It was central to making chat assistants helpful.

The **context window** is the most tokens the model can consider at once, prompt and reply together. Anything outside it is simply not seen.

## How it works

Example: A common rule of thumb for English is that one token is about three-quarters of a word. A model with a 128,000-token context window can therefore hold about 128,000 x 0.75 = 96,000 words at once, roughly the length of a full novel. Costs are counted in tokens too, so a long document pasted into a prompt costs more than a short question. Unusual words, code and some languages break into more tokens per word.

## Watch out for

Next-token prediction rewards text that is plausible, not text that is true. A model can produce a fluent, confident answer with invented facts or citations. RLHF can also teach models to please raters, agreeing with the user rather than correcting them, a problem called sycophancy.

## Questions

Type: short
Q: What task are most LLMs pretrained on?
A: Predicting the next token
Also: next-token prediction
Choices: Translating every language ; Answering exam questions ; Classifying images
Why: Given everything so far, the model predicts what comes next.

Type: short
Q: What is a token?
A: A unit of text, often a word or part of a word
Also: a piece of text
Choices: A single letter always ; A full sentence ; A parameter in the network
Why: A tokenizer splits text into pieces from a fixed vocabulary.

Type: short
Q: How does fine-tuning differ from pretraining?
A: It adapts a pretrained model with smaller, targeted data
Also: smaller targeted data
Choices: It trains a new model from scratch ; It uses more data than pretraining ; It removes the transformer
Why: Starting from pretrained weights needs far less data and compute.

Type: short
Q: What does RLHF optimize the model toward?
A: Answers people rate as better
Also: human preferences
Choices: Shorter answers only ; Random answers ; The most common words
Why: A reward model learns human preferences, and the LLM is tuned against it.

Type: short
Q: At about 0.75 words per token, how many words fit in a 200,000-token context window?
A: About 150,000 words
Also: 150,000 ; 150000
Choices: About 266,000 words ; About 20,000 words ; About 1.5 million words
Why: 200,000 x 0.75 = 150,000.

Type: short
Q: What happens to text outside the context window?
A: The model does not see it
Also: it is ignored ; not seen
Choices: It is summarized automatically ; It is stored in the weights ; It is read more slowly
Why: Attention only covers tokens inside the window.

Type: explain
Q: Why can a language model state false facts confidently?
Model: Pretraining rewards the model for producing likely next tokens, not for checking claims against a source of truth. A made-up citation or date can be just as fluent and plausible as a real one. Unless the model is grounded in retrieved documents or trained and prompted to express uncertainty, its confidence reflects how typical the text sounds, not whether it is correct.
Why: The training objective is plausibility, not truth.
