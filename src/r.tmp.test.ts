import { it } from 'vitest'; import fs from 'fs';
import { TOPIC_MAP } from './content'; import { readableText } from './lib/terms';
it('r', () => { const ids = (process.env.IDS ?? '').split(','); let o = ''; for (const id of ids) { const t: any = TOPIC_MAP[id]; o += '\n#### ' + id + '\n' + readableText({ summary: t.summary, tagline: t.tagline, stats: t.stats, quickCard: t.quickCard, look: t.look, act: t.act, flags: t.flags, key: t.key, parts: (t.sections ?? []).map((s: any) => ({ k: s.kind ?? s.title, q: s.quick })) }).join(' | ').slice(0, 2600) } fs.writeFileSync('/tmp/read.txt', o); });
