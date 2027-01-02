---
id: docker-app
title: Packaging your app with Docker
unit: ship
visuals: cmap:Dockerfile ; Image ; Container ; Compose ; Volume | links
builds_on: owasp
sources: FastAPI in Containers, FastAPI => https://fastapi.tiangolo.com/deployment/docker/ ;; Building best practices, Docker Docs => https://docs.docker.com/build/building/best-practices/ ;; postgres Official Image, Docker Hub => https://hub.docker.com/_/postgres
---

## Why it matters

In this lesson: writing a Dockerfile, building an image, running it, and adding a database with Compose.

Your API runs on your laptop with your Python version and your installed packages. A teammate's machine or a server has different ones. Docker packs the app with what it needs, so all of them run the same thing.

## The basic idea

An **image** is a saved package of your app and its surroundings. A **container** is a running copy of it. A **Dockerfile** is the recipe that builds the image, and it lives with your code.

## How it works

Put this file, named `Dockerfile`, beside `main.py` and `requirements.txt`, which lists `fastapi[standard]` and your other packages:

```
FROM python:3.14-slim
WORKDIR /code
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd --create-home app
USER app
CMD ["fastapi", "run", "main.py", "--port", "8000"]
```

`FROM` picks a starting image. `requirements.txt` is copied and installed before the rest, so Docker can reuse that step when only your code changes. `USER` stops the app running as the administrator, root. `CMD` is what starts. Then build and run:

```
docker build -t walks-api .
docker run -p 8000:8000 walks-api
```

`-p` connects port 8000 on your computer to port 8000 in the container. Add a `.dockerignore` file listing `.env`, `.git`, `.venv` and `node_modules`, so they never enter the image.

Your app also needs a database. **Compose** describes several containers in one file, `compose.yaml`:

```yaml
services:
  api:
    build: .
    ports: ["8000:8000"]
    environment:
      DATABASE_URL: postgresql://walks:${DB_PASSWORD}@db/walks
    depends_on: [db]
  db:
    image: postgres:19
    environment: { POSTGRES_USER: walks, POSTGRES_PASSWORD: "${DB_PASSWORD}" }
    volumes: ["dbdata:/var/lib/postgresql"]
volumes: { dbdata: {} }
```

`docker compose up` starts both. The API reaches the database by its service name, `db`. The **volume** keeps the data when the container is replaced.

Example: Put `DB_PASSWORD` in a `.env` file that Git ignores. Sam clones the project, writes his own password there, runs one command and has the API and PostgreSQL running, without installing either by hand.

Day to day you need only a few more commands. `docker ps` lists what is running, `docker compose logs` shows what the containers printed, and `docker compose down` stops and removes them while leaving the volume in place.

## Watch out for

Never write a key or password into a Dockerfile, and do not copy `.env` in. Anyone with the image can read what it holds. Pass secrets when the container runs.

`depends_on` starts the database first but does not wait until it is ready. Have your app retry, or add a health check.

## Questions

Type: short
Q: What is a container?
A: A running copy of an image
Also: a running image
Choices: The recipe file ; A folder in Git ; A cloud account
Why: The image is the package, and containers are what run from it.

Type: short
Q: Why copy requirements.txt and install before copying the rest of the code?
A: Docker can reuse the installed packages when only code changes
Also: caching ; to use the build cache ; faster rebuilds
Choices: Python refuses any other order ; It hides the code from users ; It makes the database faster
Why: Unchanged steps come from the cache.

Type: short
Q: What does -p 8000:8000 do?
A: Connects a port on your computer to one in the container
Also: maps a port ; publishes the port
Choices: Sets a password ; Limits memory to 8000 ; Runs 8000 copies
Why: Without it your browser cannot reach the app inside.

Type: short
Q: How does the api service reach the database in Compose?
A: By the service name, db
Also: db
Choices: By localhost ; By the volume name ; By the image tag
Why: Compose gives the services a shared network where names work as addresses.

Type: short
Q: What keeps the database's data when its container is replaced?
A: A volume
Choices: The Dockerfile ; The port mapping ; The .dockerignore file
Why: A volume is stored outside the container's own files.

Type: short
Q: Where should the database password come from?
A: A value supplied when it runs, such as from .env
Also: an environment variable
Choices: A line in the Dockerfile ; The React code ; The image name
Why: Anything baked into an image travels with it.

Type: explain
Q: Your app works on your laptop but fails on a teammate's with a missing package. How does an image help?
Model: The image is built from a written recipe that installs the listed packages on a stated base, so both run the same surroundings. Anything missing shows up as a fault in the recipe, which is fixed once for everyone.
Why: The setup becomes part of the project instead of something each person remembers.
