---
id: evaluation-practice-2
title: Data, hardware, bias and looking inside the black box
unit: evaluation-practice
visuals: cmap:Data augmentation ; GPU and parallelism ; Training vs inference ; Bias in training data ; Interpretability | links
builds_on: evaluation-practice-1
photo_from: neural-networks-deep-learning/evaluation-practice-2
sources: Language Models are Few-Shot Learners, arXiv => https://arxiv.org/abs/2005.14165 ;; Data augmentation, Wikipedia => https://en.wikipedia.org/wiki/Data_augmentation ;; Mapping the Mind of a Large Language Model, Anthropic => https://www.anthropic.com/research/mapping-mind-language-model ;; Explainable artificial intelligence, Wikipedia => https://en.wikipedia.org/wiki/Explainable_artificial_intelligence
---

## Why it matters

In this lesson: data augmentation, GPUs and parallelism, training versus inference, bias in training data and interpretability.

Building a model is only half the work. Practitioners also have to stretch limited data, pay for huge amounts of computing, keep unfair patterns out, and explain decisions to doctors, judges and regulators. These are the practical problems that decide whether AI can be trusted.

## The basic idea

**Data augmentation** creates extra training examples by transforming existing ones: flipping, cropping, rotating or recolouring images, or adding background noise to audio. The model sees more variety, which makes it sturdier and reduces overfitting. Pick transformations carefully, though: flip a handwritten "6" upside down and it becomes a "9".

Neural networks run on **GPUs** because training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores. Big models go further, splitting batches, layers or the model itself across many GPUs. Hardware and electricity are the main costs of modern AI.

**Training** updates weights from data and needs forward passes, backward passes and extra memory for the optimiser. **Inference** uses the frozen weights and is forward-only, so each use is far cheaper, but it repeats with every request.

## How it works

Networks learn whatever patterns their data holds, so **bias** creeps in when groups are under-represented or past decisions were unfair; those patterns become the model's defaults. Better data, audits and fairness constraints help, but none is perfect.

Networks are called black boxes because their decisions are spread across millions or billions of weights, with no readable rules. **Interpretability** research tries to see inside, with tools like saliency maps that highlight which pixels mattered, probes that test what a layer encodes, and mechanistic interpretability that traces specific circuits. In 2024 Anthropic reported finding millions of internal "features" in its Claude 3 Sonnet model, including one that responded to the Golden Gate Bridge. Explanations can still be partial or misleading, which matters in medical, legal and safety uses.

Example: A common rule of thumb puts training compute at about 6 × parameters × training tokens, and inference at about 2 × parameters per token generated. For GPT-3, with 175 billion parameters trained on about 300 billion tokens: 6 × 175 billion × 300 billion ≈ 3.15 × 10²³ operations, close to the 3.14 × 10²³ its paper reported. Each generated token costs about 2 × 175 billion = 3.5 × 10¹¹ operations. Divide: 3.15 × 10²³ ÷ 3.5 × 10¹¹ ≈ 900 billion tokens. Once users have generated that much text, serving the model has cost as much computing as training it, and a popular chatbot can get there quickly.

## Watch out for

A model can be accurate overall and still fail badly for one group. Always break results down by subgroup, such as age, skin tone, accent or region, before trusting a model with decisions about people.

## Questions

Type: short
Q: Which augmentation could wrongly change the label of a handwritten digit?
A: Rotating it upside down
Also: flipping it upside down
Choices: Slightly brightening it ; Adding a little blur ; Shifting it one pixel left
Why: An upside-down "6" looks like a "9", so the label would be wrong.

Type: short
Q: Why does training need more memory than inference?
A: It stores values for the backward pass and the optimiser
Choices: Inference uses no weights ; Training uses smaller batches ; Inference runs on CPUs only
Why: Inference is forward-only with frozen weights.

Type: short
Q: Using 6 × parameters × tokens, about how much compute did GPT-3's training take?
A: About 3.15 × 10²³ operations
Also: 3.15 × 10^23 ; about 3 × 10^23
Choices: About 3.5 × 10¹¹ operations ; About 1.05 × 10¹⁸ operations ; About 5.25 × 10²² operations
Why: 6 × 175 billion × 300 billion ≈ 3.15 × 10²³.

Type: short
Q: How does bias usually get into a neural network?
A: From skewed or unfair patterns in its training data
Choices: From the GPU it runs on ; From the learning rate ; From too many layers
Why: The model treats whatever its data shows as normal.

Type: short
Q: What does a saliency map show?
A: Which parts of the input most influenced the decision
Choices: The model's training cost ; The data set's size ; Where the servers are located
Why: It highlights the pixels or words that mattered most.

Type: short
Q: What did Anthropic report finding inside Claude 3 Sonnet in 2024?
A: Millions of internal features, including one for the Golden Gate Bridge
Choices: A hidden copy of its training data ; A second smaller model ; A list of hand-written rules
Why: Interpretability work maps concepts to patterns of activity inside the network.

Type: explain
Q: Why can serving a popular AI model end up costing more than training it?
Model: Training is a huge one-time cost, but each answer still runs the model on GPUs. Inference costs about 2 × parameters for every token generated, so across millions of users and billions of tokens, the total quickly passes the training budget and keeps growing for as long as the model is in use.
Why: Small per-use costs add up to the largest bill at scale.
