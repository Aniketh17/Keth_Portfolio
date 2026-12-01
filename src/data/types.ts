export interface ProjectLink {
  label: string;
  url: string;
}

export interface FlowStep {
  label: string;
  detail: string;
}

export interface Diagram {
  title: string;
  /** documented: taken from the project's own README or code. conceptual: described in the brief, not verified against code. */
  basis: 'documented' | 'conceptual';
  caption?: string;
  steps: FlowStep[];
}

/** A labelled comparison table, e.g. the Fit Check review states. */
export interface DefinitionRow {
  term: string;
  meaning: string;
}

export interface EvidenceExample {
  title: string;
  disclaimer: string;
  rows: { requirement: string; state: string; evidence: string; explanation: string; question?: string }[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  /** Short title for cards, nav and Milo's labels. */
  shortTitle: string;
  eyebrow: string;
  category: string;
  headline: string;
  summary: string;
  /** The one-line "why look at this" shown on the preview card. */
  hook: string;
  problem?: string;
  whyItMatters?: string;
  role?: string;
  contribution?: string[];
  approach?: string[];
  decisions?: { title: string; body: string }[];
  /** Heading for the decisions block. Defaults to "Decisions and trade-offs". */
  decisionsTitle?: string;
  features?: string[];
  /** Features in named groups, shown as "Key features" when a flat list would be too long to scan. */
  featureGroups?: { title: string; items: string[] }[];
  tradeoffs?: string[];
  outcomes?: string[];
  achievements?: string[];
  limitations?: string[];
  /** Short reflections, shown as "What I learned". */
  learned?: string[];
  diagrams?: Diagram[];
  definitions?: { title: string; rows: DefinitionRow[] };
  example?: EvidenceExample;
  principles?: string[];
  technologies: string[];
  /** Optional: a missing image never breaks the page; the card falls back to a typographic tile. */
  image?: { src: string; alt: string; width?: number; height?: number };
  repoUrl?: string;
  demoUrl?: string;
  links?: ProjectLink[];
  /** Short status chip such as "Hackathon prototype". */
  status?: string;
  /** Accent used for this project's own visual identity on its case study. */
  accent: string;
}

export interface TimelineItem {
  id: string;
  /** Start and end as fractional years, for the ruler. Only where the dates are known. */
  span?: [number, number];
  /** A single point in time (year only), for achievements. */
  at?: number;
  kind: 'work' | 'education' | 'achievement';
  title: string;
  org: string;
  period: string;
  points: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  items: { name: string; usedIn?: string; evidence?: { projectId: string; focusId: string; label: string } }[];
}
