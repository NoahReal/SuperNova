---
id: ai-basics-1
title: AI, machine learning and deep learning
unit: ai-basics
visuals: photo:Training | links
sources: Artificial intelligence, Wikipedia => https://en.wikipedia.org/wiki/Artificial_intelligence ;; Machine learning, Wikipedia => https://en.wikipedia.org/wiki/Machine_learning ;; AlexNet, Wikipedia => https://en.wikipedia.org/wiki/AlexNet ;; Backpropagation, Wikipedia => https://en.wikipedia.org/wiki/Backpropagation
---

## Why it matters

In this lesson: artificial intelligence, machine learning, deep learning, neural networks, weights, training, backpropagation and gradient descent.

These words show up in the news every day, often mixed together as if they meant the same thing. Once you can tell them apart, you can follow what a company is actually claiming when it says its product "uses AI".

## The basic idea

The three big terms nest inside each other like boxes.

**Artificial intelligence (AI)** is the widest box: any computer system that does tasks we'd normally say need human intelligence, such as understanding language, recognising faces or choosing a chess move. The name was coined by John McCarthy for a 1956 workshop at Dartmouth College.

**Machine learning (ML)** sits inside AI. Instead of a programmer writing every rule ("if the email contains 'free money', mark it spam"), the computer learns patterns from examples. You show it thousands of spam and normal emails and it works out the rules itself.

**Deep learning** sits inside machine learning. It uses **neural networks** with many layers. A neural network is a stack of simple units, loosely inspired by brain cells, joined by connections that each carry a number called a **weight** (or parameter). Large modern models have billions of weights.

## How it works

**Training** means showing a network lots of examples and adjusting its weights so its mistakes shrink. Two tools do the adjusting. **Backpropagation** works backwards from the error at the output to figure out how much each weight was to blame. David Rumelhart, Geoffrey Hinton and Ronald Williams made it famous in a 1986 paper. **Gradient descent** then nudges every weight a small step in the direction that lowers the error, like walking downhill in fog one careful step at a time.

Example: Suppose one weight is 0.8, backpropagation says the error rises by 2.0 for every unit the weight goes up, and the step size (learning rate) is 0.1. Gradient descent sets the new weight to 0.8 − (0.1 × 2.0) = 0.6. Repeat that for every weight, millions of times, and the network improves. In 2012, a network called AlexNet, with about 60 million weights trained this way on two gaming GPUs, won the ImageNet image-recognition contest with a top-5 error of 15.3%, against 26.2% for the next best entry. That result kicked off the deep learning boom.

## Watch out for

"AI" is not one technology. A spam filter, a chess program and a chatbot are all AI, but they work very differently. Also, a neural network is only loosely like a brain: its "neurons" are just numbers being multiplied and added, and it learns in a very different way from a person.

## Questions

Type: short
Q: Which term is the widest, containing the other two?
A: Artificial intelligence
Also: AI
Choices: Machine learning ; Deep learning ; Neural networks
Why: Deep learning is a kind of machine learning, and machine learning is one way of doing AI.

Type: short
Q: What makes machine learning different from traditional programming?
A: The computer learns patterns from examples instead of following hand-written rules
Choices: It runs only on supercomputers ; It never makes mistakes ; It uses no data at all
Why: In machine learning, the data teaches the rules; nobody types them in one by one.

Type: short
Q: What are the adjustable numbers inside a neural network called?
A: Weights
Also: parameters ; weights or parameters
Choices: Pixels ; Tokens ; Layers
Why: Training is the process of tuning these weights so the network's answers improve.

Type: short
Q: Which algorithm works backwards from the error to find how much each weight contributed?
A: Backpropagation
Choices: Gradient descent ; Encryption ; Compression
Why: Backpropagation assigns blame; gradient descent then uses that to change the weights.

Type: short
Q: A weight is 0.8, its gradient is 2.0 and the learning rate is 0.1. What is the weight after one gradient descent step?
A: 0.6
Choices: 1.0 ; 0.7 ; 0.4
Why: New weight = 0.8 − (0.1 × 2.0) = 0.6, a small step downhill on the error.

Type: short
Q: Which 2012 image-recognition result launched the deep learning boom?
A: AlexNet winning the ImageNet contest
Also: AlexNet
Choices: Deep Blue beating Garry Kasparov ; AlphaGo beating Lee Sedol ; ChatGPT's launch
Why: AlexNet cut the error rate far below every rival, showing deep networks on GPUs could win.

Type: short
Q: Who coined the term "artificial intelligence" for a 1956 workshop?
A: John McCarthy
Choices: Alan Turing ; Geoffrey Hinton ; Claude Shannon
Why: McCarthy's proposal for the Dartmouth workshop gave the field its name.
