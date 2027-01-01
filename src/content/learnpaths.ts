import { CURRICULUM, isLive, type CurriculumSection, type Group } from './curriculum';

/**
 * Learning paths for the two flagship tracks. Nothing here is new clinical content: every step is an existing page,
 * taken in curriculum order, and each menu category is put at a level. To move a group of pages, change its level here.
 */
export type Level = 'beginner' | 'intermediate' | 'advanced';
export const LEVELS: { id: Level; title: string; sub: string; icon: string }[] = [
  { id: 'beginner', title: 'Start here', sub: 'The joint, the examination, the images and the set-up. No operating yet.', icon: 'Sprout' },
  { id: 'intermediate', title: 'Do the operation', sub: 'Plan, prepare and perform the standard operation, step by step.', icon: 'Wrench' },
  { id: 'advanced', title: 'When it gets hard', sub: 'Complex cases, complications, revision and troubleshooting.', icon: 'Mountain' }
];

export interface PathTrack { id: 'arthroplasty' | 'arthroscopy'; group: Group; title: string; sub: string; icon: string }
export const PATH_TRACKS: PathTrack[] = [
  { id: 'arthroplasty', group: 'arthroplasty', title: 'Arthroplasty: knee and hip', sub: 'From the anatomy to revision surgery, in the order to learn it', icon: 'Disc' },
  { id: 'arthroscopy', group: 'arthroscopy', title: 'Arthroscopy: knee and shoulder', sub: 'From the tower and portals to ligament, cuff and instability surgery', icon: 'Microscope' }
];

/** Level of each menu category. A category not listed here is shown under "When it gets hard". */
const CATEGORY_LEVEL: Record<string, Level> = {
  'knee-fundamentals': 'beginner', 'hip-fundamentals': 'beginner', 'implant-science': 'beginner',
  'primary-tkr': 'intermediate', 'primary-thr': 'intermediate', 'preop-planning': 'intermediate', 'perioperative-rehab': 'intermediate',
  'scopy-basics': 'beginner', 'scopy-knee-anatomy': 'beginner', 'scopy-knee-assess': 'beginner', 'scopy-knee-imaging': 'beginner',
  'scopy-shoulder-anatomy': 'beginner', 'scopy-shoulder-assess': 'beginner', 'scopy-shoulder-imaging': 'beginner', 'scopy-shoulder-setup': 'beginner',
  'scopy-knee-meniscus': 'intermediate', 'scopy-knee-acl': 'intermediate', 'scopy-knee-cartilage': 'intermediate', 'scopy-knee-patella': 'intermediate',
  'scopy-shoulder-cuff': 'intermediate', 'scopy-shoulder-biceps': 'intermediate', 'scopy-shoulder-stiff': 'intermediate', 'scopy-shoulder-arthritis': 'intermediate', 'scopy-shoulder-ac': 'intermediate',
  'scopy-other-core': 'intermediate'
};

export interface PathStep { no: number; id: string; page: string; title: string; note?: string; category: string; section: string }
export function pathFor(track: PathTrack): Record<Level, PathStep[]> {
  const out: Record<Level, PathStep[]> = { beginner: [], intermediate: [], advanced: [] };
  const secs: CurriculumSection[] = CURRICULUM.filter((s) => s.group === track.group);
  const n = { beginner: 0, intermediate: 0, advanced: 0 };
  for (const lvl of ['beginner', 'intermediate', 'advanced'] as Level[]) {
    for (const s of secs) {
      if (lvl === 'intermediate' && s.rules) out[lvl].push({ no: ++n[lvl], id: s.rules.page, page: s.rules.page, title: s.rules.title, note: 'The golden rules of the operation. Read them first, and again before you operate.', category: 'Golden rules', section: s.title });
      for (const c of s.categories) {
        if ((CATEGORY_LEVEL[c.id] ?? 'advanced') !== lvl) continue;
        for (const t of c.topics) if (isLive(t)) out[lvl].push({ no: ++n[lvl], id: t.id, page: t.pages![0], title: t.title, note: t.note, category: c.title, section: s.title });
      }
    }
  }
  return out;
}
