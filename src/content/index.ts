import type { Topic } from './types';
import { distalRadius } from './topics/distal-radius';
import { acl } from './topics/acl';
import { castsAndSlabs } from './topics/casts-and-slabs';
import { traction } from './topics/traction';
import { dressings } from './topics/dressings';
import { hipFracture } from './topics/hip-fracture';
import { ankleFracture } from './topics/ankle-fracture';
import { openFractures } from './topics/open-fractures';
import { kneeOA } from './topics/knee-oa';
import { lumbarDisc } from './topics/lumbar-disc';
import { carpalTunnel } from './topics/carpal-tunnel';
import { primarySurvey } from './topics/primary-survey';
import { pelvicRing } from './topics/pelvic-ring';
import { compartmentSyndrome } from './topics/compartment-syndrome';
import { thoracolumbar } from './topics/thoracolumbar';
import { femoralShaft } from './topics/femoral-shaft';
import { tibialShaft } from './topics/tibial-shaft';
import { humeralShaft } from './topics/humeral-shaft';
import { forearmShaft } from './topics/forearm-shaft';
import { clavicle } from './topics/clavicle';
import { scaphoid } from './topics/scaphoid';
import { STUB_TOPICS, CATEGORIES, CATEGORY_MAP } from './taxonomy';

export const FULL_TOPICS: Topic[] = [distalRadius, scaphoid, forearmShaft, humeralShaft, clavicle, hipFracture, femoralShaft, tibialShaft, ankleFracture, openFractures, primarySurvey, pelvicRing, compartmentSyndrome, thoracolumbar, acl, kneeOA, lumbarDisc, carpalTunnel, castsAndSlabs, traction, dressings];
const fullIds = new Set(FULL_TOPICS.map((t) => t.id));
export const TOPICS: Topic[] = [...FULL_TOPICS, ...STUB_TOPICS.filter((t) => !fullIds.has(t.id))];
export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const topicsIn = (category: string) => TOPICS.filter((t) => t.category === category);

export { CATEGORIES, CATEGORY_MAP };
export { REFERENCES, REF_MAP } from './references';
export { GUIDELINES } from './guidelines';
export { EVIDENCE } from './evidence';
export { PATHWAYS, PATHWAY_MAP } from './pathways';
export * from './types';
