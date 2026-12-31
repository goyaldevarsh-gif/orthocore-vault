import { GAP_GRID, GAP_WORD } from '../content/gaps';
import { FULL_TOPICS, REF_MAP, sectionTitle, sectionAnchor } from '../content';
import type { Block, Topic } from '../content';

/** Plain text of a block, for search passages and the Expert AI context. */
export function blockText(b: Block): string {
  switch (b.t) {
    case 'p': case 'warn': case 'pearl': case 'why': return b.text;
    case 'list': return b.items.join('; ');
    case 'table': return [b.caption, b.head.join(' | '), ...b.rows.map((r) => r.join(' | '))].filter(Boolean).join('\n');
    case 'rec': return `${b.org}${b.strength ? ` (${b.strength})` : ''}: ${b.text}`;
    case 'steps': return b.items.map((s) => `${s.title}${s.text ? `: ${s.text}` : ''}`).join('; ');
    case 'gapgrid': return GAP_GRID.map((c) => `Extension ${GAP_WORD[c.ext]}, flexion ${GAP_WORD[c.flex]}: ${c.act}. ${c.steps.join(' ')}`).join('\n');
    case 'ladder': return [b.title, ...b.tabs.map((x) => `${x.label}: ${x.tight} ${x.steps.map((s, i) => `${i + 1}. ${s.name}. ${s.text}`).join(' ')} ${x.note ?? ''}`)].join('\n');
    case 'remember': return b.items.map((x) => `${x.hook}: ${x.text}`).join('\n');
    case 'ifthen': return [b.title, ...b.items.map((x) => `If ${x.if}: ${x.then}`)].join('\n');
    default: return '';
  }
}

export interface Passage { topic: Topic; section: string; anchor: string; text: string; refs: string[]; score: number }

const STOP = /\b(what|when|where|how|why|should|the|is|are|in|an|a|of|for|do|i|to|and|with|after|be)\b/gi;
const terms = (q: string) => q.toLowerCase().replace(STOP, ' ').split(/[^a-z0-9>.]+/).filter((t) => t.length > 1);

/** Exact cited passages from the topics that best match a question (no generation). */
export function findPassages(q: string, max = 5): Passage[] {
  const ts = terms(q);
  if (!ts.length) return [];
  const out: Passage[] = [];
  for (const t of FULL_TOPICS) {
    const topicHit = ts.some((x) => [t.title, ...(t.aliases ?? [])].join(' ').toLowerCase().includes(x)) ? 2 : 0;
    for (const s of t.sections ?? []) {
      for (const b of [...s.quick, ...(s.detailed ?? [])]) {
        const text = blockText(b);
        if (!text) continue;
        const low = text.toLowerCase();
        const score = ts.reduce((a, x) => a + (low.includes(x) ? 1 : 0), 0);
        if (score === 0) continue;
        out.push({ topic: t, section: sectionTitle(s), anchor: sectionAnchor(s), text, refs: b.t === 'rec' ? [b.ref] : s.refs ?? t.refs ?? [], score: score + topicHit });
      }
    }
  }
  return out.sort((a, b) => b.score - a.score).slice(0, max);
}

export const refLabel = (id: string) => REF_MAP[id]?.short ?? id;

/** Picks the topics most relevant to a question and turns them into plain text for the model. */
export function buildAiContext(question: string, max = 2): { topics: Topic[]; context: string } {
  const seen = new Set<string>();
  const topics = findPassages(question, 20).map((p) => p.topic).filter((t) => !seen.has(t.id) && seen.add(t.id)).slice(0, max);
  const context = topics.map((t) => [
    `### TOPIC: ${t.title} (status: draft, awaiting review)`,
    t.summary,
    ...(t.sections ?? []).flatMap((s) => {
      const refs = (s.refs?.length ? s.refs : t.refs ?? []).map(refLabel).join('; ');
      const body = [...s.quick, ...(s.detailed ?? [])].map((b) => (b.t === 'rec' ? `${blockText(b)} [${refLabel(b.ref)}]` : blockText(b))).filter(Boolean).join('\n- ');
      return body ? [`Section: ${sectionTitle(s)} [Sources: ${refs}]`, `- ${body}`] : [];
    })
  ].join('\n')).join('\n\n').slice(0, 60000);
  return { topics, context };
}

/** Short labels of every source whose text was sent to the model (used to verify the answer's citations). */
export function contextSourceLabels(topics: Topic[]): string[] {
  const ids = new Set<string>();
  for (const t of topics) {
    (t.refs ?? []).forEach((r) => ids.add(r));
    for (const s of t.sections ?? []) {
      (s.refs ?? []).forEach((r) => ids.add(r));
      for (const b of [...s.quick, ...(s.detailed ?? [])]) if (b.t === 'rec') ids.add(b.ref);
    }
  }
  return [...ids].map(refLabel);
}

export const AI_SYSTEM = (context: string) => `You are OrthoCore Expert AI, for orthopaedic surgeons and residents in India.
Answer ONLY from the OrthoCore topic text below. Do not use outside knowledge.
- If the answer is not in the text, say: "OrthoCore does not cover this yet." and stop.
- Never invent doses, thresholds, classifications, implant sizes or recommendations. Copy numbers exactly as written.
- After each statement give its source in square brackets, e.g. [AAOS/ASSH 2020].
- Be brief and practical: short bullet points, the action first, then the reason.
- Flag emergencies and red flags first if relevant.
- End with one line: "Check against the cited source and your local protocol."

OrthoCore topic text:
${context || '(no matching topics)'}`;
