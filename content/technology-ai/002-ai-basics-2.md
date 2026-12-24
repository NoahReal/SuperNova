---
id: ai-basics-2
title: How machines learn, and what an LLM is
unit: ai-basics
visuals: photo:Supervised learning | links
builds_on: ai-basics-1
sources: Supervised learning, Wikipedia => https://en.wikipedia.org/wiki/Supervised_learning ;; Reinforcement learning, Wikipedia => https://en.wikipedia.org/wiki/Reinforcement_learning ;; Large language model, Wikipedia => https://en.wikipedia.org/wiki/Large_language_model ;; Attention Is All You Need, Wikipedia => https://en.wikipedia.org/wiki/Attention_Is_All_You_Need
---

## Why it matters

In this lesson: supervised learning, unsupervised learning, reinforcement learning, training vs inference, large language models, tokens, transformers and attention.

Every AI tool you use learned in one of three basic ways. Knowing which one, and how a chatbot turns your words into an answer, helps you judge what these tools are good at and where they slip.

## The basic idea

Machines learn in three main styles.

**Supervised learning** uses labelled examples: a photo plus the label "cat", an email plus "spam". The model learns to predict the label for new examples. Most practical AI, from photo tagging to credit-card fraud checks, works this way.

**Unsupervised learning** gets data with no labels and finds structure on its own, such as grouping shoppers with similar habits into clusters.

**Reinforcement learning** learns by trial and error. The system takes actions, gets rewards or penalties, and gradually favours what earns rewards, the way you'd train a dog with treats.

Every model also has two phases. **Training** builds it, which is slow and very expensive. **Inference** is using the finished model to answer a question, which is much cheaper per use but happens billions of times.

## How it works

A **large language model (LLM)** is a huge neural network trained on enormous amounts of text to predict the next piece of text. ChatGPT, Claude and Gemini all run on LLMs. They don't read whole words. They read **tokens**, chunks of text that average roughly three-quarters of an English word. A long word like "unbelievable" may be split into several tokens.

Most LLMs use the **transformer** design, introduced by eight Google researchers in the 2017 paper "Attention Is All You Need". It is the "T" in GPT (generative pre-trained transformer). Its key trick is **attention**: for each new token, the model weighs which earlier tokens matter most. In "The trophy didn't fit in the suitcase because it was too big", attention helps link "it" to "trophy".

Example: DeepMind's AlphaGo, which beat Lee Sedol at Go in 2016, used two styles. First it learned by supervised learning from about 30 million positions in games played by strong humans. Then it improved by reinforcement learning, playing millions of games against versions of itself and keeping the moves that led to wins. For tokens, the rough rule gives a handy calculation: a 1,000-token reply is about 1,000 × 0.75 = 750 words.

## Watch out for

An LLM predicts likely text; it doesn't look facts up unless it's connected to a search tool. That's why it can sound sure and still be wrong. And "training" and "inference" are easy to mix up: when you chat with a model, you're running inference, not teaching it.

## Questions

Type: short
Q: A model learns from thousands of X-rays, each marked "fracture" or "no fracture". Which kind of learning is this?
A: Supervised learning
Also: supervised
Choices: Unsupervised learning ; Reinforcement learning ; Inference
Why: Each example comes with the right answer (a label), which is what makes it supervised.

Type: short
Q: Which kind of learning groups unlabelled data, such as customers with similar habits?
A: Unsupervised learning
Also: unsupervised
Choices: Supervised learning ; Reinforcement learning ; Fine-tuning
Why: With no labels to copy, the model finds clusters and patterns on its own.

Type: short
Q: Which kind of learning uses rewards and penalties from trial and error?
A: Reinforcement learning
Also: reinforcement
Choices: Supervised learning ; Unsupervised learning ; Transfer learning
Why: The system repeats actions that earn rewards, as AlphaGo did when playing against itself.

Type: short
Q: When you ask a chatbot a question, which phase is the model in?
A: Inference
Choices: Training ; Pre-training ; Backpropagation
Why: Inference means using a trained model to produce answers; its weights aren't being changed.

Type: short
Q: Roughly how many English words is 1,000 tokens?
A: About 750
Also: 750
Choices: About 250 ; About 1,500 ; About 4,000
Why: A token averages about three-quarters of a word, so 1,000 × 0.75 = 750.

Type: short
Q: What does the "T" in GPT stand for?
A: Transformer
Choices: Token ; Training ; Turing
Why: GPT means generative pre-trained transformer, the design from the 2017 Google paper.

Type: short
Q: What does the attention mechanism let a model do?
A: Weigh which earlier words matter most for each new word
Choices: Store every web page it has read ; Run without any electricity ; Check each answer against a database
Why: Attention links words to the context that gives them meaning, like "it" to "trophy".
