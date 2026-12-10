import type { Block, Section, Topic } from '../content/types';

/** Plain text of a block, used for search and snippets. */
export function blockText(b: Block): string {
  switch (b.t) {
    case 'p': case 'warning': case 'pearl': case 'evidence': return b.text;
    case 'list': case 'mistakes': return b.items.join(' ');
    case 'redflag': return [b.title ?? '', ...b.items].join(' ');
    case 'steps': return [b.title ?? '', ...b.items.map((i) => `${i.title} ${i.text ?? ''}`)].join(' ');
    case 'checklist': return [b.title, ...b.items].join(' ');
    case 'table': return [b.caption ?? '', b.head.join(' '), ...b.rows.flat()].join(' ');
    case 'flow': return [b.flow.title, ...b.flow.nodes.map((n) => `${n.text} ${n.detail ?? ''}`)].join(' ');
    case 'concept': return [b.c.understand, b.c.why, ...(b.c.principles ?? []), b.c.application, b.c.correlation].filter(Boolean).join(' ');
    case 'quiz': return b.items.map((q) => `${q.q} ${q.explain}`).join(' ');
    case 'template': return `${b.title} ${b.text}`;
    case 'tool': return b.label;
    default: return '';
  }
}

export const sectionBlocks = (s: Section): Block[] => [...(s.safety ?? []), ...(s.quick ?? []), ...(s.detailed ?? [])];

export const sectionText = (s: Section) => [s.title, ...sectionBlocks(s).map(blockText)].join(' ');

export const topicText = (t: Topic) => [t.summary, ...t.sections.map(sectionText)].join(' ');
