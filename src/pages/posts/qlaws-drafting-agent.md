---
title: "A legal drafting agent whose models never touch a deal value"
date: "2026-12-10"
layout: ../../layouts/PostLayout.astro
description: "Law firms need a first draft they can trust. I designed and built QLaws's drafting agent and the bridge that feeds it: LangGraph, every value filled by code, every draft checked, on staging."
img_path: "/qlaws-drafting-agent.png"
architecture: "qlaws-drafting-agent"
img_alt: "A glass contract page with its blanks lit, each one filled by a small glass tile rising from below"
tag: "Architecture"
tone: "violet"
stats:
  - value: "25 hours"
    label: "from the bridge agent's design on Dec 9 to release 1.3.0 on Dec 10"
    tone: "emerald"
  - value: "6.2 hours"
    label: "from the drafting agent's first commit to the reviewed package on Dec 5"
    tone: "blue"
  - value: "15 of 15"
    label: "blanks right on the team's seed round SAFE case, with nothing invented and no withdrawn value used"
    tone: "violet"
facts:
  - label: "Problem"
    value: "A first draft has to use the terms the parties ended on, leave a signed form's words alone, and say what it could not fill."
  - label: "What I built"
    value: "A LangGraph drafting agent, the bridge agent that decides what reaches it, and a test library of invented deals."
  - label: "Who uses it"
    value: "The firm's lawyers and testers, on staging."
  - label: "Runs on"
    value: "Cloud Run and Postgres in us-central1, with Gemini on Vertex AI through one egress gate."
  - label: "Built"
    value: "Designed December 4, 2026. The agent shipped in release 1.2.0 on December 7 and the bridge in 1.3.0 on December 10."
  - label: "Status"
    value: "On staging. Production follows the firm's legal review."
---

## The problem

QLaws makes drafting software for law firms. A lawyer has a matter: an email thread where the deal moved around, and a form to fill. The first draft has to use the terms the parties ended on. The bigger check an investor offered and took back ten minutes later stays out. It cannot change a word of a form signed as written. And it has to say which blanks it could not fill, and who should answer them.

On December 2 the team split the work three ways. A teammate would build extraction, which reads the emails into a fact graph, and the firm's memory. I would build the drafting agent, and a bridge between the two the week after. The acceptance case was one seed round SAFE.

## What I built

The drafting agent takes one request (a template, the deal's terms with their history, the source emails, the firm's and the lawyer's style) and returns a draft, a verdict and what the lawyer still has to answer. It is a LangGraph graph: intake, plan, fill, write (one branch per open section), assemble, validate, a revise loop of at most three rounds, ask, finalize. Code fills every blank. Gemini writes only the sections a template leaves open, and judges them. [Open the drawing](/architecture/qlaws-drafting-agent).

The bridge decides what reaches the drafter. Every blank gets one decision with a sentence of reason: read it from the fact graph, take the lawyer's pinned value, compute it, leave it for signing, or ask. Every firm, template, matter and personal rule goes to one door of the drafting agent or is left out with a reason, so a font a lawyer chose shows up in the Word file. Questions from both agents come back as one list.

The test library is invented deals: an email thread, the terms read from it with their history, a form, and the draft a careful lawyer would want, written first. When the agent disagrees, the case fails until the agent is fixed or the expectation is shown wrong. Scoring follows the team's method: critical fields weigh three points, important two, minor one, and a value earns full credit only with a source and a quote.

## The sprint

I wrote the design on December 4. The first commit went in at 3:07 PM on December 5. That evening the seed round SAFE case passed offline with all 15 blanks right, and by 9:18 PM the package, its API, the scorer and a final review's fixes were in. Release 1.2.0 carried it on December 7. The library followed on December 8 and caught the agent reading a term's history in list order. It reads by time now.

The bridge design went in at 3:07 PM on December 9. The first bridge commit landed at <span class="egg" tabindex="0" data-egg="Precedence at that hour: coffee, a user level rule, beat everything the house had set.">4:33 AM</span> on December 10, the graph ran end to end by 5:36 AM, and release 1.3.0 merged at 4:24 PM. The first live runs that day showed the checker never answering, so 1.3.1 went out at 5:17 PM.

On December 15 our lead lawyer sent notes. Two said a board consent was borrowing its dates from the SAFE. Both fixes shipped in 1.5.2 at 7:18 PM that evening.

## The hard parts

**Models never touch a value.** A writer answers with a token for every value. Code rejects any number, date or name that no token or approved text carries, asks again at most twice, then falls back to the approved text or a visible slot. The reviser gets each value as a numbered marker that must come back exactly once:

```python
# backend/app/agents/drafting/nodes/revise.py
for marker in mapping:
    count = found.count(marker)
    if count == 0:
        problems.append(f"The marker {marker} was lost.")
    elif count > 1:
        problems.append(f"The marker {marker} was doubled.")
```

A block with a lost, doubled or made up marker keeps its old text. No draft is approved on model text the validator did not read, which is why the first live runs ended needs review: the validator spent its whole answer budget thinking. Lower thinking fixed it.

**A withdrawn offer stays out.** Every term arrives with its history, each entry marked proposed, agreed, withdrawn, superseded or historical. A value from that history that is not the value in use may not appear anywhere in the draft, unless it is another term's value in use or the form's own words. The check blocks the verdict, and the scorer uses the same rule.

**Asking a lawyer from a server that scales to zero.** LangGraph can pause for a person, but our service scales to zero, so the process that asked may be gone when the answer comes. So there is no checkpointer. Each node writes a snapshot to the run folder. An answer becomes the lawyer's own decision in the fact graph, and the graph runs again from intake, reusing every written section whose inputs did not change.

## What I said no to

**Google ADK.** Its strengths are tools, hosted sessions and a memory bank, which our security rules ban for client text, and it wants to own the model client. LangGraph runs plain functions, so every call goes through the app's one egress gate, which refuses any part a role has not declared. LangSmith tracing is <span class="egg" tabindex="0" data-egg="The test turns tracing on, plants a fake key, reloads the config and checks that the key is gone and tracing is off. It trusts nothing it has not broken first.">forced off</span> before LangGraph loads.

**Rebuilding the old pipeline in place.** Testers were using it. The agent imports nothing from it, and a test fails if that changes.

**A bridge that decides for the lawyer.** It may propose a mapping or a house default, and code checks both. Only a person's answer, under their name, becomes a decision. A rule that reads like an order to the model is left out, with the reason on the run page.

## Where it landed

It runs on staging, where the firm's lawyers and testers draft through it. Production follows the firm's legal review. Every library case passes, including one a teammate added for side letter points that must stay out of a SAFE. I have no usage numbers yet.

Extraction and the firm memory are a teammate's work. Mine are the drafting agent, the bridge that joins it to theirs, the library and the scorer.

What I would keep: write the draft a careful lawyer wants before you look at what the agent wrote.
