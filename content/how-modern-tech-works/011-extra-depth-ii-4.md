---
id: extra-depth-ii-4
title: QR codes, NFC, algorithms, and how AI models learn
unit: extra-depth-ii
visuals: photo:QR code | links
builds_on: extra-depth-ii-3
sources: How a Board Game and Skyscrapers Inspired the Development of the QR Code, IEEE Spectrum => https://spectrum.ieee.org/how-a-board-game-and-skyscrapers-inspired-the-development-of-the-qr-code ;; Near-field communication, Wikipedia => https://en.wikipedia.org/wiki/Near-field_communication ;; QR Code (2D Barcode), TEC-IT => https://www.tec-it.com/en/support/knowbase/symbologies/qrcode
---

## Why it matters

In this lesson: QR codes, NFC, algorithms, machine learning, neural networks, large language models and training.

You scan a QR code for a menu, tap your phone to pay, and ask a chatbot for help, all in one afternoon. The first two are clever ways to move a little data a short distance. The rest explain how a computer can "learn" at all, which is the core of today's AI.

## The basic idea

A **QR code** stores data in a square grid of black and white modules that a camera can read from any angle. Masahiro Hara's team at Denso Wave, a Toyota group company, created it in 1994 to track car parts. The three big squares in the corners tell the reader where the code is and which way up it sits. QR codes include **error correction**: at the highest level, about 30% of the code can be damaged or covered and it still scans, which is why some have logos in the middle.

**NFC (near-field communication)** is radio that works only over a few centimetres, at 13.56 MHz. Tap-to-pay cards and phones use it; the tiny range makes it hard to eavesdrop on by accident.

An **algorithm** is a precise, step-by-step procedure for solving a problem, like a recipe a computer can follow. **Machine learning** is a family of algorithms that find their own rules from data instead of being given them.

## How it works

A **neural network** is layers of simple units ("neurons"). Each multiplies its inputs by **weights**, adds them up with a bias, and passes the result on. **Training** means showing the network examples, measuring its error, and nudging every weight a little in the direction that shrinks the error, millions of times. A **large language model** is a huge neural network, with billions of weights, trained this way on text to predict the next word-piece. Using the finished model to answer is called inference.

Example: One neuron, one training step. Inputs are 2 and 1, weights are 0.5 and -1, and the bias is 0.5. The output is 0.5 x 2 + (-1) x 1 + 0.5 = 0.5. The correct answer is 1.5, so the error is 1. With a learning rate of 0.1, each weight grows by 0.1 x error x its input: 0.5 becomes 0.7, -1 becomes -0.9, and the bias becomes 0.6. The new output is 0.7 x 2 - 0.9 + 0.6 = 1.1, closer to 1.5. Repeat and it keeps closing in.

## Watch out for

A QR code is just a link or text; it cannot tell you whether the website is safe. Scammers stick fake QR codes over real ones on parking meters and posters. Check the address your phone shows before you open it, and never enter payment details on a site you reached that way without checking.

## Questions

Type: short
Q: Which company created the QR code in 1994?
A: Denso Wave
Also: Denso
Choices: Sony ; Nintendo ; Samsung
Why: Masahiro Hara's team built it to track car parts for the Toyota group.

Type: short
Q: What do the three large squares in a QR code's corners do?
A: Show the reader where the code is and which way it is turned
Also: position and orientation ; finder patterns
Choices: Store the web address ; Hold the error correction ; Mark the company that made it
Why: They let a camera find and straighten the code from any angle.

Type: short
Q: At the highest error-correction level, about how much of a QR code can be damaged and still scan?
A: About 30%
Also: 30% ; 30 percent
Choices: About 1% ; About 7% ; About 75%
Why: Extra redundant data lets the reader rebuild missing parts.

Type: short
Q: About how far does NFC work?
A: A few centimetres
Also: about 4 cm ; a few cm
Choices: About 10 metres ; About 100 metres ; About 1 kilometre
Why: The tiny range is deliberate, so payments need a real tap.

Type: short
Q: What is an algorithm?
A: A precise step-by-step procedure for solving a problem
Also: step-by-step procedure ; a set of steps
Choices: A type of computer chip ; A programming language ; A database of answers
Why: Any task a computer does follows some algorithm.

Type: short
Q: In the worked example, what does the neuron output after one training step?
A: 1.1
Also: 1.1
Choices: 0.5 ; 1.5 ; 0.7
Why: With weights 0.7 and -0.9 and bias 0.6, the output is 1.4 - 0.9 + 0.6 = 1.1.

Type: order
Q: Put the steps of one training round in order.
Items: Feed in an example ; Compare the output with the right answer ; Measure the error ; Adjust the weights to shrink the error
Why: Training repeats this loop over millions of examples.

Type: explain
Q: Why does a large language model need training before it can write anything useful?
Model: A new network starts with random weights, so its predictions of the next word are nonsense. Training on huge amounts of text adjusts billions of weights step by step until its predictions match the patterns of real language.
Why: All the model's ability is stored in weights learned from data.
