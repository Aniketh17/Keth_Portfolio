/**
 * Inspectable regions and illustrative specimens. Everything here carries a `basis` so the page can say how
 * much to trust it:
 *   visible     is readable in the real screenshot itself
 *   documented  comes from the project's own README (not visible in the image)
 *   synthetic   an illustration on invented data; not a screenshot of the product
 */

export type Basis = 'visible' | 'documented' | 'synthetic';

export const BASIS_LABEL: Record<Basis, string> = {
  visible: 'Visible in the screenshot',
  documented: 'Documented in the project README',
  synthetic: 'Illustration on synthetic data',
};

/* ---------------- Tiny Paws: real captures of the running prototype ---------------- */

export interface JourneyStep {
  id: string;
  label: string;
  image: string;
  alt: string;
  /** What kind of thing the visitor is looking at, kept explicit so a prototype stays identifiable as one. */
  tags: { text: string; kind: 'implemented' | 'mock' | 'simulated' }[];
  note: string;
}

export const JOURNEY: JourneyStep[] = [
  {
    id: 'store',
    label: 'Browse',
    image: 'tinypaws/store.webp',
    alt: 'The Tiny Paws store with category filters and product cards',
    tags: [
      { text: 'Implemented UI', kind: 'implemented' },
      { text: 'Mock data', kind: 'mock' },
    ],
    note: 'Dogs and cats toggle, category filters and product cards. The catalogue is mock data kept in the repository; there is no backend.',
  },
  {
    id: 'cart',
    label: 'Basket',
    image: 'tinypaws/cart.webp',
    alt: 'The Tiny Paws basket drawer with two items and a total',
    tags: [
      { text: 'Implemented UI', kind: 'implemented' },
      { text: 'Persists in the browser', kind: 'implemented' },
    ],
    note: 'An off-canvas basket with quantity controls and a running total. Cart state lives in a shared React context and is saved to localStorage.',
  },
  {
    id: 'checkout',
    label: 'Checkout',
    image: 'tinypaws/checkout.webp',
    alt: 'The Tiny Paws two-step checkout, shipping details step',
    tags: [
      { text: 'Implemented UI', kind: 'implemented' },
      { text: 'Simulated payment', kind: 'simulated' },
    ],
    note: 'A two-step flow: shipping details with validation, then payment. The payment step is a simulation; no money moves and nothing is sent to a server.',
  },
  {
    id: 'vault',
    label: 'Medical vault',
    image: 'tinypaws/vault.webp',
    alt: 'The Tiny Paws profile page with companion cards and the medical vault upload area',
    tags: [
      { text: 'Implemented UI', kind: 'implemented' },
      { text: 'Stored in the browser', kind: 'mock' },
    ],
    note: 'Companion profiles and an upload area that links each document to a specific pet. Records are kept in browser storage, not on a server.',
  },
];

/* ---------------- Phone apps (GRU, Fintree): real screens of the running app, with personal details redacted ---------------- */

export interface PhoneScreen {
  id: string;
  label: string;
  image: string;
  alt: string;
  tags: { text: string; kind: 'implemented' | 'mock' | 'simulated' }[];
  note: string;
}

const GRU_TAGS: PhoneScreen['tags'] = [
  { text: 'Real app, on a phone', kind: 'implemented' },
  { text: 'Names redacted', kind: 'mock' },
];
/** Placeholder tiles stand in until a fresh capture of the current version is added at the same path. */
const GRU_PLACEHOLDER: PhoneScreen['tags'] = [{ text: 'Screenshot coming', kind: 'mock' }];

export const GRU_SCREENS: PhoneScreen[] = [
  {
    id: 'today',
    label: 'Today',
    image: 'gru/1.webp',
    alt: 'GRU Today screen on a phone: a morning brief with emails to review and jobs to apply for, and a pipeline of application counts',
    tags: GRU_TAGS,
    note: 'The morning brief: mail waiting for review, fresh jobs to apply for, and the pipeline from applied to offer. A name in the greeting is redacted.',
  },
  {
    id: 'apply',
    label: 'Apply today',
    image: 'gru/3.webp',
    alt: 'GRU Apply today list on a phone: job vacancies scored out of 100 with strong and good labels, employer names redacted',
    tags: GRU_TAGS,
    note: 'Fresh jobs from alert emails and careers feeds, each scored out of 100 against my resume, best first. A score is a decision aid; I always apply myself. Employer names are redacted.',
  },
  {
    id: 'tailor',
    label: 'Tailor CV',
    image: 'gru/tailor.webp',
    alt: 'Placeholder for the GRU Tailor CV tab: screenshot coming soon',
    tags: GRU_PLACEHOLDER,
    note: 'Tailor CV: the missing keywords, the achievements to lead with, and AI-rewritten bullets that a code check rejects if they add any number, tool or name not already in my resume. Ends in an old-to-new edit list and a LaTeX resume.',
  },
  {
    id: 'network',
    label: 'Network',
    image: 'gru/network.webp',
    alt: 'Placeholder for the GRU Network page: screenshot coming soon',
    tags: GRU_PLACEHOLDER,
    note: 'A curiosity-first networking CRM: target companies, people, conversation notes, follow-up reminders and weekly goals. Drafted messages never ask for a job.',
  },
  {
    id: 'activity',
    label: 'Recent activity',
    image: 'gru/2.webp',
    alt: 'GRU recent activity list on a phone: applications with Applied and Rejected status chips, company names redacted',
    tags: GRU_TAGS,
    note: 'Each application carries a status that GRU keeps current from the job mail it reads: received, assessment, interview, offer, rejected, with undo. Company names are redacted.',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    image: 'gru/4.webp',
    alt: 'GRU calendar on a phone: a month view with today highlighted and an option to subscribe from a phone calendar',
    tags: GRU_TAGS,
    note: 'Interview times and meeting links land on a calendar feed that a phone calendar can subscribe to.',
  },
  {
    id: 'week',
    label: 'Last 7 days',
    image: 'gru/5.webp',
    alt: 'GRU weekly summary on a phone: counts for applications, replies, interviews, rejections, tasks and jobs from alerts',
    tags: GRU_TAGS,
    note: 'A weekly summary of applications, replies, interviews and tasks, so the pipeline is visible at a glance.',
  },
  {
    id: 'chat',
    label: 'Talk to GRU',
    image: 'gru/6.webp',
    alt: 'Talk to GRU chat on a phone: an assistant message summarising mail and a top-scored job, with suggestion chips and a microphone button',
    tags: GRU_TAGS,
    note: 'AI chat grounded in my own data, with natural text-to-speech. Untrusted email text is never treated as instructions, and the AI can only suggest: I tap to act. Names are redacted.',
  },
];

const FINTREE_TAGS: PhoneScreen['tags'] = [
  { text: 'Real app, on an iPhone', kind: 'implemented' },
  { text: 'Dark theme', kind: 'mock' },
];

export const FINTREE_SCREENS: PhoneScreen[] = [
  {
    id: 'today',
    label: 'Today',
    image: 'fintree/today.webp',
    alt: 'Fintree Today screen on an iPhone, dark theme: a safe-to-spend card until the next payday with a "How is this worked out?" link, and budgets for transport, eating out and groceries. The name is redacted and the balance figures are illustrative.',
    tags: [...FINTREE_TAGS, { text: 'Name redacted', kind: 'mock' }, { text: 'Illustrative figures', kind: 'mock' }],
    note: 'Safe to spend: how much can go out before the next payday once upcoming bills, budgets and an emergency buffer are set aside, with an itemised "how is this worked out?" breakdown. Below it, this period’s budgets.',
  },
  {
    id: 'capture',
    label: 'Capture',
    image: 'fintree/capture.webp',
    alt: 'Fintree Capture sheet on an iPhone: options for expense, income, someone paid for me, transfer, balance check, and scan receipt or bill',
    tags: FINTREE_TAGS,
    note: 'One button records anything: an expense (split with friends if they owe a share), income, an IOU, a transfer, a balance check against the bank app, or a receipt read on the phone. Each one is an idempotent operation, applied locally first and synced later.',
  },
  {
    id: 'pantry',
    label: 'Pantry',
    image: 'fintree/pantry.webp',
    alt: 'Fintree Pantry screen on an iPhone: Add and Scan buttons, filters for expiring soon and running low, and a list of items with use-by dates and quantities',
    tags: FINTREE_TAGS,
    note: 'Household inventory with use-by dates, consumed first-expiring-first-out, with low-stock and expiry alerts. Scan adds items by barcode with the camera.',
  },
  {
    id: 'cook',
    label: 'Cook',
    image: 'fintree/cook.webp',
    alt: 'Fintree Cook screen on an iPhone: suggested vegetarian recipes with cooking time, the one missing ingredient and its approximate cost',
    tags: FINTREE_TAGS,
    note: 'Vegetarian recipes matched to what is at home and ranked, each showing what is missing and roughly what it costs. Missing ingredients go to the shopping list, and cooking deducts the stock.',
  },
];
