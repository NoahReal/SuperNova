---
id: evaluation-practice-2
title: Practice in the real world: augmentation, GPUs, training versus inference, bias and interpretability
unit: evaluation-practice
visuals: cmap:Data augmentation ; GPU and parallelism ; Training vs inference ; Bias in training data ; Interpretability | links
builds_on: evaluation-practice-1
sources: Data augmentation, Wikipedia => https://en.wikipedia.org/wiki/Data_augmentation ;; Graphics processing unit, Wikipedia => https://en.wikipedia.org/wiki/Graphics_processing_unit ;; Algorithmic bias, Wikipedia => https://en.wikipedia.org/wiki/Algorithmic_bias ;; Explainable artificial intelligence, Wikipedia => https://en.wikipedia.org/wiki/Explainable_artificial_intelligence
---

## Why it matters

In this lesson: data augmentation, GPUs and parallelism, training versus inference, bias in training data and interpretability.

Building a model is only part of the job. These practical issues decide what AI costs, how much electricity it uses, whether it treats people fairly and whether anyone can explain its decisions.

## The basic idea

**Data augmentation** creates extra training examples by transforming existing ones: flipping, cropping or rotating images, or adding noise to audio. The model sees more variety and overfits less.

Neural networks run on **GPUs** because training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores. Big models are also split across many GPUs, by batch, by layer or by slicing the model itself.

**Training** updates the weights using forward passes, backward passes and optimizer memory. **Inference** uses the frozen weights to make predictions, forward only. Each use of a model costs a little, and at large scale serving can cost more than training did.

Models learn whatever patterns are in their data, including **bias**. Under-represented groups or historical prejudice become the model's defaults. Better data, audits and fairness checks help, but none is perfect.

Networks are called **black boxes** because their decisions are spread across millions of weights, with no readable rules. **Interpretability** tools such as saliency maps, probing and mechanistic interpretability try to reveal what features they use.

## How it works

Example: A model with 7 billion parameters stored at 16 bits, or 2 bytes, each needs about 7 x 2 = 14 GB just to hold its weights for inference. Training needs much more: gradients, the optimizer's running averages and full-precision copies. A common estimate for mixed-precision Adam training is about 16 bytes per parameter, roughly 7 x 16 = 112 GB, before counting activations. That is why training uses many GPUs even when one can run the finished model.

## Watch out for

Augmentation must not change the meaning of an example. Flipping a photo of a cat left to right still shows a cat, but rotating a handwritten 6 upside down makes a 9, and flipping text makes it unreadable. Choose transformations the real world could actually produce. And interpretability explanations can be partial or misleading, which matters in medical, legal and safety uses.

## Questions

Type: short
Q: What is data augmentation?
A: Creating extra training examples by transforming existing ones
Also: transforming data to make more examples
Choices: Deleting bad examples ; Buying more GPUs ; Making the model larger
Why: Flips, crops and rotations add variety and reduce overfitting.

Type: short
Q: Why do neural networks run on GPUs?
A: GPUs do the huge matrix multiplications in parallel
Also: parallel matrix maths
Choices: GPUs store more text ; CPUs cannot do arithmetic ; GPUs need no electricity
Why: Thousands of cores work on the same operation at once.

Type: short
Q: How does inference differ from training?
A: Inference uses frozen weights with forward passes only
Also: no weight updates ; forward only
Choices: Inference updates the weights faster ; Inference needs the test set ; They are the same thing
Why: Training adds backward passes and optimizer memory.

Type: short
Q: About how much memory do 7 billion parameters at 2 bytes each need?
A: About 14 GB
Also: 14 GB ; 14
Choices: About 7 GB ; About 3.5 GB ; About 140 GB
Why: 7 billion x 2 bytes = 14 billion bytes.

Type: short
Q: Why is rotating digit images by 180 degrees a bad augmentation?
A: It can turn a 6 into a 9 and change the label
Also: it changes the meaning
Choices: It makes images too large ; GPUs cannot rotate images ; It removes colour
Why: Augmentations must keep the true label the same.

Type: short
Q: How do neural networks end up biased?
A: They learn skewed patterns in their training data
Also: from biased data
Choices: Engineers program the bias directly ; GPUs introduce it ; Dropout causes it
Why: Under-represented groups and historical prejudice become defaults.

Type: explain
Q: Why can running a popular model cost more over time than training it?
Model: Training is a large one-time cost, while every user request needs inference compute. A model answering millions of requests a day runs a forward pass for each one, every day, for as long as it is in service. Added up, those small per-request costs can exceed the original training bill.
Why: Inference costs scale with usage.
