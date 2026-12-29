---
demo: /demos/cowork-dashboard
title: "Every number defined once, and cash flow read every morning"
date: "2026-05-12"
layout: ../../layouts/PostLayout.astro
description: "Our leadership numbers came from Monday boards joined by name. I fixed the join, defined every metric once, made cash flow daily, and added how far out each office books."
img_path: "/cowork-dashboard.png"
architecture: "cowork-dashboard"
img_alt: "Cowork Dashboard scorecards, trend chart, and funnel"
tag: "MLOps"
tone: "amber"
stats:
  - value: "23"
    label: "patients left with no lead after fixing the join, mostly retreatment cases"
    tone: "emerald"
  - value: "3 → 1"
    label: "copies of every metric: the card, the drilldown and the trend each had one, and now the card counts its drilldown rows"
    tone: "blue"
  - value: "19 minutes"
    label: "from the finance lead's request in the dashboard's Feature requests tab to it live"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Leadership numbers joined Monday boards by name, and in a June review Buffalo's consults and case acceptances read zero."
  - label: "What I built"
    value: "A dashboard that turns the Monday boards into one snapshot, with every metric defined once."
  - label: "Who uses it"
    value: "Nine Hybridge accounts, including our finance lead, who files requests in its Feature requests tab."
  - label: "Outcome"
    value: "Fixing the join left 23 patients with no lead, mostly retreatment cases filed without a Lead row."
  - label: "Runs on"
    value: "Cloud Run and Cloud Storage, with the three patient boards read from the Monday API at 6 AM."
  - label: "Built"
    value: "A finance request filed at 11:44 AM on October 28, 2026 was live 19 minutes later."
---

## The problem

The practice runs on Monday, a work board app: a Leads board, plus a patient board each for Rochester, Buffalo and Syracuse. Leadership reviews come from those boards. The first dashboard joined patients to leads by name. In a review on June 3, Buffalo's consults and case acceptances read zero. Our chief sales officer asked: "What does that mean? The join was failing."

I measured it. Every funnel was off by a different amount.

Later our finance lead asked for the cash booked to start this month, every day, and our chief sales officer asked how far out each office books.

## What I built

A dashboard that turns the Monday boards into one snapshot. Each week the four board exports go into a Drive folder. A private service checks it every five minutes and rebuilds when all four files have changed.

<span class="egg" tabindex="0" data-egg="Monday the work board app. It gets read on Sundays too.">Every morning at six</span>, the same check reads the three patient boards from the Monday API for the Cash Flow tab, and copies each office's booking figures from our patient dashboard. Anyone can also press Refresh now.

The browser pins the snapshot and computes all nine tabs with the same code the ingest runs. The business rules our operations lead signed off were ported line for line. [Open the drawing](/architecture/cowork-dashboard).

## The sprint

The first version was Apps Script, built in the spring. There, joining on the patient boards' own connect column to Leads took linkage to 98.9 percent in Rochester and 99.9 in Buffalo. The 23 patients left over were mostly retreatment cases filed without a Lead row.

The move to Cloud Run landed at 4:59 PM on September 2.

- Sep 15: the Cash Flow tab.
- Oct 8: the daily Monday read at 2:45 PM, and the pace against a usual month at 5:01 PM.
- Oct 23: a Feature requests tab wired to Launchpad.
- Oct 30: each office's scorecard against its weekly goal.
- Nov 24: one colour scale for every comparison: green at or over the benchmark, yellow from 85 percent, orange from 70, red below that.
- Nov 25: a Total row that adds the offices up, from a feature request.

On October 26 at 4:39 PM our finance lead filed a request in that tab: "please add a quick toggle after MTD with Rest of Month." It was live at 12:03 PM the next day. On October 28 at 11:44 AM came a second: "Rest of Month toggle should include current day." It was live at 12:03 PM, 19 minutes later.

On December 3 every Syracuse patient read Unknown for lead source, because that board names the column differently. The fix was live at 2:32 PM. On December 11 our chief sales officer asked how far out each office books intakes, consults and surgeries. The cards went live at 11:05 AM on December 14: one per office, with the median days from booking to visit.

Each merge to main runs the tests and deploys both services.

## The hard parts

**Three copies of every metric.** In May I wrote that every metric lived in one function, so two tabs could not disagree. Porting the code proved it wrong. The old build had one implementation for the card, one for the drilldown list behind it, and one for the trend overlay. Three copies of "what counts as a case acceptance" is how a card and its own drilldown showed different numbers. Now each metric is defined once and the card number is computed from the drilldown's rows:

```ts
// packages/core/src/metrics.ts, inside metricValue()
const def = DEFS[key];
if (!def) return 0;
const rows = metricRows(snap, f, key, opts);
return def.value ? def.value(rows) : rows.length;
```

A test checks this for every metric across date ranges and locations.

The linkage number had the same flaw. The connect column holds only the surname, and the old join took the <span class="egg" tabindex="0" data-egg="One surname on the Leads board belongs to 75 different leads. The old join picked the first of them every time.">first match</span>, so 31.2 percent of patients resolved to an arbitrary lead. Breaking ties on first name cut that to 5.8 percent.

**A past nobody saved.** The pace line compares the cash on the books by today's business day with the 12 month average at the same day. Monday keeps only the board as it is now, so the code rebuilds each past day backwards from the board and its activity log. Before it shipped, the rebuild matched 45 of 45 stored snapshot checks exactly: 5 export dates, 3 practices, 3 months each. Our finance lead chose what "on the books" means: the month as it stood at the end of that day, including cases that later fell through.

**A test that could not see.** Before switching over, I ran the old Apps Script code against the same exports and diffed every metric. It matched and was still off by a day. The Excel reader returns a date cell as midnight UTC, which New York reads as the day before: 948 case acceptance dates on the Rochester board. Both sides used my reader, so parity could not see it. A golden test with figures from the production dashboard caught it.

## What I said no to

**Making every tab live.** Only cash flow reads Monday daily. Every column it needs is native to the patient boards. The other tabs mix in the Leads board, so they stay on the weekly exports.

**Counting stale start dates as cash.** On the September 14 exports, almost all of the Rochester board's accepted cases with no start date were accepted in 2024 or 2025 and are finished treatments. Only the last 90 days of acceptances count as pipeline.

**A next open slot.** It was the obvious answer to how far out we book. Denticon's open slot lookup returns nothing, because no appointment type is set up for online booking. So the figure is measured from what each office actually booked in the last four weeks.

## Where it landed

Nine Hybridge accounts can open it. Our finance lead files requests in its Feature requests tab, and both October requests went live within a day. I have not measured how often each person opens it. It cost $0.62 to run in November.

What I would keep: make the card count the rows behind it, and back a claim like "two tabs cannot disagree" with a test.
