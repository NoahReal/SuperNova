---
id: foundations-neurons-laye-1
title: Artificial neuron, Weights and biases and Activation function
unit: foundations-neurons-laye
visuals: cmap:Artificial neuron ; Weights and biases ; Activation function ; ReLU ; Sigmoid and softmax ; Perceptron | links
photo_from: neural-networks-deep-learning/foundations-neurons-laye-1
---

## Why it matters

In this lesson: Artificial neuron, Weights and biases, Activation function, ReLU, Sigmoid and softmax and Perceptron.

How neural networks actually work: neurons, layers and activations, how they learn with gradient descent and backpropagation, the main architectures (CNNs, RNNs, transformers, diffusion), how large language models are built, how to evaluate models, and the milestones from the 1943 neuron to ChatGPT.

## The basic idea

What does a single artificial neuron compute? A weighted sum of its inputs plus a bias, passed through an activation function.

What are a network's weights and biases? The adjustable numbers (parameters) the network learns during training.

Why does a neural network need activation functions? They add non-linearity, so stacked layers can model curved, complex relationships.

What is ReLU and why is it popular? Rectified Linear Unit: output = max(0, x).

When do you use sigmoid versus softmax at the output? Sigmoid for a yes/no probability; softmax to turn scores into probabilities across several classes that sum to 1.

What was the perceptron? Frank Rosenblatt's 1958 single-layer neural network, one of the first machines that learned from examples.

## How it works

Artificial neuron: Output = f(w1·x1 + w2·x2 + … + b). The weights say how much each input matters; the bias shifts the threshold.

Weights and biases: Training nudges every weight and bias a little at a time so the network's outputs move closer to the right answers.

Activation function: Without them, any stack of layers collapses into one linear function, no matter how deep it is.

ReLU: It is cheap to compute and doesn't saturate for positive inputs, so gradients flow well in deep networks.

Sigmoid and softmax: Sigmoid squashes one number into 0–1. Softmax exponentiates each score and divides by the total.

Perceptron: It adjusted its weights whenever it misclassified an example, learning a straight-line boundary.

## Watch out for

Artificial neuron: One neuron can only draw a straight-line (linear) boundary, so it can't solve problems like XOR on its own.

Weights and biases: Big models have billions of parameters, which take a lot of memory, data and compute to train.

Activation function: Some activations (sigmoid, tanh) saturate and squash gradients, which slows learning in deep networks.

ReLU: 'Dying ReLU': neurons stuck below zero output 0 forever; variants like Leaky ReLU or GELU help.

Sigmoid and softmax: Softmax always picks something; it can't say 'none of these' unless you add that class.

Perceptron: Minsky and Papert showed in 1969 that it couldn't learn XOR, which helped cause the first 'AI winter'.

## Questions

Type: recall
Q: What does a single artificial neuron compute?
A: A weighted sum of its inputs plus a bias, passed through an activation function.
Choices: Sigmoid for a yes/no probability, softmax to turn scores into probabilities across several classes that sum to 1. ; A network with even one wide enough hidden layer can approximate any continuous function to any accuracy.
Why: Output = f(w1·x1 + w2·x2 + … + b). The weights say how much each input matters, the bias shifts the threshold. One neuron can only draw a straight-line (linear) boundary, so it can't solve problems like XOR on its own.

Type: recall
Q: What are a network's weights and biases?
A: The adjustable numbers (parameters) the network learns during training.
Choices: A weighted sum of its inputs plus a bias, passed through an activation function. ; They add non-linearity, so stacked layers can model curved, complex relationships.
Why: Training nudges every weight and bias a little at a time so the network's outputs move closer to the right answers. Big models have billions of parameters, which take a lot of memory, data and compute to train.

Type: recall
Q: Why does a neural network need activation functions?
A: They add non-linearity, so stacked layers can model curved, complex relationships.
Choices: A weighted sum of its inputs plus a bias, passed through an activation function. ; A multi-dimensional array of numbers: a scalar, a vector, a matrix, or more dimensions.
Why: Without them, any stack of layers collapses into one linear function, no matter how deep it is. Some activations (sigmoid, tanh) saturate and squash gradients, which slows learning in deep networks.

Type: recall
Q: What is ReLU and why is it popular?
A: Rectified Linear Unit: output = max(0, x).
Choices: The adjustable numbers (parameters) the network learns during training. ; A weighted sum of its inputs plus a bias, passed through an activation function.
Why: It is cheap to compute and doesn't saturate for positive inputs, so gradients flow well in deep networks. 'Dying ReLU': neurons stuck below zero output 0 forever, variants like Leaky ReLU or GELU help.

Type: recall
Q: When do you use sigmoid versus softmax at the output?
A: Sigmoid for a yes/no probability, softmax to turn scores into probabilities across several classes that sum to 1.
Choices: The adjustable numbers (parameters) the network learns during training. ; A multi-dimensional array of numbers: a scalar, a vector, a matrix, or more dimensions.
Why: Sigmoid squashes one number into 0–1. Softmax exponentiates each score and divides by the total. Softmax always picks something, it can't say 'none of these' unless you add that class.

Type: recall
Q: What was the perceptron?
A: Frank Rosenblatt's 1958 single-layer neural network, one of the first machines that learned from examples.
Choices: A network with even one wide enough hidden layer can approximate any continuous function to any accuracy. ; Sigmoid for a yes/no probability, softmax to turn scores into probabilities across several classes that sum to 1.
Why: It adjusted its weights whenever it misclassified an example, learning a straight-line boundary. Minsky and Papert showed in 1969 that it couldn't learn XOR, which helped cause the first 'AI winter'.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Artificial neuron, Weights and biases, Activation function, ReLU).
Model: What does a single artificial neuron compute? A weighted sum of its inputs plus a bias, passed through an activation function. What are a network's weights and biases? The adjustable numbers (parameters) the network learns during training. Why does a neural network need activation functions? They add non-linearity, so stacked layers can model curved, complex relationships.

Type: explain
Q: Compare Artificial neuron and Weights and biases. What is each one, and what is the key difference between them?
Model: What does a single artificial neuron compute? A weighted sum of its inputs plus a bias, passed through an activation function. What are a network's weights and biases? The adjustable numbers (parameters) the network learns during training.

Type: explain
Q: Compare Activation function and ReLU. What is each one, and what is the key difference between them?
Model: Why does a neural network need activation functions? They add non-linearity, so stacked layers can model curved, complex relationships. What is ReLU and why is it popular? Rectified Linear Unit: output = max(0, x).
