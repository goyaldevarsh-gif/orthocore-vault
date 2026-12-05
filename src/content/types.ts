/**
 * Shared content model.
 *
 * One topic = one set of sections. Each section carries `quick` blocks
 * (on-duty reference) and `detailed` blocks (conceptual learning) side by side,
 * plus `safety` blocks that are shown in BOTH modes, so warnings can never be
 * hidden by the mode switch. There is no second database per mode.
 */

export type DeptId =
  | 'casualty' | 'ward' | 'casting' | 'opd' | 'ot' | 'anatomy'
  | 'biomechanics' | 'imaging' | 'fracture' | 'implants' | 'toolkit';


export type ReviewStatus =
  /** Written from cited sources, not yet checked by a consultant. */
  | 'draft'
  /** Checked by a named consultant on a stated date. */
  | 'consultant-reviewed';

export interface Review {
  status: ReviewStatus;
  /** ISO date the content was last written or updated. */
  updated: string;
  reviewer?: string;
  reviewedOn?: string;
  /** Things a reviewer must specifically check (doses, thresholds, local policy). */
  checkpoints?: string[];
}

export interface Reference {
  id: string;
  /** Formatted citation exactly as published. */
  citation: string;
  /** Edition / version / publication date of the source. */
  version: string;
  url?: string;
  /** What kind of source this is. */
  kind: 'guideline' | 'textbook' | 'paper' | 'course' | 'product-label';
}

export interface FlowNode {
  id: string;
  kind: 'start' | 'action' | 'decision' | 'end';
  text: string;
  /** Expandable explanation for the node. */
  detail?: string;
  /** Shows the node with a red warning style. */
  warn?: boolean;
  next?: string;
  yes?: string;
  no?: string;
}

export interface Flowchart {
  id: string;
  title: string;
  start: string;
  nodes: FlowNode[];
  refs?: string[];
}

export interface Concept {
  understand?: string;
  why?: string;
  principles?: string[];
  application?: string;
  correlation?: string;
}

export interface QuizItem {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export type Block =
  | { t: 'p'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'steps'; title?: string; items: { title: string; text?: string }[] }
  | { t: 'checklist'; id: string; title: string; items: string[] }
  | { t: 'redflag'; title?: string; items: string[] }
  | { t: 'warning'; text: string }
  | { t: 'pearl'; text: string }
  | { t: 'mistakes'; items: string[] }
  | { t: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { t: 'flow'; flow: Flowchart }
  | { t: 'concept'; c: Concept }
  | { t: 'quiz'; items: QuizItem[] }
  | { t: 'figure'; asset: string }
  | { t: 'template'; title: string; text: string }
  | { t: 'tool'; tool: string; label: string }
  | { t: 'link'; topic: string; label?: string }
  | { t: 'evidence'; text: string };

export type SectionKind =
  | 'overview' | 'concepts' | 'anatomy' | 'assessment' | 'investigations'
  | 'classification' | 'management' | 'pathway' | 'checklist' | 'surgical'
  | 'complications' | 'rehab' | 'mistakes' | 'takeaways' | 'detail';

export interface Section {
  id: string;
  kind: SectionKind;
  title: string;
  quick?: Block[];
  detailed?: Block[];
  /** Shown in both modes, always first in the section. */
  safety?: Block[];
  refs?: string[];
}

export interface Topic {
  id: string;
  dept: DeptId;
  title: string;
  /** One-line summary for lists and search results. */
  summary: string;
  /** Abbreviations and alternative names for search. */
  aliases?: string[];
  tags?: string[];
  region?: string;
  /** Order within department. */
  order: number;
  /** Marks a topic that must be found first (e.g. ATLS). */
  startHere?: boolean;
  /** Emergency topics get a red marker in lists. */
  emergency?: boolean;
  sections: Section[];
  related?: string[];
  references: string[];
  review: Review;
}

export interface Department {
  id: DeptId;
  code: string;
  title: string;
  tagline: string;
  icon: string;
  /** Development phase in which the content is planned. */
  phase: number;
  planned: string[];
}

export interface ImageAsset {
  id: string;
  folder: 'anatomy' | 'radiology' | 'fractures' | 'surgical-approaches' | 'casting'
    | 'biomechanics' | 'implants' | 'flowcharts' | 'branding' | 'clinical';
  title: string;
  topic: string;
  /** Production priority: 1 trauma, 2 dressings, 3 implants, 4 other. */
  priority?: 1 | 2 | 3 | 4;
  /** File under /public/assets when available; absent = placeholder. */
  file?: string;
  source?: string;
  licence?: string;
  dimensions: string;
  status: 'needed' | 'brief-ready' | 'generated-unreviewed' | 'licensed' | 'reviewed';
  /** Image-generation brief to hand to ChatGPT when no licensed image exists. */
  brief: string;
  alt: string;
}
