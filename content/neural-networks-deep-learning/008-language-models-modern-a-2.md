---
id: language-models-modern-a-2
title: Using language models well: temperature, hallucination, RAG, scaling and multimodality
unit: language-models-modern-a
visuals: photo:Temperature | links
builds_on: language-models-modern-a-1
sources: Hallucination (artificial intelligence), Wikipedia => https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence) ;; Retrieval-augmented generation, Wikipedia => https://en.wikipedia.org/wiki/Retrieval-augmented_generation ;; Neural scaling law, Wikipedia => https://en.wikipedia.org/wiki/Neural_scaling_law ;; Softmax function, Wikipedia => https://en.wikipedia.org/wiki/Softmax_function
---

## Why it matters

In this lesson: temperature, hallucination, retrieval-augmented generation, scaling laws, in-context learning and multimodal models.

These ideas explain the behaviour you see when you use an AI assistant: why the same question can give different answers, why some tools cite sources, and why companies keep building bigger models.

## The basic idea

**Temperature** controls how random the model's word choices are. The model's raw scores, called logits, are divided by the temperature before softmax. Low temperature sharpens the odds toward the top choice; high temperature flattens them.

A **hallucination** is a fluent, confident output that is false or invented. It happens because the model generates statistically plausible text without checking it.

**Retrieval-augmented generation** (RAG) adds a search step: relevant documents are found, often by embedding similarity, and placed in the prompt so the model answers from them. It brings in fresh or private information, but answers are only as good as what retrieval finds.

**Scaling laws** describe how loss falls predictably, following power laws, as model size, data and compute grow together. They let labs forecast the payoff from bigger training runs, though each gain costs much more compute.

**In-context learning** is a model picking up a task from examples in the prompt, with no weight updates.

A **multimodal** model handles more than one kind of data, such as text, images and audio, by turning each into embeddings in a shared space.

## How it works

Example: Suppose the next-word logits for "sunny", "cloudy" and "purple" are 2, 1 and 0. At temperature 1, softmax gives probabilities of about 0.67, 0.24 and 0.09. At temperature 0.5, the logits become 4, 2 and 0, giving about 0.87, 0.12 and 0.02: much more predictable. At temperature 2, they become 1, 0.5 and 0, giving about 0.51, 0.31 and 0.19, so the odd word "purple" now appears nearly one time in five.

## Watch out for

RAG and citations reduce hallucinations but do not eliminate them. The model can still misread a retrieved document or blend it with invented details. For anything important, check the cited source yourself. And low temperature makes output more consistent, not more correct.

## Questions

Type: short
Q: What does lowering the temperature do?
A: Makes the model's choices more predictable
Also: less random ; sharpens toward the top choice
Choices: Makes answers more creative ; Makes the model faster to train ; Adds more facts
Why: Dividing logits by a small number exaggerates the gaps between them.

Type: short
Q: Logits 2, 1 and 0 at temperature 0.5 become what before softmax?
A: 4, 2 and 0
Also: 4 2 0
Choices: 1, 0.5 and 0 ; 2.5, 1.5 and 0.5 ; 2, 1 and 0
Why: Each logit is divided by 0.5, which doubles it.

Type: short
Q: What is an AI hallucination?
A: A fluent, confident output that is false or made up
Also: made-up output
Choices: A model crashing ; A slow response ; A picture generated on purpose
Why: The model produces plausible text without checking it.

Type: short
Q: What does retrieval-augmented generation add?
A: A search step that puts relevant documents into the prompt
Also: retrieved documents in the context
Choices: More layers to the model ; A higher temperature ; A new training run
Why: The model can then answer from fresh or private information.

Type: short
Q: What is in-context learning?
A: Picking up a task from examples in the prompt without changing weights
Also: learning from prompt examples
Choices: Retraining the model overnight ; Reading the whole internet again ; Fine-tuning on a new dataset
Why: The weights stay frozen; the examples guide the output.

Type: short
Q: What do scaling laws describe?
A: How loss falls predictably as size, data and compute grow
Also: predictable gains from scale
Choices: How fast a GPU runs ; How many users a model has ; How long tokens are
Why: They follow power laws, letting labs forecast results.

Type: explain
Q: Why doesn't setting temperature to zero guarantee a correct answer?
Model: Temperature only controls how the model chooses among its own probabilities. At zero, it always picks the most likely token, which makes output consistent, but if the model's most likely continuation is wrong, it will be consistently wrong. Accuracy depends on what the model learned and what is in its context, not on the sampling setting.
Why: Determinism is not the same as truth.
