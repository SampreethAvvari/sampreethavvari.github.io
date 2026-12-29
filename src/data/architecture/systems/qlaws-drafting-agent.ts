import type { Architecture } from "../types";
import svg from "../svg/qlaws-drafting-agent.svg?raw";

const arch: Architecture = {
  slug: "qlaws-drafting-agent",
  rank: 15,
  status: "preview",
  statusNote: "On staging",
  name: "QLaws Drafting Agent",
  project: "QLaws Drafting Agent",
  kind: "system",
  disciplines: ["aie", "sde"],
  post: "/posts/qlaws-drafting-agent",
  headline: "Drafts a legal form from the deal's terms.",
  tail: "On staging, on Cloud Run.",
  lede:
    "A lawyer starts a run from a matter, and the bridge agent reads the fact graph and the rules at four levels to hand the drafting agent one request. The drafting agent fills every blank in code, has Gemini write only the open sections, checks the whole draft and returns a Word file, a verdict and the questions left for the lawyer.",
  titleBlock: [
    ["System", "Drafting Agent"],
    ["Revision", "v1.8.4"],
    ["Live since", "Dec 10, 2026"],
    ["Runs on", "Cloud Run, Postgres"],
    ["Region", "us-central1"],
    ["Graph", "LangGraph, no tools"],
    ["Models", "Gemini Flash, US"],
    ["Tests", "Invented deals, offline"],
    ["Scale", "1 marker : 1 value"],
    ["Drawn by", "S. Avvari"],
  ],
  readouts: [
    // git: "Bridge agent: design and implementation plan" Dec 9 15:07 ET; PR #4 merged with release 1.3.0 Dec 10 16:24 ET.
    { value: "25", unit: "hours", label: "from the bridge agent's design to release 1.3.0" },
    // backend/app/agents/drafting/contract.py:187, max_rounds le=3.
    { value: "3", label: "validate and revise rounds at most, a cap set in the contract" },
    // git: first agent commit Dec 5 15:07 ET, final review fixes 21:18 ET.
    { value: "6.2", unit: "hours", label: "from the drafting agent's first commit to the reviewed package" },
    // the acceptance repo, seed round SAFE case, offline run, Dec 5: blanks 15 right, 0 wrong, no inventions, no never values.
    { value: "15 of 15", label: "blanks right on the seed round SAFE case, nothing invented" },
  ],
  svg,
  views: [
    { id: "one-run", label: "One draft", focus: ["lawyer", "page", "bridge", "drafter", "validator", "output"], note: "A lawyer starts a run from the matter. The bridge builds one request, the agent fills and checks it, the run folder keeps it." },
    { id: "bridge", label: "What reaches the drafter", focus: ["facts", "rules", "bridge", "drafter"], note: "The bridge reads facts and rules at four levels, routes each to one door with a reason, and records what it left out." },
    { id: "models", label: "Where a model writes", focus: ["writers", "validator", "gate", "gemini"], note: "Writers answer in tokens, never values. Every call leaves through one gate that records which parts went out." },
    { id: "ask", label: "Ask the lawyer", focus: ["validator", "drafter", "bridge", "page", "lawyer"], note: "Open questions come back as one list. An answer becomes the lawyer's decision and the next run starts from it." },
  ],
  parts: {
    lawyer: {
      kind: "People",
      owner: "outside",
      what: "The firm's lawyers and testers, on staging. They start a run from a matter, read the plan and the draft, and answer the questions it leaves.",
      source: "docs/superpowers/specs/2026-12-09-bridge-agent-design.md",
    },
    page: {
      kind: "My app",
      owner: "mine",
      what: "The run page under the matter: the document first, then what was read and why, what was left out and why, the rules applied, and the questions with an answer form. Style rules a person set for themselves show only to that person.",
      source: "web/src/agents/bridge/BridgeRunPage.tsx",
    },
    facts: {
      kind: "Teammate's service",
      owner: "outside",
      what: "A teammate built the extraction that reads a matter's emails into this fact graph, each value with its history and a quote, and the firm memory around it. The bridge asks it to read only the blanks it plans to use and never reads a source itself.",
      source: "backend/app/facts/pipeline.py:1471",
    },
    rules: {
      kind: "Database",
      owner: "mine",
      what: "Company and template rules, personal styles and format settings in Postgres, which I built in the app's earlier versions, plus matter notes from the firm memory a teammate built. The bridge reads them through one reader per level.",
      source: "backend/app/agents/bridge/rules.py:195",
    },
    bridge: {
      kind: "My service",
      owner: "mine",
      what: "A LangGraph parent graph: gather, categorize, ensure, resolve, advise, compose, draft, route, finalize. Every blank gets one decision with a sentence of reason, and every rule one door or a reason it was left out. A deal fact beats a lawyer's answer, which beats matter, template, company and user rules.",
      fails: "Switched off for a firm, every bridge route answers 404 with fixed words and nothing starts.",
      source: "backend/app/agents/bridge/graph.py:229",
    },
    drafter: {
      kind: "My service",
      owner: "mine",
      what: "The drafting agent's LangGraph graph. Intake picks one value in use per term: the lawyer's decision, else the latest by time, never a withdrawn one. Plan settles choices and optional clauses, and fill writes every blank in code with its source and quote. It imports nothing from the old draft pipeline.",
      source: "backend/app/agents/drafting/graph.py:193",
    },
    writers: {
      kind: "Model step",
      owner: "mine",
      what: "One writer call per section the template leaves open, in parallel. The writer answers in tokens only. Code checks each answer and asks again at most twice, then falls back to the approved text or a visible slot.",
      source: "backend/app/agents/drafting/nodes/write.py:28",
    },
    validator: {
      kind: "Model step",
      owner: "mine",
      what: "Code checks run first: every blank filled or visibly blank, the form's fixed text unchanged, no invented value, no withdrawn value. Then one validator call reads the written sections and code computes the verdict. The reviser fixes only the blocks the findings name.",
      fails: "A check the validator could not finish ends the draft as needs review with the reason. It is never approved on text nobody read.",
      source: "backend/app/agents/drafting/nodes/validate.py:103",
    },
    output: {
      kind: "Run folder",
      owner: "mine",
      what: "Each run keeps its request, a snapshot per node, the result, the markdown and the Word file. A form comes back filled in place with its open blanks highlighted. Runs and their folders are deleted with their matter.",
      source: "backend/app/agents/drafting/runner.py:198",
    },
    gate: {
      kind: "My guard",
      owner: "mine",
      what: "The app's one egress gate. Each model role declares the parts it may send, and the gate refuses anything else, wraps outside text as data, and writes one record per call with part names and sizes, never text.",
      source: "backend/app/facts/egress.py:255",
    },
    gemini: {
      kind: "Managed model",
      owner: "managed",
      what: "Gemini Flash on Vertex AI at the US endpoint, from a reviewed list of models, with no tools and no grounding. Thinking is set per role.",
      source: "backend/app/config.py:175",
    },
  },
  breaks: [
    { title: "The checker runs out of room", body: "On the first live runs the validator spent its whole answer budget thinking, so drafts ended needs review with the written text unchecked. Release 1.3.1 set it to think low and gave it room.", source: "backend/app/config.py:262" },
    { title: "A deploy cuts a run short", body: "Every node writes a snapshot to the run folder. A resumed run loads the last one and skips the nodes already done.", source: "backend/app/agents/drafting/runner.py:405" },
    { title: "The model is out or over budget", body: "Each model node has an offline path: house defaults for the planner, approved text or a visible slot for a writer. The result says what ran live.", source: "backend/app/agents/drafting/nodes/write.py:28" },
  ],
  tuned: [
    { title: "Thinking set per role", body: "Planner, validator and reviser think low and the writer medium. Low answered the same contract check that medium never finished.", source: "backend/app/config.py:264" },
    { title: "Sections write in parallel", body: "One LangGraph Send per open section. Each branch enters the run's spend scope on purpose, so the budget sees every call.", source: "backend/app/agents/drafting/graph.py:117" },
    { title: "Unchanged sections are reused", body: "When a lawyer answers a question, a section whose inputs did not change comes back as it was, with no model call.", source: "backend/app/agents/drafting/runner.py:438" },
  ],
  guards: [
    { title: "Code writes every value", body: "Writers answer in tokens. The reviser sees each value as a numbered marker that must come back once; a lost or doubled marker keeps the old text.", source: "backend/app/agents/drafting/nodes/revise.py:106" },
    { title: "Withdrawn values stay out", body: "A value its own history withdrew or superseded is a blocking finding anywhere in the draft, unless it is another term's value in use or the form's own words.", source: "backend/app/agents/drafting/checks.py:842" },
    { title: "Rules cannot steer the model", body: "A firm or personal rule that reads like an order to the model is left out and listed with the reason.", source: "backend/app/agents/bridge/nodes/advise.py:165" },
  ],
  // QLaws runs in its own Google Cloud organization, outside the Hybridge billing export, so no measured month.
  cost: null,
  // Request driven: a lawyer presses Draft with the agent on a matter. The bridge builds the request, the drafting
  // agent fans out to the writers, the validator checks, the run folder keeps the result.
  live: {
    mode: "event",
    label: "A new draft",
    everySeconds: 14,
    path: ["lawyer", "page", "bridge", "drafter", "writers", "gate", "gemini", "gate", "writers", "drafter", "validator", "gate", "gemini", "gate", "validator", "output"],
    source: "a lawyer presses Draft with the agent on a matter, on staging",
  },
};

export default arch;
