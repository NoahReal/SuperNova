---
id: language-models-modern-a-2
title: Temperature, Hallucination and Retrieval-augmented generation…
unit: language-models-modern-a
visuals: cmap:Temperature ; Hallucination ; Retrieval-augmented generation (RAG) ; Scaling laws ; In-context learning ; Multimodal model | links
builds_on: language-models-modern-a-1
photo_from: neural-networks-deep-learning/language-models-modern-a-2
---

## Why it matters

In this lesson: Temperature, Hallucination, Retrieval-augmented generation (RAG), Scaling laws, In-context learning and Multimodal model.

## The basic idea

What does the temperature setting change? How random the model's word choices are.

What is an AI hallucination? A fluent, confident output that is false or made up.

What is RAG? Looking up relevant documents and putting them in the prompt so the model answers from them.

What do neural scaling laws describe? Loss falls predictably as model size, data and compute grow together.

What is in-context learning? A model picking up a task from examples in the prompt, without any weight updates.

What is a multimodal model? A model that handles more than one kind of data, such as text, images and audio.

## How it works

Temperature: Logits are divided by the temperature before softmax: low values sharpen toward the top choice, high values flatten the odds.

Hallucination: The model generates statistically plausible text without checking it against a source of truth.

Retrieval-augmented generation (RAG): A search step (often by embedding similarity) feeds fresh or private information into the context.

Scaling laws: The relationships follow power laws, which let labs forecast the gains from bigger training runs.

In-context learning: Pretraining on varied text teaches the model to recognise patterns and continue them.

Multimodal model: Each input type is turned into embeddings in a shared space that the transformer processes together.

## Watch out for

Temperature: Low temperature is repetitive but reliable; high temperature is creative but more error-prone.

Hallucination: Reduced with retrieval (RAG), citations and verification, but not eliminated.

Retrieval-augmented generation (RAG): Answers are only as good as what the retrieval finds.

Scaling laws: Each improvement costs far more compute, and the high-quality data may run out.

In-context learning: It's limited by the context window and can be sensitive to how the examples are worded.

Multimodal model: It's harder to train and evaluate, and errors in one modality can mislead the others.

## Questions

Type: recall
Q: What does the temperature setting change?
A: How random the model's word choices are.
Choices: Predicting the next token, given everything that came before it. ; The unit of text a language model reads and writes: often a word or part of a word.
Why: Logits are divided by the temperature before softmax: low values sharpen toward the top choice, high values flatten the odds. Low temperature is repetitive but reliable, high temperature is creative but more error-prone.

Type: recall
Q: What is an AI hallucination?
A: A fluent, confident output that is false or made up.
Choices: A model that handles more than one kind of data, such as text, images and audio. ; How random the model's word choices are.
Why: The model generates statistically plausible text without checking it against a source of truth. Reduced with retrieval (RAG), citations and verification, but not eliminated.

Type: recall
Q: What is RAG?
A: Looking up relevant documents and putting them in the prompt so the model answers from them.
Choices: Predicting the next token, given everything that came before it. ; A model picking up a task from examples in the prompt, without any weight updates.
Why: A search step (often by embedding similarity) feeds fresh or private information into the context. Answers are only as good as what the retrieval finds.

Type: recall
Q: What do neural scaling laws describe?
A: Loss falls predictably as model size, data and compute grow together.
Choices: Pretraining learns general knowledge from huge, broad data, fine-tuning adapts the model to a specific task or style with smaller, targeted data. ; A model that handles more than one kind of data, such as text, images and audio.
Why: The relationships follow power laws, which let labs forecast the gains from bigger training runs. Each improvement costs far more compute, and the high-quality data may run out.

Type: recall
Q: What is in-context learning?
A: A model picking up a task from examples in the prompt, without any weight updates.
Choices: A fluent, confident output that is false or made up. ; A model that handles more than one kind of data, such as text, images and audio.
Why: Pretraining on varied text teaches the model to recognise patterns and continue them. It's limited by the context window and can be sensitive to how the examples are worded.

Type: recall
Q: What is a multimodal model?
A: A model that handles more than one kind of data, such as text, images and audio.
Choices: Loss falls predictably as model size, data and compute grow together. ; The maximum number of tokens a model can consider at once, prompt and reply included.
Why: Each input type is turned into embeddings in a shared space that the transformer processes together. It's harder to train and evaluate, and errors in one modality can mislead the others.

Type: explain
Q: In two to four sentences of your own, explain the main ideas of this lesson (Temperature, Hallucination, Retrieval-augmented generation (RAG), Scaling laws).
Model: What does the temperature setting change? How random the model's word choices are. What is an AI hallucination? A fluent, confident output that is false or made up. What is RAG? Looking up relevant documents and putting them in the prompt so the model answers from them.

Type: explain
Q: Compare Temperature and Hallucination. What is each one, and what is the key difference between them?
Model: What does the temperature setting change? How random the model's word choices are. What is an AI hallucination? A fluent, confident output that is false or made up.

Type: explain
Q: Compare Retrieval-augmented generation (RAG) and Scaling laws. What is each one, and what is the key difference between them?
Model: What is RAG? Looking up relevant documents and putting them in the prompt so the model answers from them. What do neural scaling laws describe? Loss falls predictably as model size, data and compute grow together.
