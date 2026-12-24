---
id: concepts-consequences-1
title: Big tech ideas and their side effects
unit: concepts-consequences
visuals: photo:Moore's law | links
sources: Gender Shades, MIT Media Lab => https://www.media.mit.edu/projects/gender-shades/overview/ ;; Algorithmic bias, Wikipedia => https://en.wikipedia.org/wiki/Algorithmic_bias ;; Moore's law, Wikipedia => https://en.wikipedia.org/wiki/Moore%27s_law ;; Blockchain, Wikipedia => https://en.wikipedia.org/wiki/Blockchain
---

## Why it matters

In this lesson: Moore's law, algorithmic bias, neural networks, large language models, transformers, GPUs and AI, open source and blockchain.

Every powerful technology comes with trade-offs. The same ideas that made AI and computing explode also brought new problems: unfair decisions, huge energy bills and software that depends on unpaid volunteers. You need both halves of the story to judge the headlines.

## The basic idea

For about 50 years, **Moore's law** held: the number of transistors on a chip doubled roughly every two years, making computers faster and cheaper. That cheap computing, together with **GPUs** that do thousands of calculations in parallel, made modern AI possible. A **neural network** is layers of simple units whose weights are adjusted by backpropagation until inputs map to the right outputs. **Large language models** are giant neural networks that generate text by predicting the next token, and they're built on the **transformer**, introduced in 2017, whose self-attention lets every word weigh every other word at once.

Two other ideas spread through software. **Open source** code is free to use, inspect and change, so a community can improve it together. A **blockchain** is a shared ledger of linked blocks, secured by cryptography and an agreement process among many computers.

## How it works

Each idea has a matching weakness. Moore's law is slowing as transistors approach the size of atoms and heat becomes hard to remove. Neural networks and LLMs need enormous data, electricity and money; GPUs are expensive and often in short supply. LLMs can produce confident errors because they model likely text, not checked facts, and attention's cost grows quickly as inputs get longer. Open-source projects that millions rely on are often maintained by a few unpaid people. Some blockchains, like Bitcoin's, are deliberately slow and use large amounts of energy so that rewriting history would require redoing all that work.

The most serious side effect is **algorithmic bias**: AI learns patterns from historical data, and if that data reflects past discrimination or leaves groups out, the model repeats it.

Example: In 2018, MIT researcher Joy Buolamwini tested commercial face-analysis systems from IBM, Microsoft and Face++ on guessing gender from photos. Her Gender Shades study found error rates as low as 0.8% for lighter-skinned men but up to 34.7% for darker-skinned women. Divide: 34.7 ÷ 0.8 is about 43, so the worst error rate was over 40 times higher. The training photos had been mostly of lighter-skinned men. After the study was published, the companies updated their systems.

## Watch out for

Bias doesn't need a biased programmer. A model trained on skewed data will be skewed even if nobody intended it, and simply removing a sensitive column, like race or sex, often isn't enough, because other data such as postal codes can stand in for it. Fixing bias takes careful testing on every group.

## Questions

Type: short
Q: What did Moore's law describe?
A: Transistor counts on chips doubling about every two years
Choices: Internet speeds doubling every year ; Computer prices doubling every decade ; AI accuracy doubling every month
Why: Gordon Moore's observation held for about 50 years and is now slowing.

Type: short
Q: Why are GPUs used to train AI?
A: They do thousands of calculations in parallel
Choices: They store more files than hard drives ; They connect computers to the internet ; They use no electricity
Why: Neural networks are mostly huge grids of multiplications that can run side by side.

Type: short
Q: What innovation did the transformer introduce?
A: Self-attention across the whole sequence at once
Also: self-attention ; attention
Choices: Reading text one word at a time ; Storing the whole internet in memory ; Replacing GPUs with CPUs
Why: Self-attention lets every token weigh every other, and runs in parallel.

Type: short
Q: In the Gender Shades study, the worst error rate was 34.7% and the best 0.8%. About how many times higher is the worst?
A: About 43 times
Also: 43
Choices: About 4 times ; About 34 times ; About 100 times
Why: 34.7 ÷ 0.8 ≈ 43.

Type: short
Q: What was the main cause of the errors found in Gender Shades?
A: Training photos that were mostly of lighter-skinned men
Choices: Slow computer chips ; Bad camera lenses ; Programmers who wanted unfair results
Why: Models learn the patterns in their data, including who is missing from it.

Type: short
Q: What is a common weakness of popular open-source projects?
A: They often depend on a few unpaid maintainers
Choices: Nobody is allowed to see the code ; They can only run on Apple devices ; They cannot be changed once released
Why: Millions of users can rely on code that very few people are paid to look after.

Type: explain
Q: Why doesn't deleting the "race" column from a data set guarantee that a hiring or lending model is fair?
Model: Other columns, such as postal code, school or name, can be closely linked to race, so the model can still learn the same pattern indirectly. If the historical decisions in the data were unfair, the model copies them through these stand-ins unless it is tested and corrected group by group.
Why: Bias lives in patterns across the whole data, not in one column.
