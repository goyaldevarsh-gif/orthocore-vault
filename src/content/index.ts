import type { Topic } from './types';
import { distalRadius } from './topics/distal-radius';
import { acl } from './topics/acl';
import { castsAndSlabs } from './topics/casts-and-slabs';
import { traction } from './topics/traction';
import { dressings } from './topics/dressings';
import { STUB_TOPICS, CATEGORIES, CATEGORY_MAP } from './taxonomy';

export const FULL_TOPICS: Topic[] = [distalRadius, acl, castsAndSlabs, traction, dressings];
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
