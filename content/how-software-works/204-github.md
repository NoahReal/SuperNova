---
id: github
title: GitHub: repositories in the cloud
unit: tools
visuals: cmap:GitHub ; Push ; Pull ; Branches ; Pull requests | links
builds_on: git
---

## Why it matters

GitHub is where most of the world's code lives and where teams work together. It's also your public portfolio as a developer.

## The basic idea

Git runs on your computer; GitHub is a website that hosts Git repositories online. You push commits up to GitHub and pull other people's changes down. Branches let you work on a feature separately from the main version, and a pull request asks teammates to review your branch before it's merged into main.

## In your app

Your repo lives at github.com/NoahReal/Locallink-Noah-s-Version and is public, so anyone can read it. That's why secrets never go in it: the app reads them from the host's settings instead.

Pushing to the `main` branch does two things automatically here: GitHub Actions runs the tests (`ci.yml`), and Railway rebuilds and redeploys the live site. One `git push` updates the world.

## Going deeper

Public repos are great for portfolios and open source; private repos are for client or company work. GitHub also hosts websites for free (GitHub Pages), which is how Supernova is published.

## In context

GitLab and Bitbucket do the same job; Microsoft bought GitHub in 2018.
## Questions

Type: recall
Q: What is the difference between Git and GitHub?
A: Git tracks versions on your computer; GitHub hosts repositories online
Also: git is the tool, github is the website
Choices: They are the same thing ; GitHub is a programming language
Why: Git is the tool; GitHub is a hosting service built around it.

Type: recall
Q: What is a pull request?
A: A request for teammates to review a branch before merging it into main
Also: asking to merge a branch ; code review request
Choices: Downloading the newest code ; Deleting a branch
Why: Pull requests are how teams review changes.

Type: recall
Q: What happens when Family Table code is pushed to main?
A: Tests run on GitHub Actions and Railway redeploys the site
Also: tests run and the site redeploys ; it deploys automatically
Choices: Nothing until someone emails it ; The database is deleted
Why: CI and deployment are both triggered by the push.

Type: explain
Q: Explain to a friend, in two to four sentences: gitHub: repositories in the cloud. Use Family Table as your example.
Model: Git runs on your computer; GitHub is a website that hosts Git repositories online. You push commits up to GitHub and pull other people's changes down. Branches let you work on a feature separately from the main version, and a pull request asks teammates to review your branch before it's merged into main.
