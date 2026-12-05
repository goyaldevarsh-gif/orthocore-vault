import { REF_MAP } from '../content';
import type { Topic } from '../content/types';
import { search, type TopicHit } from './search';
import { blockText, sectionBlocks } from './text';

/** Short source label, e.g. "ATLS 10th ed" → first sentence of the citation, trimmed. */
export const refLabel = (id: string) => {
  const r = REF_MAP[id];
  if (!r) return id;
  const first = r.citation.split('.')[0].replace(/\s+/g, ' ').trim();
  return `${first}${r.version ? `, ${r.version}` : ''}`.slice(0, 90);
};

/** Picks the topics most relevant to a question and turns them into plain text for the model. */
export function buildAiContext(question: string, max = 3): { topics: Topic[]; context: string } {
  const topics = search(question).filter((h): h is TopicHit => h.kind === 'topic').slice(0, max).map((h) => h.topic);
  const context = topics.map((t) => [
    `### TOPIC: ${t.title} (status: draft, awaiting consultant review)`,
    t.summary,
    ...t.sections.flatMap((s) => {
      const refs = (s.refs?.length ? s.refs : t.references).map(refLabel).join('; ');
      const body = sectionBlocks(s).map(blockText).filter(Boolean).join('\n- ');
      return body ? [`Section: ${s.title} [Sources: ${refs}]`, `- ${body}`] : [];
    })
  ].join('\n')).join('\n\n').slice(0, 60000);
  return { topics, context };
}

export const AI_SYSTEM = (context: string) => `You are OrthoCore Expert AI, for orthopaedic residents (JR1 to senior resident) in India.
Answer ONLY from the OrthoCore topic text below. Do not use outside knowledge.
- If the answer is not in the text, say: "OrthoCore does not cover this yet." and stop.
- Never invent doses, thresholds, classifications, implant sizes or recommendations. Copy numbers exactly as written.
- After each statement give its source in square brackets using the section's Sources, e.g. [BOAST Open Fractures, 2017].
- Be brief and practical: short bullet points, the action first, then the reason.
- Flag emergencies and red flags first if relevant.
- All content is a draft awaiting consultant review; end with one line: "Draft content: check against the cited source, your consultant and local protocol."

OrthoCore topic text:
${context || '(no matching topics)'}`;
