---
id: github
title: GitHub: repositories in the cloud
unit: tools
visuals: cmap:GitHub ; Push ; Pull ; Branches ; Pull requests | links
builds_on: git
sources: GitHub, Wikipedia => https://en.wikipedia.org/wiki/GitHub ;; About pull requests, GitHub Docs => https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests ;; About branches, GitHub Docs => https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
---

## Why it matters

In this lesson: Git versus GitHub, push and pull, branches, pull requests and public versus private repos.

GitHub is where most of the world's open code lives and where teams work on it together. For a student or new developer, it's also a public portfolio: employers can read what you've actually built.

## The basic idea

Git runs on your computer. **GitHub** is a website that hosts Git repositories online, so a team shares one copy. You **push** your commits up to GitHub and **pull** other people's changes down.

A **branch** is a separate line of work. The main version lives on a branch called `main`; you make a new branch for each feature so half-finished work never breaks it. When the feature is ready, you open a **pull request**: a page that shows your changes and asks teammates to review them before they are **merged** into `main`. Reviewers can comment on single lines, and automatic checks can run on the branch.

GitHub launched in 2008. Microsoft announced it was buying the company in June 2018 for US$7.5 billion in stock. GitLab and Bitbucket do the same job.

## How it works

Your Family Table repo lives at github.com/NoahReal/Locallink-Noah-s-Version and is public, so anyone can read it. That's why secrets never go in it: the app reads them from the host's settings instead.

Pushing to the `main` branch does two things automatically here. GitHub Actions runs the tests (the `ci.yml` workflow), and Railway rebuilds and redeploys the live site. One `git push` updates the world.

Example: Say you want to add a "dairy-free" filter. You run `git switch -c dairy-free` to make a branch, write the code over two commits, and `git push -u origin dairy-free`. On GitHub you open a pull request from `dairy-free` into `main`. The tests run and pass in a few minutes; a teammate leaves one comment asking you to rename a function; you push a third commit to fix it, and they approve. You click "Merge", and because Railway watches `main`, the filter goes live without anyone touching a server. If something goes wrong, the pull request is a single record of exactly what changed and who approved it.

GitHub also hosts simple websites for free with GitHub Pages, which is how Supernova is published.

## Watch out for

Git and GitHub are not the same thing. Git is the tool on your computer and works fine offline; GitHub is one company's service for sharing Git repos. And "public" really means public: assume anything pushed to a public repo is read, copied and archived within minutes.

## Questions

Type: short
Q: What is the difference between Git and GitHub?
A: Git tracks versions on your computer; GitHub hosts repositories online
Also: Git is the tool, GitHub is the website
Choices: They are two names for the same program ; GitHub is older than Git ; Git only works online
Why: Git is the version control tool; GitHub is a service for sharing Git repos.

Type: short
Q: What is a pull request?
A: A request for teammates to review your branch before it is merged
Also: a request to merge ; a code review request
Choices: Downloading a file from a website ; A request for a password reset ; A command that deletes a branch
Why: It shows the changes, collects comments and runs checks before merging.

Type: short
Q: Why do developers work on a separate branch for each feature?
A: So half-finished work never breaks main
Also: to keep main working ; to keep main stable
Choices: Because Git allows only one file per branch ; To make the repo smaller ; So the feature is private forever
Why: The branch keeps new work apart until it's reviewed and ready.

Type: short
Q: What happens automatically when Family Table's `main` branch gets a push?
A: Tests run on GitHub Actions and Railway redeploys the site
Also: tests run and the site redeploys
Choices: The database is deleted ; Every branch is merged ; The repo becomes private
Why: CI checks the code and the host rebuilds the live app from `main`.

Type: short
Q: Which company bought GitHub in 2018?
A: Microsoft
Choices: Google ; Apple ; Amazon
Why: Microsoft announced the US$7.5 billion deal in June 2018.

Type: short
Q: Which command uploads your new branch to GitHub?
A: git push
Also: git push -u origin dairy-free
Choices: git pull ; git status ; git merge
Why: Push sends commits up; pull brings other people's commits down.

Type: order
Q: Put the steps of adding a feature through a pull request in order.
Items: Create a branch ; Commit your changes ; Push the branch to GitHub ; Open a pull request ; Get a review and merge into main
Why: Work happens on the branch, then it's reviewed before joining main.
