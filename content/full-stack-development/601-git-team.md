---
id: git-team
title: Branches, pull requests and merge conflicts
unit: ship
visuals: cmap:Branch ; Pull request ; Review ; Merge conflict ; Protected branch | links
builds_on: nosql-cache
sources: Merge conflicts, GitHub Docs => https://docs.github.com/articles/about-merge-conflicts ;; About protected branches, GitHub Docs => https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches ;; git-switch, Git documentation => https://git-scm.com/docs/git-switch
---

## Why it matters

In this lesson: feature branches, pull requests, reviews and resolving a merge conflict.

Two people change the same app on the same day. Without a shared routine, one overwrites the other, or a half-finished change reaches paying guests. The routine here is the one most teams use, and you can practise it alone.

## The basic idea

You already know commits. A **branch** is your own line of them, away from `main`. A **pull request** asks the team to look at your branch and merge it. `main` should always work.

## How it works

Start from an up-to-date `main`, make a small branch, and publish it:

```
git switch main
git pull
git switch -c group-discount
git add pricing.py
git commit -m "Take 10% off groups of 6 or more"
git push -u origin group-discount
```

Then open a pull request on GitHub. Say what changed, why, and how you checked it. A teammate reads it, asks questions and approves, and automatic tests run on it. Fix things with more commits on the same branch. A **protected branch** can require that review and those tests before anything is merged.

A **merge conflict** happens when two branches change the same lines, or one deletes a file the other edited, and Git cannot choose. Bring the new `main` into your branch with `git fetch` and then `git merge origin/main`. The file now shows both versions:

```
<<<<<<< HEAD
price = 22
=======
price = 20 * 0.9
>>>>>>> origin/main
```

The top part is your branch and the bottom part is what is coming in. Edit the file to what it should say, delete all three marker lines, run your tests, then `git add` the file and `git commit`.

Example: Noor raised the price from $20 to $22 on her branch. Meanwhile Sam merged a 10% discount on that line. Keeping either side loses the other's work. The correct line is `price = 22 * 0.9`, which is $19.80. A short message to Sam confirms that both changes were meant to stay.

When you are the reviewer, comment on the code and not the person, ask a question where you are unsure, and say which points must change before merging and which are only suggestions.

## Watch out for

Big, old branches collect conflicts and get shallow reviews. Merge small changes often.

A password or key committed by mistake stays in the history even after you delete the line. Treat it as leaked: cancel it and make a new one. List files such as `.env` in `.gitignore` before the first commit.

Avoid force pushing to a shared branch, which can erase other people's commits.

## Questions

Type: short
Q: Which command creates a new branch and moves you onto it?
A: git switch -c
Also: git switch -c group-discount ; git checkout -b
Choices: git push -u ; git merge ; git add
Why: The -c stands for create.

Type: short
Q: What is a pull request for?
A: Asking others to review a branch and merge it
Also: review before merging ; code review
Choices: Downloading the newest main ; Deleting an old branch ; Installing packages
Why: It is the place for discussion, automatic checks and approval.

Type: order
Q: Put the usual steps for a change in order.
Items: Update main ; Create a branch ; Commit your work ; Push the branch ; Open a pull request ; Merge after review
Why: Each step builds on the one before, and review comes before the change reaches main.

Type: short
Q: In a conflicted file, what does the part under <<<<<<< HEAD show during a merge?
A: Your current branch's version
Also: my version ; the current branch
Choices: The incoming version ; The oldest commit ; A line Git invented
Why: HEAD means the branch you are on.

Type: short
Q: Noor's price is 22 and Sam added 10% off. What should the merged price work out to?
A: 19.80
Also: 19.8 ; $19.80 ; 22 * 0.9
Choices: 22 ; 18 ; 24.20
Why: Both changes were wanted, so the discount applies to the new price.

Type: short
Q: You committed a secret key and then deleted it in a later commit. What should you do?
A: Revoke the key and make a new one
Also: rotate the key ; cancel the key
Choices: Nothing, it is gone ; Rename the file ; Add a comment saying not to use it
Why: The old commit still holds it and anyone with the history can read it.

Type: explain
Q: Why do teams prefer several small pull requests to one very large one?
Model: A small change can be read carefully, so mistakes are found, and it merges before others have changed the same lines. If something breaks, it is also easier to find and undo.
Why: Review quality and conflicts both get worse as a change grows.
