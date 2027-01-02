---
id: api-validate
title: Validating input and returning the right status code
unit: python
visuals: cmap:Validation ; Status code ; HTTPException ; Field | links
builds_on: api-first
sources: Body - Fields, FastAPI => https://fastapi.tiangolo.com/tutorial/body-fields/ ;; Handling Errors, FastAPI => https://fastapi.tiangolo.com/tutorial/handling-errors/ ;; Fields, Pydantic => https://docs.pydantic.dev/latest/concepts/fields/ ;; HTTP response status codes, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
---

## Why it matters

In this lesson: field rules, business rules and choosing 201, 404, 409 or 422.

Your form checks input to be helpful. Your server checks it to be safe, because anyone can send a request without ever opening your form. A clear status code then tells the front end what to do next.

## The basic idea

Check in two layers. **Shape** rules ask whether the data makes sense on its own, such as a guest count from 1 to 12. **Business** rules need to look something up, such as whether the tour exists and has room. Never trust a price or a role sent by the browser: look it up yourself.

## How it works

Pydantic states shape rules next to the fields, and FastAPI answers 422 when one fails:

```python
class BookingIn(BaseModel):
    tour_id: int
    name: str = Field(min_length=1, max_length=80)
    guests: int = Field(ge=1, le=12)
```

`ge` means greater than or equal to, and `le` less than or equal to. `Field` is imported from `pydantic`.

Business rules live in your endpoint. Raising `HTTPException` stops the function and sends that status:

```python
@app.post("/bookings", status_code=201)
def create_booking(booking: BookingIn):
    tour = TOURS.get(booking.tour_id)
    if tour is None:
        raise HTTPException(404, "No such tour")
    if booking.guests > tour["spots"]:
        raise HTTPException(409, "Not enough places")
    tour["spots"] -= booking.guests
    return {"tour": tour["title"], "guests": booking.guests}
```

The codes you will use most are few. 200 is a successful read, and **201** means something was created. **404** means the thing asked for is not there. **409** is a conflict with the current state, such as a full tour. **422** is input that failed validation. 500 means your code broke.

Example: The Waterfront walk has 12 spots. A request for 15 guests fails the shape rule and gets 422 before your code runs. A request for 10 succeeds with 201 and leaves 2. The next request for 5 is well formed, but there is no room, so it gets 409.

## Watch out for

Replying 200 with `{"error": "full"}` tells the front end that all went well. Its `response.ok` check passes and the guest sees a confirmation. Let the status carry the outcome.

Pydantic converts by default, so the text `"2"` is accepted for an `int`. Use `Field(strict=True)` where that matters.

Two bookings arriving together can both pass the room check. In a real app the database has to do that check and change as one step, which the unit on SQL covers.

## Questions

Type: short
Q: Which status says that something new was created?
A: 201
Choices: 200 ; 204 ; 302
Why: 201 Created is the usual reply to a successful POST that adds a record.

Type: short
Q: A guest asks for tour 99, which does not exist. Which status fits?
A: 404
Choices: 201 ; 409 ; 500
Why: 404 says the thing asked for was not found, and the server itself is fine.

Type: short
Q: A valid request for 5 guests arrives when only 2 spots remain. Which status fits?
A: 409
Choices: 200 ; 404 ; 201
Why: The request is well formed but conflicts with the current state of the tour.

Type: short
Q: Which Field setting refuses more than 12 guests?
A: le=12
Also: Field(le=12)
Choices: ge=12 ; max_length=12 ; lt=12
Why: le means less than or equal to, so 12 is allowed and 13 is not.

Type: short
Q: Where should the price of a booking come from?
A: The server's own records
Choices: A hidden field in the form ; The request body ; The page's address
Why: Anything the browser sends can be edited by whoever sends it.

Type: short
Q: Why is replying 200 with an error message a problem?
A: The front end treats the request as a success
Also: the client thinks it worked
Choices: The server restarts ; JSON cannot carry text ; The browser blocks it
Why: Code checks the status first, and 200 says everything worked.

Type: explain
Q: The booking form already limits guests to 1 through 12. Why must the API check it again?
Model: Anyone can call the API directly or change the page, so the form's limit can be skipped. The server is the only place you control, so its check is the one that protects the data.
Why: Browser checks are for convenience and server checks are for safety.
