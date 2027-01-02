---
title: A webhook you can trust
lang: python
goal: Write `handle(payload, signature)`. The right signature is the HMAC-SHA256 of the `payload` bytes using `SECRET`, as hex text. Return 400 if it does not match (use `hmac.compare_digest`). Otherwise return 200, and add the booking to `paid` only the first time its event `id` is seen. This is a simpler scheme than Stripe's, for practice.
---

## Setup
```
import hashlib, hmac, json
SECRET = b"whsec_practice_only"

def sign(payload):
    return hmac.new(SECRET, payload, hashlib.sha256).hexdigest()

def _event(event_id, booking):
    body = json.dumps({"id": event_id, "booking": booking}).encode()
    return body, sign(body)
```

## Start
```
import hashlib, hmac, json

seen = set()
paid = []

def handle(payload, signature):
    event = json.loads(payload)
    paid.append(event["booking"])
    return 200

body = json.dumps({"id": "evt_1", "booking": 41}).encode()
print(handle(body, sign(body)), handle(body, sign(body)), paid)
```

## Solution
```
import hashlib, hmac, json

seen = set()
paid = []

def handle(payload, signature):
    expected = hmac.new(SECRET, payload, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, signature):
        return 400
    event = json.loads(payload)
    if event["id"] not in seen:
        seen.add(event["id"])
        paid.append(event["booking"])
    return 200

body = json.dumps({"id": "evt_1", "booking": 41}).encode()
print(handle(body, sign(body)), handle(body, sign(body)), paid)
```

## Checks
- A signed event returns 200 and records the booking => handle(*_event("evt_a", 501)) == 200 and paid.count(501) == 1
- The same event sent again is not recorded twice => handle(*_event("evt_b", 502)) == 200 and handle(*_event("evt_b", 502)) == 200 and paid.count(502) == 1
- A wrong signature returns 400 and records nothing => handle(_event("evt_c", 503)[0], "0" * 64) == 400 and 503 not in paid
- A changed payload with an old signature is refused => handle(_event("evt_d", 999)[0], _event("evt_d", 504)[1]) == 400 and 999 not in paid
- You compare with `compare_digest` => "compare_digest(" in src

## Hint
Compute your own signature from `payload` first, and return before reading the JSON if it differs. Keep handled ids in the `seen` set.
