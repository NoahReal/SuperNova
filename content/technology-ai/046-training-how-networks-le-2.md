---
id: training-how-networks-le-2
title: Overfitting, Underfitting and Regularization (L2 / weight decay)
unit: training-how-networks-le
visuals: photo:Overfitting | links
builds_on: training-how-networks-le-1
photo_from: neural-networks-deep-learning/training-how-networks-le-2
---

## Why it matters

In this lesson: Overfitting, Underfitting, Regularization (L2 / weight decay), Dropout, Vanishing and exploding gradients, Batch normalization and Early stopping.

## The basic idea

What is overfitting? The model memorises the training data, noise included, and does worse on new data.

What is underfitting? The model is too simple or too briefly trained to capture the pattern, so it does badly even on training data.

How does L2 regularization reduce overfitting? It adds a penalty for large weights, pushing the model toward simpler, smoother functions.

What is dropout? Randomly switching off a share of neurons on each training step.

Why can deep networks be hard to train? Gradients can shrink to near zero or blow up as they are multiplied back through many layers.

What does batch normalization do? It rescales each layer's inputs to a steady mean and spread during training.

What is early stopping? Halting training when the validation loss stops improving.

## How it works

Overfitting: You see it when training loss keeps falling while validation loss starts rising.

Underfitting: High error on both training and validation data is the sign.

Regularization (L2 / weight decay): The loss becomes error + λ × (sum of squared weights), so big weights have to earn their keep.

Dropout: The network can't rely on any single neuron, so it learns redundant, more robust features. Dropout is turned off at test time.

Vanishing and exploding gradients: Repeatedly multiplying by numbers below 1 shrinks them; above 1, they explode.

Batch normalization: This keeps the numbers in a healthy range, allowing higher learning rates and faster, steadier training.

Early stopping: You keep the weights from the best validation point, before the model starts memorising.

## Watch out for

Overfitting: Fixes include more data, regularisation, dropout, data augmentation and early stopping.

Underfitting: Fixes are a bigger model, better features or longer training, at a higher compute cost.

Regularization (L2 / weight decay): Too strong a penalty causes underfitting; λ has to be tuned.

Dropout: It slows convergence, and it's less useful in some modern architectures.

Vanishing and exploding gradients: Fixed by ReLU, careful weight initialisation, batch or layer normalisation, residual connections and gradient clipping.

Batch normalization: It behaves differently in training and inference, and it struggles with very small batches; transformers use layer norm instead.

Early stopping: Stopping too early can leave easy gains on the table; a 'patience' setting balances this.

## Questions

Type: recall
Q: What is overfitting?
A: The model memorises the training data, noise included, and does worse on new data.
Choices: A batch is a chunk of examples, an iteration is one update on one batch, and an epoch is one full pass over the training data. ; Gradients can shrink to near zero or blow up as they are multiplied back through many layers.
Why: You see it when training loss keeps falling while validation loss starts rising. Fixes include more data, regularisation, dropout, data augmentation and early stopping.

Type: recall
Q: What is underfitting?
A: The model is too simple or too briefly trained to capture the pattern, so it does badly even on training data.
Choices: It adds a penalty for large weights, pushing the model toward simpler, smoother functions. ; Halting training when the validation loss stops improving.
Why: High error on both training and validation data is the sign. Fixes are a bigger model, better features or longer training, at a higher compute cost.

Type: recall
Q: How does L2 regularization reduce overfitting?
A: It adds a penalty for large weights, pushing the model toward simpler, smoother functions.
Choices: The model memorises the training data, noise included, and does worse on new data. ; How big a step the optimiser takes on each update.
Why: The loss becomes error + λ × (sum of squared weights), so big weights have to earn their keep. Too strong a penalty causes underfitting, λ has to be tuned.

Type: recall
Q: What is dropout?
A: Randomly switching off a share of neurons on each training step.
Choices: Momentum plus a separate, adaptive learning rate for each parameter. ; How big a step the optimiser takes on each update.
Why: The network can't rely on any single neuron, so it learns redundant, more robust features. Dropout is turned off at test time. It slows convergence, and it's less useful in some modern architectures.

Type: recall
Q: Why can deep networks be hard to train?
A: Gradients can shrink to near zero or blow up as they are multiplied back through many layers.
Choices: The model is too simple or too briefly trained to capture the pattern, so it does badly even on training data. ; The algorithm that works out how much each weight contributed to the error, using the chain rule from calculus.
Why: Repeatedly multiplying by numbers below 1 shrinks them, above 1, they explode. Fixed by ReLU, careful weight initialisation, batch or layer normalisation, residual connections and gradient clipping.

Type: recall
Q: What does batch normalization do?
A: It rescales each layer's inputs to a steady mean and spread during training.
Choices: How big a step the optimiser takes on each update. ; A batch is a chunk of examples, an iteration is one update on one batch, and an epoch is one full pass over the training data.
Why: This keeps the numbers in a healthy range, allowing higher learning rates and faster, steadier training. It behaves differently in training and inference, and it struggles with very small batches, transformers use layer norm instead.

Type: recall
Q: What is early stopping?
A: Halting training when the validation loss stops improving.
Choices: It adds a penalty for large weights, pushing the model toward simpler, smoother functions. ; It rescales each layer's inputs to a steady mean and spread during training.
Why: You keep the weights from the best validation point, before the model starts memorising. Stopping too early can leave easy gains on the table, a 'patience' setting balances this.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Overfitting, Underfitting, Regularization (L2 / weight decay), Dropout).
Model: What is overfitting? The model memorises the training data, noise included, and does worse on new data. What is underfitting? The model is too simple or too briefly trained to capture the pattern, so it does badly even on training data. How does L2 regularization reduce overfitting? It adds a penalty for large weights, pushing the model toward simpler, smoother functions.

Type: explain
Q: Compare Overfitting and Underfitting. What is each one, and what is the key difference between them?
Model: What is overfitting? The model memorises the training data, noise included, and does worse on new data. What is underfitting? The model is too simple or too briefly trained to capture the pattern, so it does badly even on training data.

Type: explain
Q: Compare Regularization (L2 / weight decay) and Dropout. What is each one, and what is the key difference between them?
Model: How does L2 regularization reduce overfitting? It adds a penalty for large weights, pushing the model toward simpler, smoother functions. What is dropout? Randomly switching off a share of neurons on each training step.
