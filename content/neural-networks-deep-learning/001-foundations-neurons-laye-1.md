---
id: foundations-neurons-laye-1
title: The artificial neuron: weights, biases, activations and the perceptron
unit: foundations-neurons-laye
visuals: photo:Rectified linear unit | links
sources: Artificial neuron, Wikipedia => https://en.wikipedia.org/wiki/Artificial_neuron ;; Perceptron, Wikipedia => https://en.wikipedia.org/wiki/Perceptron ;; Rectifier (neural networks), Wikipedia => https://en.wikipedia.org/wiki/Rectifier_(neural_networks) ;; Softmax function, Wikipedia => https://en.wikipedia.org/wiki/Softmax_function
---

## Why it matters

In this lesson: the artificial neuron, weights and biases, activation functions, ReLU, sigmoid and softmax, and the perceptron.

Every neural network, from a spam filter to a chatbot, is built from one tiny unit repeated millions or billions of times. If you understand what one artificial neuron computes, the rest of deep learning is mostly about stacking and training them.

## The basic idea

An **artificial neuron** takes several inputs, multiplies each by a **weight**, adds them up, adds a **bias**, and passes the result through an **activation function**: output = f(w1x1 + w2x2 + ... + b). The weights say how much each input matters; the bias shifts the threshold. Weights and biases are the network's **parameters**, the numbers it learns in training.

**Activation functions** add non-linearity. Without them, any stack of layers collapses into a single straight-line function, no matter how deep.

**ReLU**, the rectified linear unit, outputs max(0, x): negatives become 0, positives pass through. It is cheap and keeps gradients flowing in deep networks.

**Sigmoid** squashes a number into the range 0 to 1, useful for a yes-or-no probability. **Softmax** turns a list of scores into probabilities that sum to 1, for choosing among several classes.

The **perceptron**, built by Frank Rosenblatt in 1958, was a single-layer network and one of the first machines to learn from examples, adjusting its weights each time it got one wrong.

## How it works

Example: A neuron gets inputs 2 and 3, with weights 0.5 and -1, and bias 1. The weighted sum is 0.5 x 2 + (-1) x 3 + 1 = 1 - 3 + 1 = -1. With ReLU the output is max(0, -1) = 0. With sigmoid it is 1 / (1 + e^1), about 0.27. For softmax, suppose an image classifier gives scores of 2, 1 and 0 for cat, dog and bird. Exponentiate: about 7.39, 2.72 and 1.00, totalling 11.11. Divide each by the total: about 0.67 cat, 0.24 dog and 0.09 bird.

## Watch out for

A single neuron can only draw a straight-line boundary between classes. It cannot learn XOR, where the output is 1 when exactly one input is 1. In 1969, Marvin Minsky and Seymour Papert highlighted this limit, which helped cool funding for neural network research for years. Adding hidden layers solves it. Also, softmax always picks something; it cannot say "none of these" unless you add that as a class.

## Questions

Type: short
Q: What does a single artificial neuron compute?
A: A weighted sum of inputs plus a bias, passed through an activation function
Also: weighted sum plus bias then activation
Choices: The average of its inputs only ; A random number ; The largest input
Why: output = f(w1x1 + w2x2 + ... + b).

Type: short
Q: What does ReLU output for an input of -4?
A: 0
Also: zero
Choices: -4 ; 4 ; 1
Why: ReLU is max(0, x), so negatives become 0.

Type: short
Q: Why do neural networks need activation functions?
A: To add non-linearity
Also: non-linearity
Choices: To store the training data ; To speed up the internet ; To count the layers
Why: Without them, stacked layers collapse into one linear function.

Type: short
Q: Which output function turns several class scores into probabilities that sum to 1?
A: Softmax
Choices: ReLU ; Sigmoid only ; The bias
Why: Softmax exponentiates each score and divides by the total.

Type: short
Q: A neuron has inputs 1 and 4, weights 2 and 0.5, and bias -3. What is its weighted sum before activation?
A: 1
Choices: 3 ; -1 ; 7
Why: 2 x 1 + 0.5 x 4 - 3 = 2 + 2 - 3 = 1.

Type: short
Q: Who built the perceptron in 1958?
A: Frank Rosenblatt
Also: Rosenblatt
Choices: Geoffrey Hinton ; Alan Turing ; Marvin Minsky
Why: It was one of the first machines to learn from examples.

Type: short
Q: What simple problem can a single perceptron not learn?
A: XOR
Also: exclusive or
Choices: AND ; OR ; NOT
Why: XOR cannot be separated by one straight line.
