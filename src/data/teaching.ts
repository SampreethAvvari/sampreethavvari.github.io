// Teaching Hub content. Add a material here, drop its PDF in /public/teaching/,
// drop a cover at /public/teaching/<slug>.png, then rebuild. Grouped/filtered by
// `stream`, ordered by `addedAt`. See docs/superpowers/specs/2026-06-30-teaching-hub-design.md
export type Stream = "aie" | "mle" | "sde" | "fde";
export type MaterialType = "pdf" | "blog" | "video";

export interface TeachingMaterial {
  slug: string; // URL + stats key, e.g. "ai-engineers-handbook"
  type: MaterialType;
  stream: Stream;
  title: string;
  description: string; // one-line card subtitle ("what this post is")
  whatToExpect: string; // longer paragraph(s) on the page
  cover: string; // /teaching/<slug>.png
  addedAt: string; // ISO date; default sort = newest first
  file?: string; // pdf:   /teaching/<slug>.pdf
  videoUrl?: string; // video: embeddable URL (YouTube/Vimeo)
  body?: string; // blog:  HTML string
  pages?: number; // optional meta for PDFs
  durationMin?: number; // optional meta for videos
}

export const streamMeta: Record<
  Stream,
  { acronym: string; label: string; accent: string }
> = {
  aie: { acronym: "AIE", label: "AI Engineering", accent: "#34D399" },
  mle: { acronym: "MLE", label: "ML Engineering", accent: "#A78BFA" },
  sde: { acronym: "SDE", label: "Software Engineering", accent: "#5B8DEF" },
  fde: { acronym: "FDE", label: "Forward deployed engineering", accent: "#F5A524" },
};

export const STREAM_ORDER: Stream[] = ["aie", "mle", "sde", "fde"];

export const typeMeta: Record<MaterialType, { label: string; icon: string }> = {
  pdf: { label: "PDF", icon: "fas fa-file-pdf" },
  blog: { label: "Blog", icon: "fas fa-pen-nib" },
  video: { label: "Video", icon: "fas fa-play" },
};

export const teaching: TeachingMaterial[] = [
  {
    slug: "intern-courses",
    type: "blog",
    stream: "sde",
    title: "GitHub and Google Cloud at Hybridge, for our intern",
    description:
      "Two hands on courses I wrote for our AI engineering intern, from a first commit to a tagged deploy and a rollback on Google Cloud.",
    whatToExpect:
      "How I taught someone new to Git and to the cloud to ship the way we ship at Hybridge. The courses themselves stay inside the company; this is what is in them, how the practice was set up so nothing real could break, and how it went.",
    cover: "/teaching/intern-courses.png",
    addedAt: "2026-12-16",
    body: `
<h2>Why I wrote them</h2>
<p>Our AI engineering intern joined new to Git and new to Google Cloud. I wanted them shipping the way we ship, on our own rules, without a week of reading and without touching anything a patient or a doctor depends on.</p>
<p>So I wrote two courses, published inside Hybridge on December 4: GitHub at Hybridge and Google Cloud at Hybridge. Each chapter teaches one idea with a picture you can click, then sends you to do it.</p>
<h2>What is inside</h2>
<p><strong>GitHub at Hybridge</strong>, 11 chapters and 9 exercises: Git remembers every version of a folder; a branch is a safe place to work; a pull request is how a branch earns its way into main; when two people change the same line; robots that run when something happens; a version is a name for one exact commit; how a change reaches a treatment coordinator's screen; and shipping a change the Hybridge way.</p>
<p><strong>Google Cloud at Hybridge</strong>, 12 chapters and 12 exercises: one project per app; one billing account that pays for many projects; the rules for patient data; permissions as a list of who, what and where; where every Hybridge app runs; four places data lives; two kinds of front door; how a robot on GitHub is allowed into Google Cloud; knowing what the app did; and leaving the sandbox tidy.</p>
<p>Day one setup is the first exercise: accounts, VS Code with Claude Code, and a sign in routine for every morning.</p>
<h2>Practice that cannot break anything</h2>
<p>Every exercise runs on a small practice app, a cut down estimate tool, in its own private repo and its own Google Cloud project. The intern owns that project and nothing else. It has a $10 budget, and the repo's checks run only on pull requests, so the whole course costs about 30 minutes of GitHub Actions. Every pull request comes to me for review, the same as real work.</p>
<h2>How it went</h2>
<p>Both courses were finished on December 16. The capstone was a real release: a pull request, a version tag, a deploy to Cloud Run, then a rollback drill to the version before it. The first rollback try failed on a typo in the revision name, which the audit log kept, and the second worked. The sandbox cost two cents.</p>
<p>What I would keep: teach on a copy of the real thing, with the real rules, where a mistake costs two cents.</p>
`,
  },
  {
    slug: "the-rag-compass",
    type: "pdf",
    stream: "aie",
    title: "The RAG Compass",
    description:
      "A visual, first principles masterclass on retrieval: one mental model that runs from a bare baseline to what the best companies ship in production.",
    whatToExpect:
      "Everything in retrieval maps to one mental model, the five station compass, and this volume walks it end to end. It moves from the simplest baseline to agentic retrieval, weighs vector, graph, and vectorless approaches, tears down how real companies run RAG in healthcare, legal, and finance, and names the places where people usually go wrong. It closes with a 45 question interview dojo so you can test yourself on all of it.",
    cover: "/teaching/the-rag-compass.png",
    addedAt: "2026-07-08",
    file: "/teaching/the-rag-compass.pdf",
    pages: 105,
  },
  {
    slug: "ai-engineers-handbook",
    type: "pdf",
    stream: "aie",
    title: "The AI Engineer's Handbook",
    description:
      "A working guide to building AI systems that ship: retrieval, agents, evaluation, and everything around them.",
    whatToExpect:
      "Written for engineers who have to put AI in front of real users. It covers retrieval that stays grounded, deciding when an agent earns its complexity, evaluating systems you cannot fully predict, and the habits that keep them reliable once people depend on them. Everything here is drawn from work that runs in production.",
    cover: "/teaching/ai-engineers-handbook.png",
    addedAt: "2026-06-30",
    file: "/teaching/ai-engineers-handbook.pdf",
  },
];

// Build-time guard: every entry has the content field matching its type.
for (const m of teaching) {
  const ok =
    m.type === "pdf" ? !!m.file : m.type === "video" ? !!m.videoUrl : !!m.body;
  if (!ok) {
    throw new Error(
      `teaching: "${m.slug}" (${m.type}) is missing its content field (file/videoUrl/body)`,
    );
  }
}
