---
id: deploy
title: Hosting and deployment
unit: web
visuals: cmap:Hosting ; Deployment ; Build ; Health check ; Environment | links
builds_on: https
sources: Software deployment, Wikipedia => https://en.wikipedia.org/wiki/Software_deployment ;; Continuous deployment, Wikipedia => https://en.wikipedia.org/wiki/Continuous_deployment ;; Knight Capital Group, Wikipedia => https://en.wikipedia.org/wiki/Knight_Capital_Group
---

## Why it matters

In this lesson: hosting, the deployment pipeline, health checks, production versus development and continuous deployment.

While your code sits on your laptop, nobody else can use it. Deployment puts it where they can. If it's done automatically, a fix can reach every user minutes after you write it.

## The basic idea

**Hosting** means running your app on a server that's always online. **Deployment** is getting a new version there, in four steps: build it, copy it to the server, start it, and check it's healthy before sending users to it.

Platforms such as Railway, Render, Vercel and Heroku do most of this for you, usually on every push to GitHub. When every change that passes the tests goes live automatically, it's called **continuous deployment**.

The live copy is called **production**; your laptop is **development**. They should run the same code and differ only in settings, passed in as environment variables: secure cookies on, the real secret key, the real database.

## How it works

`DEPLOY.md` describes Family Table's pipeline on Railway: build the frontend (`npm run build`), install the backend (`pip install`), copy the built site in, then start with `python -m app.serve`. `railway.json` sets a **health check** at `/api/health`. Railway calls it and only switches traffic to the new version once it answers. `app/serve.py` reads the port Railway assigns (`$PORT`) and starts uvicorn on it, and `DEMO_RESET_HOURS=24` rebuilds the demo data daily so visitors can't permanently break it.

Here is the health-check idea in Python. The new server takes a moment to start, so the host keeps asking until it gets a 200, or gives up and keeps the old version.

```python
import time

def new_version_health(attempt):
    # The new server needs a few seconds to start; it answers on the 3rd check.
    return 200 if attempt >= 3 else 503

def deploy(max_checks=5):
    for attempt in range(1, max_checks + 1):
        status = new_version_health(attempt)
        print(f"Check {attempt}: /api/health -> {status}")
        if status == 200:
            return "Switch traffic to the new version"
        time.sleep(0.1)
    return "Keep the old version running"

print(deploy())
```

It prints two 503s, then a 200, then `Switch traffic to the new version`.

Example: On August 1, 2012, Knight Capital, a large US stock-trading firm, deployed new trading code by hand to its eight servers but missed one. That server still had old, retired code, which the new release accidentally switched back on. In about 45 minutes it sent millions of unintended orders and lost the firm roughly US$440 million, and before the year was out Knight had agreed to be bought by a rival, Getco. An automated, checked deployment would have put the same version on every server.

## Watch out for

"It works on my laptop" isn't proof it works in production. Missing environment variables are the most common cause of a deploy that builds fine and then crashes, so list every variable the app needs, as `DEPLOY.md` does, and check them first.

## Questions

Type: short
Q: What does hosting mean?
A: Running your app on a server that's always online
Also: running the app on a server
Choices: Writing the app's code ; Buying a domain name ; Testing on your laptop
Why: A host keeps the app running so people can reach it at any time.

Type: short
Q: What is a health check during deployment?
A: An address the host calls to confirm the new version is working
Also: a check that the app is healthy ; /api/health
Choices: A doctor's note for developers ; A virus scan of the laptop ; A test of the user's internet
Why: Traffic only moves to the new version once it answers correctly.

Type: short
Q: What is Family Table's health check address?
A: /api/health
Choices: /docs ; /api/deals ; /index.html
Why: `railway.json` tells Railway to call `/api/health` before switching traffic.

Type: short
Q: What should differ between development and production?
A: Settings, such as environment variables
Also: settings ; the environment variables
Choices: The programming language ; The code itself ; The database tables' names
Why: Same code, different settings, so what you test is what you ship.

Type: short
Q: What is continuous deployment?
A: Every change that passes the tests goes live automatically
Also: automatic deployment ; deploying on every push
Choices: Deploying once a year ; Keeping the server on all night ; Running two databases at once
Why: Automation lets teams ship small changes many times a day.

Type: short
Q: In the Python example, what happens if the new version never returns 200?
A: The old version keeps running
Also: keep the old version
Choices: Traffic switches anyway ; The database is deleted ; The code is pushed again automatically
Why: After 5 failed checks the deploy gives up, so users never see broken code.

Type: explain
Q: How did a deployment mistake cost Knight Capital about US$440 million in 2012?
Model: Knight copied new code to its servers by hand and missed one of the eight. That server ran old code that the new release accidentally reactivated, and it sent millions of unintended orders in about 45 minutes. A consistent, automated deployment with checks would have caught the mismatch.
Why: Deployments must put the same, verified version everywhere.
