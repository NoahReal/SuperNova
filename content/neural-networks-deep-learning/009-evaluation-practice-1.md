---
id: evaluation-practice-1
title: Train / validation / test split, Accuracy, precision and recall and 4 more
unit: evaluation-practice
visuals: cmap:Train / validation / test split ; Accuracy, precision and recall ; Confusion matrix ; Cross-entropy loss ; Hyperparameters ; Transfer learning | links
---

## Why it matters

How neural networks actually work: neurons, layers and activations, how they learn with gradient descent and backpropagation, the main architectures (CNNs, RNNs, transformers, diffusion), how large language models are built, how to evaluate models, and the milestones from the 1943 neuron to ChatGPT.

## The basic idea

Why split data into train, validation and test sets? Train to learn the weights, validation to tune settings, and test for one final honest score.

Why isn't accuracy always enough? With rare classes, a model can score high accuracy by always guessing the common class.

What does a confusion matrix show? A table counting true positives, false positives, true negatives and false negatives.

Why is cross-entropy used for classification? It heavily penalises confident wrong answers and rewards giving high probability to the right class.

What are hyperparameters? Settings chosen before training, such as learning rate, batch size, number of layers and dropout rate.

What is transfer learning? Reusing a model trained on one big task as the starting point for another.

## How it works

Train / validation / test split: The model never sees the test set during development, so the test score estimates real-world performance.

Accuracy, precision and recall: Precision is the share of predicted positives that are correct; recall is the share of real positives found.

Confusion matrix: It shows exactly which kinds of mistake the model makes, not just how many.

Cross-entropy loss: Loss = −log(probability given to the true class).

Hyperparameters: They're tuned by trying combinations and comparing validation scores.

Transfer learning: Early layers' general features (edges, grammar) carry over, so the new task needs much less data.

## Watch out for

Train / validation / test split: Re-using the test set to make decisions quietly leaks it, which inflates the reported results.

Accuracy, precision and recall: Raising one usually lowers the other, so pick based on which mistake costs more.

Confusion matrix: It gets large and hard to read with many classes.

Cross-entropy loss: It can push models to be overconfident, so they sometimes need recalibrating.

Hyperparameters: Tuning is expensive, and over-tuning to the validation set is a form of overfitting.

Transfer learning: If the new domain is very different, the transferred features may help little or even mislead.

## Questions

Type: recall
Q: Why split data into train, validation and test sets?
A: Train to learn the weights, validation to tune settings, and test for one final honest score.
Choices: Settings chosen before training, such as learning rate, batch size, number of layers and dropout rate. ; They learn the patterns in their data, including skewed or unfair ones.
Why: The model never sees the test set during development, so the test score estimates real-world performance. Re-using the test set to make decisions quietly leaks it, which inflates the reported results.

Type: recall
Q: Why isn't accuracy always enough?
A: With rare classes, a model can score high accuracy by always guessing the common class.
Choices: Training is mostly huge matrix multiplications, which GPUs do in parallel across thousands of cores. ; Train to learn the weights, validation to tune settings, and test for one final honest score.
Why: Precision is the share of predicted positives that are correct, recall is the share of real positives found. Raising one usually lowers the other, so pick based on which mistake costs more.

Type: recall
Q: What does a confusion matrix show?
A: A table counting true positives, false positives, true negatives and false negatives.
Choices: With rare classes, a model can score high accuracy by always guessing the common class. ; Training updates the weights from data, inference uses the frozen weights to make predictions.
Why: It shows exactly which kinds of mistake the model makes, not just how many. It gets large and hard to read with many classes.

Type: recall
Q: Why is cross-entropy used for classification?
A: It heavily penalises confident wrong answers and rewards giving high probability to the right class.
Choices: Reusing a model trained on one big task as the starting point for another. ; Train to learn the weights, validation to tune settings, and test for one final honest score.
Why: Loss = −log(probability given to the true class). It can push models to be overconfident, so they sometimes need recalibrating.

Type: recall
Q: What are hyperparameters?
A: Settings chosen before training, such as learning rate, batch size, number of layers and dropout rate.
Choices: Training updates the weights from data, inference uses the frozen weights to make predictions. ; A table counting true positives, false positives, true negatives and false negatives.
Why: They're tuned by trying combinations and comparing validation scores. Tuning is expensive, and over-tuning to the validation set is a form of overfitting.

Type: recall
Q: What is transfer learning?
A: Reusing a model trained on one big task as the starting point for another.
Choices: With rare classes, a model can score high accuracy by always guessing the common class. ; Settings chosen before training, such as learning rate, batch size, number of layers and dropout rate.
Why: Early layers' general features (edges, grammar) carry over, so the new task needs much less data. If the new domain is very different, the transferred features may help little or even mislead.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Train / validation / test split, Accuracy, precision and recall, Confusion matrix, Cross-entropy loss).
Model: Why split data into train, validation and test sets? Train to learn the weights, validation to tune settings, and test for one final honest score. Why isn't accuracy always enough? With rare classes, a model can score high accuracy by always guessing the common class. What does a confusion matrix show? A table counting true positives, false positives, true negatives and false negatives.
