---
id: ai-basics-3
title: How chatbots are trained, and where they go wrong
unit: ai-basics
visuals: photo:Hallucination | links
builds_on: ai-basics-2
sources: Hallucination (artificial intelligence), Wikipedia => https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence) ;; Reinforcement learning from human feedback, Wikipedia => https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback ;; Mata v. Avianca, Inc., Wikipedia => https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc. ;; Diffusion model, Wikipedia => https://en.wikipedia.org/wiki/Diffusion_model
---

## Why it matters

In this lesson: pre-training, fine-tuning and RLHF, context windows, prompts, hallucination, bias, multimodal AI and diffusion models.

If you use AI for school or work, these ideas decide whether you get a useful answer or an embarrassing mistake. They also explain why the same chatbot can be brilliant one minute and confidently wrong the next.

## The basic idea

A chatbot is built in two stages. In **pre-training**, a model reads a vast amount of text from websites, books and code and learns to predict the next word. That gives it grammar, facts and patterns, but it isn't yet a helpful assistant; it just continues text.

In **fine-tuning**, the model trains further on carefully chosen examples of good conversations. A common extra step is **RLHF** (reinforcement learning from human feedback): people compare pairs of answers, and the model is tuned toward the ones people prefer. This is what made models polite, helpful and more likely to refuse harmful requests.

## How it works

When you use the model, you give it a **prompt**: your instructions and any material you paste in. Clear goals, context and an example of what you want usually get better results; that craft is called **prompt engineering**. Everything the model can "see" at once must fit in its **context window**, measured in tokens. Text that falls outside the window is simply not considered.

Newer models are **multimodal**: they handle images, audio or video as well as text, so you can photograph a math problem and ask about it. Image generators such as DALL-E, Midjourney and Stable Diffusion use **diffusion models**, which start from random noise and remove it step by step until a picture matching your description appears.

Two big weaknesses come from how models learn. **Hallucination** is when a model states something false with total confidence, because it produces likely-sounding text rather than checked facts. **Bias** is when a model repeats unfair patterns found in its training data.

Example: In 2023, two New York lawyers filed a court brief in a case against the airline Avianca that cited six earlier court decisions. ChatGPT had invented all six. When asked, the chatbot even "confirmed" they were real. In June 2023, Judge P. Kevin Castel fined the lawyers and their firm $5,000. The lesson: the model wasn't lying on purpose; it produced text that looked like legal citations, and nobody checked them.

## Watch out for

A confident tone tells you nothing about accuracy. Treat AI output as a first draft: check names, numbers, quotes and sources against a reliable page before you use them, especially for anything graded, published or legal.

## Questions

Type: short
Q: What is the first stage of building a chatbot, where it learns by predicting text from huge amounts of writing?
A: Pre-training
Also: pretraining
Choices: Fine-tuning ; Inference ; Prompting
Why: Pre-training gives the model its broad knowledge before it is shaped into an assistant.

Type: short
Q: In RLHF, what do the humans provide?
A: Ratings or comparisons of the model's answers
Also: feedback ; preferences between answers
Choices: The model's computer code ; Electricity for the data centre ; New words for its vocabulary
Why: The model is tuned toward the answers people rate as better.

Type: short
Q: What is the context window?
A: How much text the model can consider at once
Choices: The time limit on a chat session ; The list of websites a model trained on ; The screen where answers appear
Why: Anything outside the window, measured in tokens, is not seen by the model.

Type: short
Q: What is it called when an AI confidently states something false?
A: Hallucination
Choices: Bias ; Overclocking ; Compression
Why: The model produces likely-sounding text without checking it against a source.

Type: short
Q: In the 2023 Avianca case, what had ChatGPT invented for the lawyers?
A: Court decisions
Also: legal cases ; case citations
Choices: Witness statements ; Airline flight records ; Medical reports
Why: Six cited cases did not exist, and the lawyers were fined $5,000 for filing them.

Type: short
Q: How does a diffusion model create an image?
A: It starts from random noise and removes it step by step
Choices: It cuts and pastes parts of real photos ; It searches the web for a matching picture ; It draws one pixel at a time from left to right
Why: The model learned to reverse the process of adding noise, guided by your text prompt.

Type: short
Q: What does "multimodal" mean for an AI model?
A: It can handle more than one kind of data, such as text and images
Choices: It runs on several computers at once ; It speaks several languages ; It has several context windows
Why: A multimodal model can, for example, read a photo and answer a question about it in text.
