---
title: "A doctor portal built with the lab, connected to its case system"
date: "2026-10-28"
layout: ../../layouts/PostLayout.astro
description: "Doctors who scanned, then sent the Rx, got two cases. With the lab lead, I built a portal where the Rx joins the scan's case, now connected to the lab system's test environment."
img_path: "/doctor-portal.png"
architecture: "doctor-portal"
img_alt: "A glass prescription sheet sliding into the case folder a scanner already opened"
tag: "Architecture"
tone: "blue"
stats:
  - value: "3.7 hours"
    label: "from the sync that made it top priority to a working live link on Oct 28"
    tone: "emerald"
  - value: "101 minutes"
    label: "from the lab lead asking for an agreement box before Send to it being live on Nov 25"
    tone: "blue"
  - value: "6 days"
    label: "from the lab system's test environment opening on Dec 17 to the live portal talking to it"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Doctors who scanned, then sent the Rx, got two lab cases and were scared when one was cancelled."
  - label: "What I built"
    value: "A doctor portal, from the lab lead's own mockup, where the Rx joins the case the scanner opened."
  - label: "Who uses it"
    value: "The lab lead and the lab team test it on sample practices; outside doctors get in once the lab invites them."
  - label: "Runs on"
    value: "Cloud Run, Firestore and Cloud Storage, with its own sign in, talking to MagicTouch through its API."
  - label: "Built"
    value: "A live link 3.7 hours after the October 28, 2026 sync; on the lab system's test environment by December 23."
  - label: "Status"
    value: "Preview, connected to the lab system's test environment. The production side was installed December 28 and nothing is written there yet."
---

## The problem

Our dental lab makes the teeth for implant cases, and outside doctors send it work. A doctor scans the patient, and the scanner opens a case in MagicTouch, the lab's case system. Then the doctor writes the prescription in MagicTouch's own doctor portal, which cannot edit an existing case. So the Rx opens a second case.

The lab knew which one to keep. The doctor did not. In our lab lead's words, the doctors "see us cancel one and then they get freaked out." Doctors also reached the lab by email, text, phone and MagicTouch. The ask was one place for all of it.

## What I built

A doctor portal built from the lab lead's own July mockup. The core move: the doctor sends the scan from the scanner, then adds the Rx to that case here. Around it sit Submit Rx with the Full Arch and Onyx forms, Cases with approvals and messages, a chat with the lab, Accounting, Resources and Account. Colour on every page says whose move it is.

A sign in for outside doctors, files up to 500 MB, email alerts and a signed order form for surgical plans came later, each from an ask. Since December 23 a new Rx from a linked practice opens a case in the lab system's test environment. [Open the drawing](/architecture/doctor-portal) to see what is live and what is planned.

## The sprint

On October 28, at the 11:30 AM sync, the lab lead made the portal the top priority and asked for a live link. v0.1 landed at 12:59 PM. The first revision went live at 3:03 PM and failed its first visit. 0.2.1 was live and working at 3:12 PM, 3.7 hours after the sync started.

Some asks that followed:

- Sunday, November 8, 4:23 to 5:23 PM: the lab lead filed requests and sent the Onyx concept. v0.5 with the Onyx forms was live at 2:45 PM Monday. By 8:01 PM, v0.7 had a messenger style chat and design files up to 500 MB.
- November 11: the lab lead set two test phases, the lab team first, then a focus group of outside doctors. v0.9, live at 3:32 PM that day, gave outside doctors their own sign in and each one a sandbox practice.
- November 24, 2:28 PM: the customer service manager could not print an Rx's attachments. Real uploads, with Print and Print all, were live at 2:03 PM the next day. The same release carried the lab lead's agreement box, asked for at 12:22 PM.
- November 30, 10:58 PM: the lab lead wrote out how a surgical plan should be signed. It was live at <span class="egg" tabindex="0" data-egg="Signing makes the doctor sign in again when their last sign in is over 15 minutes old. Nobody checked how long I had been awake.">3:22 AM</span> on December 2.

December went to the lab system. A call with MagicTouch at noon on December 8, a client built behind a switch the next day, a test environment on December 17, the portal's first case in it on December 22, and the live portal talking to it at 9:37 AM on December 23. On December 28 MagicTouch installed the production side. That evening 0.16.5 started marking each case it opens as from the Doctor Portal, so the lab can tell them apart.

## The hard parts

**One case rests on two APIs.** MagicTouch has one API that sees every case and can add cases and notes but holds no files, and a second that holds files and status callbacks but sees only the cases it made. A new Rx goes through the first, with the Rx in the case notes. An Rx on a case the scanner opened needs that case found first, and whether the second API can reach it is still open with MagicTouch. Inside the portal it stays one case either way.

**My laptop lied to me.** On my laptop the portal keeps documents in memory. Deployed, they go to Firestore, which refuses an array directly inside an array, and an Rx keeps each answer as a question and answer pair. So the first revision died on its first visit. The fix wraps inner arrays on the way in and unwraps them on the way out:

```ts
// apps/portal/lib/store/firestoreCodec.ts
if (Array.isArray(value)) {
  const items = value.map((v) => toFirestore(v, true));
  return insideArray ? { [WRAP]: items } : items;
}
```

**A slow vendor costs a send three seconds at most.** Every push to MagicTouch is a job written to an outbox before it goes. A job not done by then tries again at one minute, ten minutes and an hour, then waits for the lab's Retry. On the test environment the portal links and sends only for MagicTouch's own test practice, checked when linking and again before each send.

## What I said no to

**Merging duplicates after the fact.** The repo started at 2:12 AM on September 29 as a list of duplicate cases to merge. The lab lead said no the next day, and was right: a merge on our side still leaves the doctor watching a case get cancelled. I parked it and kept its MagicTouch code.

**Pretending the link exists.** Every release note ends with what is still pretend. Until December 23 its first line was "Everything is sample data." A feed of upload emails from the old portal would have made it feel alive. It carries patient names, so it stayed out.

**The biggest model by default.** Gemini reads a doctor's Rx PDF into the cart and a surgical report into the order form. Both start on a Flash model to keep each read cheap, every answer is checked against the portal's own lists, and a bigger model is one setting away.

## Where it landed

It is a preview. The lab lead and the lab team test it on sample practices. Outside doctors come next, so I have no usage numbers yet. Its Google Cloud project, shared with the parked duplicate list, cost 77 cents in November.

It has talked to the test environment since December 23. The production side was installed on December 28, and nothing has been written to it. Next are files and status callbacks through the second API, finding the scanner's case for an Rx, then practices one at a time.

What I would keep: put the lab lead's own mockup on a live link the day it becomes the priority, ship each ask while it is fresh, and write down on every release what is still pretend.
