import type { Architecture } from "../types";
import svg from "../svg/lab-reminders.svg?raw";

const arch: Architecture = {
  slug: "lab-reminders",
  rank: 75,
  status: "preview",
  statusNote: "Live, sending switched off until a sender is chosen",
  name: "Lab Payment Reminders",
  project: "Lab Payment Reminders",
  kind: "system",
  disciplines: ["fde", "sde"],
  post: "/posts/lab-reminders",
  headline: "Reminds doctors about unpaid lab invoices.",
  tail: "Day 45, 60 and 75.",
  lede:
    "Every morning at 6:30 a private run takes the lab system's two exports, unpaid invoices and billing contacts, and plans each doctor's next reminder in Firestore. The controller watches it on a dashboard behind Google IAP, where one tick means sent and two mean the doctor opened it.",
  titleBlock: [
    ["System", "Lab Reminders"],
    ["Revision", "unversioned"],
    ["Live since", "Dec 17, 2026"],
    ["Runs on", "Cloud Run, Firestore"],
    ["Region", "us-east1"],
    ["Daily run", "6:30 AM New York"],
    ["Reminders", "Day 45, 60, 75"],
    ["Sign in", "IAP, per person"],
    ["Scale", "1 pixel : 1 open"],
    ["Drawn by", "S. Avvari"],
  ],
  readouts: [
    // git log: first commit 000ebd5 at 10:26:25 AM Dec 17; gcloud run revisions:
    // first dashboard revision healthy at 20:56:53Z (3:56 PM New York).
    { value: "5.5", unit: "hours", label: "from the first commit at 10:26 AM to the first deploy on Cloud Run, Dec 17" },
    // git log: da65ff8 at 4:37 PM, d1bbb51 at 4:41 PM; revisions created 21:44Z (4:44 PM).
    { value: "4:44", unit: "PM", label: "the same day, a second build with Draft in Gmail and the mailbox reader was deployed" },
    { value: "1", label: "time a reminder can go out: its id is claimed with a create only write before it sends" },
    // gcloud logging, lab-ar-cron: a "daily run" line at 6:30 AM every day from Dec 18 to Dec 29.
    { value: "12 of 12", label: "mornings from Dec 18 to 29 that the 6:30 AM run woke on schedule", ring: 1 },
  ],
  svg,
  views: [
    { id: "morning-run", label: "The 6:30 AM run", focus: ["scheduler", "cron", "mailbox", "magictouch", "firestore"], note: "The scheduler wakes the private run. It reads the lab system's two exports from the mailbox and writes the day's plan." },
    { id: "ticks", label: "One tick, two ticks", focus: ["gmail", "doctors", "pixel", "firestore", "app"], note: "A sent reminder shows one tick. When the doctor's mail app loads its pixel, the open is saved and it shows two." },
    { id: "drafts", label: "Draft in Gmail", focus: ["controller", "app", "gmail", "doctors"], note: "The controller makes a draft from the dashboard and sends it from Gmail. The app sees the send and shows one tick." },
    { id: "sign-in", label: "Who gets in", focus: ["controller", "iap", "app", "firestore"], note: "IAP lets in named people only. The app checks IAP's signed token itself on every page and route." },
  ],
  parts: {
    magictouch: {
      kind: "Lab system",
      owner: "outside",
      what: "MagicTouch is the lab's case and billing system. It produces the two exports the app reads: unpaid invoices, grouped by doctor, and every doctor's billing contact. The invoice report is the only source for amounts and days.",
      source: "docs/exports.md",
    },
    mailbox: {
      kind: "Gmail mailbox",
      owner: "managed",
      what: "The mailbox the exports are emailed to, connected by a person signing in once. The run asks Gmail only for mail from the lab system's address, and with no address in Settings it reads nothing at all. Staff can also drop the files on any page.",
      source: "src/core/inbox.ts:40",
    },
    scheduler: {
      kind: "Scheduler",
      owner: "managed",
      what: "Cloud Scheduler posts to the daily run at 6:30 AM New York, with a signed token from its own service account.",
      fails: "A missed morning sends nothing that day. Due dates come from the invoices, so the next run sends whatever came due in between.",
      source: "src/core/plan.ts:187",
    },
    cron: {
      kind: "My service",
      owner: "mine",
      what: "lab-ar-cron, private on Cloud Run, and only the scheduler's account may call it. It reads the mailbox, catches up on drafts the controller sent, then plans the day: who is due, who paid, who is held. Test accounts, the practice's own offices and a held group of top accounts get no automatic email.",
      fails: "If today's unpaid invoices report has not come in, the run stops before planning and records the date of the latest one it has.",
      source: "src/app/api/cron/daily/route.ts",
    },
    firestore: {
      kind: "Managed database",
      owner: "managed",
      what: "Doctors, reminder sequences, every email, every run and every mailbox read, in Firestore native mode. Emails, runs and mailbox reads are written with create only calls, so the same id can never be written twice.",
      source: "src/core/firestore-store.ts:26",
    },
    app: {
      kind: "My app",
      owner: "mine",
      what: "lab-ar, the dashboard on Cloud Run, in Next.js 16 and React 19. Doctors as cards or a table with stage and days filters, Files and runs, and Settings with a live email preview. Every page and route checks IAP's signed token itself, and writes from another site get a 403.",
      source: "src/core/gate.ts:47",
    },
    controller: {
      kind: "People",
      owner: "outside",
      what: "The controller, who reviews drafts, sends them from Gmail and watches the ticks. Every automatic reminder sends the controller a separate copy.",
      source: "src/core/run.ts:89",
    },
    iap: {
      kind: "Sign in",
      owner: "managed",
      what: "Identity Aware Proxy lets in only the people named in the deploy, one at a time. The app checks IAP's signed token against its own audience and never trusts the email header alone.",
      source: "src/lib/auth.ts:30",
    },
    pixel: {
      kind: "My service",
      owner: "mine",
      what: "lab-ar-pixel, the one public service. It serves a 1 by 1 image per reminder and a health check, and answers 404 to every other path. Opens count only for reminders that were really sent.",
      fails: "If an open cannot be saved, the doctor still gets the image, so a mail app never shows a broken picture.",
      source: "src/app/o/[token]/route.ts",
    },
    doctors: {
      kind: "Outside doctors",
      owner: "outside",
      what: "Doctors who send the lab work, at the billing address on their lab record. A doctor's clock is their oldest unpaid invoice, and a doctor who drops off the report has paid.",
      source: "src/core/plan.ts:4",
    },
    gmail: {
      kind: "Email",
      owner: "managed",
      what: "Draft in Gmail puts the next reminder in the controller's own drafts, and the app watches the thread until it shows sent. The daily run can send on its own through the Gmail API, switched off until a sender address is chosen.",
      fails: "With no sender address, production refuses every send and the screens say so, instead of writing mail to a folder nobody reads.",
      source: "src/lib/server.ts:40",
    },
  },
  breaks: [
    { title: "The report comes in short", body: "A half empty report looks like a wave of payments. If more than half of the doctors being emailed vanish at once, nobody is marked paid and the run says to check the report.", source: "src/core/plan.ts:199" },
    { title: "Today's report never arrives", body: "The run stops before planning and records why, with the date of the latest report it has. Nothing goes out on old numbers.", source: "src/core/plan.ts:132" },
    { title: "A send fails", body: "The email is marked failed and tried again the next morning under a new attempt id. After three failures the doctor is held for a person to look at.", source: "src/core/plan.ts:186" },
  ],
  tuned: [
    { title: "One image, three services", body: "The dashboard, the public pixel and the private run come from one image, picked by one setting. All three scale to zero.", source: "scripts/deploy.sh:106" },
    { title: "Follow ups move together", body: "Email 2 and 3 are due on day 60 and 75, and never sooner than the same gap after the email before, so a late first email pushes the rest back.", source: "src/core/plan.ts:82" },
    { title: "Drafts become ticks", body: "The app checks each draft's Gmail thread when the dashboard loads and at the morning run. Sent means one tick; a deleted draft frees the step again.", source: "src/core/drafts.ts:163" },
  ],
  guards: [
    { title: "Never twice", body: "Every reminder is recorded as sending before it goes, under an id made from the doctor's sequence and the step, with a write that fails if the id exists.", source: "src/core/run.ts:49" },
    { title: "Only the lab system's mail", body: "Files are taken only when Gmail's own Authentication-Results header shows DMARC passing for the sender's domain, or a DKIM signature by it. SPF alone does not count.", source: "src/core/gmail.ts:220" },
    { title: "Copies never count as opens", body: "The controller's copy is its own email with no pixel, so the controller reading it never shows as the doctor opening it.", source: "src/core/run.ts:89" },
  ],
  // The project was created on Dec 17, 2026; the November 2026 billing file
  // (costs/2026-11-by-project.csv) has no row for it, so no measured month yet.
  cost: null,
  // Cloud Scheduler job lab-ar-daily: 30 6 * * *, America/New_York (gcloud scheduler jobs list).
  live: {
    mode: "daily",
    label: "Next morning run",
    at: "06:30",
    path: ["scheduler", "cron", "mailbox", "cron", "firestore", "app", "controller"],
    source: "Cloud Scheduler job lab-ar-daily, 6:30 AM New York, every day",
  },
};

export default arch;
