---
id: language-models-modern-a-1
title: Large language model (LLM), Token and Next-token prediction
unit: language-models-modern-a
visuals: cmap:Large language model (LLM) ; Token ; Next-token prediction ; Pretraining vs fine-tuning ; RLHF ; Context window | links
photo_from: neural-networks-deep-learning/language-models-modern-a-1
---

## Why it matters

In this lesson: Large language model (LLM), Token, Next-token prediction, Pretraining vs fine-tuning, RLHF and Context window.

How neural networks actually work: neurons, layers and activations, how they learn with gradient descent and backpropagation, the main architectures (CNNs, RNNs, transformers, diffusion), how large language models are built, how to evaluate models, and the milestones from the 1943 neuron to ChatGPT.

## The basic idea

What is a large language model? A very large transformer trained on huge amounts of text to predict the next token.

What is a token? The unit of text a language model reads and writes: often a word or part of a word.

What task are most LLMs pretrained on? Predicting the next token, given everything that came before it.

What is the difference between pretraining and fine-tuning? Pretraining learns general knowledge from huge, broad data; fine-tuning adapts the model to a specific task or style with smaller, targeted data.

What is RLHF? Reinforcement Learning from Human Feedback: tuning a model toward the answers people rate as better.

What is a context window? The maximum number of tokens a model can consider at once, prompt and reply included.

## How it works

Large language model (LLM): Predicting well at scale forces the model to pick up grammar, facts and reasoning patterns.

Token: A tokenizer splits text into pieces from a fixed vocabulary, and each piece gets an embedding.

Next-token prediction: The loss is cross-entropy on the true next token, repeated across trillions of tokens.

Pretraining vs fine-tuning: Fine-tuning starts from the pretrained weights, so it needs far less data and compute.

RLHF: Humans compare outputs, a reward model learns their preferences, and the LLM is optimised against that reward.

Context window: Everything inside the window is visible to attention; anything outside it is simply not seen.

## Watch out for

Large language model (LLM): It can state false things confidently, and its knowledge stops at its training cutoff.

Token: Costs and context limits are counted in tokens; unusual words and some languages use more tokens.

Next-token prediction: The objective rewards plausible text, not truth, which is one reason models hallucinate.

Pretraining vs fine-tuning: Fine-tuning can make the model forget general skills ('catastrophic forgetting').

RLHF: Models can learn to please the raters (sycophancy) rather than to be correct.

Context window: Longer windows cost more compute, and models may use the middle of very long inputs less well.

## Questions

Type: recall
Q: What is a large language model?
A: A very large transformer trained on huge amounts of text to predict the next token.
Choices: A model that handles more than one kind of data, such as text, images and audio. ; Pretraining learns general knowledge from huge, broad data, fine-tuning adapts the model to a specific task or style with smaller, targeted data.
Why: Predicting well at scale forces the model to pick up grammar, facts and reasoning patterns. It can state false things confidently, and its knowledge stops at its training cutoff.

Type: recall
Q: What is a token?
A: The unit of text a language model reads and writes: often a word or part of a word.
Choices: A model picking up a task from examples in the prompt, without any weight updates. ; Looking up relevant documents and putting them in the prompt so the model answers from them.
Why: A tokenizer splits text into pieces from a fixed vocabulary, and each piece gets an embedding. Costs and context limits are counted in tokens, unusual words and some languages use more tokens.

Type: recall
Q: What task are most LLMs pretrained on?
A: Predicting the next token, given everything that came before it.
Choices: Pretraining learns general knowledge from huge, broad data, fine-tuning adapts the model to a specific task or style with smaller, targeted data. ; A fluent, confident output that is false or made up.
Why: The loss is cross-entropy on the true next token, repeated across trillions of tokens. The objective rewards plausible text, not truth, which is one reason models hallucinate.

Type: recall
Q: What is the difference between pretraining and fine-tuning?
A: Pretraining learns general knowledge from huge, broad data, fine-tuning adapts the model to a specific task or style with smaller, targeted data.
Choices: Loss falls predictably as model size, data and compute grow together. ; The unit of text a language model reads and writes: often a word or part of a word.
Why: Fine-tuning starts from the pretrained weights, so it needs far less data and compute. Fine-tuning can make the model forget general skills ('catastrophic forgetting').

Type: recall
Q: What is RLHF?
A: Reinforcement Learning from Human Feedback: tuning a model toward the answers people rate as better.
Choices: How random the model's word choices are. ; The unit of text a language model reads and writes: often a word or part of a word.
Why: Humans compare outputs, a reward model learns their preferences, and the LLM is optimised against that reward. Models can learn to please the raters (sycophancy) rather than to be correct.

Type: recall
Q: What is a context window?
A: The maximum number of tokens a model can consider at once, prompt and reply included.
Choices: A model that handles more than one kind of data, such as text, images and audio. ; Looking up relevant documents and putting them in the prompt so the model answers from them.
Why: Everything inside the window is visible to attention, anything outside it is simply not seen. Longer windows cost more compute, and models may use the middle of very long inputs less well.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Large language model (LLM), Token, Next-token prediction, Pretraining vs fine-tuning).
Model: What is a large language model? A very large transformer trained on huge amounts of text to predict the next token. What is a token? The unit of text a language model reads and writes: often a word or part of a word. What task are most LLMs pretrained on? Predicting the next token, given everything that came before it.

Type: explain
Q: Compare Large language model (LLM) and Token. What is each one, and what is the key difference between them?
Model: What is a large language model? A very large transformer trained on huge amounts of text to predict the next token. What is a token? The unit of text a language model reads and writes: often a word or part of a word.

Type: explain
Q: Compare Next-token prediction and Pretraining vs fine-tuning. What is each one, and what is the key difference between them?
Model: What task are most LLMs pretrained on? Predicting the next token, given everything that came before it. What is the difference between pretraining and fine-tuning? Pretraining learns general knowledge from huge, broad data, fine-tuning adapts the model to a specific task or style with smaller, targeted data.
