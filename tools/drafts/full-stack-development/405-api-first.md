---
id: api-first
title: Your first API with FastAPI
unit: python
visuals: cmap:FastAPI ; Endpoint ; Path parameter ; Query parameter ; Pydantic | links
builds_on: py-classes
sources: First Steps, FastAPI => https://fastapi.tiangolo.com/tutorial/first-steps/ ;; Request Body, FastAPI => https://fastapi.tiangolo.com/tutorial/body/ ;; FastAPI CLI, FastAPI => https://fastapi.tiangolo.com/fastapi-cli/
---

## Why it matters

In this lesson: a running server, path and query parameters, request bodies and automatic documentation.

This is the step where your React page gets something real to talk to. A few lines of Python can answer requests for tours and take bookings, and you can try it all in your browser.

## The basic idea

An **API** is the set of addresses your server answers. Each **endpoint** pairs an HTTP method and a path with a Python function. **FastAPI** reads the function's type hints to pull values out of the request, check them and document them.

## How it works

Inside a virtual environment, install it:

```
pip install "fastapi[standard]"
```

Save this as `main.py`:

```python
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()
TOURS = {1: "Waterfront", 2: "Old Town"}
class BookingIn(BaseModel):
    tour_id: int
    guests: int
@app.get("/tours/{tour_id}")
def read_tour(tour_id: int):
    return {"id": tour_id, "title": TOURS.get(tour_id)}
@app.post("/bookings", status_code=201)
def create_booking(booking: BookingIn):
    return booking
```

Then start it with `fastapi dev main.py`. It serves `http://127.0.0.1:8000` and restarts when you save.

The line `@app.get(...)` is a decorator that connects a path to the function under it. A name in braces, `{tour_id}`, is a **path parameter**. A simple argument that is not in the path, such as `limit: int = 10`, becomes a **query parameter**, read from `?limit=5`. An argument typed as a **Pydantic model**, here `BookingIn`, is read from the JSON body.

Whatever you return is sent back as JSON. Open `http://127.0.0.1:8000/docs` for an interactive page that lists every endpoint and lets you send requests to it.

Example: Visit `/tours/2` and you get `{"id":2,"title":"Old Town"}`. Visit `/tours/abc` and you get status 422 with a message that `tour_id` should be a valid integer. Your function never ran, and you wrote no checking code for that.

## Watch out for

`fastapi dev` is for your own computer. For a real server use `fastapi run`, which turns off the automatic reloading.

Your React app usually runs on another address, such as `localhost:5173`, so the browser blocks its calls until the API allows that origin. Add FastAPI's `CORSMiddleware` and list the exact addresses of your own front end. CORS only limits what browsers do for other sites. It is not a login, and anyone can still call your API directly.

The `TOURS` dictionary is forgotten at every restart. A database fixes that in the next unit.

## Questions

Type: short
Q: What connects the path /tours/{tour_id} to a function?
A: The @app.get decorator above it
Also: a decorator ; @app.get ; the decorator
Choices: The function's name ; The name of the file ; The return statement
Why: The decorator registers the method and path for the function under it.

Type: short
Q: With def list_tours(limit: int = 10) on the path /tours, where does limit come from?
A: The query string, as in /tours?limit=5
Also: query parameter ; the query string
Choices: The JSON body ; A cookie ; The response headers
Why: A simple argument that is not named in the path is read as a query parameter.

Type: short
Q: What status does FastAPI send for /tours/abc when tour_id is typed int?
A: 422
Choices: 200 ; 201 ; 500
Why: The value fails validation, so FastAPI replies before your function runs.

Type: short
Q: Which kind of argument is read from the JSON request body?
A: One typed as a Pydantic model
Also: a Pydantic model
Choices: One named in the path ; One typed as int with a default ; One with no name
Why: A model describes a structured object, which is what a body carries.

Type: short
Q: Where is the interactive documentation of a new FastAPI app?
A: /docs
Choices: /admin ; /api.json ; /help
Why: FastAPI builds that page from your endpoints and type hints.

Type: short
Q: Which command is meant for a real server rather than your own computer?
A: fastapi run
Choices: fastapi dev ; python install main.py ; npm run dev
Why: dev adds automatic reloading for development, which a live server should not have.

Type: explain
Q: Your React app on localhost:5173 cannot call the API on port 8000, though the API works in its docs page. What is happening, and what do you change?
Model: The two ports are different origins, so the browser blocks the calls until the API says that origin is allowed. Add CORSMiddleware and list the front end's exact address.
Why: CORS is a browser rule, so the server can be fine while the page is still refused.
