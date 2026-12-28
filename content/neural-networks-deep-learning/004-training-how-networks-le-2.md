---
id: training-how-networks-le-2
title: Overfitting, underfitting and the tools that keep training healthy
unit: training-how-networks-le
visuals: photo:Overfitting | links
builds_on: training-how-networks-le-1
sources: Overfitting, Wikipedia => https://en.wikipedia.org/wiki/Overfitting ;; Dilution (neural networks), Wikipedia => https://en.wikipedia.org/wiki/Dilution_(neural_networks) ;; Vanishing gradient problem, Wikipedia => https://en.wikipedia.org/wiki/Vanishing_gradient_problem ;; Batch normalization, Wikipedia => https://en.wikipedia.org/wiki/Batch_normalization
---

## Why it matters

In this lesson: overfitting, underfitting, L2 regularization, dropout, vanishing and exploding gradients, batch normalization and early stopping.

A model that scores perfectly on its training data can still fail on real data. These ideas are how practitioners spot that problem and fix it, and how they keep very deep networks trainable at all.

## The basic idea

**Overfitting** means the model memorizes the training data, noise included, and does worse on new data. You see it when training loss keeps falling while validation loss starts rising. **Underfitting** means the model is too simple or too briefly trained, so it does badly even on training data.

**L2 regularization**, also called weight decay, adds a penalty for large weights: loss = error + λ x (sum of squared weights). This pushes the model toward simpler, smoother functions.

**Dropout** randomly switches off a share of neurons on each training step, so the network cannot rely on any single one. It is turned off at test time.

Deep networks can suffer **vanishing or exploding gradients**: as gradients are multiplied back through many layers, they can shrink toward zero or grow out of control.

**Batch normalization**, introduced in 2015, rescales each layer's inputs to a steady mean and spread, allowing faster, steadier training.

**Early stopping** halts training when validation loss stops improving and keeps the best weights.

## How it works

Example: A model's error is 0.40 and its weights are 3, -2 and 1. With λ = 0.01, the L2 penalty is 0.01 x (9 + 4 + 1) = 0.14, so the training loss becomes 0.54. Shrinking the weights now lowers the loss, so big weights must earn their place. For vanishing gradients, the sigmoid's slope is at most 0.25. Passing back through 10 sigmoid layers can multiply a gradient by as little as 0.25^10, about 0.000001, so early layers barely learn. That is one reason ReLU replaced sigmoid in hidden layers.

## Watch out for

Fixes for overfitting can overshoot. A regularization penalty that is too strong, or stopping too early, causes underfitting. λ and the early-stopping "patience" need tuning on a validation set. Also, batch normalization behaves differently in training and inference and struggles with tiny batches; transformers use layer normalization instead.

## Questions

Type: short
Q: Training loss keeps falling while validation loss rises. What is happening?
A: Overfitting
Choices: Underfitting ; Vanishing gradients ; Early stopping
Why: The model is memorizing training data instead of learning the pattern.

Type: short
Q: A model does badly on both training and validation data. What is the likely problem?
A: Underfitting
Choices: Overfitting ; Too much dropout at test time ; Too much data
Why: It is too simple or not trained enough to capture the pattern.

Type: short
Q: Error is 0.30, weights are 2 and -1, and λ = 0.1. What is the L2-regularized loss?
A: 0.80
Also: 0.8
Choices: 0.40 ; 0.60 ; 0.31
Why: Penalty = 0.1 x (4 + 1) = 0.5, so 0.30 + 0.50 = 0.80.

Type: short
Q: What does dropout do during training?
A: Randomly switches off some neurons each step
Also: turns off random neurons
Choices: Deletes training examples ; Removes whole layers permanently ; Lowers the learning rate
Why: The network learns redundant features that do not rely on any one neuron.

Type: short
Q: Why did ReLU help with vanishing gradients?
A: Its slope is 1 for positive inputs, so gradients do not shrink
Also: it does not saturate for positive inputs
Choices: It has no parameters ; It always outputs 1 ; It removes the need for training
Why: Sigmoid's slope is at most 0.25, which shrinks gradients layer by layer.

Type: short
Q: What does early stopping keep?
A: The weights from the best validation point
Also: best validation weights
Choices: The weights from the last epoch ; Random weights ; The first epoch's weights
Why: It stops before the model starts memorizing.

Type: short
Q: Is dropout used when the trained model makes predictions?
A: No
Choices: Yes, always ; Only for images ; Only for the output layer
Why: Dropout is a training technique and is turned off at test time.
