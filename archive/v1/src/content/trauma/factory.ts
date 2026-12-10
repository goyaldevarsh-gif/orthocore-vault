import type { Block, QuizItem, Section, Topic } from '../types';
import { DRAFT } from '../review';
import { CLASSES, TEN } from './classes';

/** Compact spec for a region fracture card. Every region page has the same shape so a resident always finds the same thing in the same place. */
export interface FractureSpec {
  id: string;
  title: string;
  summary: string;
  aliases: string[];
  region: 'Shoulder & arm' | 'Elbow & forearm' | 'Wrist & hand' | 'Pelvis & hip' | 'Thigh & knee' | 'Leg & ankle' | 'Foot' | 'Dislocations' | 'Children' | 'Spine';
  order: number;
  /** Chapter in the Handbook of Fractures, e.g. 'Ch. 11 Clavicle Fractures'. */
  chapter: string;
  extraRefs?: string[];
  related?: string[];
  /** Who gets hurt, how, what it is and what must not be missed. */
  glance: string[];
  /** What to examine and what X-rays to ask for. */
  assess: string[];
  /** Name of the classification in the Classifications hub (text only) plus the one-line key. */
  classify?: { name: string; key: string };
  /** Fracture type or situation, then the usual treatment. */
  manage: { head: string[]; rows: string[][]; caption?: string };
  /** Surgical or technique points. */
  technique?: string[];
  aftercare?: string[];
  complications: string[];
  pitfalls: string[];
  pearl?: string;
  quiz: QuizItem[];
  checkpoints?: string[];
}

export function fractureTopic(s: FractureSpec): Topic {
  const refs = ['egol2020', ...(s.extraRefs ?? [])];
  const sections: Section[] = [
    { id: 'glance', kind: 'overview', title: 'At a Glance', quick: [...(TEN[s.id] ? [{ t: 'pearl', text: TEN[s.id] } as Block] : []), { t: 'list', items: s.glance }], refs },
    { id: 'assess', kind: 'assessment', title: 'Assess', quick: [{ t: 'list', items: s.assess }], refs }
  ];
  const ct = CLASSES[s.id];
  if (ct) {
    sections.push({
      id: 'classify', kind: 'classification', title: `Classify: ${ct.name}`,
      quick: [{ t: 'table', head: ct.head, rows: ct.rows } as Block, ...(ct.note ? [{ t: 'p', text: ct.note } as Block] : [])],
      detailed: s.classify ? [{ t: 'p', text: `${s.classify.name}: ${s.classify.key} Full grades are in the Classifications hub (menu).` }] : undefined,
      refs
    });
  } else if (s.classify) {
    sections.push({
      id: 'classify', kind: 'classification', title: `Classify: ${s.classify.name}`,
      quick: [{ t: 'p', text: `${s.classify.key} Full grades are in the Classifications hub (menu).` }],
      refs
    });
  }
  sections.push({
    id: 'manage', kind: 'management', title: 'Manage',
    quick: [{ t: 'table', caption: s.manage.caption, head: s.manage.head, rows: s.manage.rows } as Block],
    detailed: s.technique?.length ? [{ t: 'list', items: s.technique }] : undefined,
    refs
  });
  if (s.aftercare?.length) sections.push({ id: 'aftercare', kind: 'rehab', title: 'After Treatment', quick: [{ t: 'list', items: s.aftercare }], refs });
  sections.push({
    id: 'trouble', kind: 'complications', title: 'Complications and Pitfalls',
    quick: [
      { t: 'list', items: s.complications },
      { t: 'mistakes', items: s.pitfalls } as Block,
      ...(s.pearl ? [{ t: 'pearl', text: s.pearl } as Block] : [])
    ],
    refs
  });
  sections.push({ id: 'practice', kind: 'detail', title: 'Test Yourself', detailed: [{ t: 'quiz', items: s.quiz }] });
  return {
    id: s.id,
    dept: 'fracture',
    title: s.title,
    summary: s.summary,
    aliases: s.aliases,
    tags: ['fracture', 'trauma', s.region.toLowerCase()],
    region: s.region,
    order: s.order,
    review: { ...DRAFT, checkpoints: [`Paraphrased from Egol, Koval and Zuckerman, Handbook of Fractures, 6th edition (2020), ${s.chapter}. Page numbers were not available in the supplied text, so citations are to the chapter. Consultant to confirm treatment thresholds.`, ...(s.checkpoints ?? [])] },
    references: refs,
    related: s.related ?? ['closed-fracture-assessment'],
    sections
  };
}
