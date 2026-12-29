import type { Architecture } from "../types";
import svg from "../svg/team-skills.svg?raw";

const arch: Architecture = {
  slug: "team-skills",
  rank: 108,
  name: "Team Skills",
  project: "Team Skills",
  kind: "service",
  disciplines: ["aie", "fde"],
  post: "/posts/team-skills",
  headline: "Puts our standards in every Hybridge Claude.",
  tail: "One repo, synced on each push.",
  lede:
    "A skill is a folder with a SKILL.md, written on a branch, checked on the author's laptop and reviewed by me before it reaches main. Each push to main syncs to the Hybridge Claude workspace, so staff get every skill in the desktop app and on the web with no GitHub account, and engineers get the same plugin in Claude Code where they build Hybridge apps.",
  titleBlock: [
    ["System", "Hybridge team skills"],
    ["Revision", "unversioned"],
    ["Live since", "Nov 6, 2026"],
    ["Runs on", "GitHub and Claude"],
    ["Region", "No servers"],
    ["Skills", "7, in one plugin"],
    ["Checked", "Script and review"],
    ["Release", "Every push to main"],
    ["Scale", "1 push : every seat"],
    ["Drawn by", "S. Avvari"],
  ],
  readouts: [
    // Merge commit 551fc05 at 17:55:09Z (git log); the workspace plugin's
    // updatedAt 17:55:14Z in the Claude client's synced plugin manifest.
    { value: "5", unit: "seconds", label: "from a merge on main to the new plugin on the Hybridge workspace, Nov 17" },
    { value: "1,024", unit: "characters", label: "the longest skill description the check lets through, the desktop app's own limit" },
    // README at d6e1eb9 (1:54 AM) told people to upload zips; c9a68b0 (2:05 AM) replaced that with the workspace sync.
    { value: "11", unit: "min", label: "from writing down the zip upload plan to replacing it with the workspace sync" },
    // hybridge-smile-design docs/mobile-checklist.md: 9 Done at aea621c (Nov 17), 36 Done at c7dd46c (Dec 23).
    { value: "9 to 36", label: "Smile Design checkpoints marked Done, Nov 17 to Dec 23" },
  ],
  svg,
  views: [
    { id: "add", label: "Add a skill", focus: ["author", "check", "review", "repo"], note: "A SKILL.md on a branch, the check on the laptop, then a pull request the owner reviews before main." },
    { id: "everyone", label: "Everyone gets it", focus: ["repo", "workspace", "web", "people"], note: "Each push to main syncs to the Hybridge Claude workspace, installed by default. Staff need no GitHub account." },
    { id: "build", label: "Build an app with it", focus: ["workspace", "install", "code", "apps"], note: "Claude Code loads the plugin at session start, and each repo's CLAUDE.md says which skills its work needs." },
    { id: "gates", label: "What it keeps out", focus: ["check", "review"], note: "The check refuses bad names, long descriptions and anything shaped like a key. The owner reviews every pull request." },
  ],
  parts: {
    check: {
      kind: "My script",
      owner: "mine",
      what: "scripts/skills.py checks every skill before a push: the name matches its folder, the description exists and stays under 1,024 characters with no tag in angle brackets, and no file holds anything shaped like a key or token. It needs nothing beyond Python.",
      fails: "Each problem prints as one plain sentence, like \"no description, so Claude never knows when to use it\", and the script exits 1.",
      source: "scripts/skills.py:64",
    },
    author: {
      kind: "People",
      owner: "outside",
      what: "Anyone with write access can add a skill: make a folder, write a SKILL.md, run the check, open a pull request. The guide is written for a teammate who has never seen the project. So far I wrote every skill in the repo.",
      source: "CONTRIBUTING.md",
    },
    review: {
      kind: "Review",
      owner: "mine",
      what: "CODEOWNERS asks me to review every pull request. Each skill has an owner in the README table who decides what it tells Claude to do. A typo or a broken link needs no asking.",
      source: ".github/CODEOWNERS",
    },
    repo: {
      kind: "My repo",
      owner: "mine",
      what: "One private repo with one plugin holding every shared skill: the design system, deploy rules, the phone app builder, the website rules, the Feature requests kit, marketing data and design taste. plugin.json has no version field, so every pushed commit reaches people on their next update.",
      source: "README.md",
    },
    workspace: {
      kind: "Workspace sync",
      owner: "outside",
      what: "The Hybridge Claude workspace syncs the repo on each push to main and installs the plugin by default for everyone signed in. Nobody on the workspace needs a GitHub account. On Nov 17 it had a merge 5 seconds after it landed.",
      source: "README.md",
    },
    web: {
      kind: "Claude",
      owner: "outside",
      what: "The Claude desktop app and Claude on the web. Claude always sees each skill's description and reads the rest only when the work calls for it, so a skill costs nothing until it is needed.",
      source: "CONTRIBUTING.md",
    },
    people: {
      kind: "People",
      owner: "outside",
      what: "Everyone on the Hybridge Claude workspace: the marketing team asking about spend and leads, the website team, and the engineers. Anyone who uploaded a skill as a zip before deletes that copy, so Claude never reads the old one.",
      source: "README.md",
    },
    install: {
      kind: "Plugin install",
      owner: "outside",
      what: "For people who edit skills, or use Claude Code on another account: add the marketplace and install the plugin from the private repo, with read access on GitHub. Auto update is one switch.",
      source: "README.md",
    },
    code: {
      kind: "Claude Code",
      owner: "outside",
      what: "Signed in with a Hybridge Claude account, Claude Code gets the workspace plugin at the start of each session. A repo can also offer it in its own settings file, as Smile Design has from its first commit.",
      source: "README.md",
    },
    apps: {
      kind: "Hybridge apps",
      owner: "mine",
      what: "Smile Design, which the engineer I manage builds, loads the design, deploy and app builder skills from its CLAUDE.md. The doctor portal, the capacity planner, the CDF dashboard and the lab reminders take their look from the design skill.",
      source: "plugins/hybridge/skills/hybridge-app-builder/SKILL.md",
    },
  },
  breaks: [
    { title: "The desktop app refuses it", body: "A description over 1,024 characters, a tag in angle brackets or a name with claude in it is refused by the desktop app. The check catches all three before a push.", source: "scripts/skills.py:79" },
    { title: "A zip goes stale", body: "A zip never updates, so it is only for someone the workspace cannot reach. Anyone who uploaded one before deletes it so Claude does not read the old copy.", source: "README.md" },
    { title: "The kit moves on", body: "A change to the Feature requests relay module ships as a new plugin version, and each app takes it with the installer's update flag.", source: "plugins/hybridge/skills/hybridge-feature-requests/SKILL.md:77" },
  ],
  tuned: [
    { title: "Costs nothing until needed", body: "Claude reads a skill's body only when the work calls for it. Long detail goes in a references folder, and SKILL.md says when to read each file.", source: "CONTRIBUTING.md" },
    { title: "Descriptions in people's words", body: "Each description says when to use the skill in the words people use. The deploy skill loads even when someone only says merge and deploy.", source: "plugins/hybridge/skills/hybridge-deploy/SKILL.md:3" },
    { title: "No version, no workflows", body: "Every pushed commit reaches people on their next update, and the repo has no GitHub Actions, so a change spends no minutes.", source: "README.md" },
  ],
  guards: [
    { title: "No keys in a skill", body: "The check refuses anything shaped like a private key, a Google key or token, a Claude API key, a GitHub token or a Slack token. A skill says where a secret lives.", source: "scripts/skills.py:25" },
    { title: "Owner review on every PR", body: "CODEOWNERS requests my review on every pull request, and a skill's rules change only with its owner's yes.", source: ".github/CODEOWNERS" },
    { title: "Numbers come from a query", body: "The marketing skill makes Claude back every number with a query it ran, end each answer with its sources and SQL, and flag numbers from the agency's reporting tool.", source: "plugins/hybridge/skills/hybridge-marketing-data/SKILL.md:81" },
  ],
  // No Google Cloud project: the repo lives on GitHub and syncs to the Claude
  // workspace. No 2026-11-by-project.csv row exists for it.
  cost: null,
  // Event driven: a merge to main is the release (no tags, no version field).
  live: {
    mode: "event",
    label: "A skill change merged",
    everySeconds: 14,
    path: ["author", "review", "repo", "workspace", "code", "apps"],
    source: "a pull request merged to main, synced to the Hybridge Claude workspace",
  },
};

export default arch;
