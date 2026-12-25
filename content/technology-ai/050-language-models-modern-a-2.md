---
id: language-models-modern-a-2
title: Temperature, hallucination, RAG and scaling
unit: language-models-modern-a
visuals: photo:Temperature | links
builds_on: language-models-modern-a-1
photo_from: neural-networks-deep-learning/language-models-modern-a-2
sources: Softmax function, Wikipedia => https://en.wikipedia.org/wiki/Softmax_function ;; Retrieval-augmented generation, Wikipedia => https://en.wikipedia.org/wiki/Retrieval-augmented_generation ;; Neural scaling law, Wikipedia => https://en.wikipedia.org/wiki/Neural_scaling_law ;; Language Models are Few-Shot Learners, arXiv => https://arxiv.org/abs/2005.14165
---

## Why it matters

In this lesson: temperature, hallucination, retrieval-augmented generation (RAG), scaling laws, in-context learning and multimodal models.

These ideas explain how a chatbot actually picks its words, why it sometimes makes things up, how companies make it answer from their own documents, and why labs keep building bigger models. They're the levers you can pull, or at least understand, every time you use one.

## The basic idea

At each step a language model produces a score, called a logit, for every token in its vocabulary. Softmax turns those scores into probabilities, and the model samples one. **Temperature** changes how random that choice is: the logits are divided by the temperature before softmax. Low values sharpen the odds toward the top choice, giving repetitive but reliable text; high values flatten them, giving more creative but error-prone text.

**Hallucination** is fluent, confident output that is false or made up. The model generates statistically plausible text without checking it against any source of truth. **RAG** reduces this: a search step, often by embedding similarity, finds relevant documents and puts them into the prompt, so the model answers from fresh or private information. The answer is only as good as what the search finds.

## How it works

**Scaling laws** describe how loss falls predictably as model size, data and compute grow together, following power laws. That predictability lets labs forecast the gains from a bigger training run before paying for it, though each improvement costs far more compute, and high-quality text may run out.

Scale also brought **in-context learning**: a model picks up a new task from examples in the prompt, with no weight updates at all. OpenAI's 2020 GPT-3 paper, "Language Models are Few-Shot Learners", showed that its 175-billion-parameter model could do this far better than smaller ones. It's limited by the context window and sensitive to how the examples are worded.

**Multimodal models** handle text, images and audio by turning each kind of input into embeddings in a shared space that the transformer processes together. They're harder to train and evaluate, and an error in one kind of input can mislead the others.

Example: Take three tokens with logits 2, 1 and 0. At temperature 1, softmax gives about 0.67, 0.24 and 0.09. At temperature 0.5, divide first to get 4, 2 and 0: e⁴ ≈ 54.6, e² ≈ 7.39 and e⁰ = 1, total 63.0, so the probabilities become about 0.87, 0.12 and 0.02. At temperature 2, the logits become 1, 0.5 and 0: e¹ ≈ 2.72, e^0.5 ≈ 1.65 and 1, total 5.37, giving about 0.51, 0.31 and 0.19. Same model, very different behaviour.

## Watch out for

RAG and citations reduce hallucination but don't eliminate it. A model can misread a retrieved passage, blend it with what it already "knows", or cite a real source for a claim the source doesn't make. Open the citation and check that it says what the answer claims.

## Questions

Type: short
Q: What does lowering the temperature do to a model's word choices?
A: Makes them less random, favouring the top choice
Choices: Makes them more random ; Makes the model run faster ; Lets the model read longer prompts
Why: Dividing logits by a small number sharpens the probabilities toward the highest score.

Type: short
Q: With logits 2, 1 and 0 at temperature 0.5, about what probability does the top token get?
A: About 0.87
Also: 0.87 ; 87%
Choices: About 0.67 ; About 0.51 ; About 0.99
Why: The logits become 4, 2 and 0, and 54.6 ÷ 63.0 ≈ 0.87.

Type: short
Q: Why do language models hallucinate?
A: They generate plausible text without checking it against a source of truth
Choices: Their GPUs overheat ; Their temperature is always zero ; They read the internet live during every answer
Why: The training goal rewards likely-sounding text, not verified facts.

Type: short
Q: What does the retrieval step in RAG usually rely on?
A: Embedding similarity between the question and documents
Also: embeddings ; search
Choices: Random sampling of documents ; Retraining the whole model ; The model's temperature setting
Why: Passages whose embeddings sit close to the question are put into the prompt.

Type: short
Q: What is in-context learning?
A: Picking up a task from examples in the prompt without changing weights
Choices: Retraining on a new data set ; Reading only the most recent sentence ; Learning from a teacher model's weights
Why: GPT-3 showed that large models can follow patterns from a few examples in the prompt.

Type: short
Q: What makes scaling laws useful to AI labs?
A: They let labs forecast gains from bigger training runs
Choices: They guarantee models stop hallucinating ; They reduce the cost of electricity ; They remove the need for training data
Why: Loss follows predictable power laws as size, data and compute grow.

Type: explain
Q: Why would you set a low temperature for a chatbot that answers tax questions but a higher one for a poem generator?
Model: Tax answers need the single most likely, consistent response, and low temperature keeps the model close to its top choices, cutting random errors. A poem benefits from surprising word choices, and higher temperature flattens the odds so less obvious words get picked, at the cost of more mistakes.
Why: Temperature trades reliability for variety, so the right setting depends on the job.
