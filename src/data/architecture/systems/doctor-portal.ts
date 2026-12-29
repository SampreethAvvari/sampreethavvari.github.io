import type { Architecture } from "../types";
import svg from "../svg/doctor-portal.svg?raw";

const arch: Architecture = {
  slug: "doctor-portal",
  rank: 60,
  status: "preview",
  statusNote: "Connected to the lab system's test environment",
  name: "Doctor Portal",
  project: "Doctor Portal",
  kind: "system",
  disciplines: ["fde", "sde"],
  post: "/posts/doctor-portal",
  headline: "Adds the Rx to the scanner's case.",
  tail: "On MagicTouch's test environment.",
  lede:
    "Doctors and the lab team sign in to one portal for the Rx, cases, messages and files, kept in Firestore and Cloud Storage behind a Next.js service on Cloud Run. For a linked practice, each new Rx goes through an outbox to MagicTouch's CRM API as a new case, on the lab system's test environment today, with files and status callbacks through its second API planned.",
  titleBlock: [
    ["System", "Doctor Portal"],
    ["Revision", "0.16.5"],
    ["Live since", "Oct 28, 2026"],
    ["Runs on", "Cloud Run, Firestore"],
    ["Region", "us-east1"],
    ["Data", "Sample practices"],
    ["Lab system", "Test environment"],
    ["Sign in", "Google or email"],
    ["Scale", "1 scan : 1 case"],
    ["Drawn by", "S. Avvari"],
  ],
  readouts: [
    // gcloud run revisions list: doctor-portal-00002 at 19:12:54Z (3:12 PM EDT), 3.7 h after the 11:30 AM sync on Oct 28.
    { value: "3.7", unit: "hours", label: "from the sync that made it top priority to a working live link" },
    // FR-0066 opened 12:22 PM Nov 25 (transcripts/2026-11-25-...); revision doctor-portal-00022 at 19:03:26Z, 2:03 PM EST.
    { value: "101", unit: "min", label: "from the lab lead asking for an agreement box before Send to it being live" },
    // apps/portal/lib/magictouch/sync/outbox.ts:19, QUEUE_BUDGET_MS = 3000.
    { value: "3", unit: "sec", label: "the most a slow MagicTouch can add to a doctor's send; the outbox retries the rest" },
    // Test environment set up Dec 17 (docs/magictouch/INTEGRATION.md, go live step 2); 0.16.1 live Dec 23, 9:37 AM (revision 00030).
    { value: "6", unit: "days", label: "from the lab system's test environment opening to the live portal talking to it" },
  ],
  svg,
  views: [
    { id: "one-case", label: "One case per scan", focus: ["scanner", "dlcpm", "app", "ui", "people"], note: "The scanner opens the case, and the doctor adds the Rx to that same case in the portal." },
    { id: "new-rx", label: "A new Rx reaches the lab", focus: ["people", "ui", "app", "firestore", "crm", "dlcpm"], note: "The Rx is saved first, then an outbox sends it to MagicTouch as a new case, on the lab system's test environment today." },
    { id: "outside", label: "Doctors from outside", focus: ["people", "signin", "ui", "files", "app"], note: "A doctor gets in once the lab adds them, each to a practice of their own. Design files go from the browser straight to storage." },
    { id: "pdf", label: "Read a PDF", focus: ["ui", "app", "gemini", "firestore"], note: "Gemini reads a filled out Rx or a surgical report, and the portal checks every answer against its own product list." },
  ],
  parts: {
    scanner: {
      kind: "Scanners",
      owner: "outside",
      what: "The intraoral scanners in doctors' offices send the scan straight into the lab's case system, which opens the case. The portal does not touch that step.",
      source: "docs/phase-2-portal/PLAN.md",
    },
    dlcpm: {
      kind: "Lab case system",
      owner: "outside",
      what: "MagicTouch DLCPM is where every lab case lives, and the lab keeps working in it. Its own doctor portal cannot edit a case that already exists, so an Rx sent there opened a second case.",
      source: "docs/phase-2-portal/findings.md",
    },
    crm: {
      kind: "Vendor API",
      owner: "outside",
      what: "MagicTouch's CRM API reads every case and can add cases, calls and notes. Since December 23 the live portal talks to the lab system's test environment through it, linked only to the vendor's own test practice.",
      fails: "A slow or unreachable API costs a send at most three seconds. The job stays in the outbox and tries again at one minute, ten minutes and an hour.",
      source: "apps/portal/lib/magictouch/client/crm.ts",
    },
    hub: {
      kind: "Vendor API",
      owner: "planned",
      what: "Planned, not live. MagicTouch's second API carries case files and calls back when a case changes status. Its client and the callback route are built and wait behind a switch.",
      source: "apps/portal/lib/magictouch/client/hub.ts",
    },
    app: {
      kind: "My service",
      owner: "mine",
      what: "doctor-portal on Cloud Run, Next.js 16 in standalone mode, no minimum instances and at most three. Server actions carry every change, and for a linked practice each change the lab needs also queues a job for MagicTouch. A hand deploy script refuses uncommitted changes, so no CI minutes are spent.",
      fails: "The first revision failed its first visit on a Firestore rule the laptop store never enforced. The fixed revision went live 9 minutes after it.",
      source: "scripts/deploy-portal.sh:307",
    },
    ui: {
      kind: "My app",
      owner: "mine",
      what: "Submit Rx with the Full Arch and Onyx forms, Cases, Messages, Accounting, Resources and Account, in React 19 with dark mode. Staff flip between the doctor's view and the lab's; an outside doctor sees only their own practice. Colour says whose move it is.",
      source: "apps/portal/DESIGN.md",
    },
    people: {
      kind: "People",
      owner: "outside",
      what: "Today, the lab lead and the lab team, testing on sample practices. Outside doctors get in once the lab adds them, each to a practice of their own.",
      source: "docs/phase-2-portal/sign-in.md",
    },
    signin: {
      kind: "Sign in",
      owner: "managed",
      what: "Identity Platform behind the portal's own sign in: Google, an email link, or an email or username and a password. Staff use their Google work account. Signing a surgical plan asks for a sign in from the last 15 minutes.",
      source: "apps/portal/lib/auth/flows.ts:303",
    },
    gemini: {
      kind: "Managed model",
      owner: "managed",
      what: "Gemini on Vertex reads a filled out Rx PDF into the cart and a surgical report into the order form. A Flash model by default, and every answer is checked against the portal's own catalog before it lands.",
      source: "apps/portal/lib/ai/vertex.ts:18",
    },
    firestore: {
      kind: "Managed database",
      owner: "managed",
      what: "One document store under a portal_ prefix: cases, Rx, chats, the alert outbox and the MagicTouch outbox. A small codec wraps arrays inside arrays, which Firestore refuses.",
      source: "apps/portal/lib/store/firestoreCodec.ts",
    },
    files: {
      kind: "Managed storage",
      owner: "managed",
      what: "A private bucket for what people send: photos, PDFs, scans and design files up to 500 MB. Over 20 MB the browser uploads straight to it through a session the portal opens.",
      source: "apps/portal/lib/files/rules.ts:32",
    },
  },
  breaks: [
    { title: "Firestore refuses a shape", body: "The laptop store took arrays inside arrays and Firestore did not, so the first revision failed its first visit. A codec wraps them now, and a live round trip test proves it.", source: "apps/portal/lib/store/firestoreCodec.ts" },
    { title: "MagicTouch is slow or down", body: "A send waits at most three seconds, then carries on. The job stays in the outbox and tries again at one minute, ten minutes and an hour before the lab sees it as failed, with Retry.", source: "apps/portal/lib/magictouch/sync/outbox.ts:19" },
    { title: "A redirect ate the logos", body: "The one address redirect also caught the image optimizer's own fetch, so every logo broke. Static files skip it now, and a test loads the proxy as production.", source: "apps/portal/lib/auth/publicPaths.ts:41" },
  ],
  tuned: [
    { title: "Scale to zero", body: "No minimum instances, at most three, 512 MiB each. A preview should cost nothing while nobody looks.", source: "scripts/deploy-portal.sh:307" },
    { title: "Flash first for PDFs", body: "The PDF readers start on a Flash model to keep each read cheap. A bigger model is one setting away, with no code change.", source: "apps/portal/lib/ai/vertex.ts:18" },
    { title: "Big files skip the server", body: "Over 20 MB the browser sends a file straight to the bucket, up to 500 MB. Downloads stream with byte ranges, so a video seeks.", source: "apps/portal/lib/files/rules.ts:25" },
  ],
  guards: [
    { title: "Test practice only", body: "On the test environment the portal links, switches on and sends only for the vendor's own test practice, checked when linking and again before every send.", source: "apps/portal/lib/magictouch/client/settings.ts:134" },
    { title: "Invited doctors only", body: "An outside doctor gets an account only once the lab has added their email, and then sees only their own practice's cases, messages and invoices.", source: "apps/portal/lib/auth/flows.ts:303" },
    { title: "No patient names in alerts", body: "Emails say what happened and link to the portal. They never carry a patient name or the message text, and a test holds that.", source: "apps/portal/lib/notifications/templates.ts:10" },
  ],
  // project-docs/fde-refresh/costs/2026-11-by-project.csv: hybridge-case-intake,
  // 0.77 net, 1.07 gross, Nov 1 to 30. Whole project, shared with the parked Case Intake app.
  cost: {
    total: "$0.77",
    period: "in November",
    method: "Measured from the Google Cloud billing export for November 2026, net of credits, for the whole project, which it shares with the parked duplicate list.",
    parts: [
      { label: "Secret Manager", usd: 0.28 },
      { label: "Vertex AI", usd: 0.25 },
      { label: "Cloud Run", usd: 0.18 },
      { label: "Image registry and storage", usd: 0.06 },
    ],
  },
  // Request driven: a doctor sends an Rx (app/(app)/rx/actions.ts:97 queues it for
  // MagicTouch). The pulse saves it, sends it as a new case, and comes back.
  live: {
    mode: "event",
    label: "A new Rx",
    everySeconds: 14,
    path: ["people", "ui", "app", "firestore", "app", "crm", "dlcpm", "crm", "app", "ui", "people"],
    source: "a doctor sends an Rx; for a linked practice it opens a case on the lab system's test environment",
  },
};

export default arch;
