---
id: docker
title: Docker and containers
unit: web
visuals: cmap:Docker ; Image ; Container ; Dockerfile ; Multi-stage build | links
builds_on: deploy
sources: Docker (software), Wikipedia => https://en.wikipedia.org/wiki/Docker_(software) ;; Containerization (computing), Wikipedia => https://en.wikipedia.org/wiki/Containerization_(computing) ;; Multi-stage builds, Docker Docs => https://docs.docker.com/build/building/multi-stage/
---

## Why it matters

In this lesson: containers, images, the Dockerfile, multi-stage builds and .dockerignore.

"It works on my machine" is the oldest excuse in software. An app that runs on your laptop can fail on a server because the server has a different Python version, a missing library or another operating system. Containers fix that by shipping the app together with everything it needs.

## The basic idea

A **container** is a sealed box holding your app plus the exact system files, language version and libraries it needs, so it runs the same way everywhere. The box is described by a **Dockerfile**, a recipe of steps. Building the recipe makes an **image**, a frozen snapshot; running an image makes a container. One image can run as many containers as you like, on a laptop or on a thousand servers.

Containers are lighter than full virtual machines because they share the host computer's operating system core instead of each carrying their own. Docker, released in 2013 by Solomon Hykes and his company dotCloud, made them easy to use, and most cloud services now run on them. Kubernetes is the system large companies use to run thousands at once.

## How it works

Family Table's `Dockerfile` has two stages. Stage one starts from a Node image (`node:22-slim`), installs the frontend packages with `npm ci` and builds the site with `npm run build`. Stage two starts fresh from a Python image (`python:3.13-slim`), installs the backend, copies in only the built site from stage one (`COPY --from=web /web/dist frontend/dist`) and sets the start command, `CMD ["python", "-m", "app.serve"]`. That is a **multi-stage build**: the final box contains Python, the backend and the finished website, but not Node or the frontend source, which keeps it small. A `.dockerignore` file, like `.gitignore`, keeps junk such as `node_modules` out of the box.

Example: The image name pins the environment. Put this short Python script inside the backend and run it:

```python
import platform
import sys

print("Python", ".".join(map(str, sys.version_info[:3])))
print("System", platform.system(), platform.machine())
```

On a Windows laptop with Python 3.11 it prints `Python 3.11...` and `System Windows AMD64`. Inside a container built from `python:3.13-slim` it prints `Python 3.13...` and `System Linux x86_64` on every machine that runs it: your laptop, a teammate's Mac or Railway's servers. That consistency is the whole point. If the app passes its tests in the container, it will behave the same way in production, because production runs the very same image.

## Watch out for

A container is not a backup and doesn't keep data on its own. When it's replaced by a new version, anything written inside it is gone. Databases and uploaded files must live outside the container, in a volume or a separate database service, or a redeploy will wipe them.

## Questions

Type: short
Q: What is a container?
A: A sealed box holding an app and everything it needs to run
Also: a packaged app with its environment
Choices: A folder of photos ; A type of database ; A browser tab
Why: Shipping the environment with the app makes it run the same everywhere.

Type: short
Q: What is a Dockerfile?
A: The recipe for building an image
Also: a recipe ; build instructions
Choices: A running container ; A log of errors ; A list of users
Why: Each line is a step: start from a base, copy files, install, set the start command.

Type: short
Q: What is the difference between an image and a container?
A: An image is the frozen snapshot; a container is a running copy of it
Also: image is the template, container is the running instance
Choices: They are the same thing ; A container builds the image ; An image only works on Macs
Why: Build once into an image, then run it as many containers as you need.

Type: short
Q: Why does Family Table's final image leave out Node?
A: Node is only needed to build the site, so leaving it out keeps the image small
Also: to keep it small ; it's only needed for building
Choices: Node is not allowed in containers ; Python can't run beside Node ; Railway bans Node
Why: The multi-stage build copies only the finished `dist` folder into the Python stage.

Type: short
Q: Which file keeps folders like `node_modules` out of a Docker image?
A: .dockerignore
Choices: .gitignore ; requirements.txt ; railway.json
Why: It works like `.gitignore`, but for what goes into the image.

Type: short
Q: Why are containers lighter than full virtual machines?
A: They share the host's operating system core
Also: they share the host kernel
Choices: They have no files ; They run only in browsers ; They skip the CPU
Why: Each virtual machine carries a whole operating system; containers don't.

Type: explain
Q: Why should a database not be stored inside the app's container?
Model: Containers are thrown away and replaced every time you deploy a new version. Anything written inside the old one disappears with it, so data must live in a volume or a separate database service that outlives any single container.
Why: Containers are meant to be disposable; data is not.
