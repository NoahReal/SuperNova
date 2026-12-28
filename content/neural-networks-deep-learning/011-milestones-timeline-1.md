---
id: milestones-timeline-1
title: Milestones, 1943 to 2014: from the first artificial neuron to GANs
unit: milestones-timeline
visuals: cmap:1943 · McCulloch–Pitts neuron ; 1958 · Perceptron ; 1986 · Backpropagation popularised ; 1998 · LeNet-5 ; 2012 · AlexNet ; 2014 · GANs | links
sources: Warren Sturgis McCulloch, Wikipedia => https://en.wikipedia.org/wiki/Warren_Sturgis_McCulloch ;; LeNet, Wikipedia => https://en.wikipedia.org/wiki/LeNet ;; AlexNet, Wikipedia => https://en.wikipedia.org/wiki/AlexNet ;; Generative adversarial network, Wikipedia => https://en.wikipedia.org/wiki/Generative_adversarial_network
---

## Why it matters

In this lesson: the 1943 McCulloch-Pitts neuron, the 1958 perceptron, backpropagation in 1986, LeNet-5 in 1998, AlexNet in 2012 and GANs in 2014.

Today's AI boom rests on ideas that are decades old. The history shows a pattern worth knowing: good ideas often waited years for enough data and computing power to make them work.

## The basic idea

In **1943**, Warren McCulloch and Walter Pitts proposed a mathematical model of a neuron as a threshold logic unit, showing that networks of such units could compute logical functions. It had no learning rule; its weights were set by hand.

In **1958**, Frank Rosenblatt built the **perceptron**, which learned to classify simple images by adjusting its weights after each mistake, the first practical learning rule. But a single layer could not solve non-linear problems like XOR.

In **1986**, David Rumelhart, Geoffrey Hinton and Ronald Williams showed that **backpropagation** could train networks with hidden layers, letting them learn useful internal features. Computers and datasets were still too small for deep networks to shine.

In **1998**, Yann LeCun's **LeNet-5** convolutional network read handwritten digits and was used to read cheques. It set the pattern of convolution, pooling and fully connected layers.

In **2012**, **AlexNet**, by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, won the ImageNet image-recognition competition by a huge margin with a deep CNN trained on GPUs, using ReLU and dropout. It set off the deep learning boom.

In **2014**, Ian Goodfellow and colleagues introduced **generative adversarial networks**, two competing networks that made realistic image generation possible.

## How it works

Example: In the 2012 ImageNet challenge, systems had to label images among 1,000 categories, and the score was the top-5 error: how often the right answer was missing from a system's five guesses. AlexNet's top-5 error was about 15.3%. The runner-up, using older hand-designed features, scored about 26.2%. That gap of nearly 11 percentage points was enormous for the field, and within a few years almost every leading entry was a deep neural network.

## Watch out for

AlexNet's success was not just a new idea. Its key ingredients, convolution, backpropagation, ReLU-like units, had existed for years. What changed was scale: ImageNet's more than a million labelled images and fast GPUs. Data labelling then became a major cost of AI.

## Questions

Type: order
Q: Put these milestones in order, earliest first.
Items: McCulloch-Pitts neuron ; Perceptron ; Backpropagation popularized ; LeNet-5 ; AlexNet ; GANs
Why: 1943, 1958, 1986, 1998, 2012 and 2014.

Type: short
Q: What did McCulloch and Pitts propose in 1943?
A: A mathematical model of a neuron as a logic unit
Also: the first formal artificial neuron
Choices: The first learning rule ; The first GPU ; The transformer
Why: Their units could compute logical functions but did not learn.

Type: short
Q: What did the 1986 backpropagation paper show?
A: Networks with hidden layers could be trained
Also: multilayer networks can learn
Choices: Single neurons can learn XOR ; GPUs speed up training ; Attention replaces recurrence
Why: Rumelhart, Hinton and Williams showed hidden layers could learn features.

Type: short
Q: What was LeNet-5 used for?
A: Reading handwritten digits, such as on cheques
Also: handwritten digit recognition
Choices: Playing chess ; Translating languages ; Generating images
Why: Yann LeCun's CNN set the convolution and pooling pattern.

Type: short
Q: About what was AlexNet's top-5 error in the 2012 ImageNet challenge?
A: About 15.3%
Also: 15.3 ; about 15%
Choices: About 26.2% ; About 1.5% ; About 50%
Why: The runner-up scored about 26.2%.

Type: short
Q: Who introduced GANs in 2014?
A: Ian Goodfellow and colleagues
Also: Ian Goodfellow
Choices: Yann LeCun ; Frank Rosenblatt ; Demis Hassabis
Why: Two competing networks made realistic image generation possible.

Type: explain
Q: Why did deep learning take off in 2012 rather than in 1986, when backpropagation was already known?
Model: In 1986 computers were far too slow and datasets far too small to train deep networks well. By 2012, GPUs could do the matrix maths in parallel, and ImageNet offered more than a million labelled images. Tricks like ReLU and dropout also helped, so the old ideas finally had the data and compute to work at scale.
Why: Ideas needed data and hardware to catch up.
