---
title: "What a three office dental practice's cloud cost in November: $406"
date: "2026-10-29"
layout: ../../layouts/PostLayout.astro
description: "November 2026 is the first month the billing export measured every Hybridge project: $405.63 on Google Cloud for a dental practice and its lab. AI models are the biggest line. Here is the table."
img_path: "/what-it-costs.png"
img_alt: "Glass coin stacks of different heights, each topped by a small server block, joined by one line of light like a cost chart"
tag: "Architecture"
tone: "amber"
stats:
  - value: "$405.63"
    label: "on Google Cloud in November 2026 for every Hybridge project that bills, net of credits"
    tone: "emerald"
  - value: "$143.19"
    label: "for Vertex AI across every project, Gemini and Google's other models, the biggest line of the month"
    tone: "blue"
  - value: "$0.94"
    label: "for all of the capacity planner's Cloud Run time in November, which serves the app and runs the minute sync"
    tone: "amber"
facts:
  - label: "Measured total"
    value: "$405.63 for every Hybridge project that bills, November 1 to 30, 2026, net of credits"
  - label: "Biggest line"
    value: "Vertex AI, $143.19 across every project, for Gemini and Google's other models"
  - label: "Biggest project"
    value: "$128.90 for the project the CDF dashboard, Denticon sync, PDF renderer and patient surveys share"
  - label: "Always on"
    value: "Two Postgres databases, $26.95 and $26.94, almost all of the estimator's and the planner's bills"
  - label: "Scale to zero"
    value: "The estimator's Cloud Run cost $0.10 in November because it scales to zero between consults"
  - label: "First full month"
    value: "November is the first month the billing export measured every Hybridge project"
---

## How much does a dental practice's Google Cloud cost a month?

In November 2026 every Hybridge project on Google Cloud came to $405.63, net of credits. It is the first month the billing export measured every Hybridge project that bills. Vertex AI, which bills Gemini and Google's other models, was the biggest line at $143.19, then Cloud Run at $112.36.

Hybridge is a dental implant practice with offices in Rochester, Buffalo and Syracuse and its own lab. I was its first engineer and now lead a small team. Today 50 live services run for it across 15 Google Cloud projects, mapped in [the platform post](/posts/platform). The engineer I manage built most of Smile Design's four.

## What did each project cost in November?

Net of credits, in US dollars, November 1 to 30, from the billing export:

| Project | What runs there | November | Biggest line |
|---|---|---|---|
| [CDF Patient Hub](/architecture/patient-dashboard) | CDF dashboard, Denticon sync, PDF renderer, surveys | $128.90 | Cloud Run, $59.63 |
| [NPC Coach](/architecture/npc-coach) plus other Gemini, video and image work | Call grading and other model work | $113.26 | Vertex AI, $110.91 |
| [Doc Coach](/architecture/doc-coach) | Consult grader and report cards | $45.55 | Cloud Run, $32.38 |
| [Capacity planner](/architecture/capacity-planner) | Planner, minute sync and its Postgres | $28.74 | Cloud SQL, $26.94 |
| [Treatment estimator](/architecture/treatment-estimator) | Estimator and its Postgres | $27.63 | Cloud SQL, $26.95 |
| [Marketing data](/architecture/marketing-warehouse) | Source pulls, warehouse, Data connector | $23.86 | BigQuery, $11.49 |
| [CBCT scan validator](/architecture/cbct-scan-validator) | Scan checker, review app, training data job, SFTP VM | $17.33 | The SFTP VM, $12.08 |
| [Hybridge Forms](/architecture/hybridge-forms) | Forms, dashboard, delivery, nightly checks | $8.39 | Cloud Run, $7.19 |
| [Smile Design](/architecture/smile-design) | API, engine, lab and phone web apps | $7.88 | Cloud SQL, $4.66 |
| [Daily Sales Report](/architecture/daily-sales-report) | Pipeline and dashboard | $1.15 | Cloud Run, $0.56 |
| [Doctor Portal](/architecture/doctor-portal) | Portal and a parked intake app | $0.77 | Secret Manager, $0.28 |
| [Launchpad](/architecture/launchpad) | Board, request relay, the retired June board | $0.68 | Secret Manager, $0.25 |
| [Websites](/architecture/hybridge-website) | Two previews | $0.65 | Gemini images, $0.54 |
| [Cowork Dashboard](/architecture/cowork-dashboard) | Ingest and dashboard | $0.62 | Cloud Run, $0.25 |
| [Reconciliation](/architecture/reconciliation) | Billing and notes check | $0.22 | Image storage, $0.22 |
| **Every Hybridge project** | | **$405.63** | |

Three more projects billed nothing. Smile Design started billing on November 11, and I switched the website previews off on November 24.

## Where does the money go?

Added up by service across every project: Vertex AI $143.19, Cloud Run $112.36, Cloud SQL $58.55, Firestore $50.66, the SFTP VM $12.08 and BigQuery $11.49. Everything else, from image storage to secrets and schedulers, came to $17.30.

Most of the Vertex AI line, $110.91, sits in the project NPC Coach shares with other Gemini, video and image work, so the coach's own share is not measured. Doc Coach's Gemini came to $12.44 and the CDF project's to $15.48.

## Why is the database still a big line?

A Cloud SQL instance bills every hour it exists. The apps beside it bill only while they answer a request.

The estimator's Cloud SQL came to $26.95 of its $27.63, and the planner's to $26.94 of $28.74. For that the planner gets managed Postgres with daily backups and point in time recovery.

The apps themselves cost cents. The estimator's Cloud Run was $0.10 for the month, because it scales to zero between consults.

## What does a sync every minute cost?

All of the planner's Cloud Run time in November came to <span class="egg" tabindex="0" data-egg="November holds 43,200 minutes. Even if the sync had used every cent of it, each run cost well under a hundredth of a cent.">$0.94</span>. That covers the sync Cloud Scheduler fires every minute and every page people opened.

It stays small because most minutes move only the rows that changed. [Open the planner's drawing](/architecture/capacity-planner) and press Replay to watch the minute sync run.

## When is one warm instance worth paying for?

When a person outside the company should never wait. Hybridge Forms keeps one public instance warm, so the first patient of the morning never waits on a cold start. All of the project's Cloud Run, that instance and every request, came to $7.19 of its $8.39.

Doc Coach keeps one instance warm only from 7 AM to 7 PM, with CPU always on because the work runs after it answers Zoom. Its Cloud Run came to $32.38. The [Denticon sync](/architecture/denticon-sync) keeps one warm all day, because Denticon wants a webhook answered within ten seconds. Its project's Cloud Run, shared with the CDF dashboard, the renderer and the surveys, came to $59.63.

## What does an AI app cost to run?

Doc Coach is the clearest case, because its project holds nothing else. Gemini scoring every consult, writing the chart notes and the weekly report cards came to $12.44 of its $45.55 in November.

In the [CBCT scan validator](/architecture/cbct-scan-validator), scoring a scan runs on CPU on Cloud Run and scales to zero. On October 28 the job that turns labeled scans into training data moved from every five minutes to once a day at 6 AM. From October 1 to 28 that job had cost $45.54. In November all of the project's Cloud Run, the validator, the review app and that job together, came to $0.26.

What is left is the always on SFTP VM that trades files with the lab's scan system, $12.08 of the project's $17.33.

## What costs more than the compute?

In four projects, Secret Manager cost more than Cloud Run. The estimator's secrets came to $0.40 against $0.10 of Cloud Run. Launchpad's came to $0.25 against $0.11, the Doctor Portal's to $0.28 against $0.18, and Smile Design's to $0.21 against $0.08.

At this size, an app that scales to zero costs less than the secrets it reads.

## How were these numbers measured?

From Google Cloud's billing exports in BigQuery, with read only SELECT queries. November 1 to 30, 2026, by Pacific usage day, which is the billing console's day. Net is cost plus credits, in US dollars. Usage rows only: tax posts separately and is left out.

Every Hybridge project that bills is in an export with a full November. Two projects have no billing linked, so they cost nothing. The lab payment reminders project was created in December, so it has no November. Projects outside Hybridge are left out.

The export carries no service name for Cloud Run, so where a project runs several services the figure covers all of them. Firestore shows up in the export under App Engine. Until October 28 the export covered only six projects, so earlier months are partial and I do not compare them with this one.

What I would keep: scale to zero on everything that can sleep, and keep something on all the time only where a database or a waiting person needs it.
