import { CALCULATORS } from '../content/calculators';
import { TOPICS, GUIDELINES, PATHWAYS, REFERENCES, EVIDENCE, CATEGORY_MAP } from '../content';

export type Hit = { group: Group; id: string; title: string; sub: string; to: string; score: number; stub?: boolean };
export type Group = 'Conditions' | 'Tools' | 'Pathways' | 'Guidelines' | 'Evidence' | 'References';
export const GROUP_ORDER: Group[] = ['Conditions', 'Tools', 'Pathways', 'Guidelines', 'Evidence', 'References'];

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

type Doc = Omit<Hit, 'score'> & { primary: string; secondary: string };
let docs: Doc[] | undefined;
function build(): Doc[] {
  return [
    ...TOPICS.map((t) => ({
      group: 'Conditions' as const, id: t.id, title: t.title, stub: t.status === 'stub',
      sub: `${CATEGORY_MAP[t.category].title} · ${t.region}${t.status === 'stub' ? ' · coming soon' : ''}`,
      to: `/topic/${t.id}`,
      primary: norm([t.title, ...(t.aliases ?? [])].join(' ')),
      secondary: norm([t.region, CATEGORY_MAP[t.category].title, t.summary, ...(t.keyPoints ?? [])].join(' '))
    })),
    ...CALCULATORS.map((c) => ({ group: 'Tools' as const, id: c.id, title: c.title, sub: c.sub, to: `/tools/${c.id}`, primary: norm(c.title), secondary: norm(`${c.sub} calculator score`) })),
    ...PATHWAYS.map((p) => ({ group: 'Pathways' as const, id: p.id, title: p.title, sub: p.summary, to: `/pathways/${p.id}`, primary: norm(p.title), secondary: norm(p.summary) })),
    ...GUIDELINES.map((g) => ({ group: 'Guidelines' as const, id: g.id, title: g.title, sub: `${g.org} · ${g.year} · ${g.country}`, to: `/guidelines?q=${encodeURIComponent(g.org)}`, primary: norm(`${g.title} ${g.org}`), secondary: norm(`${g.subspecialty} ${g.type} ${g.country}`) })),
    ...EVIDENCE.map((e) => ({ group: 'Evidence' as const, id: e.id, title: e.title, sub: `${e.kind} · ${e.date}`, to: '/evidence', primary: norm(e.title), secondary: norm(e.takeaway) })),
    ...REFERENCES.map((r) => ({ group: 'References' as const, id: r.id, title: r.short, sub: r.citation, to: '/sources', primary: norm(r.short), secondary: norm(r.citation) }))
  ];
}

export function search(q: string, limit = 40): Hit[] {
  const terms = norm(q).split(' ').filter(Boolean);
  if (!terms.length) return [];
  docs ??= build();
  const hits: Hit[] = [];
  for (const d of docs) {
    let score = 0;
    let all = true;
    for (const term of terms) {
      const words = d.primary.split(' ');
      if (d.primary === term) score += 20;
      else if (words.some((w) => w === term)) score += 10;
      else if (words.some((w) => w.startsWith(term))) score += 7;
      else if (d.primary.includes(term)) score += 4;
      else if (d.secondary.split(' ').some((w) => w.startsWith(term))) score += 2;
      else { all = false; break; }
    }
    if (!all) continue;
    if (d.group === 'Conditions' && !d.stub) score += 3;
    const { primary: _p, secondary: _s, ...rest } = d;
    hits.push({ ...rest, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
