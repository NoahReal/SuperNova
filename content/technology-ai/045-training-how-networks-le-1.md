---
id: training-how-networks-le-1
title: Loss function, Gradient descent and Backpropagation
unit: training-how-networks-le
visuals: cmap:Loss function ; Gradient descent ; Backpropagation ; Learning rate ; Stochastic gradient descent (SGD) ; Adam optimizer ; Epoch, batch and iteration | links
photo_from: neural-networks-deep-learning/training-how-networks-le-1
---

## Why it matters

In this lesson: Loss function, Gradient descent, Backpropagation, Learning rate, Stochastic gradient descent (SGD), Adam optimizer and Epoch, batch and iteration.

How neural networks actually work: neurons, layers and activations, how they learn with gradient descent and backpropagation, the main architectures (CNNs, RNNs, transformers, diffusion), how large language models are built, how to evaluate models, and the milestones from the 1943 neuron to ChatGPT.

## The basic idea

What is a loss function? A number measuring how wrong the network's predictions are; training tries to make it smaller.

How does gradient descent work? It repeatedly moves each weight a small step in the direction that lowers the loss fastest.

What is backpropagation? The algorithm that works out how much each weight contributed to the error, using the chain rule from calculus.

What does the learning rate control? How big a step the optimiser takes on each update.

Why train on mini-batches instead of the whole dataset? Each step uses a small random batch, which is much faster and adds helpful noise.

What does the Adam optimizer add over plain SGD? Momentum plus a separate, adaptive learning rate for each parameter.

What is the difference between an epoch, a batch and an iteration? A batch is a chunk of examples, an iteration is one update on one batch, and an epoch is one full pass over the training data.

## How it works

Loss function: Common choices are mean squared error for numbers and cross-entropy for categories.

Gradient descent: The gradient points uphill, so you step the opposite way: w ← w − learning rate × gradient.

Backpropagation: The error is passed backwards layer by layer, giving every weight its gradient in one efficient sweep.

Learning rate: Too large and the loss bounces around or blows up; too small and training crawls.

Stochastic gradient descent (SGD): The batch gradient is a cheap, noisy estimate of the full gradient, so the model takes many quick steps.

Adam optimizer: It keeps running averages of recent gradients and of their squares, and scales each step by them.

Epoch, batch and iteration: With 10,000 examples and batches of 100, one epoch is 100 iterations.

## Watch out for

Loss function: The network optimises exactly what the loss measures, so a badly chosen loss teaches the wrong goal.

Gradient descent: It can get stuck on flat plateaus or in poor valleys, and its speed depends on the learning rate.

Backpropagation: In very deep or recurrent networks gradients can vanish or explode as they travel back.

Learning rate: It's usually the most important setting to tune; schedules and warm-up change it during training.

Stochastic gradient descent (SGD): Noisy steps need a tuned learning rate; very large batches can generalise slightly worse.

Adam optimizer: It's fast and forgiving, but it can generalise slightly worse than well-tuned SGD on some tasks.

Epoch, batch and iteration: Too many epochs leads to memorising the training data (overfitting).

## Questions

Type: recall
Q: What is a loss function?
A: A number measuring how wrong the network's predictions are, training tries to make it smaller.
Choices: The algorithm that works out how much each weight contributed to the error, using the chain rule from calculus. ; It rescales each layer's inputs to a steady mean and spread during training.
Why: Common choices are mean squared error for numbers and cross-entropy for categories. The network optimises exactly what the loss measures, so a badly chosen loss teaches the wrong goal.

Type: recall
Q: How does gradient descent work?
A: It repeatedly moves each weight a small step in the direction that lowers the loss fastest.
Choices: Randomly switching off a share of neurons on each training step. ; It rescales each layer's inputs to a steady mean and spread during training.
Why: The gradient points uphill, so you step the opposite way: w ← w − learning rate × gradient. It can get stuck on flat plateaus or in poor valleys, and its speed depends on the learning rate.

Type: recall
Q: What is backpropagation?
A: The algorithm that works out how much each weight contributed to the error, using the chain rule from calculus.
Choices: How big a step the optimiser takes on each update. ; It rescales each layer's inputs to a steady mean and spread during training.
Why: The error is passed backwards layer by layer, giving every weight its gradient in one efficient sweep. In very deep or recurrent networks gradients can vanish or explode as they travel back.

Type: recall
Q: What does the learning rate control?
A: How big a step the optimiser takes on each update.
Choices: Gradients can shrink to near zero or blow up as they are multiplied back through many layers. ; Randomly switching off a share of neurons on each training step.
Why: Too large and the loss bounces around or blows up, too small and training crawls. It's usually the most important setting to tune, schedules and warm-up change it during training.

Type: recall
Q: Why train on mini-batches instead of the whole dataset?
A: Each step uses a small random batch, which is much faster and adds helpful noise.
Choices: It adds a penalty for large weights, pushing the model toward simpler, smoother functions. ; Gradients can shrink to near zero or blow up as they are multiplied back through many layers.
Why: The batch gradient is a cheap, noisy estimate of the full gradient, so the model takes many quick steps. Noisy steps need a tuned learning rate, very large batches can generalise slightly worse.

Type: recall
Q: What does the Adam optimizer add over plain SGD?
A: Momentum plus a separate, adaptive learning rate for each parameter.
Choices: It rescales each layer's inputs to a steady mean and spread during training. ; Each step uses a small random batch, which is much faster and adds helpful noise.
Why: It keeps running averages of recent gradients and of their squares, and scales each step by them. It's fast and forgiving, but it can generalise slightly worse than well-tuned SGD on some tasks.

Type: recall
Q: What is the difference between an epoch, a batch and an iteration?
A: A batch is a chunk of examples, an iteration is one update on one batch, and an epoch is one full pass over the training data.
Choices: How big a step the optimiser takes on each update. ; The model memorises the training data, noise included, and does worse on new data.
Why: With 10,000 examples and batches of 100, one epoch is 100 iterations. Too many epochs leads to memorising the training data (overfitting).

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Loss function, Gradient descent, Backpropagation, Learning rate).
Model: What is a loss function? A number measuring how wrong the network's predictions are, training tries to make it smaller. How does gradient descent work? It repeatedly moves each weight a small step in the direction that lowers the loss fastest. What is backpropagation? The algorithm that works out how much each weight contributed to the error, using the chain rule from calculus.

Type: explain
Q: Compare Loss function and Gradient descent. What is each one, and what is the key difference between them?
Model: What is a loss function? A number measuring how wrong the network's predictions are, training tries to make it smaller. How does gradient descent work? It repeatedly moves each weight a small step in the direction that lowers the loss fastest.

Type: explain
Q: Compare Backpropagation and Learning rate. What is each one, and what is the key difference between them?
Model: What is backpropagation? The algorithm that works out how much each weight contributed to the error, using the chain rule from calculus. What does the learning rate control? How big a step the optimiser takes on each update.
