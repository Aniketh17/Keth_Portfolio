import type { Project } from './types';

/**
 * Single source of truth for project content. Every field except the identity
 * fields is optional: the case-study page renders only what exists, so a gap
 * stays a gap instead of becoming filler. To add a project, append an object
 * here; nothing in the 3D scene needs to change.
 */
export const projects: Project[] = [
  {
    id: 'fintree',
    slug: 'fintree-personal-finance-pwa',
    title: 'Fintree: Offline-First Personal Finance PWA',
    shortTitle: 'Fintree',
    eyebrow: 'FULL-STACK · OFFLINE-FIRST · PWA',
    category: 'Full-stack',
    headline: 'Grow your money, one day at a time.',
    summary:
      'Fintree is a private, offline-first personal finance and household app that I designed, built and shipped on my own. It tells me how much is safe to spend until payday and tracks budgets, bills and money between friends. It also handles the kitchen: shopping lists with barcode scanning, a pantry with expiry dates, and recipes matched to what is at home. It works fully offline on an iPhone and costs $0 to host.',
    hook: 'A private, offline-first finance and household app for my iPhone: safe-to-spend until payday, budgets, a scanned pantry and recipes, synced across devices and hosted for $0.',
    problem:
      'A bank balance does not tell me what I can safely spend before the next payday once bills, budgets and a buffer are set aside. I wanted one private app that answers that question, keeps the household side (shopping, pantry, cooking) in the same place, and keeps working with no signal.',
    role: 'Solo: product discovery, UX/UI design, full-stack engineering, testing and deployment. Shipped December 2026 after 10 delivery phases.',
    approach: [
      'A React 19 PWA that reads only from IndexedDB (Dexie), so every screen works offline.',
      'Every write is an idempotent domain operation, applied on the phone first and queued in an outbox.',
      'A Cloudflare Worker (Hono) re-plans each operation with the same shared planner, validates the rows, and writes them to D1 with a change log.',
      'Other devices pull those changes incrementally, and everything syncs on reconnect.',
      'All financial rules are pure functions with unit tests, in a dependency-free core package of an npm-workspaces monorepo.',
    ],
    featureGroups: [
      {
        title: 'Money',
        items: [
          'A ledger of income, expenses, transfers and opening balances. Expenses can be split, with IOUs and settlements between friends.',
          'Safe to spend: how much can go out before the next payday after upcoming bills, budgets and an emergency buffer, with an itemised "how is this worked out?" breakdown.',
          'Budgets per period, recurring bills and income schedules, and balance reconciliation checks.',
        ],
      },
      {
        title: 'Shopping and pantry',
        items: [
          'Shopping lists with camera barcode scanning (ZXing) and product lookup through Open Food Facts, proxied and cached on the server.',
          'One checkout records one expense and stocks the pantry.',
          'Household inventory with lots and first-expiring-first-out consumption, low-stock and expiry alerts, and waste tracking.',
        ],
      },
      {
        title: 'Receipts and recipes',
        items: [
          'On-device receipt OCR with self-hosted Tesseract.js (WebAssembly), a deterministic receipt parser, and receipt-to-transaction matching.',
          'Image uploads verified with SHA-256.',
          'A vegetarian recipe engine that matches recipes to pantry stock, ranks them, adds missing ingredients to the list, and deducts stock when I cook.',
        ],
      },
      {
        title: 'Insights I can trace',
        items: [
          'Period comparisons, monthly trends, an end-of-month balance projection, a "Can I afford it?" check and a weekly allowance.',
          'Every figure returns the records it came from and the assumptions it made.',
        ],
      },
      {
        title: 'My data, recoverable',
        items: ['Full JSON backup, CSV export, and atomic restore into an empty database.', 'Point-in-time recovery through D1 Time Travel.'],
      },
      {
        title: 'Design',
        items: [
          'A custom design system: a glassmorphism "Grove" light theme and a "Dusk" dark theme, with design tokens as CSS custom properties.',
          'Translucent, blurred surfaces with opaque fallbacks for prefers-reduced-transparency.',
          'Bricolage Grotesque and Geist type, a custom SVG logo and generated PWA icons. Mobile-first, built for iPhone and installable to the Home Screen.',
        ],
      },
    ],
    decisionsTitle: 'Engineering decisions',
    decisions: [
      {
        title: 'One planner on both sides',
        body: 'The phone and the server run the same operation planner from a shared package, so they can never disagree about what a write means. The server re-plans every operation instead of trusting the rows it is sent, validates them, and writes them in one atomic batch with a change log.',
      },
      {
        title: 'Money as integer cents',
        body: 'Amounts are stored as integer cents, calendar dates as YYYY-MM-DD, and IDs as UUIDv7. Every financial rule is a pure function with unit tests, so the numbers on screen come from code I can test in isolation.',
      },
      {
        title: 'Offline is the default',
        body: 'The UI never waits on the network: it reads IndexedDB and writes to an outbox. Devices pull changes incrementally, and an end-to-end test runs offline sync across two devices.',
      },
      {
        title: 'Receipts are read on the phone',
        body: 'OCR runs on the device with self-hosted Tesseract.js, so receipt images are read without a third-party OCR service. The WebAssembly OCR and barcode libraries load lazily, and the CSP allows wasm-unsafe-eval only for OCR.',
      },
      {
        title: 'Built for the free tier',
        body: 'Fintree runs at $0 on Cloudflare Workers and D1. Sign-in uses fixed credentials stored as Worker secrets, compared in constant time over SHA-256 digests, which fits the 10 ms CPU limit.',
      },
      {
        title: 'Locked down, even though it is private',
        body: 'An HttpOnly, Secure, SameSite=Strict device cookie; CSRF protection with a custom header and an Origin allow-list; sign-in rate limiting; a strict CSP; no-store, X-Frame-Options: DENY and nosniff headers; and an automated security sweep test over every API route.',
      },
    ],
    outcomes: [
      'Shipped in December 2026, with all 10 delivery phases complete.',
      '269 automated tests (Vitest): 135 for the core domain engine, 63 for the contracts and planner, 47 API integration tests against a real local D1, and 24 for the web data layer.',
      '11 Playwright end-to-end scripts: onboarding, money, dashboard, shopping, pantry, receipts, recipes, insights, offline sync across two devices, an accessibility audit and a visual tour.',
      'axe-core audit (WCAG 2.0, 2.1 and 2.2, A and AA) across 30 screen views in light and dark: 0 violations. It honours reduced motion, labels amounts for screen readers, and keeps inputs at 16px or larger.',
      'Route-level code splitting, lazily loaded WebAssembly, and Workbox precaching so the app opens offline.',
      'One npm run check gate (typecheck, every test, production build) before every deploy. 9 versioned D1 migrations with row-level schema validation.',
      '$0 hosting, entirely on free tiers.',
    ],
    limitations: [
      'Fintree is private and sign-in is required, so there is no public demo. The screenshots are from the running app on an iPhone, with my name redacted and the balance figures replaced by made-up ones.',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'PWA (Workbox)',
      'Cloudflare Workers',
      'D1 (SQLite)',
      'Offline-first (IndexedDB, Dexie)',
      'Tailwind CSS v4',
      'Playwright',
      'Vite',
      'React Router',
      'Zod',
      'Hono',
      'Wrangler',
      'Tesseract.js (WebAssembly OCR)',
      'ZXing (barcode scanning)',
      'Vitest',
      'axe-core',
      'npm workspaces (monorepo)',
      'Lucide icons',
    ],
    image: {
      src: 'fintree/poster.webp',
      alt: 'Three iPhone screens from Fintree in its dark theme: the Today screen with safe to spend, the Cook screen with recipe suggestions, and the Capture sheet. The name is redacted and the balance figures are illustrative.',
      width: 1280,
      height: 800,
    },
    repoUrl: 'https://github.com/Aniketh17/Aurelle',
    status: 'Private · shipped Dec 2026',
    accent: '#13232B',
  },
  {
    id: 'gru',
    slug: 'gru-job-search-assistant',
    title: 'GRU: Private AI Job-Search Assistant',
    shortTitle: 'GRU',
    eyebrow: 'AI / LLM · FULL-STACK · BACKEND',
    category: 'AI / LLM',
    headline: 'The busywork of a job search, done for me. Applying stays mine.',
    summary:
      "GRU is my private AI job-search assistant: it finds fresh jobs, judges them honestly against my resume, tailors my CV for each one, and tracks every application from my inbox, all on Cloudflare's free tier.",
    hook: 'My private AI job-search assistant: it finds fresh jobs, judges them honestly against my resume, tailors my CV for each, and tracks every application from my inbox.',
    problem:
      'Job hunting as a graduate in New Zealand means juggling alerts from Seek, LinkedIn and Indeed, dozens of company careers pages, status emails, interviews and follow-ups. Most of that is busywork. I built GRU to do the busywork so I only do the one thing that matters myself: applying.',
    role: 'Designed, built and deployed by me, Nov 2026 to present.',
    featureGroups: [
      {
        title: 'Finds jobs actively, not just from email',
        items: [
          'Reads job-alert emails (Seek, LinkedIn, Indeed, Trade Me, Jora) and extracts each vacancy.',
          'Checks company careers systems directly through their public job feeds: Greenhouse, Lever, Ashby, Workable, SmartRecruiters and Workday (for example Westpac, BNZ, EROAD, Xero, Rocket Lab and Halter).',
          'A careers-page crawler visits a company’s website, follows its "Careers" link and works out which hiring system it uses.',
          'Also searches Remotive and Hacker News "Who is hiring?" for remote and NZ junior roles.',
          'Filters to graduate, junior developer, data and junior product-manager roles in NZ or remote-friendly locations, posted in the last 7 days.',
        ],
      },
      {
        title: 'Judges every job honestly',
        items: [
          'A 100-point deterministic match score against my resume, with evidence quoted from it.',
          'An Apply / Stretch / Skip verdict with a must-haves table (Meets, Partly or Missing, plus the resume line that proves it) and red flags: citizens or residents only, years required, salary floor.',
          'Detects jobs I have already applied for elsewhere, so I never apply twice.',
        ],
      },
      {
        title: 'Tailors my application, without inventing anything',
        items: [
          'Finds the 8 keywords missing or buried in my CV and the 2 achievements to lead with.',
          'Rewrites my top 3 bullets with AI, then a grounding check in code rejects any number, tool or name that is not already in my resume.',
          'Produces an old-to-new edit list and a tailored LaTeX resume ready for Overleaf.',
          'An apply pack: standard form answers, "why this role / why us" answers built only from my own resume, referral notes, and a proof-of-work idea plus beginner GitHub issues at the company.',
        ],
      },
      {
        title: 'Tracks everything automatically',
        items: [
          'Reads job emails (read-only Gmail) and updates each application’s status: received, assessment, interview, offer, rejected, with undo.',
          'Adds interview times and meeting links to a calendar feed, with a daily report, reminders and phone notifications.',
          'Lets me classify anything unclear from a dropdown.',
        ],
      },
      {
        title: 'Networking',
        items: [
          'A curiosity-first networking CRM: target companies, people, conversation notes, follow-up reminders and weekly goals, with drafted messages that never ask for a job.',
        ],
      },
      {
        title: 'Voice',
        items: ['Talk to GRU: AI chat grounded in my own data, natural text-to-speech, "Hey GRU" on Android and "Hey Siri, GRU brief" on iPhone.'],
      },
    ],
    decisionsTitle: 'How it’s built',
    decisions: [
      {
        title: 'Runs at $0 on the free tier',
        body: 'Every cron run works inside a 10 ms CPU and roughly 40-call budget. Large job feeds are fetched by the browser instead, and a shared daily AI budget stops itself before the free limit.',
      },
      {
        title: 'AI is optional, and never trusted blindly',
        body: 'Every AI rewrite is checked against my resume in code. Untrusted email and web text is never treated as instructions, and the AI can only suggest: I tap to act.',
      },
      {
        title: 'Privacy by design',
        body: 'Personal data is encrypted at rest (AES-GCM), email bodies are never stored, Gmail access is read-only and limited to job mail, and GRU never sends messages or applies for me.',
      },
      {
        title: 'Tested thoroughly',
        body: 'About 300 integration tests, 400+ unit tests and 33 end-to-end browser tests on phone and desktop.',
      },
    ],
    learned: [
      "Decoding Gmail's padded base64 message bodies.",
      'Making LLM output safe to act on.',
      'Keeping everything inside free-tier limits.',
    ],
    limitations: [
      'GRU is a private, single-user app, so there is no live demo. The screenshots are from the running app on a phone, with names redacted; Tailor CV and Network are placeholders until fresh captures are added.',
      'A match score is a decision aid. I always apply myself.',
    ],
    technologies: [
      'TypeScript',
      'React',
      'Cloudflare Workers',
      'Workers AI (Gemma, Llama, Whisper, Aura TTS)',
      'Gmail API (OAuth, read-only)',
      'Vite',
      'Tailwind CSS',
      'Hono',
      'Cloudflare D1 (SQLite)',
      'Cloudflare Cron Triggers',
      'PWA',
      'Vitest',
      'Playwright',
      'Zod',
    ],
    image: {
      src: 'gru/poster.webp',
      alt: 'Three phone screens from GRU: the Today brief, the scored Apply today list, and the Talk to GRU chat. Names are redacted.',
      width: 1280,
      height: 800,
    },
    status: 'Private project, screenshots below',
    accent: '#2F7D6B',
  },
  {
    id: 'imac-advisor',
    slug: 'imac-immunisation-advisor',
    title: 'IMAC Immunisation Advisor',
    shortTitle: 'RAG advisor',
    eyebrow: 'APPLIED AI · RETRIEVAL-AUGMENTED GENERATION',
    category: 'Applied AI',
    headline: 'Useful answers need more than a convincing response.',
    summary:
      'A retrieval-augmented advisor that answers immunisation questions for New Zealand healthcare professionals from official IMAC guidance, with citations, a confidence indicator, and a refusal when the sources do not cover the question.',
    hook: 'Retrieval, reranking and a "no clear answer" path, so the model stays tied to its sources.',
    problem:
      'Clinicians who need an immunisation answer have to search dense handbooks. A general chatbot is fast but will happily answer from memory, which is the wrong failure mode in a clinical setting.',
    whyItMatters:
      'In health information, an answer without a traceable source is a liability. The design goal was an assistant that shows where an answer came from and says so when it cannot find one.',
    role: 'Independent developer, May to June 2026, for the COMPSCI 714 hackathon.',
    contribution: [
      'Built the RAG agent over the NZ Immunisation Handbook, the national vaccination website and other official NZ health resources.',
      'Implemented the two-stage Bi-Encoder and Cross-Encoder retrieval pipeline with confidence scoring.',
      'Implemented PII redaction so personal details are masked before a query reaches the pipeline.',
    ],
    approach: [
      'Guideline documents are parsed and chunked into logical sections.',
      'Each chunk is embedded with all-MiniLM-L6-v2 and stored in a NumPy-backed vector store.',
      'A query is redacted, classified, then matched by cosine similarity to the top 15 candidates.',
      'A cross-encoder (ms-marco-MiniLM-L-6-v2) scores query and chunk together and keeps the top 3.',
      'Azure OpenAI (gpt-5-mini) writes the answer under a clinically guarded prompt, with citations.',
    ],
    decisions: [
      {
        title: 'Two stages instead of one',
        body: 'The bi-encoder is fast but approximate; the cross-encoder is precise but slow. Using the fast model to narrow the field to 15 means the slow one only scores 15 pairs instead of the whole corpus.',
      },
      {
        title: 'Refuse rather than guess',
        body: 'If reranking confidence falls below a threshold, the system returns "the provided sources do not contain sufficient information" instead of generating something plausible.',
      },
      {
        title: 'Redact before retrieval',
        body: 'Queries pass through a regex-based PII engine tuned for the NZ context (NHI numbers, phone numbers, emails, dates of birth, names, addresses) before anything else runs. Age and gender are kept because they matter clinically.',
      },
      {
        title: 'Sessions in PostgreSQL',
        body: 'FastAPI with SQLAlchemy stores chat sessions, so past conversations can be reloaded and deleted, with the deletion cascading to their messages.',
      },
    ],
    features: [
      'Source citations with excerpts from the guidelines',
      'Confidence indicator derived from reranker scores',
      'Query classification by vaccine type, clinical scenario and caller type',
      'Streaming responses over server-sent events, plus background-generated follow-up questions',
      'Persistent chat history with session reload and deletion',
    ],
    diagrams: [
      {
        title: 'From question to cited answer',
        basis: 'documented',
        caption: 'The query path in the IMAC Advisor, as documented in the project README.',
        steps: [
          { label: 'Redact', detail: 'PII masked: NHI, phone, email, DOB, names, addresses.' },
          { label: 'Classify', detail: 'Vaccine type, clinical scenario and caller type.' },
          { label: 'Recall', detail: 'Bi-encoder cosine similarity returns the top 15 chunks.' },
          { label: 'Rerank', detail: 'Cross-encoder scores query and chunk jointly; top 3 kept.' },
          { label: 'Gate', detail: 'Below the confidence threshold the system declines to answer.' },
          { label: 'Answer', detail: 'gpt-5-mini writes a cited answer from the retrieved text only.' },
        ],
      },
    ],
    limitations: [
      'Advisory use only. Answers should always be checked against the official IMAC guidelines.',
      'The confidence indicator reflects how well the retrieved sources matched the question. It does not prove the answer is correct.',
      'Grounding reduces unsupported answers; it does not eliminate them.',
      'No evaluation benchmark is published here.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'NumPy',
      'all-MiniLM-L6-v2',
      'ms-marco cross-encoder',
      'Azure OpenAI',
      'React',
      'Vite',
    ],
    image: {
      src: 'assets/imac_main.webp',
      alt: 'The IMAC Immunisation Advisor: a query, a clinical summary with a confidence badge, and source grounding cards',
      width: 1318,
      height: 805,
    },
    links: [{ label: 'Project documentation', url: 'https://nishhh-03.github.io/COMPSCI-714_Hackathon/' }],
    status: 'Hackathon project',
    accent: '#7568FF',
  },
  {
    id: 'transaction-coding',
    slug: 'transaction-coding',
    title: 'Transaction Coding Assistant',
    shortTitle: 'Transaction coding',
    eyebrow: 'AI-ASSISTED AUTOMATION · HUMAN REVIEW',
    category: 'Applied AI',
    headline: 'Make routine transaction coding easier to review.',
    summary:
      'An AI-assisted transaction-coding system that uses historical transaction patterns to suggest categories for new transactions, with a review path for uncertain cases.',
    hook: 'Suggestions with a confidence signal, and a human decision for anything the system is unsure about.',
    problem:
      'Coding bank transactions into categories is repetitive, and most transactions look like ones that were coded before. The work is in the exceptions.',
    whyItMatters:
      'Automation that hides its uncertainty creates errors that are hard to spot. The useful version speeds up the obvious cases and puts the unclear ones in front of a person.',
    role: 'Built at the WDCC × Figured "The Code Muster" hackathon, 2026.',
    approach: [
      'Learn from historical transaction patterns to propose a category for each new transaction.',
      'Show how confident the suggestion is.',
      'Route uncertain predictions to a review step where a person confirms or corrects them.',
      'Treat transactions that do not fit an existing category as something to review, not force into one.',
    ],
    decisions: [
      {
        title: 'Suggest, then review',
        body: 'The system proposes and a person decides. Confidence decides how much attention a suggestion gets; it is not treated as a guarantee of correctness.',
      },
      {
        title: 'No forced fit',
        body: 'A transaction that matches no known pattern is flagged for review rather than assigned to the nearest category.',
      },
    ],
    diagrams: [
      {
        title: 'The review workflow',
        basis: 'conceptual',
        caption: 'How suggestions and human review fit together.',
        steps: [
          { label: 'Transaction arrives', detail: 'A new bank transaction needs a category.' },
          { label: 'Pattern match', detail: 'Compared with historically coded transactions.' },
          { label: 'Suggest', detail: 'A category is proposed with a confidence indicator.' },
          { label: 'Review', detail: 'Uncertain or unfamiliar cases wait for a person to confirm or correct.' },
        ],
      },
    ],
    achievements: [
      'The team won first place ("Best Solution") at WDCC × Figured "The Code Muster", 2026.',
      'Individually awarded the "Claude Whisperer" award for the best use of AI to understand the problem and engineer the solution.',
    ],
    technologies: [],
    status: 'Hackathon prototype',
    accent: '#D9F477',
  },
  {
    id: 'fit-check',
    slug: 'fit-check',
    title: 'Fit Check — Evidence-Based Application Review',
    shortTitle: 'Fit Check',
    eyebrow: 'ZEIL HACKATHON · APPLIED AI',
    category: 'Applied AI',
    headline: 'Make the next application a more informed decision.',
    summary:
      "A job-application review feature that connects job requirements to evidence in a person's profile, surfaces transferable experience, and asks about gaps instead of guessing.",
    hook: 'Requirement, evidence, explanation. Uncertain claims become questions, never assertions.',
    problem:
      'Reading a job listing, people ask "should I apply?" They overlook relevant experience because an old role used different words, or assume they lack a skill without noticing adjacent experience.',
    whyItMatters:
      'A match percentage hides the reasoning. Showing the evidence behind each requirement lets the applicant decide, and keeps the application honest.',
    role: 'Built independently at a ZEIL hackathon: an individual entry, with no team.',
    approach: [
      'Analyse the job listing and split compound requirements into individual claims.',
      "Retrieve relevant evidence from the applicant's profile for each claim.",
      'Classify each requirement as direct, related, needs confirmation, or not found, and explain why.',
      'Let the applicant use, edit or leave out each claim.',
      'Ask a specific question where evidence needs confirmation.',
      'Compose an application summary using only claims the applicant selected or confirmed.',
    ],
    decisions: [
      {
        title: 'Evidence over scores',
        body: 'There is no match percentage. Each requirement is shown next to the evidence found and an explanation of how they relate.',
      },
      {
        title: 'Retrieved is not confirmed',
        body: 'Facts retrieved from a profile are kept separate from facts the user explicitly confirmed. Only the second kind can be asserted in the summary.',
      },
      {
        title: "Ask, don't guess",
        body: 'Where evidence only hints at a capability, the feature asks a specific clarification question instead of filling the gap.',
      },
      {
        title: 'Unsupported claims stay out',
        body: 'The summary is composed only from selected or confirmed claims. Missing evidence is never turned into claimed experience, and adjacent experience is never described as proof of a different skill.',
      },
    ],
    diagrams: [
      {
        title: 'Requirement to application summary',
        basis: 'conceptual',
        steps: [
          { label: 'Analyse', detail: 'Read the job listing.' },
          { label: 'Split', detail: 'Break compound requirements into single claims.' },
          { label: 'Retrieve', detail: 'Find profile evidence for each claim.' },
          { label: 'Classify', detail: 'Direct, related, needs confirmation, or not found.' },
          { label: 'Explain', detail: 'Show how the evidence relates to the requirement.' },
          { label: 'Decide', detail: 'Applicant uses, edits or leaves out each claim; answers questions.' },
          { label: 'Compose', detail: 'Summary uses only selected or confirmed claims.' },
        ],
      },
    ],
    definitions: {
      title: 'The four review states',
      rows: [
        { term: 'Direct', meaning: "The available evidence states the requirement's core claim." },
        {
          term: 'Related',
          meaning: 'The evidence shows an adjacent activity that supports, but does not establish, the specific requirement.',
        },
        {
          term: 'Needs confirmation',
          meaning: 'The profile hints at the capability or covers only part of the requirement.',
        },
        { term: 'Not found', meaning: 'There is no relevant evidence in the available profile.' },
      ],
    },
    example: {
      title: 'A review, step by step',
      disclaimer:
        'Interface recreated from the project description, on a fictional profile and employer. It is not a screenshot of the product.',
      rows: [
        {
          requirement: 'Built and maintained REST APIs',
          state: 'Direct',
          evidence: '"Designed and shipped REST endpoints for the booking service" (Northwind Logistics, 2023)',
          explanation: 'The profile states the same activity the requirement asks for.',
        },
        {
          requirement: 'Experience with event-driven systems',
          state: 'Related',
          evidence: '"Wrote nightly jobs that consumed order updates from a queue"',
          explanation: 'Working with queues is adjacent to event-driven design but does not establish it.',
        },
        {
          requirement: 'Worked with PostgreSQL in production',
          state: 'Needs confirmation',
          evidence: '"Wrote SQL for the reporting dashboards"',
          explanation: 'This shows SQL work, but not which database engine was used or whether it was in production.',
          question: 'Which database engine did those dashboards run on?',
        },
        {
          requirement: 'Experience deploying to AWS',
          state: 'Not found',
          evidence: 'None in the profile',
          explanation: 'Left out of the summary unless the applicant confirms relevant experience.',
        },
      ],
    },
    principles: [
      'Never invent evidence.',
      'Never turn missing evidence into claimed experience.',
      "Never present a model's interpretation as verification that a claim is true.",
      'Never suggest a guaranteed outcome.',
    ],
    technologies: [],
    status: 'Hackathon prototype',
    accent: '#FF9678',
  },
  {
    id: 'tiny-paws',
    slug: 'tiny-paws',
    title: 'Tiny Paws',
    shortTitle: 'Tiny Paws',
    eyebrow: 'FRONT-END PRODUCT · PET CARE',
    category: 'Product engineering',
    headline: 'A pet-care hub that keeps shopping, services and health records in one place.',
    summary:
      "A responsive pet care and wellness web app combining a store with checkout, service booking, and a medical vault for each companion's health documents.",
    hook: 'Store, services and a document vault for pet health, built as a polished React front end.',
    problem:
      'Pet owners juggle product shopping, vet and grooming services, and scattered vaccination paperwork across different places.',
    role: 'Designed and built the front end.',
    features: [
      'Home page with a vaccine countdown for registered companions',
      'Store with product detail pages and a sliding cart overlay with free-shipping progress',
      'Two-step checkout with form validation and a simulated payment flow',
      'Services page for consultations, grooming, training and boarding',
      'Companion profiles and a medical vault with drag-and-drop uploads linked to a specific pet',
      'Tables that reflow into stacked cards on mobile',
    ],
    approach: [
      'React with React Router, built with Vite.',
      'Cart, pets and documents live in a shared context and persist to localStorage.',
      'Product and service data is mock data in the repository; there is no backend.',
      'Framer Motion handles page transitions and the cart drawer.',
      'Hand-written CSS with design tokens, mobile-first from 320px to 1440px.',
    ],
    decisions: [
      {
        title: 'Front end first',
        body: 'The goal was to get the flows right (cart, checkout, vault) before committing to a backend, so data is mock data and payment is simulated.',
      },
      {
        title: 'One context for shared state',
        body: 'Cart, companions and uploaded documents share one provider, which keeps the cart overlay, checkout and profile consistent.',
      },
    ],
    limitations: [
      'This is a front-end prototype: products are mock data, payment is simulated and accounts are not backed by a server.',
    ],
    technologies: ['React', 'Vite', 'React Router', 'Framer Motion', 'CSS', 'localStorage'],
    image: { src: 'tinypaws/store.webp', alt: 'The Tiny Paws store page', width: 1280, height: 800 },
    repoUrl: 'https://github.com/Aniketh17/Tiny_paws',
    demoUrl: 'https://tiny-paaws.netlify.app/',
    status: 'Front-end prototype',
    accent: '#7BB5AB',
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
export const getProjectById = (id: string): Project | undefined => projects.find((p) => p.id === id);
