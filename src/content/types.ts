/**
 * OrthoCore Vault content model (v2, guideline-based).
 *
 * Every condition uses the same numbered section list so a reader always knows
 * where to look. Each section has Quick blocks (rapid clinical reference) and
 * optional Detailed blocks (comprehensive learning). Blocks marked `always`
 * show in both modes, so safety points never disappear with the mode switch.
 *
 * Rule: a treatment recommendation is written as a `rec` block and MUST carry
 * a reference id that exists in references.ts. Tests enforce this.
 */

export type Area = 'trauma' | 'cold';

export type RefKind = 'guideline' | 'trial' | 'review' | 'consensus' | 'textbook' | 'reference';

export interface Reference {
  id: string;
  /** Short label shown inline, e.g. "AAOS/ASSH 2020". */
  short: string;
  citation: string;
  kind: RefKind;
  year: number;
  url?: string;
}

export type Strength = 'Strong' | 'Moderate' | 'Limited' | 'Consensus' | 'Standard' | 'Expert consensus';

export type Block =
  | { t: 'p'; text: string; always?: boolean }
  | { t: 'list'; items: string[]; ordered?: boolean; always?: boolean }
  | { t: 'table'; caption?: string; head: string[]; rows: string[][]; credit?: string; always?: boolean }
  /** A recommendation from a named guideline or trial, in our own words. */
  | { t: 'rec'; org: string; strength?: Strength; text: string; ref: string; always?: boolean }
  | { t: 'warn'; text: string; always?: boolean }
  | { t: 'pearl'; text: string; always?: boolean }
  /** "Why it matters": fundamentals tied to a clinical decision. */
  | { t: 'why'; text: string; always?: boolean }
  /** A figure from a published source, stored in public/figures/. Credit line is mandatory. */
  | { t: 'figure'; src: string; caption: string; credit: string; always?: boolean; /** Key picture: stays in Quick even when the topic has a Quick card. */ quick?: boolean }
  /** A figure we still need: shown as a clear placeholder until the owner supplies it. */
  | { t: 'figneed'; what: string; suggest: string; always?: boolean }
  | { t: 'steps'; items: { title: string; text?: string }[]; always?: boolean }
  | { t: 'pathway'; id: string; label: string; always?: boolean }
  /** A link to another screen (a tool or topic). */
  | { t: 'link'; to: string; label: string; sub?: string; always?: boolean }
  /** Tappable 3 x 3 grid: flexion gap against extension gap, with an animated drawing of the fix (data in gaps.ts). */
  | { t: 'gapgrid'; always?: boolean; /** The picture of the Quick page. */ quick?: boolean }
  /** Ordered steps in tabs, each tagged with the gap it opens. */
  | { t: 'ladder'; title: string; tabs: { label: string; tight: string; steps: LadderStep[]; note?: string }[]; credit: string; always?: boolean }
  /** Lines worth memorising: a short hook and what it stands for. */
  | { t: 'remember'; title?: string; items: { hook: string; text: string }[]; credit?: string; always?: boolean }
  /** "If you see X, do Y" rows. */
  | { t: 'ifthen'; title: string; items: { if: string; then: string; why?: string }[]; credit?: string; always?: boolean };

export interface LadderStep { name: string; gap: 'start' | 'ext' | 'flex' | 'both' | 'last'; text: string; /** Label shown instead of the gap name; `gap` then only sets the colour. */ tag?: string }

export interface QuickCard {
  /** What to look for: history, examination, imaging. */
  look: string[];
  /** What to do. */
  act: string[];
  /** Red flags: when to escalate. */
  flags: string[];
  /** Key numbers: cut-offs, times, doses, angles. */
  numbers: string[];
  /** The guideline(s) and version this summary rests on, shown as a line under the card title. */
  basis?: string;
}

export interface Section {
  /** Stable id, one of SECTION_KINDS. Practical guides use 'guide' with their own id and title. */
  kind: SectionKind;
  /** Guides only: anchor id (kebab-case). */
  id?: string;
  /** Guides only: section heading. */
  title?: string;
  quick: Block[];
  detailed?: Block[];
  refs?: string[];
}

export type SectionKind =
  | 'fundamentals' | 'evaluation' | 'imaging' | 'classification' | 'decision'
  | 'surgical' | 'postop' | 'rehab' | 'complications' | 'guidelines' | 'references' | 'guide';

export const SECTION_TITLES: Record<SectionKind, string> = {
  fundamentals: 'Fundamentals & Anatomy',
  evaluation: 'Clinical Evaluation',
  imaging: 'Investigations & Imaging',
  classification: 'Classification',
  decision: 'Treatment Decision',
  surgical: 'Surgical Management',
  postop: 'Postoperative Protocol',
  rehab: 'Rehabilitation',
  complications: 'Complications',
  guidelines: 'Guidelines & Evidence',
  references: 'References & Further Reading',
  guide: 'Section'
};

export const sectionTitle = (s: Section) => s.title ?? SECTION_TITLES[s.kind];
export const sectionAnchor = (s: Section) => s.id ?? s.kind;

export const SECTION_ORDER: SectionKind[] = [
  'fundamentals', 'evaluation', 'imaging', 'classification', 'decision',
  'surgical', 'postop', 'rehab', 'complications', 'guidelines', 'references'
];

export interface Topic {
  id: string;
  title: string;
  area: Area;
  /** Category id from taxonomy.ts (e.g. 'upper-limb', 'sports'). */
  category: string;
  /** Region / group inside the category (e.g. 'Wrist', 'Knee'). */
  region: string;
  /** Breadcrumb label, e.g. "Cold Orthopaedics / Knee / Sports". */
  crumb: string;
  summary: string;
  aliases?: string[];
  /** 'condition' (default) uses the 11 numbered sections; 'guide' is a practical how-to with its own sections. */
  format?: 'condition' | 'guide';
  /** 'full' topics have content; 'stub' topics are planned placeholders. */
  status: 'full' | 'stub';
  updated?: string;
  /** Short tags shown under the title on cards. */
  badges?: string[];
  keyPoints?: string[];
  /** Quick view: a purpose-written bedside summary, 7-8 lines in four labelled rows. Every line restates something already in the topic. */
  quickCard?: QuickCard;
  sections?: Section[];
  refs?: string[];
  /** Points the reviewing consultant should check first (shown on the Review checklist). */
  verify?: string[];
  /** Built-in review flag; a team editor's "Verified" (Verify card) overrides it. */
  review?: { status: 'draft' | 'consultant-reviewed'; reviewer?: string; reviewedOn?: string };
}

export interface Category {
  id: string;
  area: Area;
  title: string;
  subtitle: string;
  icon: string;
  /** Regions in display order; topics are grouped by these. */
  regions?: string[];
  /** Secondary ("Other trauma categories") list. */
  secondary?: boolean;
}

export interface Guideline {
  id: string;
  org: string;
  title: string;
  year: number;
  country: string;
  subspecialty: string;
  type: 'Clinical practice guideline' | 'Audit standard' | 'Consensus statement' | 'Guideline';
  status: 'Current' | 'Under review' | 'Superseded';
  url: string;
  topics?: string[];
  ref?: string;
}

export interface EvidenceItem {
  id: string;
  date: string;
  kind: 'Trial' | 'Guideline' | 'Consensus';
  title: string;
  takeaway: string;
  ref: string;
  topics: string[];
}

export interface PathNode {
  id: string;
  q?: string;
  options?: { label: string; to: string }[];
  /** End node. */
  result?: string;
  tone?: 'ok' | 'warn' | 'op';
  ref?: string;
}

export interface Pathway {
  id: string;
  title: string;
  topic: string;
  summary: string;
  start: string;
  nodes: PathNode[];
}
