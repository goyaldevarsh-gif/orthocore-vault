/**
 * Examination guides (OPD): one guide per body area, one card per test.
 * Same card layout everywhere: how to do it, positive finding, what it means,
 * what to do next, pitfalls. A figure always carries a "Courtesy:" credit line.
 * Sensitivity and specificity are shown only where a named source states them.
 */
export interface ExamFigure { src: string; caption: string; credit: string }

export interface ExamTest {
  id: string;
  name: string;
  /** Other names the test goes by, used in search. */
  alias?: string[];
  /** Heading the test sits under, in the order of a normal examination. */
  group: 'Look' | 'Feel' | 'Move' | 'Special tests' | 'Nerves and power' | 'Child';
  /** Quick view: one line each. */
  quick: { finding: string; meaning: string; next: string };
  /** Patient and examiner position, one sentence. */
  position: string;
  steps: string[];
  /** What a positive (abnormal) result looks like. */
  positive: string;
  /** What a normal result looks like. */
  normal?: string;
  /** What the finding tells you. */
  means: string[];
  /** What to do next. */
  next: string[];
  pitfalls: string[];
  /** Only where a named source states numbers. */
  accuracy?: { text: string; ref: string };
  figures?: ExamFigure[];
  /** A figure we could not source: shown as a clear placeholder. */
  figneed?: { what: string; suggest: string }[];
  ref: string;
}

export interface ExamTogether { finding: string; points: string; next: string }

export interface ExamGuide {
  id: string;
  title: string;
  /** Topic this guide belongs to (a "How to examine" link is shown there). */
  topic: string;
  /** Other topics that should also link here. */
  alsoTopics?: string[];
  summary: string;
  aliases: string[];
  updated: string;
  /** Plain-English order of the whole examination. */
  order: string[];
  flags: string[];
  /** Guideline statements (graded where the source grades). */
  recs?: { org: string; strength?: string; text: string; ref: string }[];
  tests: ExamTest[];
  together: ExamTogether[];
  refs: string[];
  /** Points a reviewer should check first (shown on the Review checklist). */
  verify: string[];
  /** Figures or content we could not source. */
  gaps: string[];
}
