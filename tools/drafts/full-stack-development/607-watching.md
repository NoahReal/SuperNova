---
id: watching
title: Logs, errors and backups
unit: ship
visuals: cmap:Log ; Error tracking ; Uptime check ; Backup ; Restore test | links
builds_on: performance
sources: Logging Cheat Sheet, OWASP => https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html ;; Logging HOWTO, Python documentation => https://docs.python.org/3/howto/logging.html ;; SQL Dump, PostgreSQL documentation => https://www.postgresql.org/docs/current/backup-dump.html ;; Mandatory reporting of breaches, Office of the Privacy Commissioner of Canada => https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/privacy-breaches-at-your-business/gd_pb_201810/
---

## Why it matters

In this lesson: useful logs, error alerts, uptime checks, backups and restoring them.

After release, things break while you are asleep. You want to hear it from your own tools before a guest phones, and to be able to get the bookings back if the database is lost.

## The basic idea

**Logs** record what happened. **Monitoring** notices when something is wrong and tells a person. **Backups** are separate copies you can restore. Set up all three before you need them.

## How it works

In Python, use the `logging` module rather than `print`, so each line has a time and a level such as `INFO` or `ERROR`:

```python
import logging
logging.basicConfig(level=logging.INFO,
                    format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("walks")
def confirm(booking_id):
    try:
        send_confirmation(booking_id)
        log.info("confirmation sent booking=%s", booking_id)
    except Exception:
        log.exception("confirmation failed booking=%s", booking_id)
```

`log.exception` adds the full traceback, which shows where it failed. `send_confirmation` is your own function. An **error tracking** service collects such failures from the API and the browser, groups them and alerts you. An **uptime check** calls an address such as `/health` every few minutes from outside and warns you when it stops answering.

For PostgreSQL, `pg_dump` writes a copy of one database:

```
pg_dump -Fc -f walks.dump "$DATABASE_URL"
pg_restore --clean --if-exists -d "$TEST_DATABASE_URL" walks.dump
```

The first makes the file and the second loads it into a test database. `--clean` replaces what is there, so check the address twice. Run backups on a schedule and keep copies somewhere other than the database server. Managed databases often offer automatic backups, so check how long they are kept.

Example: A faulty script deletes every booking at 3 p.m. Your last dump ran at 2 a.m., so 13 hours of bookings are missing. Your payment records help rebuild some. If losing 13 hours is too much, back up more often or use point-in-time recovery.

Decide who gets each alert. Send one only when a person should act, or people learn to ignore them all.

## Watch out for

A backup you have never restored is a hope. Practise the restore and time it.

Never log passwords, session IDs, card numbers or keys, and log as little personal detail as you can. A dump holds everything, so protect it like the database.

In Canada, private businesses covered by the federal privacy law must report a breach that creates a real risk of significant harm, tell the people affected and keep records of breaches.

## Questions

Type: short
Q: What does log.exception add to a message?
A: The traceback of the error
Also: the traceback ; the stack trace
Choices: An email to the guest ; A retry of the call ; A database backup
Why: The traceback shows which line failed and how the code got there.

Type: short
Q: Which of these should never be written to a log?
A: A guest's password
Also: password
Choices: The booking ID ; The time of the request ; The status code
Why: Logs are read and copied by many tools and people.

Type: short
Q: Which PostgreSQL tool writes a backup copy of one database?
A: pg_dump
Choices: pg_restore ; npm ci ; docker build
Why: pg_restore reads the copy back.

Type: short
Q: What tells you that your site has stopped answering while you are away?
A: An uptime check
Also: uptime monitoring
Choices: A code review ; A lock file ; A CSS module
Why: It calls the site from outside on a schedule and alerts you.

Type: short
Q: A dump runs nightly at 2 a.m. and the data is lost at 3 p.m. How many hours of changes are gone?
A: 13
Also: 13 hours
Choices: 1 ; 3 ; 24
Why: Everything after the last copy is missing, and from 2 a.m. to 3 p.m. is 13 hours.

Type: short
Q: How do you know a backup actually works?
A: Restore it to a test database and check it
Also: restore it ; test a restore
Choices: Check that the file exists ; Read its file name ; Wait for an emergency
Why: A file can be empty or damaged and still look fine.

Type: explain
Q: Your host says it backs up your database. What would you still want to find out and do?
Model: How often copies are made, how long they are kept and how a restore works, then try one. Keeping a separate copy elsewhere also protects against losing the account itself.
Why: A backup matters only if it can be restored in time.
