---
title: "The QLaws platform: firm walls, real deletes, terms that change once"
date: "2026-12-22"
layout: ../../layouts/PostLayout.astro
description: "As co-CTO at QLaws I own the platform under the agents: one database with walls between firms, a term that changes once across every draft, and releases that wait for legal review."
img_path: "/qlaws-platform.png"
img_alt: "Glass vaults side by side on one shared glass floor, a single key light passing between them"
tag: "Backend"
tone: "blue"
stats:
  - value: "404"
    label: "for another firm's id, the same answer as an id that does not exist"
    tone: "blue"
  - value: "3 days"
    label: "from our CEO finding a deleted test matter in search on Dec 19 to the fix in release 1.5.8"
    tone: "emerald"
  - value: "0 rebuilds"
    label: "between staging and production: the promote ships the image staging ran, once the firm's lawyer approves it"
    tone: "amber"
facts:
  - label: "Role"
    value: "Co-CTO at QLaws since November 2026, leading security and AI and ML engineering."
  - label: "Problem"
    value: "Every firm's deals sit on one platform, so the walls between firms, every delete and the release gate have to hold."
  - label: "What I built"
    value: "Firm scoping and the security rules, a delete that reaches search, memory and files, one history per deal term, and the release flow."
  - label: "Who uses it"
    value: "The firm's lawyers and testers, on staging."
  - label: "Runs on"
    value: "One Cloud Run service and one Postgres database for every firm, in us-central1."
  - label: "Status"
    value: "On staging. Production follows the firm's legal review."
---

## The problem

QLaws holds law firms' deals: matters, email threads, term sheets, drafts. A lawyer puts a client's deal in only if three things hold. Another firm can never see it. A deleted matter is gone. And nothing reaches production until the firm's own lawyer has tried it.

A fourth came from the weekly demo on December 11. A teammate had changed a company name to its full legal form in one draft. The deal term still showed the short form, and its history showed only the email. Our lead lawyer wanted every change on the record and every use of a term to follow it. In their words, "trust but verify."

## What I built

I joined QLaws as co-CTO in November 2026 and own security and the platform the agents run on. It is one Cloud Run service and one Postgres database for every firm. The drafting agent has [its own post](/posts/qlaws-drafting-agent).

- **Walls between firms.** Every endpoint that touches firm data filters on the caller's firm, and another firm's id answers <span class="egg" tabindex="0" data-egg="A 403 would admit the matter exists. A 404 admits nothing.">404</span>. I wrote the security rules every change follows, a control map that names the proof behind each control, and the plan for walls below the code. A teammate built Postgres row level security from that plan on December 27.
- **A delete that means it.** A deleted matter's words leave search, firm memory, the knowledge learned from it and every stored file.
- **One history per deal term.** Every email statement and every decision in time order, each with who, when and why. Change a value once and every use follows.
- **Feature requests.** A tab on staging where testers report what they saw and follow it to done.
- **The release flow.** Every staging deploy carries a version, and production takes only a version the firm's lawyer approved.

## The sprint

The repo's first commit went in at 6:32 PM on November 11. On November 24 I shipped a security release overnight: no client words in logs at 12:19 AM, outside text marked as data before it reaches a prompt at 1:11 AM, and the security rules with the plan for walls between firms at 1:21 AM. Release 1.0.0 at 6:14 PM on November 25 brought version numbers, a release log and the approval gate.

On December 11, after the demo, I wrote the design for term history and reuse at 3:02 PM and built it by 10:42 PM. It reached main at 4:18 PM on December 14. The feature requests tab shipped in release 1.4.0 at 7:14 PM on December 11.

On December 19 our CEO deleted a test matter on staging and could still find its client's name in the search bar. On December 22 I wrote the test at 11:02 AM, the fixes after it, and release 1.5.8 was tagged at 1:01 PM.

## The hard parts

**Change it once without overwriting a lawyer.** A value typed over in a draft becomes the matter's decision, written through the fact graph's one door with who and why. Every place in that draft with the same term follows in the same revision. The matter's other drafts get the new value as a tracked change the lawyer can reject, so words someone typed in another draft are never replaced in silence. "Only this draft" pins a value to one draft. A use record lists which drafts carry each term, rebuilt from the document in the same transaction as every revision write, so it always matches what the lawyer reads.

**Proving a delete.** The test puts a word nobody else uses all through one matter: its client's name, a term sheet, an email with an attachment, a typed value, a draft with a comment, a Word file, an export and the firm memory. It deletes the matter through the API, then looks for the word in search, in firm memory, across the database's content tables and in every stored file, zips opened. What another matter gave the firm memory stays. The word starts with <span class="egg" tabindex="0" data-egg="Six random letters go on the end, so no other test, firm or contract can hold the word by accident.">Vexloom</span>.

**The approved build is the build that ships.** Each image carries the release log as it stood when it was built, so the build our lawyer approves still reads "not approved" on staging. The promote never trusts that copy. It reads the log on GitHub's main, refuses a version nobody approved or a working build with a commit in its version, refuses when staging splits traffic between revisions, and ships the exact image staging runs, with no rebuild.

## What I said no to

**A database per firm.** That means a database to pay for, migrate and back up for each firm, and every release shipped to each one. I chose one shared database with walls in the code and in Postgres. A firm whose contract demands its own database can still have one.

**Redrafting on every change.** Running the agent again for every draft when a term changes costs a model call per change and would rewrite words lawyers typed. The values only path writes tracked changes and calls no model.

**A separate service for feature requests.** A second thing to deploy and secure, for one app's test feedback. The tab lives inside the app and is switched off in production.

## Where it landed

All of it runs on staging, where the firm's lawyers and testers work. Production follows the firm's legal review. Row level security has been in the code since December 27. I have no usage numbers yet.

A teammate built extraction, the firm memory and the row level security layer. The rest of what is here is mine.

What I would keep: write the test that proves the promise before the fix.
