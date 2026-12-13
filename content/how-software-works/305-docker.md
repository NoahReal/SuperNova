---
id: docker
title: Docker and containers
unit: web
visuals: cmap:Docker ; Image ; Container ; Dockerfile ; Multi-stage build | links
builds_on: deploy
---

## Why it matters

"It works on my machine" is a classic developer excuse. Containers fix it by shipping the app together with everything it needs.

## The basic idea

A container is a sealed box holding your app plus the exact system, language version and libraries it needs, so it runs the same everywhere. A Dockerfile is the recipe for building that box (an image); running an image makes a container.

## In your app

Family Table's `Dockerfile` has two stages. Stage one starts from a Node image, installs the frontend packages and builds the site. Stage two starts from a Python image, installs the backend, copies in only the built site from stage one, and sets the start command.

```dockerfile
FROM node:22-slim AS web
RUN npm ci && npm run build
FROM python:3.13-slim
COPY --from=web /web/dist frontend/dist
CMD ["python", "-m", "app.serve"]
```

The final box contains Python, the backend and the finished website, but not Node or the frontend source, which keeps it small.

## Going deeper

This is a multi-stage build. A `.dockerignore` file, like `.gitignore`, keeps junk such as `node_modules` out of the box.

## In context

Containers power most cloud services; Kubernetes is the system big companies use to run thousands of them.
## Questions

Type: recall
Q: What is a container?
A: A sealed box with the app and everything it needs, so it runs the same everywhere
Also: packaged app with its environment
Choices: A type of database ; A browser tab
Why: Containers end "it works on my machine".

Type: recall
Q: What is a Dockerfile?
A: The recipe for building a container image
Also: instructions to build an image ; recipe
Choices: A log file ; A password file
Why: Each line is a step in building the image.

Type: recall
Q: Why does Family Table's Dockerfile use two stages?
A: To build the frontend with Node, then ship only the result with Python, keeping the image small
Also: smaller image ; build then copy
Choices: Docker requires two stages ; To run two websites
Why: Node is only needed to build; the final image needs only the output.

Type: explain
Q: Explain to a friend, in two to four sentences: docker and containers. Use Family Table as your example.
Model: A container is a sealed box holding your app plus the exact system, language version and libraries it needs, so it runs the same everywhere. A Dockerfile is the recipe for building that box (an image); running an image makes a container.
