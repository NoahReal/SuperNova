---
id: evaluation-practice-1
title: Testing a model honestly
unit: evaluation-practice
visuals: photo:Accuracy and precision | links
photo_from: neural-networks-deep-learning/evaluation-practice-1
sources: Precision and recall, Wikipedia => https://en.wikipedia.org/wiki/Precision_and_recall ;; Confusion matrix, Wikipedia => https://en.wikipedia.org/wiki/Confusion_matrix ;; Training, validation, and test data sets, Wikipedia => https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets ;; Transfer learning, Wikipedia => https://en.wikipedia.org/wiki/Transfer_learning
---

## Why it matters

In this lesson: the train, validation and test split, accuracy, precision and recall, the confusion matrix, cross-entropy loss, hyperparameters and transfer learning.

A model is only useful if its reported score predicts how it will do in the real world. Many AI claims fall apart because the testing was sloppy or the wrong number was reported. These tools let you check whether a "99% accurate" headline means anything.

## The basic idea

Data is split three ways. The **training set** teaches the weights. The **validation set** is used to tune settings and pick between models. The **test set** is locked away and used once at the end, so its score honestly estimates real-world performance. Reusing the test set to make decisions quietly leaks it and inflates the results.

**Hyperparameters** are the settings you choose before training, such as learning rate, batch size, number of layers and dropout rate. They're tuned by trying combinations and comparing validation scores, which is expensive, and over-tuning to the validation set is itself a form of overfitting.

**Transfer learning** reuses a model trained on one big task as the starting point for another. Early layers learn general features, like edges in images or grammar in text, that carry over, so the new task needs far less data. If the new domain is very different, the borrowed features may help little.

## How it works

A **confusion matrix** counts four outcomes: true positives, false positives, true negatives and false negatives. It shows which kind of mistake a model makes, not just how many.

**Accuracy** is the share of all predictions that are right, and it can mislead badly when one class is rare. **Precision** is the share of predicted positives that are correct. **Recall** is the share of real positives the model found. Raising one usually lowers the other, so you choose based on which mistake costs more: missing a disease or raising a false alarm.

**Cross-entropy loss**, −log(probability given to the true class), is the usual training loss for classification. It punishes confident wrong answers heavily, though it can push models toward overconfidence.

Example: A screening model checks 1,000 people, 10 of whom have a disease. It catches 8 (true positives), misses 2 (false negatives), wrongly flags 40 healthy people (false positives) and clears 950 (true negatives). Accuracy = (8 + 950) ÷ 1,000 = 95.8%. But a useless model that says "healthy" to everyone scores 990 ÷ 1,000 = 99%. Precision = 8 ÷ (8 + 40) ≈ 17%, so most alarms are false. Recall = 8 ÷ 10 = 80%. Those two numbers tell you far more than accuracy does.

## Watch out for

Never judge a model on rare events by accuracy alone. When positives are scarce, as with fraud, disease or defects, always ask for precision and recall, or the full confusion matrix.

## Questions

Type: short
Q: Which data set should be used only once, at the very end?
A: The test set
Also: test
Choices: The training set ; The validation set ; The hyperparameter set
Why: Using it for decisions leaks it, so its score no longer predicts real performance.

Type: short
Q: Which of these is a hyperparameter?
A: The learning rate
Choices: A weight in the first layer ; A bias in the output layer ; The model's prediction
Why: Hyperparameters are chosen before training; weights and biases are learned.

Type: short
Q: A model flags 48 people as sick, and 8 really are. What is its precision?
A: About 17%
Also: 17% ; 16.7%
Choices: About 80% ; About 96% ; About 8%
Why: Precision = 8 ÷ 48 ≈ 17%.

Type: short
Q: There are 10 sick people and the model finds 8. What is its recall?
A: 80%
Also: 0.8
Choices: 17% ; 95.8% ; 8%
Why: Recall = true positives ÷ real positives = 8 ÷ 10.

Type: short
Q: If 10 of 1,000 people are sick, what accuracy does always guessing "healthy" get?
A: 99%
Choices: 1% ; 50% ; 95.8%
Why: It's right about all 990 healthy people, yet it never finds a single case.

Type: short
Q: Why does transfer learning need less data for a new task?
A: Early layers' general features carry over from the original task
Choices: It deletes most of the network ; It skips the test set ; It uses a higher learning rate
Why: Edges, shapes or grammar learned once can be reused.

Type: explain
Q: For a cancer screening tool, why might you accept lower precision to get higher recall?
Model: Missing a real cancer (a false negative) can cost a life, while a false alarm (a false positive) usually means a follow-up test and some worry. So you'd tune the model to catch nearly every real case, accepting more false alarms, which lowers precision but raises recall.
Why: The right balance depends on which mistake is more costly.
