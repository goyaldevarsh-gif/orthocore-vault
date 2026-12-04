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

const briefs = [
  '# Image-generation briefs',
  '',
  'These illustrations have no licensed image yet. Generate each with ChatGPT using the brief, save at the stated size into `public/assets/<folder>/`, then update the entry in `src/content/assets.ts` (`file`, `source: "Generated with ChatGPT from OrthoCore brief"`, `licence`, `status: "generated-unreviewed"`). A clinician must check anatomical accuracy before the status becomes `reviewed`.',
  '',
  ...ASSETS.flatMap((a) => [
    `## ${a.title}`,
    `- ID: \`${a.id}\` · Folder: \`${a.folder}\` · Topic: \`${a.topic}\``,
    `- Size: ${a.dimensions}`,
    `- Status: ${a.status}`,
    `- Alt text: ${a.alt}`,
    '',
    '```text',
    a.brief,
    '```',
    ''
  ])
].join('\n');

writeFileSync('docs/CONTENT_REVIEW.md', review);
writeFileSync('docs/IMAGE_BRIEFS.md', briefs);
console.log('docs written');
