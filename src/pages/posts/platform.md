---
title: "50 live services run a three office dental practice and its lab"
date: "2026-10-29"
layout: ../../layouts/PostLayout.astro
description: "A dental implant practice with three offices and its own lab runs on 50 live services on Google Cloud. Here is the map, every service on it, and what November cost."
img_path: "/platform.png"
architecture: "platform"
img_alt: "Hybridge Platform: patient forms, three shared services and the apps around them, with Denticon, Monday and Google outside"
tag: "Architecture"
tone: "blue"
stats:
  - value: "50 services"
    label: "live on Google Cloud across 15 projects, checked on Dec 29, 2026"
    tone: "emerald"
  - value: "1 key holder"
    label: "for Denticon: every other app reads the mirror through the CDF registry"
    tone: "blue"
  - value: "$406"
    label: "Google Cloud in November 2026, the first month the billing export measured every Hybridge project"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Hybridge's day runs on systems that do not talk: Denticon, Monday, Zoom, a phone system and spreadsheets."
  - label: "What I built"
    value: "50 live services in 15 Google Cloud projects, around three shared services and one request relay."
  - label: "Who uses it"
    value: "Coordinators, doctors, office directors, leadership, marketing, the lab, and every patient who fills in a form."
  - label: "Runs on"
    value: "Cloud Run, BigQuery and Firestore on Google Cloud, listed with gcloud on December 29, 2026."
  - label: "Cost"
    value: "$406 in November 2026, with every Hybridge project measured."
  - label: "Built"
    value: "Live since April 21, 2026. I built it all except most of Smile Design, which the engineer I manage wrote."
---

## The problem

Hybridge is a dental implant practice with offices in Rochester, Buffalo and Syracuse, and its own lab. Its day runs on systems that do not talk to each other: Denticon for charts and bookings, Monday for leads and patient boards, Zoom for consults, a phone system that records calls, the lab's case and scan systems, and a lot of spreadsheets.

Every team brought me one problem. Our VP of finance wanted every website inquiry inside our own cloud, with none lost. Coordinators had four tabs and four ids for one patient. The operations lead planned doctors in an Excel workbook of twenty pasted weeks. Our marketing lead's simplest question lived in five logins.

Each problem is small. Solving each one where the data already lives is how a practice this size ends up with 50 services.

## What I built

50 live services in 15 Google Cloud projects, <span class="egg" tabindex="0" data-egg="Counted from read only gcloud listings that afternoon. The on call rotation for all of them fits on one line.">listed with gcloud on December 29</span>. I was the first engineer at the practice and now lead a small team. Three shared services carry the most weight: the Denticon sync keeps a copy of Denticon, the CDF registry serves it to other apps, and the PDF renderer turns surveys into reports. A fourth, the request relay, lets seven apps file feature requests into one list. [Open the drawing](/architecture/platform), or browse [every drawing](/architecture).

## Patient forms and surveys

Drawing: [Hybridge Forms](/architecture/hybridge-forms).

- **Public forms.** Shows the inquiry forms on four Hybridge websites and saves each send with its delivery jobs in one write.
- **Forms dashboard.** Staff build and publish forms, read inquiries and map fields to Monday columns, behind Google sign in.
- **Delivery worker.** Puts each inquiry on the Monday Leads board and emails the copies within seconds, with a sweep every minute behind it.
- **Nightly checks.** At 2 AM loads every form, sends a test and recovers any inquiry stuck in the backup bucket.
- **Patient surveys.** The intake survey before a consult and the experience survey after, on an office tablet or from a link.

## The shared core

Drawings: [Denticon sync](/architecture/denticon-sync), [CDF registry](/architecture/cdf-registry), [PDF renderer](/architecture/pdf-renderer), [CDF dashboard](/architecture/patient-dashboard).

- **Denticon sync.** Keeps our copy of Denticon current from webhooks, a worker every ten minutes and a 4 AM poll. It is the only service that talks to Denticon.
- **CDF dashboard and registry.** The staff screen with one row per patient, and the read only routes the estimator, the planner and the Cowork Dashboard call with their own secrets.
- **PDF renderer.** Turns a finished survey into a patient summary and a doctor report, mails them, and tells the CDF.

## Estimator and planner

Drawings: [Treatment estimator](/architecture/treatment-estimator), [Capacity planner](/architecture/capacity-planner).

- **Treatment estimator.** Coordinators build and present estimates and treatment sequences, and open on the day's consults from the registry.
- **Capacity planner.** Shows leadership who is where across the three offices. A scheduler job reads the book every minute, and a 7 AM email goes out on weekdays.

## Launchpad

Drawings: [Launchpad](/architecture/launchpad), [request relay](/architecture/feature-requests).

- **Launchpad.** One page that opens every Hybridge app, with a Work board for four leaders and every app's feature requests.
- **Request relay.** Launchpad's image deployed a second time without IAP. Seven apps call it from their servers with their own Google ID tokens.

## Marketing data

Drawings: [Marketing warehouse](/architecture/marketing-warehouse), [Data connector](/architecture/data-connector).

- **Nine source pulls.** At 6 AM one Cloud Run job per source copies recent days from CallRail, Meta ads, Meta organic, Microsoft Ads, TapClicks, Monday, GA4, Search Console and Business Profile into BigQuery.
- **Google Ads transfer and Monday backup.** A managed transfer copies the Google Ads tables daily, and on Wednesdays a job loads the board exports staff drop in Drive to check the API copy.
- **Morning jobs.** At 6:20 a rebuild of each person's data views, at 6:30 the Marketing Data email, at 6:45 a check that every source landed.
- **Question quiz.** Mondays at 8 AM asks a model questions with known answers.
- **Data connector and status page.** Approved staff ask Claude about marketing data with their own Google sign in, and one page shows whether each feed ran.

## Coaching

Drawings: [Doc Coach](/architecture/doc-coach), [NPC Coach](/architecture/npc-coach).

- **Doc Coach.** When a Zoom consult's transcript is ready, Gemini scores the doctor against a written rubric, and the report goes to the doctor and the coordinator.
- **NPC call poller.** Every five minutes in the work day picks up new phone recordings, keeps new patient calls and grades them against the playbook.
- **NPC daily summary.** At 5 PM on weekdays emails each coordinator's average and what to work on.
- **NPC Coach dashboard.** Managers and coordinators browse graded calls, transcripts and recordings.

## The lab

Drawings: [CBCT validator](/architecture/cbct-scan-validator), [Doctor Portal](/architecture/doctor-portal).

- **CBCT validator.** When a scan zip lands in storage, a model checks its quality, and a PDF verdict is written and emailed.
- **SFTP drop box.** A small always on VM that trades files with the lab's scan system.
- **Training data job.** At 6 AM turns labeled scans in Drive into training data for the model.
- **CBCT review app.** The testing team uploads a study, records the true verdict, and sees each model's hits and misses.
- **Doctor Portal.** Where outside doctors send an Rx and follow their cases, on sample practices and connected to the lab system's test environment.

## Lab payment reminders

Drawing: [Lab payment reminders](/architecture/lab-reminders).

- **Daily run.** At 6:30 AM reads the lab system's unpaid invoice exports and plans each doctor's reminder for day 45, 60 or 75. Automatic sending is switched off until a sender is chosen.
- **Reminders dashboard.** The controller sends each reminder as a Gmail draft and sees one tick for sent, two for opened.
- **Open pixel.** A tiny image per reminder that marks it opened.

## Smile Design

Drawing: [Smile Design](/architecture/smile-design). The engineer I manage built most of it.

- **Smile API.** Every rule, sign in step and design version, with Postgres behind it.
- **Smile engine.** Finds the face in a photo and colours real teeth to fit it.
- **Lab web app.** The lab's inbox for sent cases, and the admin pages.
- **Phone app on the web.** The Android app's web build, for testers in a browser, in internal testing.

## Money and operations

Drawings: [Cowork Dashboard](/architecture/cowork-dashboard), [Daily Sales Report](/architecture/daily-sales-report).

- **Cowork ingest.** Turns the weekly Monday exports in Drive and a daily read of the three patient boards into one snapshot.
- **Cowork Dashboard.** Leads, cases, cash flow and pace, computed in the browser from that snapshot.
- **DSR pipeline.** Weekday mornings turns the lab's sales and new starts reports into the Daily Sales Report, with a forecast and checks.
- **DSR dashboard.** The report as sent, past runs and the monthly inputs.
- **Reconciliation.** Staff upload a day's schedule, ledger and notes exports and get back only the patients whose billing and notes disagree.

## The hard parts

**One holder of each key.** Denticon credentials live on the sync service and nowhere else. Each app that reads the registry holds its own bearer, so revoking one never blinds another.

**Machines sign their calls.** Every scheduler job, queue task and app to app call carries a token. The relay checks each app's Google ID token and lets an app file only about itself.

**Zero instances, except where speed matters.** The estimator, the planner, Launchpad and the forms worker scale to zero. The Denticon webhook receiver keeps one instance warm because Denticon wants a reply in ten seconds, and the public forms keep one as well.

**A sweep behind every queue.** Forms deliveries retry at one minute, ten minutes and an hour. The renderer's queue has an hourly sweep behind it. Our copy of Denticon has a worker every ten minutes and a 4 AM poll behind its webhooks.

## What I said no to

**Writing to Denticon.** Every app reads; staff make every real change in Denticon themselves.

**Replacing the tools staff already use.** Denticon stays the record and Monday stays the board, and the services read from them.

**A second build for a second service.** The CDF dashboard and the Denticon sync share one image, and so do Launchpad and its relay.

## Where it landed

Coordinators, doctors, office directors, leadership, marketing and the lab use these services, and so does every patient who fills in a form or a survey.

November 2026 is the first month the billing export measured every Hybridge project, and the platform cost $405.63 on Google Cloud. The biggest were the CDF's project, shared by the dashboard, the sync, the renderer and the surveys, at $128.90, and the project NPC Coach shares with other Gemini, video and image work, at $113.26. [What it costs](/posts/what-it-costs) has the full table. I have not counted requests from the logs.

I switched the two website previews off on November 24, my call to pause them, so they are out of the count.

What I would keep: one holder for each key, and a sweep behind every queue.
