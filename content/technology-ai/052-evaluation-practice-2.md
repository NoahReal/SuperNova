---
id: evaluation-practice-2
title: Data augmentation, GPU and parallelism and Training vs inference
unit: evaluation-practice
visuals: cmap:Data augmentation ; GPU and parallelism ; Training vs inference ; Bias in training data ; Interpretability | links
builds_on: evaluation-practice-1
photo_from: neural-networks-deep-learning/evaluation-practice-2
---

## Why it matters

In this lesson: Data augmentation, GPU and parallelism, Training vs inference, Bias in training data and Interpretability.

## The basic idea

What is data augmentation? Creating extra training examples by transforming existing ones, for example by flipping, cropping or rotating images.

Why do neural networks run on GPUs? Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores.

What is the difference between training and inference? Training updates the weights from data; inference uses the frozen weights to make predictions.

How do neural networks end up biased? They learn the patterns in their data, including skewed or unfair ones.

Why are neural networks called 'black boxes'? Their decisions are spread across millions of weights, with no readable rules.

## How it works

Data augmentation: The model sees more variety, which improves robustness and reduces overfitting.

GPU and parallelism: Batches, layers and models can also be split across many GPUs.

Training vs inference: Training needs forward and backward passes plus optimiser memory; inference is forward-only.

Bias in training data: Under-represented groups or historical prejudices in the data become the model's defaults.

Interpretability: Tools like saliency maps, probing and mechanistic interpretability try to reveal what features the network uses.

## Watch out for

Data augmentation: The wrong transformations can change the meaning (a flipped '6' becomes a '9').

GPU and parallelism: Hardware and electricity are the main costs of modern AI.

Training vs inference: Inference cost adds up with every use, so serving at scale can cost more than training.

Bias in training data: Mitigations include better data, audits and fairness constraints, but none of them are perfect.

Interpretability: Explanations can be partial or misleading, which matters for medical, legal and safety uses.

## Questions

Type: recall
Q: What is data augmentation?
A: Creating extra training examples by transforming existing ones, for example by flipping, cropping or rotating images.
Choices: Reusing a model trained on one big task as the starting point for another. ; Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores.
Why: The model sees more variety, which improves robustness and reduces overfitting. The wrong transformations can change the meaning (a flipped '6' becomes a '9').

Type: recall
Q: Why do neural networks run on GPUs?
A: Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores.
Choices: It heavily penalises confident wrong answers and rewards giving high probability to the right class. ; They learn the patterns in their data, including skewed or unfair ones.
Why: Batches, layers and models can also be split across many GPUs. Hardware and electricity are the main costs of modern AI.

Type: recall
Q: What is the difference between training and inference?
A: Training updates the weights from data, inference uses the frozen weights to make predictions.
Choices: With rare classes, a model can score high accuracy by always guessing the common class. ; Train to learn the weights, validation to tune settings, and test for one final honest score.
Why: Training needs forward and backward passes plus optimiser memory, inference is forward-only. Inference cost adds up with every use, so serving at scale can cost more than training.

Type: recall
Q: How do neural networks end up biased?
A: They learn the patterns in their data, including skewed or unfair ones.
Choices: Training updates the weights from data, inference uses the frozen weights to make predictions. ; Reusing a model trained on one big task as the starting point for another.
Why: Under-represented groups or historical prejudices in the data become the model's defaults. Mitigations include better data, audits and fairness constraints, but none of them are perfect.

Type: recall
Q: Why are neural networks called 'black boxes'?
A: Their decisions are spread across millions of weights, with no readable rules.
Choices: Creating extra training examples by transforming existing ones, for example by flipping, cropping or rotating images. ; Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores.
Why: Tools like saliency maps, probing and mechanistic interpretability try to reveal what features the network uses. Explanations can be partial or misleading, which matters for medical, legal and safety uses.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Data augmentation, GPU and parallelism, Training vs inference, Bias in training data).
Model: What is data augmentation? Creating extra training examples by transforming existing ones, for example by flipping, cropping or rotating images. Why do neural networks run on GPUs? Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores. What is the difference between training and inference? Training updates the weights from data, inference uses the frozen weights to make predictions.

Type: explain
Q: Compare Data augmentation and GPU and parallelism. What is each one, and what is the key difference between them?
Model: What is data augmentation? Creating extra training examples by transforming existing ones, for example by flipping, cropping or rotating images. Why do neural networks run on GPUs? Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores.

Type: explain
Q: Compare Training vs inference and Bias in training data. What is each one, and what is the key difference between them?
Model: What is the difference between training and inference? Training updates the weights from data, inference uses the frozen weights to make predictions. How do neural networks end up biased? They learn the patterns in their data, including skewed or unfair ones.
