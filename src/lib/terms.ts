import { TERMS, type Term } from '../content/glossary';

/** Every sentence a reader sees in a piece of content, without sources, credits and ids. */
const SKIP_KEYS = new Set(['src', 'credit', 'refs', 'ref', 'id', 'to', 'why', 'file', 'icon', 'tone', 'kind', 'k', 't', 'url', 'source']);
export function readableText(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') {
    if (!/^(Courtesy|Source)/.test(v) && !/^(McRae|Rockwood|Apley|DeLee|AANA|Insall|Campbell|Koval)\b.*\bch\./.test(v)) out.push(v);
  } else if (Array.isArray(v)) v.forEach((x) => readableText(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!SKIP_KEYS.has(k)) readableText(x, out);
  return out;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pat = (k: string) => esc(k).replace(/\\?'s/g, "(?:'s)?");
const RE = new Map<string, RegExp>(TERMS.map((t) => [t.key, new RegExp(`(?<![A-Za-z0-9-])${pat(t.key)}(?![A-Za-z0-9])`, t.key === t.key.toLowerCase() || /^[0-9]/.test(t.key) ? 'i' : '')]));
/** A short form that could also be an author's initials: not counted straight after a capitalised word ("McKee MD"). */
const initials = (t: Term, s: string) => !t.ambiguous || new RegExp(`(?<![A-Z][A-Za-z'-]+ )(?<![A-Za-z0-9-])${esc(t.key)}(?![A-Za-z0-9])`).test(s);

/** The terms used in this text and not already explained next to their first use, e.g. "anterior cruciate ligament (ACL)". */
export function termsIn(texts: string[]): Term[] {
  const all = texts.join(' \n ').replace(/[’‘]/g, "'");
  return TERMS.filter((t) => {
    if (!RE.get(t.key)!.test(all) || !initials(t, all)) return false;
    const first = t.meaning.split(/[:(,;]/)[0].trim();
    const explained = new RegExp(`${esc(first)}\\s*\\(${esc(t.key)}\\)|\\(${esc(t.key)}[,)]|\\b${esc(t.key)}\\s*\\((?:an?|the)?\\s*${esc(first.slice(0, 12))}`, 'i').test(all);
    return !explained;
  });
}
