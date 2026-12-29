---
title: "Lab payment reminders, built and deployed the day the files came in"
date: "2026-12-17"
layout: ../../layouts/PostLayout.astro
description: "Our lab wanted doctors with unpaid invoices reminded on day 45, 60 and 75, the controller copied and opens shown as ticks. It was on Cloud Run 5.5 hours after the first commit."
img_path: "/lab-reminders.png"
architecture: "lab-reminders"
img_alt: "A glass envelope marked with two small check marks, resting on a thin stack of glass invoices"
tag: "Architecture"
tone: "amber"
stats:
  - value: "5.5 hours"
    label: "from the first commit at 10:26 AM to the first deploy on Cloud Run, December 17"
    tone: "emerald"
  - value: "Day 45, 60, 75"
    label: "the three reminders, each claimed under its own id before it sends, so none can go twice"
    tone: "blue"
  - value: "6:30 AM"
    label: "the daily run, which has woken on schedule every morning from December 18 to 29"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Finance wanted outside doctors with unpaid lab invoices reminded on a schedule, and a way to see who had been asked."
  - label: "What I built"
    value: "A daily run that reads the lab system's exports and plans three reminders per doctor, and a dashboard with ticks for sent and opened."
  - label: "Who uses it"
    value: "The controller, signed in through Google IAP, where access is granted one named person at a time."
  - label: "Runs on"
    value: "Three Cloud Run services from one image, Firestore, and Cloud Scheduler at 6:30 AM New York."
  - label: "Built"
    value: "5.5 hours from the first commit on December 17, 2026 to the first deploy on Cloud Run."
  - label: "Status"
    value: "Live, sending switched off until a sender is chosen."
---

## The problem

Our dental lab makes the teeth for implant cases, and outside doctors send it work. It bills them through MagicTouch, the lab's case and billing system. When an invoice sits unpaid, somebody has to notice and somebody has to ask.

Our VP of finance asked for that to happen on its own. A reminder on day 45, a follow up, and a third on day 75, with the controller copied on each. One tick when an email is sent and two when it is opened, like a message thread. A dashboard with each doctor, amount owed and days unpaid, and a way to send any of the three by hand.

Our controller filled in the rest: hold groups for the top accounts, dollar thresholds next to days, and templates they could edit. On December 17 the controller sent sample exports from MagicTouch.

## What I built

Every morning at 6:30 a private job takes the two exports, unpaid invoices and billing contacts, and works out where each doctor stands. The clock is the oldest unpaid invoice. Email 1 is due on day 45, email 2 on day 60, email 3 on day 75. A doctor who drops off the report has paid, and their sequence closes.

Test accounts never get anything. The practice's own offices and a held group of top accounts get no automatic email, though staff can still send one by hand.

The dashboard sits behind Google IAP. Each doctor is a card with three ticks: one tick sent, two opened, amber for due today, red for failed. Draft in Gmail puts the next reminder in the controller's own drafts to read and send, and the tick appears once Gmail shows it sent. Automatic sending is built and switched off until a sender address is chosen. [Open the drawing](/architecture/lab-reminders).

## The sprint

December 17, New York time:

- 10:26 AM: first commit, the ask written down.
- 11:12 AM: the request named both day 60 and day 68 for the second email. I took 68 as a slip and wrote down 60.
- 12:56 PM: the layouts of the controller's sample exports written down.
- 1:42 PM: the controller's rules for who never gets an email went into the repo. The 2:48 PM build loads them as tags on each doctor.
- 2:52 PM: IAP tokens verified on every request, writes from other sites refused.
- 3:56 PM: first deploy on Cloud Run, 5.5 hours after the first commit.
- 4:03 PM: the first daily run in production planned the day and sent nothing.
- 4:44 PM: a second build out, with Draft in Gmail, the mailbox reader, a table view and a tour.

On December 21 at 12:34 PM I narrowed the mailbox reader to ask Gmail only for mail from the lab system's address, since the mailbox may be a person's own. By 12:38 PM all three services ran it. I deploy by hand from a clean main, so no CI minutes are spent.

## The hard parts

**A doctor who disappears has paid. Or the file was cut short.** The report is the only record of who owes. When a doctor drops off it, their sequence closes. But a report that arrives half empty looks exactly like a wave of payments, and the next full one would restart everyone at email 1. So the planner counts before it closes anything:

```ts
// src/core/plan.ts
const closing = [...openBy.values()].filter((s) => !onReport.has(s.customerId));
// A cut short report would look like a wave of payments and restart everyone at email 1 later.
if (closing.length > 5 && closing.length > openBy.size / 2) {
```

Nobody is marked paid, and the run says to check the report. If today's report never arrives, the run stops before planning.

**Trusting a From line.** The run imports whatever files the lab system emails, and anyone can type a From line. The reader asks Gmail only for mail from the addresses in Settings, and takes files only when Gmail's own top Authentication-Results header shows DMARC passing for that domain, or a DKIM signature by it. SPF alone does not count, because it checks the envelope sender. The header is parsed the way the standard reads it, <span class="egg" tabindex="0" data-egg="RFC 8601 lets a header carry nested comments in parentheses. The parser follows them and gives up past eight levels, which no honest mail server needs.">comments and all</span>, and anything malformed fails.

**Ticks that mean what they say.** The open pixel lives on its own public service that serves a <span class="egg" tabindex="0" data-egg="A 1 by 1 transparent GIF, 42 bytes. It answers every request with the image, even when it cannot save the open.">tiny image</span> and a health check, and answers 404 to everything else. The controller's copy is a separate email with no pixel, so the controller reading it never counts. And every reminder is recorded as sending before it goes, under an id built from the doctor's sequence and the step, with a write that fails if that id exists. A second run, a retry or a double click cannot send the same email twice.

## What I said no to

**Sending on day one.** Automatic sending starts off, and only the switch on the doctors page turns it on. With no sender address, production refuses every send and the screens say so.

**Two sources for one number.** The contacts export has its own past due columns, and they lag behind the invoice report. Amounts and days come from the invoice report only, keyed on the full customer ID, because account numbers repeat.

**Keeping more than the bill.** The invoice export names a patient on each line. The parser drops that column as it reads, and the tests run on made up data. Gmail tokens are sealed before they reach Firestore and never reach the browser.

## Where it landed

It has been live on Cloud Run since December 17, with access for the controller. The 6:30 AM run has woken on schedule every morning since December 18. Sending is switched off until a sender address is chosen, so no reminder has gone out on its own yet. I have no open, payment or usage numbers yet.

The project started on December 17, so there is no full month of cost to measure yet. All three services scale to zero between uses.

What I would keep: turn the controller's rules into data on day one, and make every email claim its id before it is sent.
