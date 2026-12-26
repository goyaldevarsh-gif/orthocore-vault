import { LIVE_CALCULATORS, CALC_GROUPS, TRAUMA_CALC_GROUPS } from './calculators';
import { CLASSIFICATIONS } from './classifications';
import { CHECKLISTS } from './checklists';

/**
 * ONE index of every tool, built from the existing registries. Nothing is copied: a tool lives in
 * calculators.ts / classifications*.ts / checklists.ts and is filed here by AREA and TYPE.
 *
 * Filing is automatic, so a new tool lands in the right place without touching this file:
 *   Calculator     : area from its `group` (periop -> general, TRAUMA_CALC_GROUPS -> trauma, 'scopy' -> arthroscopy, else arthroplasty)
 *   Classification : area from its `joint` ('trauma' -> trauma, 'scopy' -> arthroscopy, else arthroplasty)
 *   Checklist      : area from its `joint` ('scopy' -> arthroscopy, else arthroplasty)
 * To override, set the optional `area` (and `tag`, the sub-group heading) on the tool itself.
 * A tool that serves several areas gets ONE area ('general') and appears once; never duplicate it.
 */
export type ToolArea = 'arthroplasty' | 'arthroscopy' | 'trauma' | 'sports' | 'general';
export type ToolType = 'calc' | 'cls' | 'chk' | 'video';

export const AREAS: { id: ToolArea; label: string; sub: string }[] = [
  { id: 'arthroplasty', label: 'Arthroplasty', sub: 'Knee and hip replacement' },
  { id: 'arthroscopy', label: 'Arthroscopy', sub: 'Knee and shoulder scopy' },
  { id: 'trauma', label: 'Trauma', sub: 'Fractures, emergency, fixation' },
  { id: 'sports', label: 'Sports medicine', sub: 'Return to play, symmetry, rehab' },
  { id: 'general', label: 'General', sub: 'Risk scores used in every area' }
];
export const TYPES: { id: ToolType; label: string; plural: string }[] = [
  { id: 'calc', label: 'Calculator', plural: 'Calculators and scores' },
  { id: 'cls', label: 'Classification', plural: 'Classifications' },
  { id: 'chk', label: 'Checklist', plural: 'Checklists' },
  { id: 'video', label: 'Videos', plural: 'Videos' }
];
export const AREA_LABEL: Record<ToolArea, string> = { arthroplasty: 'Arthroplasty', arthroscopy: 'Arthroscopy', trauma: 'Trauma', sports: 'Sports medicine', general: 'General' };

export interface ToolEntry { id: string; type: ToolType; area: ToolArea; tag: string; title: string; sub: string; to: string }

const JOINT_TAG: Record<string, string> = { knee: 'Knee', hip: 'Hip', both: 'Knee and hip', scopy: 'Arthroscopy', trauma: 'Trauma', sports: 'Sports medicine', rehab: 'Rehabilitation', infection: 'Infection', metabolic: 'Metabolic bone and rheumatology' };
const asArea = (a: unknown): ToolArea | undefined => (a === 'arthroplasty' || a === 'arthroscopy' || a === 'trauma' || a === 'sports' || a === 'general' ? a : undefined);

function calcArea(group: string): ToolArea {
  if (group === 'scopy') return 'arthroscopy';
  if (group === 'sports') return 'sports';
  if (group === 'periop') return 'general';
  return (TRAUMA_CALC_GROUPS as string[]).includes(group) ? 'trauma' : 'arthroplasty';
}
const jointArea = (j: string): ToolArea => (j === 'trauma' ? 'trauma' : j === 'scopy' ? 'arthroscopy' : j === 'sports' ? 'sports' : j === 'metabolic' || j === 'infection' ? 'general' : 'arthroplasty');

function build(): ToolEntry[] {
  const out: ToolEntry[] = [];
  for (const c of LIVE_CALCULATORS) {
    const x = c as { area?: string; tag?: string };
    out.push({ id: c.id, type: 'calc', area: asArea(x.area) ?? calcArea(c.group), tag: x.tag ?? CALC_GROUPS.find((g) => g.id === c.group)?.title ?? 'Other', title: c.title, sub: c.sub, to: `/tools/${c.id}` });
  }
  for (const c of CLASSIFICATIONS) {
    const x = c as { area?: string; tag?: string };
    const area = asArea(x.area) ?? jointArea(c.joint);
    out.push({ id: c.id, type: 'cls', area, tag: x.tag ?? (area === 'trauma' ? c.group : JOINT_TAG[c.joint] ?? c.group), title: c.title, sub: c.sub, to: `/classifications/${c.id}` });
  }
  for (const c of CHECKLISTS) {
    const x = c as { area?: string; tag?: string };
    out.push({ id: c.id, type: 'chk', area: asArea(x.area) ?? jointArea(c.joint), tag: x.tag ?? JOINT_TAG[c.joint] ?? 'Other', title: c.title, sub: c.sub, to: `/checklists/${c.id}` });
  }
  // The X-ray measuring tool is a page of its own (not a calculator registry entry). Filed once, under General.
  out.push({ id: 'xray', type: 'calc', area: 'general', tag: 'X-ray tools', title: 'X-ray measure and templating', sub: 'Open an X-ray, tap landmarks: HKA, mLDFA, MPTA, slope, patellar height, hip angles, cup and cut templating', to: '/tools/xray' });
  out.push({ id: 'rehab-tracker', type: 'calc', area: 'general', tag: 'Rehabilitation', title: 'Rehab visit tracker', sub: 'Log motion, girth, muscle grade and pain across visits; stays on this phone', to: '/tools/rehab-tracker' });
  // Videos: one link per area that has them. The library page has its own joint filter.
  out.push({ id: 'videos-arthroplasty', type: 'video', area: 'arthroplasty', tag: 'Knee and hip', title: 'Knee and hip replacement videos', sub: 'Operation and examination videos, linked from journals and academies', to: '/videos' });
  out.push({ id: 'videos-arthroscopy', type: 'video', area: 'arthroscopy', tag: 'Knee and shoulder', title: 'Arthroscopy videos', sub: 'Knee and shoulder scopy technique videos', to: '/videos?j=scopy' });
  return out;
}

export const TOOL_INDEX: ToolEntry[] = build();
const BY_KEY = new Map(TOOL_INDEX.map((t) => [`${t.type}:${t.id}`, t]));
/** Area label of a tool, for search results. */
export const toolAreaLabel = (type: ToolType, id: string): string => { const t = BY_KEY.get(`${type}:${id}`); return t ? AREA_LABEL[t.area] : ''; };
