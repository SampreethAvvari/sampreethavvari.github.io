---
title: "Website lead forms built so no inquiry is ever lost"
date: "2026-10-14"
layout: ../../layouts/PostLayout.astro
description: "I built the lead forms for our practice websites around one rule: no inquiry is ever lost. Each one is saved in our own Google Cloud first, then put on the Monday board."
img_path: "/hybridge-forms.png"
architecture: "hybridge-forms"
img_alt: "Hybridge Forms: a glowing glass form with its fields and Send button, wired down to two storage cubes for the database and the fallback copy"
tag: "Architecture"
tone: "emerald"
stats:
  - value: "15 seconds"
    label: "about how long the browser retries with the same id if both stores fail, before it keeps the answers on the device"
    tone: "emerald"
  - value: "84 minutes"
    label: "from the written plan for file uploads to them live on December 8, a request from our digital experience director"
    tone: "blue"
  - value: "67 leads"
    label: "already on the Monday board got their missing tracking fields on Oct 26, the day the digital team saw the gap"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Lead forms on our four websites had to keep every inquiry, protect patient privacy, work on a phone and land on the Monday board."
  - label: "What I built"
    value: "A forms service in our own Google Cloud that saves each inquiry first, then puts it on Monday."
  - label: "Who uses it"
    value: "Patients on the Elmwood and Hybridge Implants sites; our digital experience director builds and publishes forms."
  - label: "Outcome"
    value: "Each inquiry is saved first, then lands on the Monday board, and no log line carries an answer."
  - label: "Runs on"
    value: "Cloud Run and Firestore, with Cloud Tasks waking a private worker and a bucket as fallback."
  - label: "Cost"
    value: "$8.39 in November 2026, measured; Cloud Run is $7.19 of it, since one public instance stays warm."
---

## The problem

Every patient inquiry on our four websites starts in a form. Each one is a lead, and every lead belongs on our Monday lead board.

Our VP of finance asked for forms in our own Google Cloud, with one rule: no submission is ever lost. Our digital experience director added the rest. Patient privacy, good on a phone, pushes to Monday, conditional questions, spam protection, and the power to edit and add forms without waiting on me.

## What I built

A forms service in our own Google Cloud project. A public app serves each form in an iframe on the practice websites and saves what patients send. A private worker puts each lead on Monday and emails the copies, with any files the person attached. Staff build forms and read inquiries in a dashboard behind Google sign in, and a job tests everything at <span class="egg" tabindex="0" data-egg="On the first 2 AM run, Cloudflare challenged 71 pages of our own website as a suspected bot. The checker now sends one exact user agent that Cloudflare lets through.">2 AM</span>.

The public app holds no dashboard code at all, so a bug there has no admin page to reach. [Open the drawing](/architecture/hybridge-forms) to see every part.

## The sprint

The first commit went in on September 30 at 11:58 AM: the design and the plan. That night I worked until 5:36 AM. On October 6 a change went in at 3:55 AM, and the first deploy ran that evening.

On October 14 Monday delivery, email copies and the Hybridge look all went live. That afternoon our digital experience director put our form on Elmwood's contact page. On October 15, in 79 minutes, a step by step quiz, Delete, an email back to the sender, and wildcard hosts for the Webflow designer went live.

On October 26 the digital team saw only UTM Source reaching Monday. The forms had saved all six tracking fields, but only one had a column mapped. The fix merged that afternoon as v2.6.1, and a script filled in the missing tracking fields on the 67 leads already on the board. Then a marketing colleague asked for a Skip button on the quiz. It went live on October 28 as v2.7.0. Since November 10 a merge to main deploys by itself.

In December the director's feature requests went out one by one:

- Dec 8: file uploads, from a written plan at 12:51 PM to live at 2:16 PM.
- Dec 9: a step event, so the website's analytics see how far people get in the quiz, never an answer. Live at 12:02 PM.
- Dec 23: a different thank you page depending on one answer. Live at 10:29 AM.

On December 28 I moved both apps to Next.js 16.4.5 for seven moderate advisories. It was live at 3:30 PM, three minutes after the merge.

## The hard parts

**Nothing lost, even with the database down.** The page makes a random id before it sends, and the server saves with a create only write, so a double click never makes two leads. If Firestore does not answer in time, the record goes to a private bucket, the patient still sees "sent", and the nightly job moves it in. If both fail, the browser retries for about 15 seconds with the same id, then keeps the answers on the device with a Try again button.

**Fast, and only once.** At first a lead waited for the minute sweep. Now the public app adds a Cloud Tasks wake right after the save, giving the queue 1.5 seconds before answering the patient anyway. The sweep stays as the backup. Overlapping sweeps claim each delivery in its own transaction, and before any retry the worker looks for a lead with the same email made since the first try, so a crash after Monday made the item never makes a second one.

**Where the answers can go.** I listed every place a patient's answers could reach, then closed the rest. The form is an iframe from our own address, so ad pixels on the websites cannot read it. reCAPTCHA gets only a token. Firestore rules deny every browser, and the address is kept only as a salted hash. Cloud Run's request logs for both apps are excluded, since they would hold query strings and addresses. And the logger is a filter:

```ts
// packages/core/src/log.ts
for (const key of Object.keys(fields)) {
  if (DROPPED_FIELD_NAMES.has(key.toLowerCase())) continue;
  const value = sanitizeValue(fields[key]);
  if (value === undefined) continue;
  record[key] = value;
}
```

It drops <span class="egg" tabindex="0" data-egg="answers, email, phone, name and ip, plus thirteen cousins from firstname to password. Selective hearing, on purpose.">18 field names</span> outright, and any value that is not plain text, a number or a boolean, so a nested object cannot smuggle an email through. Only the private worker holds the Monday token and the right to send mail.

## What I said no to

**Files anywhere but the email copy.** When uploads came, files went only on the form's email copies, which the office already reads. Never to Monday, never back to the sender, never a dashboard download. Each file is checked by its first bytes, 15 MB in all per send keeps an email copy under Gmail's limit, and the bucket deletes each one after 30 days.

**A theme per website.** Each form could have matched its host site's colours. Every form wears one Hybridge look instead, and I removed the theme editor. One look to test on every phone.

**A new setting for Skip.** The quiz request could have become another checkbox. Instead Skip shows on any step whose visible questions are all optional, so the director just turns Required off. A skipped step sends nothing: Monday leaves the column empty and the PDF leaves the row out.

## Where it landed

Elmwood's contact form has run on it since October 14. The Email Us and consultation forms on the Hybridge Implants site feed the same Monday board. The director builds and publishes forms, one site at a time. The 2 AM check finished on every night of December.

It cost $8.39 in November, measured from the billing export. Cloud Run is $7.19 of it, since one public instance stays warm.

Not measured: how many inquiries came through, or how much sooner a patient gets a call. Still open: whether new sign ins should wait for approval.

What I would keep: save first, deliver from the saved copy, and treat the logger as a filter.
