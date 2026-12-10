// One-off: dumps every v1 topic into a single markdown file (archive/V1_CONTENT.md).
import { writeFileSync } from 'node:fs';
import { TOPICS, REF_MAP, DEPT_MAP, DEPARTMENTS } from '../src/content';
import type { Block, Flowchart } from '../src/content/types';

const flow = (f: Flowchart): string[] => [
  `**Flow: ${f.title}**`,
  ...f.nodes.map((n) => `- [${n.kind}] ${n.text}${n.detail ? ` (${n.detail})` : ''}${n.yes ? ` → yes: ${n.yes}` : ''}${n.no ? ` / no: ${n.no}` : ''}${n.next ? ` → ${n.next}` : ''}`)
];
const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
function block(b: Block): string[] {
  switch (b.t) {
    case 'p': return [b.text];
    case 'list': return b.items.map((x, i) => (b.ordered ? `${i + 1}. ` : '- ') + x);
    case 'steps': return [...(b.title ? [`**${b.title}**`] : []), ...b.items.map((x, i) => `${i + 1}. **${x.title}**${x.text ? `: ${x.text}` : ''}`)];
    case 'checklist': return [`**${b.title}**`, ...b.items.map((x) => `- [ ] ${x}`)];
    case 'redflag': return [`> **Red flags${b.title ? `: ${b.title}` : ''}**`, ...b.items.map((x) => `> - ${x}`)];
    case 'warning': return [`> **Warning:** ${b.text}`];
    case 'pearl': return [`> **Pearl:** ${b.text}`];
    case 'mistakes': return ['**Common mistakes**', ...b.items.map((x) => `- ${x}`)];
    case 'table': return [...(b.caption ? [`*${b.caption}*`, ''] : []), `| ${b.head.map(cell).join(' | ')} |`, `|${b.head.map(() => '---').join('|')}|`, ...b.rows.map((r) => `| ${r.map(cell).join(' | ')} |`)];
    case 'flow': return flow(b.flow);
    case 'concept': return Object.entries(b.c).map(([k, v]) => `- **${k}:** ${Array.isArray(v) ? v.join('; ') : v}`);
    case 'quiz': return b.items.flatMap((q, i) => [`${i + 1}. ${q.q}`, ...q.options.map((o, j) => `   - ${j === q.answer ? '**' + o + '** ✓' : o}`), `   - _${q.explain}_`]);
    case 'figure': return [`_[Figure: ${b.asset}]_`];
    case 'template': return [`**${b.title}**`, '```', b.text, '```'];
    case 'tool': return [`_[Tool: ${b.label}]_`];
    case 'link': return [`_[See: ${b.label ?? b.topic}]_`];
    case 'evidence': return [`> **Evidence:** ${b.text}`];
  }
}
const blocks = (bs?: Block[]) => (bs ?? []).flatMap((b) => [...block(b), '']);

const out: string[] = [
  '# OrthoCore Vault v1: archived content (consolidated)',
  '',
  'Everything written for the v1 "Resident Handbook" app, dumped in one file before the December 2026 pivot.',
  'The source files live in `archive/v1/src/content/`. Nothing was deleted. All topics were Draft (not consultant-reviewed).',
  '',
  '## Contents',
  ...DEPARTMENTS.flatMap((d) => {
    const ts = TOPICS.filter((t) => t.dept === d.id);
    return ts.length ? [`- **${d.title}**: ${ts.map((t) => t.title).join(' · ')}`] : [];
  }),
  ''
];
for (const t of TOPICS) {
  out.push(`---`, '', `## ${t.title}`, `_${DEPT_MAP[t.dept].title} · ${t.review.status} · updated ${t.review.updated}_`, '', t.summary, '');
  for (const s of t.sections) {
    out.push(`### ${s.title}`, '');
    if (s.safety?.length) out.push(...blocks(s.safety));
    if (s.quick?.length) out.push('**Quick**', '', ...blocks(s.quick));
    if (s.detailed?.length) out.push('**Detailed**', '', ...blocks(s.detailed));
  }
  out.push('**References**', ...t.references.map((r) => `- ${REF_MAP[r]?.citation ?? r}${REF_MAP[r]?.url ? ` <${REF_MAP[r].url}>` : ''}`), '');
}
writeFileSync('archive/V1_CONTENT.md', out.join('\n'));
console.log('topics', TOPICS.length, 'lines', out.length);
