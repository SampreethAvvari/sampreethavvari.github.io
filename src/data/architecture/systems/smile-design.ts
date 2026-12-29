import type { Architecture } from "../types";
import svg from "../svg/smile-design.svg?raw";

const arch: Architecture = {
  slug: "smile-design",
  rank: 62,
  status: "preview",
  statusNote: "In internal testing on Android",
  name: "Smile Design",
  project: "Smile Design",
  kind: "system",
  disciplines: ["sde", "fde"],
  post: "/posts/smile-design",
  headline: "Designs new teeth on a smile photo.",
  tail: "Android in Play testing.",
  lede:
    "A doctor photographs a smile in the phone app, which sends the photos to one API on Cloud Run; a private engine finds the face and colours a set of real teeth to fit it, and Postgres keeps every design version. A case sent to the lab locks its photos and shows up in the lab's web app, and Identity Platform signs people in with email or Google.",
  titleBlock: [
    ["System", "Smile Design"],
    ["Revision", "0.8.4"],
    ["Live since", "Nov 16, 2026"],
    ["Runs on", "Cloud Run, Cloud SQL"],
    ["Region", "us-east1"],
    ["Apps", "Android, web"],
    ["Sign in", "Email, Google"],
    ["Team", "Engineer and me"],
    ["Scale", "1 arch : 12 teeth"],
    ["Drawn by", "S. Avvari"],
  ],
  readouts: [
    // git log: "Design and plan: sign in, invites and access" 2026-11-15 23:27 ET;
    // gcloud run revisions list: smile-api-00001 created 2026-11-16T08:33:40Z (3:33 AM ET).
    { value: "4.1", unit: "hours", label: "from the sign in plan at 11:27 PM to the first deploy at 3:33 AM" },
    // api/src/config.ts:128 ACCOUNT_REPLY_FLOOR_MS 1500, used in api/src/routes/auth.ts:97.
    { value: "1.5", unit: "s", label: "every sign up and forgot password answer waits at least this long, so timing never shows if an account exists" },
    // git log: first commit 2026-11-09 18:58 ET; first revisions of api, web and engine 2026-11-16.
    { value: "7", unit: "days", label: "from the first commit on Nov 9 to the API, web app and engine live on Cloud Run" },
    // PR 36: the lab's three asks on 22 Dec; smile-api-00029 created 2026-12-23T15:52:46Z (10:52 AM ET).
    { value: "1", unit: "day", label: "from the lab's three asks on Dec 22 to 0.8.3 live at 10:52 AM the next morning" },
  ],
  svg,
  views: [
    { id: "new-design", label: "A new smile design", focus: ["doctors", "phone", "api", "bucket", "engine", "sql"], note: "The photos go up through the API to a private bucket. The engine finds the face and colours real teeth to fit it." },
    { id: "sign-in", label: "Sign in and access", focus: ["doctors", "phone", "api", "idp", "sql"], note: "The API does every sign in step with Identity Platform. Trials, invites and promo codes live in Postgres." },
    { id: "send", label: "Send to the lab", focus: ["phone", "api", "sql", "web", "lab"], note: "Sending locks the case's photos. The lab's web app shows only the design version that was sent." },
    { id: "release", label: "Reaching phones", focus: ["play", "phone", "api"], note: "Built on a laptop, signed, shipped through Play testing. The API names the oldest app version that may open." },
  ],
  parts: {
    doctors: {
      kind: "People",
      owner: "outside",
      what: "Today, Hybridge's own doctors, staff and lab team test it, on Android or in a browser. Outside doctors sign up on their own later and choose a free trial, a purchase or a promo code.",
      source: "docs/decisions/0003-phone-app-on-the-web.md",
    },
    play: {
      kind: "App store",
      owner: "managed",
      what: "Google Play's internal testing track. Each Android build is made on a laptop with no Expo cloud, signed with Hybridge's upload key and signed again by Play.",
      source: "docs/android-release.md",
    },
    idp: {
      kind: "Sign in",
      owner: "managed",
      what: "Identity Platform holds the accounts: email with a password the person sets from an emailed link, and Google. Public sign up is off, so only the API makes accounts, through a custom role with five permissions.",
      source: "docs/decisions/0002-sign-in-and-access-calls.md",
    },
    phone: {
      kind: "Team app",
      owner: "mine",
      what: "One React Native app in TypeScript on Expo SDK 58, built on our own machines. The same code ships to Android and, as a web build, to testers in a browser. The engineer I manage built most of it; I built its sign in screens and the 0.8.0 makeover.",
      fails: "Every call gives up after 20 seconds, 60 for the analysis, and says in plain words that it couldn't reach the service.",
      source: "packages/api-client/src/index.ts:100",
    },
    api: {
      kind: "Team service",
      owner: "mine",
      what: "Fastify and zod on Node 24. Every rule, permission check, calculation and sign in step lives here, and the design geometry it stores is the truth every app draws from. The engineer built the core; I built sign in, access and the deploy scripts.",
      fails: "Only a 400 or 401 on a token refresh signs someone out. No answer keeps the session and says why.",
      source: "api/src/app.ts",
    },
    web: {
      kind: "Team app",
      owner: "mine",
      what: "Next.js 16 for desk work: the lab's inbox and printable case sheet, and the admin pages for people, invites and promo codes. It holds no secrets and no rules of its own. The engineer built the lab side; I built sign in and the admin pages.",
      source: "web/lib/api.ts",
    },
    lab: {
      kind: "People",
      owner: "outside",
      what: "The Hybridge lab opens each sent case in the web app: the version sent, its settings and a before and after.",
      source: "docs/design/lld.md",
    },
    engine: {
      kind: "Team service",
      owner: "mine",
      what: "Python and FastAPI with MediaPipe's face landmarker. It finds the face, then colours a realistic arch of 12 teeth from the patient's skin, lips and own teeth. It keeps nothing, and only the API may call it. The engineer I manage built it; I added the tooth shapes and the new midline rule.",
      source: "engine/hybridge_engine/app.py:108",
    },
    sql: {
      kind: "Managed database",
      owner: "managed",
      what: "Cloud SQL Postgres 16 on the smallest tier: practices, people and access, patients, consents, every design version and the app's own audit log. Daily backups and 7 days of point in time recovery.",
      source: "docs/design/infrastructure.md",
    },
    bucket: {
      kind: "Managed storage",
      owner: "managed",
      what: "Private Cloud Storage for photos and previews. The apps never get bucket links; the API hands out its own that open one file for 5 minutes. Replaced photos are deleted 30 days later.",
      source: "scripts/deploy/provision.sh:92",
    },
  },
  breaks: [
    { title: "The design math changes", body: "The 0.8.3 midline rule moved designs about 1 mm, so an older app would draw teeth where the API no longer puts them. The API names a lowest version, and older apps show only Update Smile Design.", source: "api/src/routes/app-config.ts" },
    { title: "A refresh gets no answer", body: "Only a 400 or 401 signs someone out. No answer, a 429 or a 5xx keeps the session and says why, on the phone and on the web.", source: "web/lib/api.ts:53" },
    { title: "Two saves at once", body: "A design saves as a new version on top of the one the editor started from. If someone saved in between, the API refuses and the app shows the latest.", source: "api/src/design/service.ts:207" },
  ],
  tuned: [
    { title: "Two instances, five connections", body: "The smallest Cloud SQL tier allows about 22 connections. Two API instances at five each leave room for the migration job and a rollout.", source: "scripts/deploy/deploy.sh:136" },
    { title: "Scale to zero", body: "Every service idles at zero instances. The engine loads its face model as it starts, so the first photo doesn't wait for it.", source: "engine/hybridge_engine/app.py:39" },
    { title: "Four images at once", body: "A deploy builds the API, engine, web and phone web images in Cloud Build in parallel, from a clean pushed main. No CI minutes are spent.", source: "scripts/deploy/deploy.sh:80" },
  ],
  guards: [
    { title: "Timing says nothing", body: "Sign up and forgot password answer no sooner than 1.5 seconds after the request, so the wait never shows whether an account exists.", source: "api/src/routes/auth.ts:97" },
    { title: "A private engine", body: "Only the API's service account may call the engine. Every deploy checks that a call without a token is refused with a 403.", source: "scripts/deploy/deploy.sh:188" },
    { title: "Sent means locked", body: "Once a case is sent, its photos and analysis can't change, checked again under the case's row lock. The lab sees only the version sent.", source: "api/src/design/service.ts:63" },
  ],
  // GCP billing export, November 2026, net of credits
  // (project-docs/fde-refresh/costs/2026-11-by-project.csv). Billed Nov 11 to 30.
  // No per service split exists for November, so one part.
  cost: {
    total: "$7.88",
    period: "in November",
    method: "Measured from the Google Cloud billing export for November 2026, net of credits, for the whole project. It was billed from November 11 to 30.",
    parts: [
      { label: "Cloud SQL", usd: 4.66 },
      { label: "Vertex AI", usd: 2.64 },
      { label: "Image registry", usd: 0.29 },
      { label: "Secrets, Cloud Run, storage", usd: 0.30 },
    ],
  },
  // Request driven: no scheduler (Cloud Scheduler API is off in the project).
  // A new design: photos to the bucket, the engine's face and teeth, the design saved, back.
  live: {
    mode: "event",
    label: "A new smile design",
    everySeconds: 14,
    path: ["doctors", "phone", "api", "bucket", "api", "engine", "api", "sql", "api", "phone", "doctors"],
    source: "a tester takes the smile photos and asks for a design",
  },
};

export default arch;
