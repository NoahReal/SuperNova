---
id: webapp
title: What a web app is
unit: picture
visuals: cmap:Browser ; Frontend ; Backend ; Database ; Internet | links
sources: Web application, Wikipedia => https://en.wikipedia.org/wiki/Web_application ;; Client-server model, Wikipedia => https://en.wikipedia.org/wiki/Client%E2%80%93server_model ;; Frontend and backend, Wikipedia => https://en.wikipedia.org/wiki/Frontend_and_backend
---

## Why it matters

In this lesson: the frontend, the backend, the database and the client-server model.

Every app you use, from Instagram to your bank, is built from the same few parts. Once you can name them, a piece of software stops being a black box, and you can tell where a problem lives when something breaks.

## The basic idea

A web app is a program split in two. The part you see runs in your browser and is called the **frontend**, or client. The part that stores data and does the heavy thinking runs on a computer somewhere else, called a server, and is called the **backend**. The two talk over the internet: the frontend sends a request, the backend sends back a response.

The backend keeps everything it needs to remember, such as accounts, orders and posts, in a **database**. Close the tab and your data is still there tomorrow, because it never lived in the tab in the first place.

This split is called the **client-server model**. One backend can serve thousands of browsers at once, and the important data sits safely in one place instead of on each person's phone.

## How it works

Family Table, the grocery planner in your repository, is a textbook example. The `frontend` folder holds the pages a shopper sees: the 10-question setup, the weekly plan and the shopping list. The `backend` folder holds the server, which builds meal plans from store deals and checks allergies. The backend saves users, households, deals and plans in a database file.

Example: Priya, one of the demo shoppers, taps "Generate my week". Her browser sends one request to the backend. Suppose her household is 4 people with a $150 weekly budget and a peanut allergy. The backend reads those settings, picks recipes that use this week's deals, skips anything containing peanuts, saves the plan in the database and sends it back. The frontend then draws seven days of meals on her screen. Four parts did one job: browser, network, server and database.

Phone apps work the same way. The app on your phone is the frontend, and it talks to a backend in the cloud. That is why most apps stop working properly when you lose signal: the frontend is fine, but it can't reach the backend.

## Watch out for

People often think the website "is" the code in their browser. The browser only holds the frontend. Prices, passwords, rules and saved data live on the backend, where the user can't change them. If you can see it or edit it in your browser, assume anyone can.

## Questions

Type: short
Q: What is the part of a web app that runs in your browser called?
A: The frontend
Also: frontend ; client ; the client
Choices: The backend ; The database ; The server
Why: The frontend, or client, is the part you see and tap.

Type: short
Q: Where does a web app keep the information it needs to remember, like users and plans?
A: In a database
Also: database ; the database
Choices: In the browser tab ; In the frontend code ; In the shopper's phone settings
Why: The backend saves lasting data in a database, so it survives when you close the tab.

Type: short
Q: What is the name for the pattern where many browsers send requests to one shared backend?
A: The client-server model
Also: client-server ; client server model
Choices: The peer-to-peer model ; The waterfall model ; The model-view model
Why: Clients ask, the server answers, and the data stays in one place.

Type: short
Q: When Priya taps "Generate my week", which part decides which recipes fit her budget and allergies?
A: The backend
Also: backend ; the server
Choices: The browser's address bar ; The database ; The shopping list page
Why: The thinking and the rules run on the backend; the database only stores the result.

Type: short
Q: Why does a phone app often stop working when you lose signal?
A: It can't reach its backend
Also: can't reach the server ; no connection to the backend
Choices: The phone deletes the app ; The database moves to the phone ; The frontend forgets its code
Why: The app on the phone is only the frontend; the data and logic are on a server.

Type: short
Q: Which of these is safest to keep only on the backend?
A: The rule that checks a user's password
Also: password checking ; the password check
Choices: The colour of the buttons ; The order of the menu items ; The font on the page
Why: Anything in the browser can be read or changed by the user; security rules belong on the server.

Type: order
Q: Put the steps of "Generate my week" in order.
Items: The shopper taps the button in the browser ; The frontend sends a request to the backend ; The backend builds the plan and saves it in the database ; The frontend shows the plan
Why: The request goes out, the work happens on the server, and the answer comes back to be drawn.
