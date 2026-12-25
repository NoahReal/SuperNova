---
id: milestones-timeline-1
title: Neural network milestones, 1943 to 2014
unit: milestones-timeline
visuals: cmap:1943 · McCulloch–Pitts neuron ; 1958 · Perceptron ; 1986 · Backpropagation popularised ; 1998 · LeNet-5 ; 2012 · AlexNet ; 2014 · GANs | links
photo_from: neural-networks-deep-learning/milestones-timeline-1
sources: Artificial neuron, Wikipedia => https://en.wikipedia.org/wiki/Artificial_neuron ;; Perceptron, Wikipedia => https://en.wikipedia.org/wiki/Perceptron ;; LeNet, Wikipedia => https://en.wikipedia.org/wiki/LeNet ;; AlexNet, Wikipedia => https://en.wikipedia.org/wiki/AlexNet
---

## Why it matters

In this lesson: the 1943 McCulloch–Pitts neuron, the 1958 perceptron, backpropagation in 1986, LeNet-5 in 1998, AlexNet in 2012 and GANs in 2014.

Deep learning looks like an overnight success, but its core ideas are 40 to 80 years old. Each milestone solved one problem and exposed the next, and the field took off only when ideas, data and hardware finally lined up.

## The basic idea

In 1943 neurophysiologist Warren McCulloch and logician Walter Pitts proposed the first formal **artificial neuron**: a unit that fires when its weighted inputs pass a threshold. They showed networks of such units could compute logical functions, but there was no learning rule; the weights were set by hand.

In 1958 psychologist Frank Rosenblatt built the **perceptron**, a machine with a camera of 400 light sensors that learned to classify simple images by adjusting its weights each time it made a mistake, the first practical learning rule. Its single layer could only draw straight-line boundaries, so it couldn't handle non-linear problems like XOR, and the hype collapsed.

In 1986 David Rumelhart, Geoffrey Hinton and Ronald Williams showed in Nature that **backpropagation** could train networks with hidden layers, which then learned useful internal features on their own. But computers and data sets were still too small for deep networks to shine.

## How it works

In 1998 Yann LeCun and colleagues published **LeNet-5**, a convolutional network that read handwritten digits; systems based on this work read a large share of US bank cheques. It set the pattern of convolution, pooling and fully connected layers, but worked only on small, simple images.

In 2012 **AlexNet**, by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, won the ImageNet contest. ReLU activations, dropout and training on GPUs together made a deep network practical, and the deep learning boom began. It depended on ImageNet's millions of labelled images, and labelling became a major cost.

In 2014 Ian Goodfellow and colleagues introduced **generative adversarial networks (GANs)**, two networks competing to make realistic images. They were unstable to train, and diffusion models later overtook them for image generation.

Example: Compare the two landmark CNNs. LeNet-5 had about 60,000 trainable parameters. AlexNet had about 60 million, 60,000,000 ÷ 60,000 = 1,000 times as many, and was trained for about five to six days on two Nvidia GTX 580 gaming GPUs. On ImageNet its top-5 error was 15.3%, against 26.2% for the runner-up, a gap of 10.9 percentage points. In a contest where yearly gains were usually small, that margin convinced the field almost overnight.

## Watch out for

Backpropagation wasn't invented in 1986. Versions of the method had been described earlier, including by Paul Werbos in 1974 and Seppo Linnainmaa in 1970. The 1986 paper's contribution was showing clearly that it let hidden layers learn useful features, which made it widely used.

## Questions

Type: order
Q: Put these milestones in order, earliest first.
Items: McCulloch–Pitts neuron ; Perceptron ; Backpropagation paper in Nature ; LeNet-5 ; AlexNet ; GANs
Why: 1943, 1958, 1986, 1998, 2012 and 2014.

Type: short
Q: What did the 1943 McCulloch–Pitts neuron lack?
A: A learning rule
Also: learning
Choices: A threshold ; Weighted inputs ; Any mathematical description
Why: Its weights were set by hand; learning came with the perceptron in 1958.

Type: short
Q: Who built the perceptron in 1958?
A: Frank Rosenblatt
Also: Rosenblatt
Choices: Marvin Minsky ; Alan Turing ; Warren McCulloch
Why: Minsky later co-wrote the 1969 book showing its single layer's limits.

Type: short
Q: What practical job did LeCun's convolutional networks do in the 1990s?
A: Reading handwritten digits on bank cheques
Also: reading cheques
Choices: Recognising faces at airports ; Translating languages ; Playing chess
Why: LeNet-style systems read a large share of US cheques.

Type: short
Q: About how many times more parameters did AlexNet have than LeNet-5?
A: About 1,000 times
Also: 1,000 ; 1000
Choices: About 10 times ; About 100 times ; About 1 million times
Why: 60 million ÷ 60,000 = 1,000.

Type: short
Q: Which three ingredients made AlexNet practical in 2012?
A: ReLU, dropout and GPU training
Choices: Sigmoid, pooling and CPUs ; Transformers, RLHF and tokens ; Perceptrons, XOR and punched cards
Why: Together they let a deep CNN train fast enough on millions of images.

Type: explain
Q: Why did neural networks take until 2012 to break through when backpropagation was known by 1986?
Model: Deep networks need huge labelled data sets and enormous computing power, and neither existed in the 1980s and 1990s. ImageNet supplied millions of labelled images, GPUs supplied cheap parallel computing, and tricks like ReLU and dropout made training deep networks stable, so all the pieces arrived together around 2012.
Why: Good ideas can wait decades for data and hardware to catch up.
