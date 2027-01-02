---
id: js-fetch
title: Fetching data and handling failure
unit: js
visuals: cmap:fetch ; response.ok ; JSON ; Timeout | links
builds_on: js-async
sources: Using the Fetch API, MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch ;; AbortSignal timeout(), MDN Web Docs => https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static
---

## Why it matters

In this lesson: fetch, status codes, JSON, sending data, timeouts and error states.

Your page gets its live data by asking a server. Networks drop, servers break and phones lose signal in tunnels. When that happens, a good app says something useful instead of showing a blank screen.

## The basic idea

`fetch` sends an HTTP request and returns a promise of a **response**. Getting a response only means the server answered. You still have to check whether the answer was good, and then read its body.

## How it works

```js
async function getTours() {
  const response = await fetch("/api/tours", {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Server said ${response.status}`);
  }
  return response.json();
}
```

`await` appears twice in practice: once for the response and once for the body, since `response.json()` returns its own promise. `response.ok` is `true` for status codes from 200 to 299. `response.json()` reads the body and turns the JSON text into objects and arrays. The `signal` line gives up after 8 seconds.

To send data, say how and what:

```js
await fetch("/api/bookings", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ tourId: 2, guests: 3 }),
});
```

The server replies to a good booking with a status such as 201, meaning something was created, and to a bad one with 400 or 422. Check `ok` for posts too.

Wherever you call these, plan for three states: **loading**, **loaded** and **failed**. Show a message for each, including the case where the list is loaded but empty.

Example: The tours address is mistyped, so the server replies 404. `fetch` does not reject. Without the `ok` check, your code would try to read an error page as a list of tours. With it, you throw, catch the error and show "Could not load tours. Try again."

## Watch out for

A button that sends a booking can be pressed twice while the first request is still on its way. Disable it until the answer arrives, and let the server refuse duplicates as well.

`fetch` rejects only when no usable response arrives, such as when the connection fails or the time runs out. A 404 or 500 is a normal response as far as it is concerned.

Anything in your JavaScript can be read by visitors. Never put a secret API key in it. Have your own server keep the key and call the outside service for you.

## Questions

Type: short
Q: The server replies with status 500. What does the fetch promise do?
A: Fulfils with a response whose ok is false
Choices: Rejects at once ; Returns null ; Retries by itself
Why: fetch treats any reply as a response, so you must check ok.

Type: short
Q: What does response.json() do?
A: Reads the body and parses it as JSON
Choices: Sends JSON to the server ; Checks the status code ; Saves a file
Why: It returns a promise of the parsed objects, so you await it.

Type: short
Q: When does fetch itself reject?
A: When no response arrives, as with a lost connection
Choices: On any 404 ; When the list is empty ; When the status is 201
Why: Network failures and timeouts reject, while error status codes do not.

Type: short
Q: Which option turns an object into a request body?
A: body: JSON.stringify(data)
Choices: body: data.json() ; params: data ; body: JSON.parse(data)
Why: The body must be text, and stringify makes JSON text from an object.

Type: short
Q: What does AbortSignal.timeout(8000) do?
A: Cancels the request after 8 seconds
Choices: Waits 8 seconds before starting ; Retries 8000 times ; Caches the answer
Why: It stops a slow request from leaving the page loading forever.

Type: short
Q: Where should a secret API key live?
A: On your server
Choices: In the page's JavaScript ; In a hidden HTML field ; In the web address
Why: Anything sent to the browser can be read by whoever uses it.

Type: short
Q: The request succeeds but there are no tours today. What should the page show?
A: A message that there are no tours
Choices: A blank space ; The loading spinner ; A server error
Why: An empty result is a real state that the visitor needs explained.
