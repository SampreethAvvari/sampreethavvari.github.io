---
title: "What a forward deployed engineer actually does, at a dental practice"
date: "2026-10-29"
layout: ../../layouts/PostLayout.astro
description: "A forward deployed engineer works beside the people who have a problem and ships the fix into their systems. Here is that job at a three office dental practice, each example linked."
img_path: "/forward-deployed-engineer.png"
img_alt: "A glass workbench with a laptop, a clipboard and a coffee cup, three office buildings glowing through the window behind it"
tag: "Essay"
tone: "emerald"
stats:
  - value: "19 minutes"
    label: "from our finance lead's request in a dashboard's request tab to the change live on Oct 28"
    tone: "emerald"
  - value: "50 services"
    label: "live on Google Cloud for a three office dental practice and its lab, listed on Dec 29, 2026"
    tone: "blue"
  - value: "17 days"
    label: "from taking our operations lead's planning workbook apart on Sep 11 to the capacity planner in production"
    tone: "amber"
facts:
  - label: "Role"
    value: "A software engineer who works beside the people with the problem and ships into their systems"
  - label: "What it means in practice"
    value: "Learn the work from the people doing it, build on their data, ship within days"
  - label: "Versus a software engineer"
    value: "The same production code, plus finding the problem, writing the spec and owning what happens after launch"
  - label: "Fastest ask to live"
    value: "19 minutes, from a finance lead's request to the change in production"
  - label: "Proof"
    value: "50 live services for a dental practice, each system drawn at /architecture"
  - label: "What makes a good one"
    value: "Writes the old rules down, ships early, puts guards in code, says what is not measured"
---

## What does a forward deployed engineer do?

A forward deployed engineer works beside the people who have a problem, learns how their work actually runs, and ships software that fixes it inside the systems they already use. The job is measured by whether those people use what ships, and how soon it reaches them.

I do this job at Hybridge, a dental implant practice with offices in Rochester, Buffalo and Syracuse and its own lab, where I was the first engineer and now lead a small team. The work starts from a person. Our operations lead had a workbook. Our lab lead had a mockup. Our finance lead typed one line into a request tab. Each became a live system, and each example below links to its write up or its drawing.

## How is a forward deployed engineer different from a software engineer?

Both write production code and both own its quality. The difference is where the work starts and where it ends.

A software engineer on a product team usually starts from a ticket and a spec someone else wrote. A forward deployed engineer starts from a person and a messy process, and writes the spec themselves. On September 11 I took our operations lead's planning workbook apart cell by cell, wrote the spec, and sent eleven questions. Each question already had a default coded, so nothing waited on an answer. The [capacity planner](/posts/capacity-planner) was in production 17 days later.

The other end is after launch. The people who asked are the ones who find the edge cases. For [Reconciliation](/posts/reconciliation), reviewers sent back patients the tool got wrong, and I traced each one, fixed the reading, added a test and shipped. When a practice director wrote <span class="egg" tabindex="0" data-egg="It shipped at 3:34 PM that day. The Room Board that came later drags people between rooms with its own Undo.">"I need an undo button!"</span> in the planner, it shipped the same day.

## What does the work look like day to day?

Five asks from five teams, and the time each took to go live:

| Who had the problem | What they had | What shipped | Time to live |
|---|---|---|---|
| Operations lead | A workbook of twenty pasted weeks | [Capacity planner](/posts/capacity-planner), reading Denticon every minute | 17 days, first commit to production |
| Insurance team | Three exports read against each other by hand | [Reconciliation](/posts/reconciliation), which returns only the patients who disagree | 8.75 hours, first commit to first live revision |
| Marketing lead | A fresh login most days to ask Claude about marketing data | [Data connector](/posts/data-connector) with one Google sign in | 3 hours, first code to live |
| Lab lead | A July mockup of a doctor portal | [Doctor Portal](/posts/doctor-portal), live on sample data | 3.7 hours from the sync that made it top priority |
| Finance lead | One line in a request tab | Today included in Rest of month on the [Cowork Dashboard](/posts/cowork-dashboard) | 19 minutes |

The finance lead's request is the clearest picture of the loop. It arrived at 11:44 AM on October 28 through the request tab inside the Cowork Dashboard, which files into one list that seven apps share through [Launchpad](/posts/launchpad). The change was live at 12:03 PM.

The lab lead's portal shows the other half. At the 11:30 AM sync that same day it became the top priority, with a request for a live link starting at version 0.1. The first version was committed at 12:59 PM, built from the lab lead's own mockup, and a working revision was live at 3:12 PM. Its first release notes ended with the four things still pretend: sample data, files listed by name only, payments and emails off, and no doctor sign in.

Underneath all of it is the [platform](/posts/platform): 50 live services in 15 Google Cloud projects, listed on December 29. The engineer I manage built most of Smile Design's four.

## How do you ship fast in a practice that holds patient data?

Speed is only safe when the code refuses the dangerous things by itself.

**Read only toward the system of record.** Denticon holds the charts and the bookings, and one service holds its credentials. Other apps read a mirror through the [CDF registry](/architecture/cdf-registry), each with its own secret. The capacity planner's contract with Denticon has only read methods, and a type level test fails the build if anything shaped like a write appears.

**Patient details stay out of logs.** The planner's logger describes a failed query by its Postgres code, constraint and table only. A test drives a real duplicate insert with a patient style name to prove no log line carries it. The [forms](/architecture/hybridge-forms) logger drops 18 field names outright, from name and email to phone.

**Access the code enforces.** The [data connector](/architecture/data-connector) lets approved staff ask Claude about marketing data. A guard parses every query Claude writes, refuses anything but one SELECT, and points each table at that person's own set of views. Without the right box ticked, those columns are not in the person's views.

## How do you measure a forward deployed engineer's impact?

In hours a team spent before, and what it costs to run. Where something is not measured, I say so.

- **70 hours a week.** That is the insurance team's own count of the time spent reading three exports against each other by hand. The engine does that reading now and returns a short list. I have no after number yet. ([Reconciliation](/posts/reconciliation))
- **$406 of Google Cloud** in November 2026, the first month the billing export measured every Hybridge project. [What it costs](/posts/what-it-costs) has the table by project.

I have not measured hours saved on the planner either. Nobody timed the workbook, so there is no before number.

## What makes a good forward deployed engineer?

Five habits, each one from the work above:

1. **Write the old rules down before replacing them.** The planner reproduces all 360 day cells of the old workbook, checked on every test run.
2. **Ask with a default.** Questions go out with an answer already coded, so the build never waits on a reply.
3. **Ship something real early.** A live link on the day the work becomes the priority. The planner read live Denticon data the morning after its first release.
4. **Put the guards in code.** Read only by contract, names out of logs, access checked on every query.
5. **Say no with a reason.** The planner ranks cover suggestions on five plain rules our operations lead can read, with no generated advice. Reconciliation keeps a model out of the verdict until each practice confirms its terminology list.

## How to read a forward deployed engineer's portfolio

Look for systems in production with real users, the time from an ask to live, what each system does when it breaks, and what it costs a month.

Every system I run has a drawing at [/architecture](/architecture). Each one marks which parts I built, which Google manages and which belong to outside systems. Click a part to read what it does and how it fails. Below the drawing sit three lists, When it breaks, What I tuned and Guards, each item with the source file it came from, then the November cost from the billing export. Start with the [platform map](/architecture/platform), then open the [capacity planner](/architecture/capacity-planner).
