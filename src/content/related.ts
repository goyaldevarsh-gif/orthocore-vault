import { CALC_MAP } from './calculators';
import { INJURY_MAP } from './immobilisation';
import { TOPIC_MAP, isVisibleTopic } from './index';
import { OVERLAPS } from './overlaps';

/**
 * "Use now" links shown inside a topic: the calculators, splint-finder entries, pathways and
 * neighbouring topics a resident reaches for next. Kept here (not inside each topic file) so
 * links can be added without touching clinical content. Tests check every id exists.
 */
export interface Related { calc?: string[]; finder?: string[]; pathway?: string[]; topic?: string[] }

export const RELATED: Record<string, Related> = {
  'opd-cauda-equina-guide': { topic: ['opd-back-leg-pain-guide', 'trauma-spine-first-guide', 'trauma-spine-ward-guide', 'rad-lumbar-spine-guide'] },
  'opd-spondylolisthesis-guide': { calc: ['rad-meyerding'], topic: ['rad-lumbar-spine-guide', 'opd-back-leg-pain-guide', 'opd-cauda-equina-guide'] },
  'opd-scoliosis-guide': { topic: ['rad-lumbar-spine-guide', 'opd-back-leg-pain-guide', 'opd-spondylolisthesis-guide'] },
  'trauma-spine-ward-guide': { calc: ['asia'], topic: ['trauma-spine-first-guide', 'pressure-ulcers', 'vte-prophylaxis', 'opd-cauda-equina-guide'] },
  'primary-survey': { calc: ['c-spine', 'asia', 'gustilo'], topic: ['pelvic-ring-injury', 'open-fracture-management'] },
  'open-fracture-management': { calc: ['gustilo', 'mess'], topic: ['wound-dressings', 'npwt', 'tibial-shaft-fracture'] },
  'compartment-syndrome': { calc: ['compartment'], topic: ['tibial-shaft-fracture', 'forearm-shaft-fracture'] },
  'pelvic-ring-injury': { topic: ['primary-survey', 'vte-prophylaxis'] },
  'neck-of-femur-fracture': { calc: ['nhfs', 'tad'], topic: ['vte-prophylaxis', 'pressure-ulcers'] },
  'intertrochanteric-fracture': { calc: ['nhfs', 'tad'], topic: ['neck-of-femur-fracture', 'vte-prophylaxis'] },
  'subtrochanteric-fracture': { calc: ['nhfs'], topic: ['intertrochanteric-fracture', 'femoral-shaft-fracture'] },
  'femoral-shaft-fracture': { finder: ['femoral-shaft'], topic: ['traction-thomas-splint', 'open-fracture-management'] },
  'tibial-shaft-fracture': { calc: ['gustilo'], finder: ['tibial-shaft'], topic: ['compartment-syndrome', 'open-fracture-management'] },
  'ankle-fracture': { calc: ['ottawa-ankle'], finder: ['ankle-stable'], topic: ['casts-and-slabs'] },
  'distal-radius-fracture': { calc: ['drf-check'], pathway: ['drf-decision'], finder: ['distal-radius-adult'], topic: ['carpal-tunnel'] },
  'scaphoid-fracture': { finder: ['scaphoid'], topic: ['distal-radius-fracture'] },
  'forearm-shaft-fracture': { finder: ['forearm-both-bone-adult'], topic: ['compartment-syndrome'] },
  'humeral-shaft-fracture': { finder: ['humeral-shaft'] },
  'clavicle-fracture': { finder: ['clavicle-midshaft'] },
  'thoracolumbar-fracture': { calc: ['tlics', 'asia'], topic: ['lumbar-disc-herniation'] },
  'supracondylar-humerus-child': { finder: ['supracondylar-i'], topic: ['physeal-injury', 'non-accidental-injury'] },
  'physeal-injury': { topic: ['supracondylar-humerus-child', 'paeds-forearm-fracture'] },
  'paeds-forearm-fracture': { finder: ['paeds-forearm-cast', 'torus-radius'], topic: ['non-accidental-injury'] },
  'non-accidental-injury': { topic: ['physeal-injury', 'paeds-forearm-fracture'] },
  'acl-injury': { calc: ['ottawa-knee'], pathway: ['acl-decision'] },
  'knee-osteoarthritis': { calc: ['ottawa-knee'] },
  'carpal-tunnel': { calc: ['cts6'], topic: ['distal-radius-fracture'] },
  'lumbar-disc-herniation': { calc: ['asia'] },
  'casts-and-slabs': { topic: ['traction-thomas-splint', 'compartment-syndrome'] },
  'traction-thomas-splint': { finder: ['femoral-shaft'], topic: ['femoral-shaft-fracture', 'pin-site-care'] },
  'wound-dressings': { topic: ['npwt', 'pin-site-care', 'open-fracture-management'] },
  'npwt': { topic: ['wound-dressings', 'open-fracture-management'] },
  'ward-round': { calc: ['wells-dvt'], topic: ['vte-prophylaxis', 'postop-fever', 'pressure-ulcers', 'pin-site-care', 'wound-dressings'] },
  'vte-prophylaxis': { calc: ['wells-dvt'], topic: ['neck-of-femur-fracture', 'ward-round'] },
  'postop-fever': { calc: ['lrinec'], topic: ['ward-round', 'pin-site-care', 'wound-dressings'] },
  'pressure-ulcers': { topic: ['ward-round', 'wound-dressings'] },
  'pin-site-care': { topic: ['wound-dressings', 'traction-thomas-splint'] },
  'scopy-acl-graft-guide': { topic: ['scopy-acl-decide-guide', 'scopy-acl-single-bundle-guide', 'scopy-acl-double-bundle-guide', 'scopy-acl-revision-guide'] },
  'scopy-acl-fixation-guide': { topic: ['scopy-acl-graft-guide', 'scopy-acl-single-bundle-guide', 'scopy-acl-allinside-guide', 'scopy-acl-revision-guide'] },
  'scopy-acl-length-guide': { topic: ['scopy-acl-fixation-guide', 'scopy-acl-instruments-guide', 'scopy-acl-single-bundle-guide', 'scopy-acl-allinside-guide'], calc: ['acl-tunnel-length'] },
  'scopy-acl-instruments-guide': { topic: ['scopy-instrument-set-guide', 'scopy-acl-single-bundle-guide', 'scopy-acl-fixation-guide', 'scopy-acl-allinside-guide'] },
  'scopy-acl-allinside-guide': { topic: ['scopy-acl-decide-guide', 'scopy-acl-graft-guide', 'scopy-acl-single-bundle-guide', 'scopy-acl-revision-guide'] },
  'scopy-knee-fracture-guide': { topic: ['trauma-tibial-plateau-guide', 'scopy-knee-view-guide', 'scopy-acl-decide-guide'] },
  'trauma-full-cast-guide': { topic: ['trauma-slab-upper-guide', 'trauma-slab-lower-guide', 'trauma-cast-care-guide', 'trauma-compartment-guide'] },
  'trauma-traction-guide': { topic: ['trauma-femoral-shaft-guide', 'trauma-hip-fracture-guide', 'trauma-slab-lower-guide', 'trauma-fixation-nails-guide'] },
  'trauma-carpal-tunnel-guide': { topic: ['trauma-dr-fracture-guide', 'trauma-nerve-injury-guide', 'trauma-hand-assess-guide', 'trauma-approach-wrist-scaphoid-guide'] },
  'trauma-distal-femur-guide': { topic: ['trauma-femoral-shaft-guide', 'trauma-tibial-plateau-guide', 'trauma-approach-knee-guide', 'trauma-fixation-plates-guide', 'trauma-fixation-nails-guide'] },
  'trauma-extensor-mechanism-guide': { topic: ['trauma-patella-guide', 'trauma-knee-dislocation-guide', 'trauma-approach-knee-guide'] },
  'trauma-patella-guide': { topic: ['trauma-extensor-mechanism-guide', 'trauma-distal-femur-guide', 'trauma-approach-knee-guide'] },
  'trauma-midfoot-lisfranc-guide': { topic: ['trauma-foot-assess-guide', 'trauma-forefoot-guide', 'trauma-calcaneus-guide', 'trauma-approach-foot-guide', 'trauma-compartment-guide'] },
  'trauma-paeds-supracondylar-guide': { topic: ['trauma-paeds-principles-guide', 'trauma-paeds-elbow-guide', 'trauma-nerve-injury-guide', 'trauma-compartment-guide'] },
  'trauma-humeral-shaft-guide': { topic: ['trauma-prox-humerus-guide', 'trauma-nerve-injury-guide', 'trauma-approach-shoulder-humerus-guide', 'trauma-fixation-nails-guide', 'trauma-fixation-plates-guide'] },
  'trauma-clavicle-guide': { topic: ['trauma-ac-joint-guide', 'trauma-shoulder-dislocation-guide', 'trauma-prox-humerus-guide', 'trauma-sling-guide'] },
  'trauma-shoulder-dislocation-guide': { topic: ['trauma-shoulder-posterior-guide', 'trauma-prox-humerus-guide', 'trauma-clavicle-guide', 'trauma-nerve-injury-guide', 'trauma-reduction-guide'] },
  'trauma-shoulder-posterior-guide': { topic: ['trauma-shoulder-dislocation-guide', 'trauma-prox-humerus-guide', 'trauma-reduction-guide'] },
  'trauma-distal-humerus-guide': { topic: ['trauma-olecranon-guide', 'trauma-radial-head-guide', 'trauma-elbow-dislocation-guide', 'trauma-approach-elbow-forearm-guide'] },
  'trauma-olecranon-guide': { topic: ['trauma-distal-humerus-guide', 'trauma-radial-head-guide', 'trauma-elbow-dislocation-guide', 'trauma-monteggia-guide'] },
  'trauma-metacarpal-guide': { topic: ['trauma-hand-assess-guide', 'trauma-phalanx-dislocation-guide', 'trauma-hand-soft-tissue-guide', 'trauma-approach-hand-guide'] },
  'trauma-phalanx-dislocation-guide': { topic: ['trauma-metacarpal-guide', 'trauma-hand-assess-guide', 'trauma-hand-soft-tissue-guide'] },
  'trauma-hand-soft-tissue-guide': { topic: ['trauma-hand-assess-guide', 'trauma-metacarpal-guide', 'trauma-approach-hand-infection-guide', 'trauma-nerve-injury-guide'] },
  'sports-epicondylitis-guide': { topic: ['rehab-ex-elbow-guide', 'trauma-radial-head-guide'] },
  'mbd-op-risk-guide': { topic: ['mbd-dxa-guide', 'mbd-op-treatment-guide', 'mbd-vertebral-fracture-guide', 'mbd-calcium-vitd-guide'] },
  'mbd-cppd-bcp-guide': { topic: ['mbd-gout-guide', 'mbd-hot-joint-guide', 'mbd-ra-guide'] },
  'mbd-paget-guide': { topic: ['mbd-bone-tests-guide', 'rad-bone-lesion-guide', 'mbd-hypercalcaemia-hpt-guide'] },
  'rad-ct-guide': { topic: ['rad-mri-sequences-guide', 'rad-xray-views-guide', 'rad-bone-lesion-guide', 'rad-tools-guide'] },
  'rad-bone-scan-arthro-guide': { topic: ['rad-ct-guide', 'rad-mri-sequences-guide', 'rad-bone-lesion-guide', 'mbd-hot-joint-guide'] },
  'tka-component-rotation': { topic: ['tka-bone-cuts-alignment', 'tka-gap-balancing', 'tka-patella-final-checks'] }
};

/** Most neighbouring-page chips one page shows. Hand-picked links from the table above come first. */
const MAX_TOPIC_LINKS = 9;

/** Adds the neighbours from overlaps.ts (same subject in another track) to every page in a group. */
for (const g of OVERLAPS) {
  for (const id of g.ids) {
    const r = (RELATED[id] ??= {});
    const have = new Set(r.topic ?? []);
    const add = g.ids.filter((o) => o !== id && !have.has(o));
    r.topic = [...(r.topic ?? []), ...add].slice(0, Math.max(MAX_TOPIC_LINKS, r.topic?.length ?? 0));
  }
}

export type RelatedLink = { to: string; label: string; kind: 'tool' | 'splint' | 'pathway' | 'topic' };

const short = (s: string) => s.replace(/\s*\(.*\)\s*$/, '').replace(/:.*$/, '');

export function relatedLinks(topicId: string): RelatedLink[] {
  const r = RELATED[topicId];
  if (!r) return [];
  return [
    ...(r.calc ?? []).map((id) => ({ to: `/tools/${id}`, label: short(CALC_MAP[id].title), kind: 'tool' as const })),
    ...(r.pathway ?? []).map((id) => ({ to: `/pathways/${id}`, label: 'Decision pathway', kind: 'pathway' as const })),
    ...(r.finder ?? []).map((id) => ({ to: `/finder/${id}`, label: `Splint: ${short(INJURY_MAP[id].name)}`, kind: 'splint' as const })),
    ...(r.topic ?? []).filter(isVisibleTopic).map((id) => ({ to: `/topic/${id}`, label: TOPIC_MAP[id].title, kind: 'topic' as const }))
  ];
}

/** Topics that point at a calculator, for the "Used in" row on the tool page. */
export function topicsUsingCalc(calcId: string): string[] {
  return Object.entries(RELATED).filter(([, r]) => r.calc?.includes(calcId)).map(([id]) => id);
}
