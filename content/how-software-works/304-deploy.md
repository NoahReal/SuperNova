---
id: deploy
title: Hosting and deployment
unit: web
visuals: cmap:Hosting ; Deployment ; Build ; Health check ; Environment | links
builds_on: https
---

## Why it matters

Code on your laptop helps no one. Deployment is the step that turns it into something people can use, and doing it automatically saves hours.

## The basic idea

Hosting means running your app on a server that's always online. Deployment is the process of getting a new version there: build it, copy it, start it, check it's healthy. Platforms like Railway, Render, Vercel and Heroku do most of this for you, often on every push to GitHub.

## In your app

DEPLOY.md describes Family Table's pipeline on Railway: build the frontend (`npm run build`), install the backend (`pip install`), copy the built site in, then start with `python -m app.serve`. `railway.json` sets a health check at `/api/health`: Railway calls it, and only switches traffic to the new version once it answers.

`app/serve.py` reads the port Railway assigns (`$PORT`) and starts uvicorn on it. `DEMO_RESET_HOURS=24` rebuilds the demo data daily, so visitors can't permanently break it.

## Going deeper

Production (live) and development (your laptop) differ in settings, not code: environment variables switch secure cookies on, set the secret key, and point at the real database.

## In context

Big companies deploy many times a day this way; it's called continuous deployment.
## Questions

Type: recall
Q: What is a health check?
A: An address the host calls to confirm the new version is working before sending traffic to it
Also: a check the app is running ; /api/health
Choices: A virus scan ; A doctor's note
Why: Railway calls /api/health before switching traffic.

Type: short
Q: Which platform hosts Family Table?
A: Railway
Choices: GitHub Pages ; Shopify
Why: railway.json and DEPLOY.md set up Railway.

Type: order
Q: Put Family Table's deployment steps in order.
Items: Build the frontend ; Install the backend packages ; Start the server with python -m app.serve ; Railway checks /api/health
Why: Build, install, start, then confirm.

Type: explain
Q: Explain to a friend, in two to four sentences: hosting and deployment. Use Family Table as your example.
Model: Hosting means running your app on a server that's always online. Deployment is the process of getting a new version there: build it, copy it, start it, check it's healthy. Platforms like Railway, Render, Vercel and Heroku do most of this for you, often on every push to GitHub.
