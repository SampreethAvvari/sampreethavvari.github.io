---
title: "One skills repo puts our standards in every Hybridge Claude"
date: "2026-11-11"
layout: ../../layouts/PostLayout.astro
description: "Our design and deploy rules lived in my own Claude and in zips. Now they sit in one repo of skills that reaches every Claude at Hybridge on each merge."
img_path: "/team-skills.png"
architecture: "team-skills"
img_alt: "A glass binder of rule cards sending one line of light into a row of glass app tiles"
tag: "Architecture"
tone: "violet"
stats:
  - value: "5 seconds"
    label: "from a merge on main to the new plugin on the Hybridge Claude workspace, on Nov 17"
    tone: "emerald"
  - value: "9 to 36"
    label: "Smile Design checkpoints marked Done, from the day the app checklist landed to Dec 23"
    tone: "blue"
  - value: "0 minutes"
    label: "of GitHub Actions per skill change: the repo runs no workflows"
    tone: "amber"
facts:
  - label: "Problem"
    value: "Our design and deploy rules lived in my own Claude and in zips that never updated."
  - label: "What I built"
    value: "One private repo with one plugin holding every shared Hybridge skill, synced to the Hybridge Claude workspace."
  - label: "Who uses it"
    value: "Everyone on the workspace gets it by default. The engineer I manage builds Smile Design with three of the skills loaded."
  - label: "Runs on"
    value: "GitHub and the Hybridge Claude workspace, in the desktop app, on the web and in Claude Code. No servers."
  - label: "Built"
    value: "From the first shared skill on November 6, 2026 to design taste on December 17."
  - label: "Cost"
    value: "No cloud project to bill, and no workflows, so a change spends no Actions minutes."
---

## The problem

I am not the only one at Hybridge building with Claude. The engineer I manage builds our phone app with it, the website team edits the marketing sites with it, and the marketing team asks it about spend and leads. Claude knows none of our rules unless someone tells it.

The rules lived in my own Claude. The design system started there in late September, when I decided every Hybridge app should look like the treatment estimator. The deploy rules started there in October, after the org used its whole month of GitHub Actions minutes by the 12th and every workflow in every repo stopped, deploys included. Most of it came from one repo where each small fix ran the full tests on its PR, again on main and again in a deploy tag, about 35 minutes per change.

When a teammate needed a rule, I sent a zip. A zip never updates.

## What I built

One private GitHub repo that holds every shared Hybridge skill as one Claude plugin. A skill is a folder with a SKILL.md: a short description that tells Claude when to use it, then the instructions.

Seven live there: the design system for web, iOS and Android; the deploy rules; the phone app builder; the website rules; a kit that adds a Feature requests tab to any staff app; the marketing data guide; and design taste, for any screen and any brand.

The repo syncs to the Hybridge Claude workspace. Each push to main reaches everyone signed in, installed by default, with no GitHub account needed. Engineers get the same plugin in Claude Code at the start of each session, and each repo's CLAUDE.md says which skills its work needs. [Open the drawing](/architecture/team-skills).

## The sprint

- **Oct 12, 4:09 to 6:15 PM:** the deploy skill, written the afternoon I traced where the minutes went, as a zip for the team.
- **Nov 6, 12:30 PM:** the repo starts with one skill, the website rules, for the website team.
- **Nov 9, 6:58 PM:** design and deploy join it. In the same minute I started the Smile Design repo with a settings file that offers the plugin. The next day the engineer I manage had its first flow running.
- **Nov 11, 12:26 to <span class="egg" tabindex="0" data-egg="At 1:54 AM the README said upload a zip for each skill. At 2:05 AM it said delete them. Eleven minutes is a short life for a plan.">2:05 AM</span>:** the Feature requests kit, a contributing guide, owner review on every pull request, a check script, and the switch from zips to the workspace sync.
- **Nov 15, 10:42 PM:** sign in steps for apps that people outside Hybridge use, in order, with the steps only I could do marked.
- **Nov 17, 12:52 PM:** the app builder, 136 checkpoints from a review of Smile Design. Merged at 12:55 PM. The workspace had it 5 seconds later.
- **Dec 16 and 17:** design taste, then its UI and UX rules, merged at 12:16 PM.

## The hard parts

**The description is the trigger.** Until the work calls for a skill, Claude sees only its description, so a skill described in the wrong words never loads. People type "ship it" or "merge and deploy", so the deploy description lists those phrases. The desktop app refuses a description over 1,024 characters, so every phrase earns its place, and the <span class="egg" tabindex="0" data-egg="It is 915 characters. That leaves 109 for the next way someone says ship it.">deploy description</span> sits close to the limit. The check refuses what the app would:

```python
# scripts/skills.py
if not description:
    problems.append(f"{folder.name}: no description, so Claude never knows when to use it")
elif len(description) > MAX_DESCRIPTION:
    problems.append(f"{folder.name}: description is {len(description)} characters, keep it under {MAX_DESCRIPTION}")
```

**A rule has to hold in every repo.** A skill loads in many repos, so it can only say what is true across all of them. Rules for one repo go in that repo's CLAUDE.md, and a repo's own docs always win over a skill. The app builder holds the checklist, and each app's repo keeps its own status against it. Smile Design's status file landed in the same minute as the skill.

**Answers someone else can check.** The marketing data skill makes Claude prove each answer. Every number comes from a query it ran in that conversation. Each answer ends with its sources, how fresh each one is, and the SQL. Numbers from the ad agency's reporting tool get a flag at the top.

## What I said no to

**Zips.** The desktop app once took skills one zip at a time, and a new zip for every change. I wrote that plan into the README at 1:54 AM and replaced it with the workspace sync at 2:05 AM. Zips are now only for someone the workspace cannot reach, and anyone who uploaded one deletes it.

**CI for a repo of instructions.** The repo has no GitHub Actions and plugin.json has no version field, so a push costs no minutes and reaches people on their next update. The author runs the check and Claude's plugin validator before pushing.

**Giving everyone my own copy.** The website team's skill is a cleaned copy of mine, with no deploys, cloud, billing, machine paths or image generation. They push branches and open pull requests, and I merge and deploy.

## Where it landed

Everyone on the Hybridge Claude workspace has the plugin by default, in the desktop app, on the web, and in Claude Code with a Hybridge account.

Smile Design is where it shows most. The engineer I manage builds it with the design, deploy and app builder skills loaded by its CLAUDE.md, and names checkpoint ids in commits. On November 17 the app had 9 of 136 checkpoints Done. By December 23 it had 36, each ticked only when its check passes on a real phone in a release build. The doctor portal, the capacity planner, the CDF dashboard and the lab reminders take their look from the design skill.

So far I wrote every skill in the repo. The contributing guide is there for the next author.

It costs nothing to host: no cloud project, no workflows. I have no numbers on how often each skill loads.

What I would keep: write a rule once, where every Claude at Hybridge reads it, and let a merge be the release.
