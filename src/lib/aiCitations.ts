/**
 * Citation check for Expert AI written answers. The model is told to cite every statement
 * as [Source]. We do not trust that: every content line must carry at least one bracketed
 * source that is really one of the sources of the topics sent to the model, and every number
 * in a line must appear in the topic text that was sent. Lines that fail are removed and counted.
 */
export interface CitationResult { text: string; removed: number; checked: number }

const NO_COVER = /^OrthoCore does not cover this yet\.?$/i;
const CLOSING = /^check against the cited source and your local protocol\.?$/i;
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();
const numbers = (s: string) => (s.replace(/\[[^\]]*\]/g, ' ').match(/\d+(?:\.\d+)?/g) ?? []);

/** `allowed` = short labels of the sources in the context; `context` = the topic text sent to the model. */
export function checkCitations(answer: string, allowed: string[], context: string): CitationResult {
  const ok = new Set(allowed.map(norm));
  const ctx = context.toLowerCase();
  const kept: string[] = [];
  let removed = 0; let checked = 0;
  for (const raw of answer.split('\n')) {
    const line = raw.trim();
    const body = line.replace(/^[-*•\d.)\s]+/, '').replace(/\*\*/g, '').trim();
    if (!body || NO_COVER.test(body) || CLOSING.test(body)) { if (body || kept.length) kept.push(raw); continue; }
    checked++;
    const cites = [...body.matchAll(/\[([^\]]+)\]/g)].flatMap((m) => m[1].split(/;|,(?=\s*[A-Z])/)).map(norm).filter(Boolean);
    const cited = cites.length > 0 && cites.every((c) => ok.has(c));
    const nums = numbers(body).filter((n) => !new RegExp(`(^|[^0-9.])${n.replace('.', '\\.')}($|[^0-9])`).test(ctx));
    if (cited && nums.length === 0) kept.push(raw); else removed++;
  }
  return { text: kept.join('\n').trim(), removed, checked };
}
