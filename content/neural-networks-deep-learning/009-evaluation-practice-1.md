---
id: evaluation-practice-1
title: Judging a model: data splits, precision and recall, confusion matrices and transfer learning
unit: evaluation-practice
visuals: photo:Accuracy and precision | links
sources: Training, validation, and test data sets, Wikipedia => https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets ;; Precision and recall, Wikipedia => https://en.wikipedia.org/wiki/Precision_and_recall ;; Confusion matrix, Wikipedia => https://en.wikipedia.org/wiki/Confusion_matrix ;; Transfer learning, Wikipedia => https://en.wikipedia.org/wiki/Transfer_learning
---

## Why it matters

In this lesson: train, validation and test splits, accuracy, precision and recall, the confusion matrix, cross-entropy loss, hyperparameters and transfer learning.

A model's headline score can hide serious problems. These tools tell you whether a model really works on new data, which mistakes it makes, and whether it is safe to use for something like medical screening.

## The basic idea

Data is split three ways. The **training set** teaches the weights, the **validation set** guides choices such as when to stop and which settings to use, and the **test set** is used once at the end for an honest score. The model must never see the test set during development.

**Accuracy** is the share of all predictions that are correct. With rare classes it misleads. **Precision** is the share of predicted positives that are truly positive. **Recall** is the share of real positives the model finds. Raising one usually lowers the other.

A **confusion matrix** counts true positives, false positives, true negatives and false negatives, showing exactly which mistakes happen.

**Cross-entropy loss** for one example is -log(probability given to the true class). It punishes confident wrong answers heavily.

**Hyperparameters** are settings chosen before training, such as learning rate, batch size, number of layers and dropout rate, tuned using validation scores.

**Transfer learning** starts a new task from a model already trained on a big one. Its general features, like edges or grammar, carry over, so far less new data is needed.

## How it works

Example: A model screens 1,000 patients, 50 of whom have a disease. It flags 100: 40 truly sick (true positives) and 60 healthy (false positives). It misses 10 sick patients (false negatives) and correctly clears 890 (true negatives). Accuracy is (40 + 890) / 1,000 = 93%. Precision is 40 / 100 = 40%. Recall is 40 / 50 = 80%. A useless model that calls everyone healthy scores 95% accuracy, higher than this one, while finding no sick patients at all. For cross-entropy, giving the true class 0.9 costs -ln 0.9, about 0.11; giving it 0.1 costs about 2.30.

## Watch out for

Reusing the test set to make decisions quietly turns it into a validation set. Each time you check the test score and adjust, the final number becomes more optimistic than real-world performance. Keep the test set locked away until the very end.

## Questions

Type: short
Q: What is the validation set used for?
A: Tuning settings and choosing when to stop
Also: tuning hyperparameters
Choices: Learning the weights ; The final honest score ; Storing extra copies of the data
Why: The test set is saved for the final score.

Type: short
Q: A model flags 100 patients and 40 are truly sick. What is its precision?
A: 40%
Also: 0.4 ; 40 percent
Choices: 80% ; 93% ; 60%
Why: Precision is true positives over predicted positives: 40 / 100.

Type: short
Q: There are 50 sick patients and the model finds 40. What is its recall?
A: 80%
Also: 0.8 ; 80 percent
Choices: 40% ; 50% ; 93%
Why: Recall is true positives over real positives: 40 / 50.

Type: short
Q: Why can a model that calls everyone healthy score 95% accuracy here?
A: Only 5% of patients are sick, so guessing the common class is usually right
Also: the disease is rare
Choices: It is a good model ; Accuracy ignores the healthy patients ; The test set was too large
Why: With rare classes, accuracy hides total failure on the class that matters.

Type: short
Q: What is the cross-entropy loss when the model gives the true class a probability of 0.1?
A: About 2.30
Also: 2.3 ; -ln 0.1
Choices: About 0.10 ; About 0.90 ; About 10
Why: -ln 0.1 is about 2.30; confident wrong answers cost a lot.

Type: short
Q: Which of these is a hyperparameter?
A: The learning rate
Also: learning rate ; batch size
Choices: A learned weight ; A bias value after training ; The model's prediction
Why: Hyperparameters are set before training, not learned.

Type: explain
Q: For cancer screening, why might you accept lower precision to get higher recall?
Model: Missing a real cancer (a false negative) can be deadly, while a false alarm (a false positive) usually leads to a follow-up test. Raising recall means catching more real cases, even if more healthy people are flagged. The right balance depends on which mistake costs more, and in screening, missed cases cost more.
Why: Pick the trade-off based on the cost of each error.
