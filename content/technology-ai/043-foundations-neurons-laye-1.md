---
id: foundations-neurons-laye-1
title: The artificial neuron and activation functions
unit: foundations-neurons-laye
visuals: photo:Rectified linear unit | links
photo_from: neural-networks-deep-learning/foundations-neurons-laye-1
sources: Artificial neuron, Wikipedia => https://en.wikipedia.org/wiki/Artificial_neuron ;; Activation function, Wikipedia => https://en.wikipedia.org/wiki/Activation_function ;; Softmax function, Wikipedia => https://en.wikipedia.org/wiki/Softmax_function ;; Perceptron, Wikipedia => https://en.wikipedia.org/wiki/Perceptron
---

## Why it matters

In this lesson: the artificial neuron, weights and biases, activation functions, ReLU, sigmoid and softmax, and the perceptron.

Every neural network, from a digit reader to a chatbot with hundreds of billions of parameters, is built from one tiny repeated unit. If you understand what a single neuron computes, the rest of deep learning is mostly that unit stacked, connected and tuned at enormous scale.

## The basic idea

An **artificial neuron** takes several numbers in, multiplies each by a **weight**, adds them up, adds a **bias**, and passes the total through an **activation function**:

output = f(w1·x1 + w2·x2 + … + b)

The weights say how much each input matters, and the bias shifts the threshold for when the neuron "fires". Weights and biases together are the network's **parameters**, the numbers training adjusts.

The activation function matters more than it looks. Without one, every layer is just multiplying and adding, and any stack of such layers collapses into a single straight-line function, no matter how deep. A non-linear activation lets stacked layers model curves and complicated patterns.

## How it works

The most common activation in hidden layers is **ReLU** (rectified linear unit): output = max(0, x). It's cheap and lets gradients flow well for positive inputs. Its flaw is "dying ReLU": a neuron stuck in negative territory outputs 0 forever and stops learning; variants like Leaky ReLU and GELU fix this.

At the output, **sigmoid** squashes one number into the range 0 to 1, good for a yes-or-no probability. **Softmax** turns a list of scores into probabilities across several classes that add up to 1: raise e to the power of each score, then divide each by the total. Older activations like sigmoid and tanh saturate, flattening out for large inputs, which squashes gradients and slows learning in deep networks.

The idea is old. In 1958 Frank Rosenblatt built the **perceptron**, a single-layer network that adjusted its weights whenever it misclassified an example. In 1969 Marvin Minsky and Seymour Papert showed that a single layer can only draw a straight-line boundary, so it can't learn XOR (true when exactly one input is true). That helped bring on the first AI winter.

Example: Take a neuron with inputs 2 and 3, weights 0.5 and −1, and bias 1. The sum is (0.5 × 2) + (−1 × 3) + 1 = 1 − 3 + 1 = −1. ReLU gives max(0, −1) = 0, so the neuron stays silent. Now softmax for three class scores 2, 1 and 0: e² ≈ 7.39, e¹ ≈ 2.72, e⁰ = 1, total 11.11. The probabilities are 7.39 ÷ 11.11 ≈ 0.67, 2.72 ÷ 11.11 ≈ 0.24 and 1 ÷ 11.11 ≈ 0.09, which add to 1.

## Watch out for

Softmax always picks something. Show an animal classifier a picture of a car and it will still spread 100% of its probability across the animals it knows. A high softmax score is not proof the model is right, only that one known class beat the others.

## Questions

Type: short
Q: What does a single artificial neuron compute before its activation function?
A: A weighted sum of its inputs plus a bias
Choices: The average of its inputs ; The largest of its inputs ; The product of all its inputs
Why: The activation function is then applied to that weighted sum.

Type: short
Q: A neuron has inputs 2 and 3, weights 0.5 and −1, and bias 1. What does ReLU output?
A: 0
Also: zero
Choices: −1 ; 1 ; 5
Why: The sum is 1 − 3 + 1 = −1, and max(0, −1) = 0.

Type: short
Q: What is the formula for ReLU?
A: max(0, x)
Choices: 1 ÷ (1 + e^−x) ; x squared ; min(0, x)
Why: ReLU passes positive values through unchanged and turns negatives into 0; 1 ÷ (1 + e^−x) is sigmoid.

Type: short
Q: Which output function turns several class scores into probabilities that add up to 1?
A: Softmax
Choices: Sigmoid ; ReLU ; Tanh
Why: Sigmoid handles one yes-or-no probability; softmax handles many classes.

Type: short
Q: For scores 2, 1 and 0, what probability does softmax give the top class?
A: About 0.67
Also: 0.67 ; 67%
Choices: About 0.50 ; About 0.33 ; About 0.90
Why: e² ÷ (e² + e¹ + e⁰) ≈ 7.39 ÷ 11.11 ≈ 0.67.

Type: short
Q: Which simple problem did Minsky and Papert show a single-layer perceptron can't solve?
A: XOR
Also: exclusive or
Choices: AND ; OR ; NOT
Why: XOR can't be separated by one straight line, which a single layer is limited to.

Type: explain
Q: Why would a deep network with no activation functions be no more powerful than a single layer?
Model: Each layer without an activation only multiplies by weights and adds biases, which is a linear operation. Combining linear operations always gives another linear operation, so the whole stack collapses into one straight-line function. Non-linear activations like ReLU break that, letting layers build curved, complex functions.
Why: Depth adds power only when something non-linear sits between the layers.
