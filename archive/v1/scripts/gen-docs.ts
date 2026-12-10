// Generates docs/CONTENT_REVIEW.md and docs/IMAGE_BRIEFS.md from the content files.
// Run: npm run docs
import { writeFileSync } from 'node:fs';
import { TOPICS, REF_MAP, ASSETS, DEPT_MAP } from '../src/content';

const review = [
  '# Consultant review checklist',
  '',
  'Generated from the content files (`npm run docs`). Every topic is **Draft** until a consultant signs it off.',
  'To sign off: set `review.status` to `consultant-reviewed` and add `reviewer` and `reviewedOn` in the topic file.',
  '',
  ...TOPICS.flatMap((t) => [
    `## ${t.title}`,
    `Department: ${DEPT_MAP[t.dept].title} · Status: **${t.review.status}** · Updated ${t.review.updated}`,
    '',
    'Specific checkpoints:',
    ...(t.review.checkpoints?.length ? t.review.checkpoints.map((c) => `- [ ] ${c}`) : ['- [ ] General accuracy review']),
    '- [ ] All statements match the cited sources',
    '- [ ] Agrees with local institutional protocol',
    '',
    'Sources:',
    ...t.references.map((r) => `- ${REF_MAP[r].citation} (${REF_MAP[r].version})`),
    ''
  ])
].join('\n');

const GROUPS_B: [number, string][] = [[1, 'Priority 1: Trauma'], [2, 'Priority 2: Dressings and wound care'], [3, 'Priority 3: Implant designs'], [4, 'Other']];
const pending = ASSETS.filter((a) => a.status === 'needed' || a.status === 'brief-ready');
const numbered = GROUPS_B.flatMap(([p]) => pending.filter((a) => (a.priority ?? 4) === p));
const num = (id: string) => numbered.findIndex((a) => a.id === id) + 1;
const fname = (a: (typeof ASSETS)[number]) => `public/assets/${a.folder}/${a.id}.webp`;

const briefs = [
  '# Image-generation briefs (for ChatGPT)',
  '',
  'The assistant does not draw figures. Each figure below shows as a placeholder in its topic until you add the image.',
  '',
  '## How to add an image',
  '1. Paste the prompt into ChatGPT (image generation), at the stated size. Check the result against the notes in the prompt.',
  '2. Save it with the exact file name and folder shown (webp preferred; png or jpg also work).',
  '3. Run `npm run assets` (links files to entries and refreshes these docs), then commit and push.',
  '4. The image appears in the topic marked "AI-generated, not yet checked". After a consultant checks it, set `status: \'reviewed\'` in the asset entry.',
  '',
  `## Summary: ${pending.length} pending (search this list by topic or ID)`,
  '',
  '| # | ID | Topic | Size | File to save |',
  '|---|----|-------|------|--------------|',
  ...numbered.map((a, i) => `| ${i + 1} | \`${a.id}\` | ${a.topic} | ${a.dimensions.split(',')[0]} | \`${fname(a)}\` |`),
  '',
  ...GROUPS_B.flatMap(([p, label]) => {
    const list = ASSETS.filter((a) => (a.priority ?? 4) === p);
    if (!list.length) return [];
    return [
      `# ${label}`,
      '',
      ...list.flatMap((a) => [
        `## ${num(a.id) ? `#${num(a.id)} ` : ''}${a.title}`,
        `- ID: \`${a.id}\` · Topic: \`${a.topic}\` · Save as: \`${fname(a)}\``,
        `- Size: ${a.dimensions}`,
        `- Status: ${a.status}`,
        `- Alt text: ${a.alt}`,
        '',
        '```text',
        a.brief,
        '```',
        ''
      ])
    ];
  })
].join('\n');

writeFileSync('docs/CONTENT_REVIEW.md', review);
writeFileSync('docs/IMAGE_BRIEFS.md', briefs);
console.log('docs written');
