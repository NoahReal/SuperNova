---
id: computing-ai-1
title: Chips, GPUs, language models, the cloud, passwords and batteries
unit: computing-ai
visuals: photo:Transistor | links
sources: 1965: "Moore's Law" Predicts the Future of Integrated Circuits, Computer History Museum => https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits/ ;; Moore's Law, Intel => https://www.intel.com/content/www/us/en/history/virtual-vault/articles/moores-law.html ;; NVIDIA Announces Hopper Architecture, the Next Generation of Accelerated Computing, NVIDIA => https://nvidianews.nvidia.com/news/nvidia-announces-hopper-architecture-the-next-generation-of-accelerated-computing
---

## Why it matters

In this lesson: transistors and Moore's law, GPUs and AI, large language models, cloud computing, password hashing and lithium-ion batteries.

The phone in your pocket is more powerful than a 1990s supercomputer, and chatbots now write emails and code. Six ideas explain most of that change, and they also explain why AI chips are scarce, why big companies rent their computers, and why your phone battery fades.

## The basic idea

A chip is built from **transistors**, tiny switches that turn current on and off. In 1965 Gordon Moore, who later co-founded Intel, noticed that the number of transistors on a chip was doubling every year; in 1975 he revised that to about every two years. This pattern, **Moore's law**, held for decades because smaller transistors are faster and use less power each.

A CPU has a few powerful cores that handle tasks one after another. A **GPU** has thousands of simpler cores built to do the same maths on many numbers at once. Training a neural network is mostly multiplying huge grids of numbers (matrices), so GPUs became the engines of modern AI.

A **large language model** is a neural network trained on enormous amounts of text to predict the next **token**, a word or piece of a word. Repeat that prediction thousands of times and you get paragraphs.

## How it works

**Cloud computing** means renting servers from a company like Amazon, Microsoft or Google instead of buying them. A business pays for what it uses and can grow overnight, turning a large up-front cost into a monthly bill.

Good websites never store your password. They store a **hash**: the result of a one-way scrambling function. When you log in, the site hashes what you typed and compares the results. If the site is hacked, thieves get hashes, not passwords.

**Lithium-ion batteries** won phones and electric cars because lithium is the lightest metal, so they pack a lot of energy into little weight and can be recharged hundreds of times.

Example: Moore's law, measured. Intel's first microprocessor, the 4004 of 1971, had about 2,300 transistors. NVIDIA's H100 AI chip, announced in 2022, has 80 billion. That is 80,000,000,000 / 2,300, or about 35 million times more. Since 2 to the power 25 is about 33.5 million, that is roughly 25 doublings in 51 years, or one doubling about every two years, just as Moore predicted.

## Watch out for

A language model does not look facts up unless it is connected to a search tool. It produces likely-sounding text, which is why it can state wrong things confidently. Treat its answers as a draft to check, not a source.

## Questions

Type: short
Q: What is a transistor?
A: A tiny electronic switch
Also: a switch ; an on-off switch for current
Choices: A tiny battery ; A type of memory card ; A light sensor
Why: Billions of these switches, turning on and off, carry out every calculation on a chip.

Type: short
Q: In its 1975 form, how often did Moore's law say transistor counts double?
A: About every two years
Also: every two years ; 2 years
Choices: Every month ; Every ten years ; Every six months
Why: Moore first said every year in 1965, then revised it to about two years in 1975.

Type: short
Q: Why are GPUs used to train AI?
A: They do huge numbers of the same calculation in parallel
Also: parallel maths ; matrix multiplication in parallel
Choices: They have bigger hard drives ; They use less electricity than any other chip ; They were designed for AI from the start
Why: Neural networks are mostly matrix multiplication, which splits neatly across thousands of GPU cores.

Type: short
Q: What does a large language model predict as it writes?
A: The next token
Also: the next word ; the next piece of text
Choices: The whole answer at once ; The user's next question ; The correct fact from a database
Why: It generates text one token at a time, each based on what came before.

Type: short
Q: Why do websites store password hashes instead of passwords?
A: So stolen data does not reveal the actual passwords
Also: to protect passwords if hacked ; so the site never keeps your password
Choices: Hashes take less disk space ; Hashes make logging in faster ; Hashes can be turned back into passwords by the site
Why: A hash is one-way, so the site can check a login without keeping the password itself.

Type: short
Q: What is the main financial appeal of cloud computing for a business?
A: It pays for computing as it uses it instead of buying servers up front
Also: pay as you go ; turns a fixed cost into a variable cost
Choices: Cloud servers never break ; It makes software free ; It removes the need for internet access
Why: Renting capacity lets a company scale up or down without large capital spending.

Type: short
Q: How many transistors does NVIDIA's H100 chip have?
A: About 80 billion
Also: 80 billion
Choices: About 2,300 ; About 80 million ; About 8 trillion
Why: Compared with the 4004's 2,300, that is about 25 doublings in 51 years.
