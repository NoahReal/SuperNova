---
id: api-outside
title: Email, payments and webhooks
unit: python
visuals: cmap:API key ; Email service ; Hosted checkout ; Webhook ; Signature | links
builds_on: api-auth
sources: Receive Stripe events in your webhook endpoint, Stripe Docs => https://docs.stripe.com/webhooks ;; smtplib, Python documentation => https://docs.python.org/3/library/smtplib.html ;; Background Tasks, FastAPI => https://fastapi.tiangolo.com/tutorial/background-tasks/ ;; Frequently Asked Questions about Canada's Anti-Spam Legislation, CRTC => https://crtc.gc.ca/eng/com500/faq500.htm
---

## Why it matters

In this lesson: API keys, sending email, taking payments and handling webhooks.

A booking that sends no confirmation and takes no money is a demo. Outside services will send the email and take the payment for you, if you connect them safely.

## The basic idea

Your server calls a service using a secret **API key**, read from an environment variable and never sent to the browser. When something happens later, such as a payment, the service calls you. That incoming call is a **webhook**.

## How it works

For email, use a sending service, since mail from your own machine often lands in spam. Most offer an HTTPS API, and many also accept **SMTP**, the standard protocol for sending mail:

```python
message = EmailMessage()
message["From"], message["To"] = "bookings@example.com", guest_email
message["Subject"] = "Your Waterfront walk"
message.set_content("See you at 10:00 by the clock.")
with smtplib.SMTP_SSL(os.environ["SMTP_HOST"], 465,
                      context=ssl.create_default_context()) as server:
    server.login(os.environ["SMTP_USER"], os.environ["SMTP_PASSWORD"])
    server.send_message(message)
```

The `context` line makes Python check the mail server's certificate. Sending takes time, so do it after replying, with FastAPI's `BackgroundTasks` or a job queue.

For payments, send the guest to the provider's **hosted checkout** page, so card numbers never touch your server. You set the amount on the server. Then the provider's webhook tells you what happened:

```python
@app.post("/webhooks/stripe")
async def stripe_webhook(request: Request):
    payload = await request.body()
    signature = request.headers.get("stripe-signature", "")
    try:
        event = stripe.Webhook.construct_event(payload, signature, os.environ["WHSEC"])
    except (ValueError, stripe.SignatureVerificationError):
        raise HTTPException(400, "Bad signature")
    if event["type"] == "checkout.session.completed":
        record_payment(event["id"], event["data"]["object"])
    return {"received": True}
```

The **signature** proves the message came from Stripe and was not altered. It is computed over the exact bytes, so verify the raw body, not re-built JSON. `record_payment` is your own function: it should check `payment_status` is `"paid"` and skip event IDs it has already handled.

Example: Liam pays $100 for 4 places. Stripe sends event `evt_1`, and you mark the booking paid. Your reply is slow, so Stripe sends `evt_1` again. You find the ID already stored, change nothing and reply 200.

## Watch out for

Do not treat the guest's return to your "thank you" page as proof of payment. Anyone can visit that address, and a real payer may close the tab first. Trust the verified webhook.

In Canada, marketing email is covered by anti-spam law, which generally requires consent, your identity and a way to unsubscribe. A booking confirmation is not a licence to send newsletters.

## Questions

Type: short
Q: Where should the payment service's secret key be kept?
A: In an environment variable on the server
Also: on the server ; an environment variable
Choices: In the React code ; In a hidden form field ; In the Git repository
Why: Anyone holding the key can act as your business.

Type: short
Q: What is a webhook?
A: A request the service sends to your server when something happens
Choices: A link the guest clicks to pay ; A library that styles checkout ; A scheduled database backup
Why: It saves you from asking over and over whether anything changed.

Type: short
Q: How do you know a webhook really came from the payment service?
A: Verify its signature with your webhook secret
Also: check the signature ; verify the signature
Choices: Check that the path is hard to guess ; Read the sender's name in the JSON ; See that it arrived by POST
Why: Only someone with the secret can produce a signature that matches the body.

Type: short
Q: The same event ID arrives twice. What should your server do?
A: Ignore the repeat and reply with success
Choices: Charge the guest again ; Reply 500 so it keeps coming ; Delete the booking
Why: Services retry, so handling an event must be safe to repeat.

Type: short
Q: Why use a hosted checkout page?
A: Card numbers never pass through your server
Choices: It removes the need for webhooks ; It makes payments free ; It lets the browser set the price
Why: The less card data you handle, the less you can leak.

Type: short
Q: Which tells you reliably that a guest paid?
A: A verified webhook showing the payment as paid
Also: the webhook
Choices: The guest reaching the thank-you page ; The button being clicked ; The guest's confirmation email to you
Why: The other signals can happen without any money moving.

Type: explain
Q: Why verify a Stripe webhook against the raw request body instead of the parsed JSON written out again?
Model: The signature is calculated over the exact bytes that were sent. Rebuilding the JSON can change spacing or order, so the signature would no longer match.
Why: A signature check is a check on bytes, not on meaning.
