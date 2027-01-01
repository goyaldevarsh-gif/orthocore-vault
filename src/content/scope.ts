import { PACKS } from './packs';

/**
 * Live scope (Dec 2026 pivot): OrthoCore Vault is now knee and hip arthroplasty only.
 * Everything else (trauma, spine, shoulder, paediatrics, sports, ...) is fully built and kept in the repo,
 * but is not shown in Home, menu, search, categories, tools, pathways, guidelines, evidence or Topic of the Day.
 * It is saved, not deleted. To bring something back, add its id to the matching list below.
 * (Before this pivot, 18 niche topics were hidden by a deny-list; see git history of this file.)
 */
export const VISIBLE_TOPIC_IDS: ReadonlySet<string> = new Set([
  'hip-osteoarthritis-tha', 'hip-avn',
  'tka-approaches', 'tka-bone-cuts-alignment', 'tka-component-rotation', 'tka-gap-balancing', 'tka-patella-final-checks', 'tka-deformity-correction',
  ...PACKS.map((x) => x.topic.id)
]);

/** Categories shown in the app. Planned (stub) topics are not shown until built. */
export const VISIBLE_CATEGORY_IDS: ReadonlySet<string> = new Set(['knee-arthroplasty', 'hip-arthroplasty', 'arthroscopy', 'trauma-track', 'sports-medicine-track', 'rehab-track', 'metabolic-track', 'infection-track', 'radiology-track', 'opd-track', 'oncology-track', 'drug-library', 'paeds-track']);

export const LIVE_CALC_IDS: ReadonlySet<string> = new Set(['wells-dvt', 'cpak', 'insall-salvati', 'cup-position', 'icm-2018', 'msis-2011', 'allowable-blood-loss', 'harris-hip', 'bmi', 'hip-offset-lld', 'charlson', 'caprini', 'padua', 'stop-bang', '4at', 'cfs', 'cockcroft-gault', 'rcri', 'canal-flare-index', 'spinopelvic', 'gap-planner', 'oxford-score', 'womac-normalised', 'fjs-12', 'kss-1989', 'ebjis-2021', 'pji-risk', 'klic', 'crime80', 'poly-wear', 'avn-decision',
  // trauma tools, brought back Dec 2026 (each checked, see `check` on the tool)
  'mess', 'gustilo', 'compartment', 'nhfs', 'lrinec', 'kocher', 'ottawa-ankle', 'ottawa-knee', 'c-spine', 'tad', 'drf-check', 'tlics', 'asia', 'sins', 'slic', 'isncsci-totals', 'joa-cervical', 'mirels', 'fnclcc-grade', 'cts6', 'beighton',
  // sports medicine tools
  'limb-symmetry', 'lysholm-score', 'score-change', 'acl-tunnel-length', 'tka-cut-check',
  // rehabilitation tools
  'rehab-weight-bearing', 'mbd-tscore', 'ra-classification-2010', 'ra-cdai-sdai', 'gout-classification-2015', 'ra-craniocervical', 'mbd-ca-phosphate', 'axspa-asas', 'psa-caspar', 'rehab-side-difference', 'rehab-aid-height',
  // radiology and imaging tools
  'rad-cervical-check', 'rad-meyerding', 'rad-shoulder-check', 'rad-elbow-check', 'rad-wrist-check', 'rad-child-hip-check', 'rad-sufe-check', 'rad-ankle-check', 'rad-foot-check', 'rad-child-foot-check']);
export const LIVE_PATHWAY_IDS: ReadonlySet<string> = new Set(['knee-surgery-pathway', 'hip-pain-pathway', 'hip-oa-treatment', 'avn-pathway']);
export const LIVE_GUIDELINE_IDS: ReadonlySet<string> = new Set(['g-nice-ng226', 'g-nice-ng89', 'g-nice-ng125']);
