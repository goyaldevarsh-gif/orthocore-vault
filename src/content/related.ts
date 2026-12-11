import { CALC_MAP } from './calculators';
import { INJURY_MAP } from './immobilisation';
import { TOPIC_MAP } from './index';
import { examForTopic } from './exams';

/**
 * "Use now" links shown inside a topic: the calculators, splint-finder entries, pathways and
 * neighbouring topics a resident reaches for next. Kept here (not inside each topic file) so
 * links can be added without touching clinical content. Tests check every id exists.
 */
export interface Related { calc?: string[]; finder?: string[]; pathway?: string[]; topic?: string[] }

export const RELATED: Record<string, Related> = {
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
  'pin-site-care': { topic: ['wound-dressings', 'traction-thomas-splint'] }
};

export type RelatedLink = { to: string; label: string; kind: 'tool' | 'splint' | 'pathway' | 'topic' | 'exam' };

const short = (s: string) => s.replace(/\s*\(.*\)\s*$/, '').replace(/:.*$/, '');

export function relatedLinks(topicId: string): RelatedLink[] {
  const exam = examForTopic(topicId).map((e) => ({ to: `/exam/${e.id}`, label: 'How to examine', kind: 'exam' as const }));
  const r = RELATED[topicId];
  if (!r) return exam;
  return [
    ...exam,
    ...(r.calc ?? []).map((id) => ({ to: `/tools/${id}`, label: short(CALC_MAP[id].title), kind: 'tool' as const })),
    ...(r.pathway ?? []).map((id) => ({ to: `/pathways/${id}`, label: 'Decision pathway', kind: 'pathway' as const })),
    ...(r.finder ?? []).map((id) => ({ to: `/finder/${id}`, label: `Splint: ${short(INJURY_MAP[id].name)}`, kind: 'splint' as const })),
    ...(r.topic ?? []).map((id) => ({ to: `/topic/${id}`, label: TOPIC_MAP[id].title, kind: 'topic' as const }))
  ];
}

/** Topics that point at a calculator, for the "Used in" row on the tool page. */
export function topicsUsingCalc(calcId: string): string[] {
  return Object.entries(RELATED).filter(([, r]) => r.calc?.includes(calcId)).map(([id]) => id);
}
