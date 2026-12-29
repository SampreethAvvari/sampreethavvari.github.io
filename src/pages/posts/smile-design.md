---
title: "Replacing a vendor's iPhone only smile app with our own"
date: "2026-11-16"
layout: ../../layouts/PostLayout.astro
description: "Our smile design app belonged to a vendor and ran only on iPhone. An engineer I manage and I rebuilt it on our own Google Cloud, Android first. It is in Play testing now."
img_path: "/smile-design.png"
architecture: "smile-design"
img_alt: "A glass phone showing a row of new glass teeth over a smile, with one cyan scan line passing across them"
tag: "Architecture"
tone: "emerald"
stats:
  - value: "4.1 hours"
    label: "from my sign in plan at 11:27 PM to the API, web app and engine live at 3:33 AM"
    tone: "emerald"
  - value: "7 days"
    label: "from the first commit on Nov 9 to the first deploy on Cloud Run on Nov 16"
    tone: "blue"
  - value: "1 day"
    label: "from the lab's three asks on Dec 22 to 0.8.3 live at 10:52 AM the next morning"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Our smile design app belonged to a vendor, ran only on iPhone, and needed an online subscription before it opened."
  - label: "What I built"
    value: "With an engineer I manage: one React Native phone app, a lab web app, an API and a photo engine, all ours."
  - label: "Who uses it"
    value: "Hybridge's own doctors, staff and lab team test it; outside doctors come later."
  - label: "Runs on"
    value: "Cloud Run, Cloud SQL Postgres, a private photo bucket and Identity Platform, in one Google Cloud project."
  - label: "Built"
    value: "7 days from the first commit on November 9 to the first deploy on November 16, 2026; 0.8.4 live December 28."
  - label: "Status"
    value: "0.8.4 live on the web, the Android build in Play internal testing, iOS not started."
---

## The problem

Hybridge gives doctors a smile design app. The doctor photographs a patient's smile, and moments later new teeth sit on the photo, ready to show the patient and send to our lab. An outside company built and hosted it, and it ran on iPhone only. A doctor had to subscribe on a website before it would open, which one App Store reviewer called a hassle.

The ask: own all of it. Code, hosting, accounts, data and store listings, on our own Google Cloud. Keep everything the old app does, and add Android, iPad, a web app for the lab, and sign up inside the app.

## What I built

A new engineer on my team builds most of it. I manage them, set the direction and build parts myself.

The rule I wrote on the first evening: solid backend, plug and play frontends. Every rule, permission check and calculation lives in one API. The apps only show what it returns, through a client generated from one OpenAPI file, so either can be rebuilt without touching the backend.

Today that is one React Native app for Android, with iPhone to follow from the same code; a Next.js web app where the lab reads sent cases and admins manage access; a Fastify API; and a Python engine that finds the face with MediaPipe and colours a set of real teeth to fit it. All on Cloud Run, with Postgres on Cloud SQL and sign in on Identity Platform. [Open the drawing](/architecture/smile-design) to see each part and who built it.

## The sprint

- **Nov 9, 6:58 PM:** I started the repo. The backend rule went in at 7:27 PM.
- **Nov 10:** I approved React Native. By 7:11 PM the engineer had the first smile design flow running on a laptop.
- **Nov 15:** the engineer's Google Cloud access was still being sorted out, and sign in was next in line, so I took it. The plan went in at 11:27 PM, the last fix at <span class="egg" tabindex="0" data-egg="That fix: gcloud read the migration job's arguments as one of its own flags. One equals sign settled the argument.">3:28 AM</span>, and the API, web app and engine were live on Cloud Run at 3:33 AM. A week after the first commit.
- **Dec 6:** the engineer shipped 0.6.0, the real teeth.
- **Dec 17:** I gave the phone app a makeover: far fewer words, every tool one tap away, three tooth shapes. First commit 11:05 AM, 0.8.0 live at 5:20 PM.
- **Dec 22:** a lab team member sent three asks on 0.8.2: drop the shade names, make Tilt and the midline work like the old app, and put the lab's slanted H on the icon. All three went live as 0.8.3 at 10:52 AM the next morning.
- **Dec 28:** the engineer shipped 0.8.4.

## The hard parts

**Sign in for people outside Hybridge.** Our internal tools let in Hybridge Google accounts only. Here anyone can make an account, then start a 30 day trial once, buy, or enter a promo code. Public sign up in Identity Platform is off, so the API makes every account and the phone and web follow one set of rules. The password is set from the emailed link, so nobody can claim an inbox they don't own. And no answer may hint whether an account exists, not even through how long it took:

```ts
// api/src/routes/auth.ts
const started = Date.now();
try {
  await work(roomInInbox);
} catch (error) { /* logged by its code only */ }
const wait = deps.config.ACCOUNT_REPLY_FLOOR_MS - (Date.now() - started);
if (wait > 0) await sleep(wait);
```

The floor is 1.5 seconds.

**One design math for every screen.** The API, the phone and the web draw the teeth from one shared TypeScript package, and the engine follows the same rules in Python. The geometry the API stores is the truth, which paid off in 0.8.3, when the lab asked for the midline to <span class="egg" tabindex="0" data-egg="The old rule averaged the glabella and the philtrum. Both sound like spells, and on one tester's photo they put the teeth about 1 mm right.">drop from between the pupils</span>, as the old app does. Designs moved about 1 mm, so a 0.8.2 app would draw teeth where the API no longer puts them. The engineer had already built the way out: the API names the oldest app version that may open, and anything older shows only Update Smile Design. I raised it to 0.8.3 once that build was on Play.

**Real teeth in a second.** At first Gemini painted the new smile into the mouth. In 0.6.0 the engineer replaced that for new designs: a realistic arch cut into 12 teeth, coloured by the engine from the patient's skin, lips and own teeth, that the phone moves as pictures. No model call, and the teeth follow the finger.

## What I said no to

**Two native apps.** The first plan was SwiftUI and Compose. With one engineer building the phones and the web, that doubles the phone work. I approved React Native in TypeScript, drawing each platform's own components, and ruled out web views, Flutter, Capacitor and Ionic.

**Expo's cloud and CI minutes.** No EAS Build, EAS Update or Expo push: Android builds on a laptop, iOS will build on my Mac. No GitHub Actions workflow, and never a macOS runner, whose minutes count ten times against the pool our whole org shares. Deploys run by hand from a clean, pushed main.

**Choosing how doctors pay.** That is not decided, so the app does not guess. The API decides access, and a store purchase or an outside sale plugs in later without touching a screen. When access ends, the app goes read only: old cases still open and new work stops.

## Where it landed

Version 0.8.4 has been live on the web since December 28, and the Android build is in Google Play's internal testing. iOS has not started. Hybridge's own doctors, staff and lab team test it, and outside doctors come later. I have no usage numbers yet.

The Google Cloud project cost $7.88 in November, measured from the billing export, billed from November 11 to 30.

Still open: iOS, Sign in with Apple, and how doctors pay.

What I would keep: write the one rule on the first evening and hold it. Because every rule lives in the API, the phone app's web build for testers went out as one more Cloud Run service with no secrets and no roles.
