/**
 * Working calculators, scores and decision rules.
 *
 * Every cut-off, point value and probability here was checked against the
 * original paper (or a peer-reviewed reproduction of its table) on 2026-12-10.
 * Each tool cites its source ids from references.ts. Do not add a tool whose
 * numbers have not been checked against a named source.
 */
import { LIVE_CALC_IDS } from './scope';
import { MEASURE_FIG, MCRAE_FIG } from './courtesy';

export interface ChoiceOption { label: string; sub?: string; value: number }

interface FieldBase { id: string; label: string; help?: string; /** Show only when this returns true. */ showIf?: (v: Values) => boolean }

export type Field =
  | (FieldBase & { kind: 'choice'; options: ChoiceOption[] })
  | (FieldBase & { kind: 'yesno' })
  | (FieldBase & { kind: 'number'; unit: string; step?: number });

/** Values keyed by field id. A choice stores the option's value, yes/no stores 1 or 0. */
export type Values = Record<string, number | undefined>;

export type Tone = 'ok' | 'warn' | 'op';

export interface CalcResult {
  /** Big line, e.g. "MESS 8". */
  value?: string;
  headline: string;
  tone: Tone;
  lines: string[];
}

export type CalcGroup = 'trauma' | 'spine' | 'infection' | 'oncology' | 'fixation' | 'imaging' | 'clinic' | 'knee' | 'hip' | 'periop' | 'scores' | 'sports';

export interface Calculator {
  id: string;
  title: string;
  sub: string;
  group: CalcGroup;
  fields: Field[];
  /** Returns null until every needed answer is given. */
  compute: (v: Values) => CalcResult | null;
  refs: string[];
  /** Where each number was read (shown with the tool). */
  check?: string[];
  /** Short caveat shown under the result. */
  caveat?: string;
  topic?: string;
  /** Measurement diagrams shown above the inputs. */
  figures?: { src: string; caption: string; credit: string }[];
  /** Optional filing override in the Tools page (see docs/TOOLS.md). */
  area?: 'arthroplasty' | 'arthroscopy' | 'trauma' | 'sports' | 'general';
  tag?: string;
}

/** Groups on the Trauma tools side of the Tools page; the others belong to arthroplasty. */
export const TRAUMA_CALC_GROUPS: CalcGroup[] = ['trauma', 'imaging', 'fixation', 'spine', 'oncology', 'clinic'];
export const CALC_GROUPS: { id: CalcGroup; title: string }[] = [
  { id: 'knee', title: 'Knee replacement' },
  { id: 'hip', title: 'Hip replacement' },
  { id: 'infection', title: 'Infection' },
  { id: 'periop', title: 'Perioperative and risk' },
  { id: 'scores', title: 'Outcome scores (type in the total)' },
  { id: 'trauma', title: 'Trauma, infection and emergency' },
  { id: 'spine', title: 'Spine' },
  { id: 'fixation', title: 'Fixation and reduction' },
  { id: 'oncology', title: 'Oncology' },
  { id: 'imaging', title: 'When to X-ray' },
  { id: 'clinic', title: 'Clinic diagnosis' },
  { id: 'sports', title: 'Sports medicine' }
];

const allSet = (v: Values, ids: string[]) => ids.every((id) => v[id] !== undefined && !Number.isNaN(v[id]));
const sum = (v: Values, ids: string[]) => ids.reduce((s, id) => s + (v[id] ?? 0), 0);

// ---------------------------------------------------------------- MESS
export function mess(v: Values): CalcResult | null {
  if (!allSet(v, ['injury', 'ischaemia', 'shock', 'age'])) return null;
  const isch = (v.ischaemia ?? 0) * (v.ischaemia6h ? 2 : 1);
  const total = (v.injury ?? 0) + isch + (v.shock ?? 0) + (v.age ?? 0);
  const high = total >= 7;
  return {
    value: `MESS ${total}`,
    headline: high ? 'Score of 7 or more: in the original series this predicted amputation' : 'Score under 7: salvage was achieved in the original series',
    tone: high ? 'warn' : 'ok',
    lines: [
      `Skeletal/soft tissue ${v.injury} + ischaemia ${isch}${v.ischaemia6h ? ' (doubled, over 6 h)' : ''} + shock ${v.shock} + age ${v.age}`,
      high
        ? 'Use it to frame a senior and multidisciplinary discussion. Do not amputate on a score alone.'
        : 'A low score does not guarantee a functional limb. Reassess after debridement and revascularisation.'
    ]
  };
}

// ---------------------------------------------------------------- Gustilo–Anderson
export function gustilo(v: Values): CalcResult | null {
  if (v.highEnergy === undefined) return null;
  const high = v.highEnergy === 1;
  if (!high) {
    if (v.wound === undefined) return null;
    if (v.wound === 1) return { value: 'Type I', headline: 'Wound under 1 cm, clean, low energy', tone: 'ok', lines: ['Usually a simple fracture pattern with minimal soft-tissue damage.', 'Final grade is given at the first debridement, not in the ED.'] };
    return { value: 'Type II', headline: 'Wound over 1 cm without extensive soft-tissue damage', tone: 'ok', lines: ['No flaps, avulsion or crush.', 'Final grade is given at the first debridement, not in the ED.'] };
  }
  if (v.vascular === undefined) return null;
  if (v.vascular === 1) return { value: 'Type IIIC', headline: 'Arterial injury that needs repair', tone: 'warn', lines: ['Urgent vascular surgery input and a shunt or repair. Debride, stabilise and restore flow as one plan.'] };
  if (v.cover === undefined) return null;
  if (v.cover === 1) return { value: 'Type IIIB', headline: 'Periosteal stripping and exposed bone: needs a flap', tone: 'warn', lines: ['Plan definitive soft-tissue cover early, ideally at an orthoplastic centre.'] };
  return { value: 'Type IIIA', headline: 'Extensive soft-tissue damage, but bone can be covered', tone: 'op', lines: ['High energy, segmental, heavily contaminated or gunshot injuries are type III whatever the wound size.'] };
}

// ---------------------------------------------------------------- Mirels
export function mirels(v: Values): CalcResult | null {
  const ids = ['site', 'pain', 'lesion', 'size'];
  if (!allSet(v, ids)) return null;
  const t = sum(v, ids);
  if (t >= 9) return { value: `Mirels ${t}`, headline: 'High fracture risk: prophylactic fixation', tone: 'warn', lines: ['Score 9 or more. Plan fixation before radiotherapy.'] };
  if (t === 8) return { value: `Mirels ${t}`, headline: 'High fracture risk in the textbooks: fixation recommended', tone: 'warn', lines: ['Apley and Essential Orthopedics both advise prophylactic fixation from a score of 8. In Mirels’ original paper 8 is borderline, so use judgement, especially for the peritrochanteric femur or functional pain.'] };
  return { value: `Mirels ${t}`, headline: 'Lower fracture risk: radiotherapy and observation', tone: 'ok', lines: ['Score 7 or less. Reassess if pain or the lesion changes.'] };
}

// ---------------------------------------------------------------- Ottawa knee rule
export function ottawaKnee(v: Values): CalcResult | null {
  const ids = ['age55', 'fibula', 'patella', 'flex', 'weight'];
  if (!allSet(v, ids)) return null;
  const hits = ids.filter((id) => v[id] === 1).length;
  return hits > 0
    ? { value: `${hits} of 5`, headline: 'Knee X-ray indicated', tone: 'warn', lines: ['At least one criterion is present. In the validation work the rule did not miss a knee fracture, but it is deliberately not specific, so most positive knees have no fracture.'] }
    : { value: '0 of 5', headline: 'No knee X-ray needed', tone: 'ok', lines: ['No criterion is present, so a clinically important fracture is very unlikely. Soft-tissue injury can still be present: examine the ligaments and review if symptoms persist.'] };
}

// ---------------------------------------------------------------- Wells DVT
export function wellsDvt(v: Values): CalcResult | null {
  const plus = ['cancer', 'paresis', 'bed', 'tender', 'swollen', 'calf', 'pitting', 'collateral', 'prior'];
  if (!allSet(v, [...plus, 'alt'])) return null;
  const t = sum(v, plus) - 2 * (v.alt ?? 0);
  const next = t >= 3 ? 'Wells score 3 or more: DVT likely. Proceed straight to diagnostic ultrasound.' : t >= 1 ? 'Wells score 1 to 2: moderate probability. A high-sensitivity D-dimer is used first; if positive, ultrasound.' : 'Wells score 0 or less: DVT unlikely. D-dimer first; a negative result excludes DVT.';
  return { value: `Wells ${t}`, headline: t >= 3 ? 'DVT likely' : t >= 1 ? 'Moderate probability' : 'DVT unlikely', tone: t >= 3 ? 'warn' : t >= 1 ? 'op' : 'ok', lines: [next, 'Local pathways differ on the exact D-dimer and imaging steps. Follow your hospital protocol.'] };
}

// ---------------------------------------------------------------- Beighton
export function beighton(v: Values): CalcResult | null {
  const ids = ['age', 'lpinky', 'rpinky', 'lthumb', 'rthumb', 'lelbow', 'relbow', 'lknee', 'rknee', 'palms'];
  if (!allSet(v, ids)) return null;
  const t = sum(v, ids.slice(1));
  const age = v.age ?? 1;
  const cut = age === 0 ? 6 : age === 2 ? 4 : 5;
  return {
    value: `${t} of 9`, headline: t >= cut ? `Generalised joint hypermobility (cut-off ${cut} or more)` : `Below the cut-off of ${cut}`, tone: t >= cut ? 'op' : 'ok',
    lines: ['Cut-offs used in the 2017 hypermobile Ehlers–Danlos criteria: 6 before puberty, 5 from puberty to age 50, 4 after 50. A score one point below the cut-off can still count when the clinician’s five-question history is positive.', 'The score describes mobility. It is not by itself a diagnosis of a hypermobility disorder.']
  };
}

// ---------------------------------------------------------------- Nottingham Hip Fracture Score
export function nhfs(v: Values): CalcResult | null {
  const ids = ['age', 'male', 'hb', 'amts', 'inst', 'comorb', 'malig'];
  if (!allSet(v, ids)) return null;
  const t = sum(v, ids);
  return {
    value: `NHFS ${t} of 10`, headline: 'Higher scores predict higher 30-day mortality', tone: 'op',
    lines: ['Maximum score is 10. In the original series 30-day mortality rose steadily with each point; see the paper for the figure at each score.', 'Use the score to inform consent, level of care and ortho-geriatric input, not to withhold surgery.']
  };
}

// ---------------------------------------------------------------- LRINEC
export function lrinec(v: Values): CalcResult | null {
  const ids = ['crp', 'wbc', 'hb', 'na', 'creat', 'glu'];
  if (!allSet(v, ids)) return null;
  const p = {
    crp: (v.crp ?? 0) >= 150 ? 4 : 0,
    wbc: (v.wbc ?? 0) > 25 ? 2 : (v.wbc ?? 0) >= 15 ? 1 : 0,
    hb: (v.hb ?? 0) < 11 ? 2 : (v.hb ?? 0) <= 13.5 ? 1 : 0,
    na: (v.na ?? 0) < 135 ? 2 : 0,
    creat: (v.creat ?? 0) > 141 ? 2 : 0,
    glu: (v.glu ?? 0) > 10 ? 1 : 0
  };
  const t = Object.values(p).reduce((a, b) => a + b, 0);
  const band = t >= 8 ? 'High risk' : t >= 6 ? 'Intermediate risk' : 'Low risk';
  return {
    value: `LRINEC ${t}`,
    headline: `${band} of necrotising fasciitis`,
    tone: t >= 6 ? 'warn' : 'ok',
    lines: [
      `CRP ${p.crp} · WBC ${p.wbc} · Hb ${p.hb} · Na ${p.na} · creatinine ${p.creat} · glucose ${p.glu}`,
      t >= 6 ? 'Get an urgent senior surgical review. Exploration settles the diagnosis.' : 'A low score does not exclude necrotising fasciitis. If clinical suspicion is high (pain out of proportion, rapid spread, systemic toxicity), explore.'
    ]
  };
}

// ---------------------------------------------------------------- Kocher
const KOCHER_P = ['under 0.2%', '3.0%', '40.0%', '93.1%', '99.6%'];
export function kocher(v: Values): CalcResult | null {
  const ids = ['nwb', 'fever', 'esr', 'wbc'];
  if (!allSet(v, ids)) return null;
  const n = sum(v, ids);
  return {
    value: `${n} of 4`,
    headline: `Predicted probability of septic arthritis: ${KOCHER_P[n]}`,
    tone: n >= 3 ? 'warn' : n === 2 ? 'op' : 'ok',
    lines: [
      n >= 2 ? 'Image the hip (ultrasound for effusion) and aspirate under senior guidance.' : 'Transient synovitis is more likely. Safety-net, and review if the child worsens.',
      'Probabilities come from the derivation cohort and were lower in later validation studies.'
    ]
  };
}

// ---------------------------------------------------------------- CTS-6
const CTS6_POINTS: Record<string, number> = { sens: 3.5, noct: 4, thenar: 5, phalen: 5, tpd: 4.5, tinel: 4 };
export function cts6(v: Values): CalcResult | null {
  const ids = Object.keys(CTS6_POINTS);
  if (!allSet(v, ids)) return null;
  const n = ids.reduce((s, id) => s + (v[id] ? CTS6_POINTS[id] : 0), 0);
  const likely = n >= 12;
  return {
    value: `CTS-6 ${n} of 26`,
    headline: likely ? 'Carpal tunnel syndrome is likely (12 or more)' : 'Carpal tunnel syndrome is less likely (under 12)',
    tone: likely ? 'warn' : 'ok',
    lines: [
      likely
        ? 'AAOS 2024: the CTS-6 can be used to diagnose CTS instead of routine nerve conduction studies or ultrasound.'
        : 'If you still suspect CTS clinically, nerve conduction studies or ultrasound can help (AAOS 2024).',
      'Check for other causes: cervical radiculopathy, proximal median nerve compression, polyneuropathy.'
    ]
  };
}

// ---------------------------------------------------------------- TLICS
export function tlics(v: Values): CalcResult | null {
  if (!allSet(v, ['morph', 'neuro', 'plc'])) return null;
  const n = sum(v, ['morph', 'neuro', 'plc']);
  const band = n <= 3 ? 'Non-operative' : n === 4 ? 'Operative or non-operative (surgeon’s judgement)' : 'Operative';
  return {
    value: `TLICS ${n}`,
    headline: band,
    tone: n <= 3 ? 'ok' : n === 4 ? 'warn' : 'op',
    lines: [
      'Score only the worst morphology. 3 or less: non-operative; 4: either; 5 or more: surgery.',
      v.neuro === 3 ? 'Incomplete cord, conus or cauda equina injury: the authors favour an anterior decompression when compression is anterior.' : 'Approach depends on neurology and PLC status.'
    ]
  };
}

// ---------------------------------------------------------------- ASIA Impairment Scale
export function asiaAis(v: Values): CalcResult | null {
  if (v.normal === undefined) return null;
  if (v.normal === 1) return { value: 'AIS E', headline: 'Normal sensory and motor function', tone: 'ok', lines: ['Grade E applies only to someone who had a documented deficit before.'] };
  if (v.sens === undefined || v.vac === undefined) return null;
  if (!v.sens && !v.vac) return {
    value: 'AIS A', headline: 'Complete: no sensory or motor function in S4–S5', tone: 'op',
    lines: ['Record the zone of partial preservation (the lowest segments with some function) on each side.', 'Do not call it complete until spinal shock has resolved (bulbocavernosus reflex back).']
  };
  if (!v.vac && v.below3 === undefined) return null;
  const motorIncomplete = v.vac === 1 || v.below3 === 1;
  if (!motorIncomplete) return {
    value: 'AIS B', headline: 'Sensory incomplete', tone: 'op',
    lines: ['Sensation is preserved at S4–S5 but no motor function more than three levels below the motor level on either side.']
  };
  if (v.half === undefined) return null;
  return v.half === 1
    ? { value: 'AIS D', headline: 'Motor incomplete: half or more of key muscles below the neurological level are grade 3 or more', tone: 'warn', lines: ['Best prognosis for walking among incomplete injuries.'] }
    : { value: 'AIS C', headline: 'Motor incomplete: fewer than half of key muscles below the neurological level are grade 3 or more', tone: 'warn', lines: ['Repeat the full examination: grades often change in the first days.'] };
}

// ---------------------------------------------------------------- SINS
export function sins(v: Values): CalcResult | null {
  const ids = ['loc', 'pain', 'bone', 'align', 'collapse', 'post'];
  if (!allSet(v, ids)) return null;
  const n = sum(v, ids);
  const band = n <= 6 ? 'Stable' : n <= 12 ? 'Indeterminate (possibly impending instability)' : 'Unstable';
  return {
    value: `SINS ${n} of 18`,
    headline: band,
    tone: n <= 6 ? 'ok' : n <= 12 ? 'warn' : 'op',
    lines: [n >= 7 ? 'A score of 7 or more warrants a spine surgical consultation.' : 'Stable: surgical stabilisation is not needed for instability alone.', 'SINS rates mechanical instability only. Neurology and the oncological plan are separate decisions.']
  };
}

// ---------------------------------------------------------------- Canadian C-spine rule
export function ccr(v: Values): CalcResult | null {
  if (v.high === undefined) return null;
  const image = { headline: 'Imaging indicated', tone: 'op' as Tone };
  if (v.high === 1) return { ...image, value: 'High risk', lines: ['Keep immobilised and image (CT in most adults).'] };
  if (v.low === undefined) return null;
  if (v.low === 0) return { ...image, value: 'No low-risk factor', lines: ['Range of motion cannot be safely assessed. Image.'] };
  if (v.rot === undefined) return null;
  return v.rot === 1
    ? { value: 'Rotates 45° both ways', headline: 'No imaging needed', tone: 'ok', lines: ['Clinically clear the cervical spine.'] }
    : { ...image, value: 'Cannot rotate 45°', lines: ['Image the cervical spine.'] };
}

// ---------------------------------------------------------------- Compartment ΔP
export function deltaP(v: Values): CalcResult | null {
  if (!allSet(v, ['dia', 'icp'])) return null;
  const d = (v.dia ?? 0) - (v.icp ?? 0);
  const low = d < 30;
  return {
    value: `ΔP ${d} mmHg`,
    headline: low ? 'Under 30 mmHg: consistent with compartment syndrome' : '30 mmHg or more: perfusion pressure above the decompression threshold',
    tone: low ? 'warn' : 'ok',
    lines: [
      'ΔP = diastolic blood pressure − compartment pressure.',
      low ? 'With a clinical picture of compartment syndrome, proceed to fasciotomy without delay.' : 'Keep reassessing. Clinical signs, especially rising pain on passive stretch, override a single reading.'
    ]
  };
}

// ---------------------------------------------------------------- Tip–apex distance
export function tad(v: Values): CalcResult | null {
  const ids = ['xap', 'dap', 'xlat', 'dlat', 'dtrue'];
  if (!allSet(v, ids) || !v.dap || !v.dlat) return null;
  const d = (v.xap ?? 0) * ((v.dtrue ?? 0) / v.dap) + (v.xlat ?? 0) * ((v.dtrue ?? 0) / v.dlat);
  const r = Math.round(d * 10) / 10;
  const high = r > 25;
  return {
    value: `TAD ${r} mm`,
    headline: high ? 'Over 25 mm: higher risk of lag screw cut-out' : '25 mm or less: acceptable position',
    tone: high ? 'warn' : 'ok',
    lines: [
      'TAD = Xap × (Dtrue ÷ Dap) + Xlat × (Dtrue ÷ Dlat), which corrects each view for magnification.',
      high ? 'Consider repositioning the lag screw or blade, aiming centre-centre or slightly inferior on the AP view.' : 'Also check that the screw is central on the lateral view.'
    ]
  };
}

// ---------------------------------------------------------------- Ottawa ankle and foot
export function ottawa(v: Values): CalcResult | null {
  if (!allSet(v, ['malleolar', 'midfoot', 'wb'])) return null;
  const ankle = v.malleolar === 1 && (v.latMall === 1 || v.medMall === 1 || v.wb === 1);
  const foot = v.midfoot === 1 && (v.mt5 === 1 || v.navicular === 1 || v.wb === 1);
  if (!v.malleolar && !v.midfoot) return { headline: 'No pain in the malleolar or midfoot zone: rules not met', tone: 'ok', lines: ['X-ray is not indicated by the Ottawa rules. Use clinical judgement for other injuries.'] };
  const out: string[] = [];
  if (ankle) out.push('Ankle X-ray series indicated.');
  if (foot) out.push('Foot X-ray series indicated.');
  if (!ankle && !foot) return { headline: 'No X-ray needed by the Ottawa rules', tone: 'ok', lines: ['Adults only. Exclude intoxication, multiple injuries, reduced sensation and re-presentation, where the rules do not apply.'] };
  return { headline: out.join(' '), tone: 'op', lines: ['Bone tenderness means the posterior edge or tip of the malleolus over its distal 6 cm, the base of the 5th metatarsal or the navicular. Weight-bearing means 4 steps, both straight after the injury and in the ED.'] };
}

// ---------------------------------------------------------------- Arthroplasty tools (Dec 2026)
const rd1 = (n: number) => Math.round(n * 10) / 10;

/** CPAK: arithmetic HKA = MPTA - mLDFA (negative = varus); joint line obliquity = mLDFA + MPTA. */
export function cpak(v: Values): CalcResult | null {
  if (!allSet(v, ['mldfa', 'mpta'])) return null;
  const ahka = rd1((v.mpta ?? 0) - (v.mldfa ?? 0));
  const jlo = rd1((v.mldfa ?? 0) + (v.mpta ?? 0));
  const col = ahka < -2 ? 0 : ahka > 2 ? 2 : 1;
  const row = jlo < 177 ? 0 : jlo > 183 ? 2 : 1;
  const type = row * 3 + col + 1;
  const num = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][type - 1];
  const align = ['Varus', 'Neutral', 'Valgus'][col];
  const jl = ['Apex distal joint line', 'Neutral joint line', 'Apex proximal joint line'][row];
  return {
    value: `CPAK ${num}`,
    headline: `${align} alignment, ${jl.toLowerCase()}`,
    tone: 'ok',
    lines: [
      `Arithmetic HKA ${ahka > 0 ? '+' : ''}${ahka}° (MPTA ${v.mpta}° − mLDFA ${v.mldfa}°). Negative is varus, positive is valgus; within ±2° is neutral.`,
      `Joint line obliquity ${jlo}° (mLDFA + MPTA). Under 177° is apex distal, 177° to 183° neutral, over 183° apex proximal.`,
      `Reference (Paley): mLDFA and MPTA are each about 85° to 90°. ${(v.mldfa ?? 0) < 85 || (v.mldfa ?? 0) > 90 ? 'mLDFA is outside that range, so the femur carries the deformity. ' : ''}${(v.mpta ?? 0) < 85 || (v.mpta ?? 0) > 90 ? 'MPTA is outside that range, so the tibia carries the deformity.' : ''}`.trim(),
      'CPAK describes the knee’s own phenotype before surgery. Use it to see how far a neutral mechanical cut would move the joint line and the limb, not as a rule on its own.'
    ]
  };
}

/** Patellar height: Insall–Salvati, Caton–Deschamps and Blackburne–Peel, whichever pairs are filled in. */
export function insallSalvati(v: Values): CalcResult | null {
  const ok = (a: string, b: string) => allSet(v, [a, b]) && (v[b] ?? 0) > 0;
  const r2 = (x: number) => Math.round(x * 100) / 100;
  const out: { short: string; ratio: number; verdict: string; flag: boolean; line: string }[] = [];
  if (ok('lt', 'lp')) {
    const r = r2((v.lt ?? 0) / (v.lp ?? 1));
    out.push({ short: 'Insall–Salvati', ratio: r, flag: r > 1.2 || r < 0.8, verdict: r > 1.2 ? 'patella alta (over 1.2)' : r < 0.8 ? 'patella baja (under 0.8)' : 'normal (0.8 to 1.2)', line: 'Insall–Salvati = LT ÷ LP. Lateral film at 30° of flexion. LT is the patellar tendon length (inferior pole of patella to tibial tubercle), LP the greatest diagonal length of the patella.' });
  }
  if (ok('at', 'ap')) {
    const r = r2((v.at ?? 0) / (v.ap ?? 1));
    out.push({ short: 'Caton–Deschamps', ratio: r, flag: r > 1.2 || r < 0.6, verdict: r > 1.2 ? 'patella alta (over 1.2)' : r < 0.6 ? 'patella baja (under 0.6)' : 'normal (0.6 to 1.2)', line: 'Caton–Deschamps = AT ÷ AP. AT is the distance from the inferior edge of the patellar articular surface to the anterosuperior corner of the tibia, AP the length of the patellar articular surface. It does not depend on the tubercle, so it suits a knee after a replacement.' });
  }
  if (ok('ba', 'bb')) {
    const r = r2((v.ba ?? 0) / (v.bb ?? 1));
    out.push({ short: 'Blackburne–Peel', ratio: r, flag: r > 1.0 || r < 0.8, verdict: r > 1.0 ? 'patella alta (over 1.0)' : r < 0.8 ? 'patella baja (under 0.8)' : 'normal (0.8 to 1.0)', line: 'Blackburne–Peel = A ÷ B. A is the perpendicular distance from the tibial plateau line to the inferior edge of the patellar articular surface, B the length of that articular surface.' });
  }
  if (!out.length) return null;
  const warn = out.some((o) => o.flag);
  const baja = out.some((o) => o.verdict.startsWith('patella baja'));
  return {
    value: out.map((o) => `${o.short.split('–')[0]} ${o.ratio.toFixed(2)}`).join(' · '),
    headline: out.map((o) => `${o.short}: ${o.verdict}`).join('. '),
    tone: warn ? 'warn' : 'ok',
    lines: [
      ...out.map((o) => o.line),
      baja ? 'In a knee replacement, patella baja makes the patella catch on the tibial insert and limits flexion. Do not raise the joint line, and avoid overstuffing the patellofemoral joint.' : 'Compare with the other side if the knee has been operated on before.'
    ]
  };
}

/** Cup position check against Lewinnek and against the spinopelvic ranges in Campbell Table 3.1. */
const CUP_RANGES: Record<number, { name: string; inc: [number, number]; ante: [number, number]; comb: [number, number] }> = {
  0: { name: 'Normal spinopelvic mobility', inc: [35, 45], ante: [15, 25], comb: [25, 45] },
  1: { name: 'Stiff spine or pelvis', inc: [45, 50], ante: [20, 25], comb: [35, 45] },
  2: { name: 'Kyphotic', inc: [35, 40], ante: [15, 20], comb: [25, 35] },
  3: { name: 'Hypermobile', inc: [35, 40], ante: [12, 20], comb: [25, 35] }
};
export function cupPosition(v: Values): CalcResult | null {
  if (!allSet(v, ['inc', 'ante', 'mobility'])) return null;
  const inc = v.inc ?? 0, ante = v.ante ?? 0, r = CUP_RANGES[v.mobility ?? 0];
  const lew = inc >= 30 && inc <= 50 && ante >= 5 && ante <= 25;
  const inPosture = inc >= r.inc[0] && inc <= r.inc[1] && ante >= r.ante[0] && ante <= r.ante[1];
  const lines = [
    `Lewinnek safe zone: inclination 40° ± 10° (30° to 50°) and anteversion 15° ± 10° (5° to 25°). This cup: ${inc}° and ${ante}°, ${lew ? 'inside' : 'outside'}.`,
    `${r.name} (Campbell Table 3.1): inclination ${r.inc[0]}° to ${r.inc[1]}°, anteversion ${r.ante[0]}° to ${r.ante[1]}°. This cup is ${inPosture ? 'inside' : 'outside'} that range.`
  ];
  if (v.stem !== undefined && !Number.isNaN(v.stem)) {
    const comb = rd1(ante + (v.stem ?? 0));
    const ok = comb >= r.comb[0] && comb <= r.comb[1];
    lines.push(`Combined anteversion (cup + stem) ${comb}°. Target for this pattern ${r.comb[0]}° to ${r.comb[1]}°: ${ok ? 'inside' : 'outside'}.`);
  }
  lines.push('Many dislocations happen with cups inside the Lewinnek zone, so judge stability on the whole hip: offset, length, soft tissue and spine.');
  return {
    value: lew && inPosture ? 'Within both ranges' : lew ? 'Lewinnek only' : 'Outside Lewinnek',
    headline: lew && inPosture ? 'Cup position is within the safe zone and the range for this spine' : 'Check the cup against the position of the pelvis and spine',
    tone: lew && inPosture ? 'ok' : 'warn',
    lines
  };
}

/** ICM 2018 weighted score (pre-operative): major criteria, then minor points. */
export function icm2018(v: Values): CalcResult | null {
  const ids = ['culture2', 'sinus', 'crp', 'esr', 'swbc', 'defensin', 'pmn', 'scrp'];
  if (!allSet(v, ids)) return null;
  const pts = (v.crp ?? 0) * 2 + (v.esr ?? 0) * 1 + (v.swbc ?? 0) * 3 + (v.defensin ?? 0) * 3 + (v.pmn ?? 0) * 2 + (v.scrp ?? 0) * 1;
  const major = v.culture2 === 1 || v.sinus === 1;
  const lines = [`Minor criteria score ${pts} (serum 2 and 1, synovial fluid 3, 3, 2 and 1; maximum 12).`];
  if (major) {
    return { value: 'Infected', headline: 'A major criterion is met: infected', tone: 'warn', lines: ['Two positive cultures of the same organism, or a sinus tract communicating with the joint, defines PJI without the score.', ...lines] };
  }
  const infected = pts >= 6, possible = pts >= 2;
  return {
    value: `Score ${pts}`,
    headline: infected ? 'Score 6 or more: infected' : possible ? 'Score 2 to 5: possibly infected' : 'Score 0 to 1: not infected',
    tone: infected ? 'warn' : possible ? 'warn' : 'ok',
    lines: [
      ...lines,
      possible && !infected ? 'Possible infection: use further tests (for example a molecular test or intra-operative findings). The 2018 definition adds intra-operative points for histology, purulence and a single positive culture.' : infected ? 'Confirm the plan with the infection team before you operate.' : 'Low suspicion, but a normal score does not exclude a low-grade infection with a high clinical suspicion.'
    ]
  };
}

/** MSIS 2011: major criteria, or 4 of 6 minor. */
export function msis2011(v: Values): CalcResult | null {
  const minor = ['mserum', 'mswbc', 'mpmn', 'mpus', 'mone', 'mhist'];
  if (!allSet(v, ['msinus', 'mtwo', ...minor])) return null;
  const n = sum(v, minor);
  const major = v.msinus === 1 || v.mtwo === 1;
  const inf = major || n >= 4;
  return {
    value: inf ? 'PJI' : `${n} of 6`,
    headline: major ? 'A major criterion is met: PJI' : inf ? 'Four or more of six minor criteria: PJI' : 'MSIS 2011 criteria not met',
    tone: inf ? 'warn' : 'ok',
    lines: [
      `Minor criteria met: ${n} of 6.`,
      inf ? 'Plan treatment with the infection team.' : 'Some PJIs do not meet the strict criteria: clinical decision making stays paramount (Springer & Parvizi).'
    ]
  };
}

/** Gross formula: ABL = EBV x (Hi - Hf) / mean Hb. */
export function allowableBloodLoss(v: Values): CalcResult | null {
  if (!allSet(v, ['wt', 'sex', 'hi', 'hf']) || (v.hi ?? 0) <= (v.hf ?? 0)) return null;
  const ebv = (v.wt ?? 0) * (v.sex ?? 0);
  const mean = ((v.hi ?? 0) + (v.hf ?? 0)) / 2;
  const abl = Math.round((ebv * ((v.hi ?? 0) - (v.hf ?? 0))) / mean);
  return {
    value: `${abl} mL`,
    headline: `Allowable blood loss to a haemoglobin of ${v.hf} g/dL`,
    tone: 'ok',
    lines: [
      `Estimated blood volume ${Math.round(ebv)} mL (${v.sex} mL/kg × ${v.wt} kg). Gross formula: EBV × (start Hb − lowest acceptable Hb) ÷ mean of the two.`,
      'Use it for planning. The transfusion decision follows the patient’s symptoms, comorbidity and local protocol, not this number.'
    ]
  };
}

/** Harris Hip Score (Harris 1969): pain 44, function 47, deformity 4, range of motion 5. */
function hhsRom(v: Values): number {
  const f = v.flex ?? 0, ab = v.abd ?? 0, er = v.er ?? 0, ad = v.add ?? 0;
  const flex = Math.min(f, 45) * 1 + Math.max(Math.min(f, 90) - 45, 0) * 0.6 + Math.max(Math.min(f, 110) - 90, 0) * 0.3;
  const abd = Math.min(ab, 15) * 0.8 + Math.max(Math.min(ab, 20) - 15, 0) * 0.3;
  const rot = Math.min(er, 15) * 0.4;
  const add = Math.min(ad, 15) * 0.2;
  return (flex + abd + rot + add) * 0.05;
}
export function harrisHip(v: Values): CalcResult | null {
  const ids = ['pain', 'limp', 'support', 'distance', 'stairs', 'shoes', 'sitting', 'transport', 'deform', 'flex', 'abd', 'er', 'add'];
  if (!allSet(v, ids)) return null;
  const pain = v.pain ?? 0;
  const func = sum(v, ['limp', 'support', 'distance', 'stairs', 'shoes', 'sitting', 'transport']);
  const def = (v.deform ?? 0) * 4;
  const rom = rd1(hhsRom(v));
  const total = rd1(pain + func + def + rom);
  const band = total >= 90 ? 'Excellent' : total >= 80 ? 'Good' : total >= 70 ? 'Fair' : 'Poor';
  return {
    value: `HHS ${total}`,
    headline: `${band} result (90 to 100 excellent, 80 to 89 good, 70 to 79 fair, under 70 poor)`,
    tone: total >= 80 ? 'ok' : 'warn',
    lines: [`Pain ${pain}/44 + function ${func}/47 + deformity ${def}/4 + range of motion ${rom}/5.`]
  };
}

/** BMI with WHO and Asian cut-offs. */
export function bmiCalc(v: Values): CalcResult | null {
  if (!allSet(v, ['bmiWt', 'bmiHt']) || (v.bmiHt ?? 0) <= 0 || (v.bmiWt ?? 0) <= 0) return null;
  const m = (v.bmiHt ?? 0) / 100;
  const b = rd1((v.bmiWt ?? 0) / (m * m));
  const who = b < 18.5 ? 'Underweight' : b < 25 ? 'Normal' : b < 30 ? 'Overweight' : b < 35 ? 'Obese class I' : b < 40 ? 'Obese class II' : 'Obese class III';
  const asia = b < 18.5 ? 'Underweight' : b < 23 ? 'Normal' : b < 25 ? 'Overweight' : 'Obese';
  return {
    value: `BMI ${b}`,
    headline: `WHO: ${who}. Asian cut-offs: ${asia}.`,
    tone: b >= 40 ? 'warn' : 'ok',
    lines: [
      'WHO: under 18.5 underweight, 18.5 to 24.9 normal, 25 to 29.9 overweight, 30 to 34.9 class I, 35 to 39.9 class II, 40 or more class III.',
      'Asian populations (WHO 2004, also used in India): 23 to 24.9 overweight, 25 or more obese.',
      'Obesity is an established risk factor for periprosthetic joint infection (Springer & Parvizi). Many units set a BMI limit for elective joint replacement: follow your unit’s policy.'
    ]
  };
}

/** Hip offset and leg length against the other side. */
export function offsetLength(v: Values): CalcResult | null {
  const hasOff = allSet(v, ['foOp', 'foCo']);
  const hasAce = allSet(v, ['aoOp', 'aoCo']);
  const hasLeg = allSet(v, ['llOp', 'llCo']);
  if (!hasOff && !hasLeg) return null;
  const lines: string[] = [];
  let warn = false;
  const head: string[] = [];
  if (hasOff) {
    const d = rd1((v.foOp ?? 0) - (v.foCo ?? 0));
    lines.push(`Femoral offset: operated ${v.foOp} mm, other side ${v.foCo} mm, difference ${d > 0 ? '+' : ''}${d} mm.`);
    if (hasAce) {
      const g = rd1((v.foOp ?? 0) + (v.aoOp ?? 0) - (v.foCo ?? 0) - (v.aoCo ?? 0));
      lines.push(`Global offset (femoral + acetabular): operated ${rd1((v.foOp ?? 0) + (v.aoOp ?? 0))} mm, other side ${rd1((v.foCo ?? 0) + (v.aoCo ?? 0))} mm, difference ${g > 0 ? '+' : ''}${g} mm.`);
      if (Math.abs(g) > 5) warn = true;
      head.push(`global offset ${g > 0 ? '+' : ''}${g} mm`);
    } else {
      if (Math.abs(d) > 5) warn = true;
      head.push(`femoral offset ${d > 0 ? '+' : ''}${d} mm`);
    }
  }
  if (hasLeg) {
    const d = rd1((v.llOp ?? 0) - (v.llCo ?? 0));
    lines.push(`Leg length: ${d === 0 ? 'equal' : d > 0 ? `operated side longer by ${d} mm` : `operated side shorter by ${Math.abs(d)} mm`}.`);
    if (Math.abs(d) > 5) warn = true;
    head.push(`leg length ${d > 0 ? '+' : ''}${d} mm`);
  }
  lines.push('Positive means the operated side is larger. Measure on a pelvis film with the legs in the same rotation: femoral offset is the perpendicular distance from the stem axis to the centre of the head, acetabular offset the distance from the teardrop to the centre of the head, leg length the height from the interteardrop line to the tip of the lesser trochanter on each side.');
  lines.push('Aim to match the other side. Loss of offset weakens the abductors and raises the risk of impingement and dislocation; lengthening can stretch the sciatic nerve. A difference of about 5 mm or less is a common target.');
  return { value: head.join(' · '), headline: warn ? 'More than about 5 mm different from the other side' : 'Within about 5 mm of the other side', tone: warn ? 'warn' : 'ok', lines };
}

/** Charlson Comorbidity Index (1987) with optional age points. */
export function charlson(v: Values): CalcResult | null {
  const items = ['mi', 'chf', 'pvd', 'cva', 'dementia', 'copd', 'ctd', 'pud', 'mliver', 'dm', 'hemi', 'renal', 'dmend', 'tumour', 'leuk', 'lymph', 'sliver', 'mets', 'aids'];
  if (!allSet(v, ['cciAge', ...items])) return null;
  const w: Record<string, number> = { mi: 1, chf: 1, pvd: 1, cva: 1, dementia: 1, copd: 1, ctd: 1, pud: 1, mliver: 1, dm: 1, hemi: 2, renal: 2, dmend: 2, tumour: 2, leuk: 2, lymph: 2, sliver: 3, mets: 6, aids: 6 };
  const base = items.reduce((t, k) => t + (v[k] ?? 0) * w[k], 0);
  const age = v.cciAge ?? 0;
  return {
    value: `CCI ${base}`,
    headline: `Age-adjusted CCI ${base + age}`,
    tone: base + age >= 5 ? 'warn' : 'ok',
    lines: [
      `Comorbidity points ${base}; age points ${age} (under 50 = 0, 50s = 1, 60s = 2, 70s = 3, 80 or more = 4).`,
      'A higher score means more comorbidity and a higher risk of complications and death after surgery. It is a summary for planning and counselling, not a cut-off for operating.'
    ]
  };
}

const YES = (id: string, label: string, help?: string, showIf?: (v: Values) => boolean): Field => ({ id, kind: 'yesno', label, help, showIf });

import { EXTRA_CALCULATORS } from './calculators-extra';
import { JOINT_CALCULATORS } from './calculators-joint';
import { SPORTS_CALCULATORS } from './calculators-sports';
import { SPINE_CALCULATORS } from './calculators-spine';
import { ACL_CALCULATORS } from './calculators-acl';
import { TKA_CUT_CALCULATORS } from './calculators-tka-cuts';
import { METABOLIC_CALCULATORS } from './calculators-metabolic';
import { REHAB_CALCULATORS } from './calculators-rehab';
import { RADIOLOGY_CALCULATORS } from './calculators-radiology';
import { ONCOLOGY_CALCULATORS } from './calculators-oncology';
const CORE_CALCULATORS: Calculator[] = [
  {
    id: 'mess', title: 'Mangled Extremity Severity Score (MESS)', sub: 'Salvage or amputation discussion in severe limb trauma', group: 'trauma',
    fields: [
      { id: 'injury', kind: 'choice', label: 'Skeletal and soft-tissue injury', options: [
        { label: 'Low energy', sub: 'Stab, simple closed fracture, low-velocity gunshot', value: 1 },
        { label: 'Medium energy', sub: 'Open or multilevel fracture, dislocation, moderate crush', value: 2 },
        { label: 'High energy', sub: 'Close-range shotgun, high-velocity gunshot, crush', value: 3 },
        { label: 'Very high energy', sub: 'As above plus gross contamination or soft-tissue avulsion', value: 4 }
      ] },
      { id: 'ischaemia', kind: 'choice', label: 'Limb ischaemia', options: [
        { label: 'None', sub: 'Pulses present, perfused', value: 0 },
        { label: 'Mild', sub: 'Pulse reduced or absent, perfusion normal', value: 1 },
        { label: 'Moderate', sub: 'Pulseless, paraesthesia, slow capillary refill', value: 2 },
        { label: 'Advanced', sub: 'Pulseless, cool, paralysed, numb, no refill', value: 3 }
      ] },
      YES('ischaemia6h', 'Ischaemia time over 6 hours?', 'Doubles the ischaemia points'),
      { id: 'shock', kind: 'choice', label: 'Shock', options: [
        { label: 'Normotensive throughout', value: 0 },
        { label: 'Transient hypotension', sub: 'Responds to IV fluid', value: 1 },
        { label: 'Persistent hypotension', sub: 'SBP under 90 in the field, responds only in theatre', value: 2 }
      ] },
      { id: 'age', kind: 'choice', label: 'Age', options: [
        { label: 'Under 30', value: 0 }, { label: '30 to 50', value: 1 }, { label: 'Over 50', value: 2 }
      ] }
    ],
    compute: mess, refs: ['johansen-mess-1990', 'boast-open-2017'],
    caveat: 'Later studies found that injury severity scores like MESS predict amputation poorly. They support a decision, they do not make it.',
    check: ['Points, categories and the doubling rule for ischaemia over 6 hours checked against the MESS table in a free-text reproduction of Johansen 1990 (PMC3415969, Table 1) on 2026-12-23. The score of 7 or more is the original paper’s cut-off.']
  },
  {
    id: 'gustilo', title: 'Gustilo–Anderson open fracture grade', sub: 'Answer three questions to grade the injury', group: 'trauma',
    fields: [
      YES('highEnergy', 'High energy, segmental, farmyard or gunshot injury, or extensive soft-tissue damage?'),
      { id: 'wound', kind: 'choice', label: 'Wound size', options: [{ label: 'Under 1 cm, clean', value: 1 }, { label: 'Over 1 cm', value: 2 }], showIf: (v) => v.highEnergy === 0 },
      YES('vascular', 'Arterial injury that needs repair?', undefined, (v) => v.highEnergy === 1),
      YES('cover', 'Periosteal stripping, with exposed bone that will need a flap?', undefined, (v) => v.highEnergy === 1 && v.vascular === 0)
    ],
    compute: gustilo, refs: ['gustilo-1976', 'gustilo-1984', 'boast-open-2017'],
    caveat: 'Interobserver agreement is only moderate. Grade at the first debridement, not from the ED photo.',
    check: ['Grades read in McRae 4e, chapter 3, Table 3.1 (p. 42): I under 1 cm, II 1 to 10 cm, III over 10 cm or any size with high energy, crush or gross contamination; A, B and C as in the table.']
  },
  {
    id: 'ottawa-ankle', title: 'Ottawa ankle and foot rules', sub: 'Does this ankle injury need an X-ray?', group: 'imaging',
    fields: [
      YES('malleolar', 'Pain in the malleolar zone?'),
      YES('latMall', 'Bone tenderness at the posterior edge or tip of the lateral malleolus?', undefined, (v) => v.malleolar === 1),
      YES('medMall', 'Bone tenderness at the posterior edge or tip of the medial malleolus?', undefined, (v) => v.malleolar === 1),
      YES('midfoot', 'Pain in the midfoot zone?'),
      YES('mt5', 'Bone tenderness at the base of the 5th metatarsal?', undefined, (v) => v.midfoot === 1),
      YES('navicular', 'Bone tenderness at the navicular?', undefined, (v) => v.midfoot === 1),
      YES('wb', 'Unable to take 4 steps, both straight after the injury and in the ED?')
    ],
    compute: ottawa, refs: ['stiell-ottawa-1993'],
    check: ['Ankle and midfoot rules checked on 2026-12-23 against the NSW ECAT Ottawa appendix: tenderness at the posterior edge (distal 6 cm) or tip of either malleolus, base of the fifth metatarsal or navicular, or unable to take four steps immediately and in the ED. McRae 4e (p. 486) gives the ankle rule in short form.']
  },
  {
    id: 'compartment', title: 'Compartment perfusion pressure (ΔP)', sub: 'Diastolic pressure minus compartment pressure', group: 'trauma',
    fields: [
      { id: 'dia', kind: 'number', label: 'Diastolic blood pressure', unit: 'mmHg' },
      { id: 'icp', kind: 'number', label: 'Compartment pressure', unit: 'mmHg' }
    ],
    compute: deltaP, refs: ['mcqueen-1996'],
    caveat: 'Under anaesthesia the diastolic pressure falls, so use the pre-operative value when you can.',
    check: ['ΔP above 30 mmHg read in McRae 4e (p. 45 and chapter 3). ΔP is diastolic pressure minus compartment pressure.']
  },
  {
    id: 'lrinec', title: 'LRINEC score', sub: 'Laboratory risk of necrotising fasciitis', group: 'trauma',
    fields: [
      { id: 'crp', kind: 'number', label: 'CRP', unit: 'mg/L' },
      { id: 'wbc', kind: 'number', label: 'White cell count', unit: '×10⁹/L', step: 0.1 },
      { id: 'hb', kind: 'number', label: 'Haemoglobin', unit: 'g/dL', step: 0.1 },
      { id: 'na', kind: 'number', label: 'Sodium', unit: 'mmol/L' },
      { id: 'creat', kind: 'number', label: 'Creatinine', unit: 'µmol/L', help: '141 µmol/L is 1.6 mg/dL' },
      { id: 'glu', kind: 'number', label: 'Glucose', unit: 'mmol/L', step: 0.1, help: '10 mmol/L is 180 mg/dL' }
    ],
    compute: lrinec, refs: ['wong-lrinec-2004'],
    caveat: 'Validation studies show poor sensitivity. Necrotising fasciitis is a clinical diagnosis confirmed at surgery.',
    check: ['Thresholds and points checked on 2026-12-23 against Wong 2004 Table 2 as reproduced in PMC2704167: CRP 150 or more = 4; WBC 15 to 25 = 1, over 25 = 2; Hb 11 to 13.5 = 1, under 11 = 2; sodium under 135 = 2; creatinine over 141 µmol/L = 2; glucose over 10 mmol/L = 1.']
  },
  {
    id: 'kocher', title: 'Kocher criteria: septic hip in a child', sub: 'Septic arthritis versus transient synovitis', group: 'trauma',
    fields: [
      YES('nwb', 'Unable to bear weight?'),
      YES('fever', 'History of fever (over 38.5 °C)?'),
      YES('esr', 'ESR 40 mm/h or more?'),
      YES('wbc', 'White cell count over 12 ×10⁹/L?')
    ],
    compute: kocher, refs: ['kocher-1999'],
    caveat: 'Many units add CRP over 20 mg/L as a fifth predictor (Caird 2006).',
    check: ['Two criteria = 40% and all four = 99.6%, read in Apley 10e (paediatric hip chapter). The other probabilities (0.2, 3.0, 93.1%) are from Kocher 1999 and are not in the books.']
  },
  {
    id: 'cts6', title: 'CTS-6: carpal tunnel syndrome', sub: 'Six clinical findings, no nerve studies needed', group: 'clinic',
    fields: [
      YES('sens', 'Numbness or tingling mainly in the median nerve territory?'),
      YES('noct', 'Numbness at night that wakes the patient?'),
      YES('thenar', 'Thenar wasting or weakness?'),
      YES('phalen', 'Positive Phalen test?'),
      YES('tpd', 'Loss of two-point discrimination (cannot tell points 5 mm or less apart) in median digits?'),
      YES('tinel', 'Positive Tinel sign over the carpal tunnel, tingling into median digits?')
    ],
    compute: cts6, refs: ['graham-cts6-2006', 'aaos-cts-2024'], topic: 'carpal-tunnel',
    check: ['Six point weights (3.5, 4, 5, 4, 5, 4.5) and the cut-off of 12 or more checked on 2026-12-23 in an open-access paper that reproduces Graham 2006 (PMC11770202). AAOS 2024 endorses CTS-6 for diagnosis.'],
    caveat: 'Scores of 12 or more were associated with a high probability of CTS in the derivation study. A clinical aid, not a substitute for examination.'
  },
  {
    id: 'tlics', title: 'TLICS: thoracolumbar injury', sub: 'Morphology, neurology and posterior ligaments', group: 'spine',
    fields: [
      { id: 'morph', kind: 'choice', label: 'Injury morphology (score the worst)', options: [
        { label: 'Compression', value: 1 }, { label: 'Burst', sub: 'compression with retropulsion', value: 2 },
        { label: 'Translation or rotation', value: 3 }, { label: 'Distraction', value: 4 }] },
      { id: 'neuro', kind: 'choice', label: 'Neurological status', options: [
        { label: 'Intact', value: 0 }, { label: 'Nerve root injury', value: 2 }, { label: 'Complete cord or conus injury', value: 2 },
        { label: 'Incomplete cord or conus injury', value: 3 }, { label: 'Cauda equina syndrome', value: 3 }] },
      { id: 'plc', kind: 'choice', label: 'Posterior ligamentous complex', help: 'Judge on MRI (T2/STIR) and widening of interspinous distance on X-ray or CT.', options: [
        { label: 'Intact', value: 0 }, { label: 'Suspected or indeterminate', value: 2 }, { label: 'Injured', value: 3 }] }
    ],
    compute: tlics, refs: ['vaccaro-tlics-2005'],
    check: ['Points for every row read in McRae 4e, chapter 14, Box 14.4 (p. 317): burst 2, translation or rotation 3, distraction 4; nerve root 2, complete cord 2, incomplete cord 3, cauda equina 3; PLC indeterminate 2, injured 3. 3 or less usually non-operative, 5 or more usually operative.']
  },
  {
    id: 'asia', title: 'ASIA Impairment Scale (AIS)', sub: 'Grade a spinal cord injury A to E (ISNCSCI)', group: 'spine',
    fields: [
      YES('normal', 'Is sensation and power completely normal in all segments?', 'E is only used for someone who previously had a deficit.'),
      YES('sens', 'Any sacral sensory sparing?', 'Light touch or pin prick at S4–S5, or deep anal pressure.', (v) => v.normal === 0),
      YES('vac', 'Voluntary anal contraction present?', undefined, (v) => v.normal === 0),
      YES('below3', 'Any motor function more than three levels below the motor level, on either side?', undefined, (v) => v.normal === 0 && v.vac === 0 && v.sens === 1),
      YES('half', 'Are at least half of the key muscles below the neurological level grade 3 or more?', undefined, (v) => v.normal === 0 && (v.vac === 1 || v.below3 === 1))
    ],
    compute: asiaAis, refs: ['isncsci-2019'], topic: 'trauma-spine-first-guide',
    figures: [{ src: 'figures/tr-isncsci-chart.webp', caption: 'The ASIA chart (2013 version).', credit: MCRAE_FIG(14, 'Spine', '14.5', '299') }],
    caveat: 'Needs a full ISNCSCI examination: 10 key muscles and 28 dermatomes on each side, plus the anorectal exam.',
    check: ['Grades A to E read on 2026-12-23 in the ASIA chart reproduced in McRae 4e, Fig. 14.5 (p. 299; 2013 chart) and in a 2021 table of the scale (PMC8080912), which adds the 2019 rule for B and C: no motor function more than three levels below the motor level for B, some motor sparing more than three levels below for C. D needs at least half of the key muscles below the level at grade 3 or more.']
  },
  {
    id: 'sins', title: 'SINS: spinal metastasis stability', sub: 'Spinal Instability Neoplastic Score', group: 'oncology',
    fields: [
      { id: 'loc', kind: 'choice', label: 'Location', options: [
        { label: 'Junctional', sub: 'Occiput–C2, C7–T2, T11–L1, L5–S1', value: 3 }, { label: 'Mobile spine', sub: 'C3–C6, L2–L4', value: 2 },
        { label: 'Semi-rigid', sub: 'T3–T10', value: 1 }, { label: 'Rigid', sub: 'S2–S5', value: 0 }] },
      { id: 'pain', kind: 'choice', label: 'Pain', options: [
        { label: 'Mechanical pain', sub: 'better lying down, worse with movement or loading', value: 3 },
        { label: 'Occasional, not mechanical', value: 1 }, { label: 'Pain-free lesion', value: 0 }] },
      { id: 'bone', kind: 'choice', label: 'Bone lesion', options: [{ label: 'Lytic', value: 2 }, { label: 'Mixed lytic and blastic', value: 1 }, { label: 'Blastic', value: 0 }] },
      { id: 'align', kind: 'choice', label: 'Radiographic alignment', options: [
        { label: 'Subluxation or translation', value: 4 }, { label: 'New deformity (kyphosis or scoliosis)', value: 2 }, { label: 'Normal', value: 0 }] },
      { id: 'collapse', kind: 'choice', label: 'Vertebral body collapse', options: [
        { label: 'More than 50% collapse', value: 3 }, { label: 'Less than 50% collapse', value: 2 },
        { label: 'No collapse, but more than 50% of the body involved', value: 1 }, { label: 'None of these', value: 0 }] },
      { id: 'post', kind: 'choice', label: 'Posterolateral involvement', help: 'Facet, pedicle or costovertebral joint fracture or tumour replacement.', options: [
        { label: 'Bilateral', value: 3 }, { label: 'Unilateral', value: 1 }, { label: 'None', value: 0 }] }
    ],
    compute: sins, refs: ['fisher-sins-2010'],
    check: ['Six components and their points checked on 2026-12-23 against the Fisher 2010 table as reproduced in PMC6761912: location 3/2/1/0, mechanical pain 3, lytic 2, subluxation 4, collapse over 50% = 3, posterolateral bilateral = 3 and unilateral = 1; bands 0 to 6, 7 to 12, 13 to 18.']
  },
  {
    id: 'c-spine', title: 'Canadian C-spine rule', sub: 'Who needs neck imaging after trauma', group: 'imaging',
    fields: [
      YES('high', 'Any high-risk factor?', 'Age 65 or over; dangerous mechanism (fall from 3 feet (about 1 m) or 5 stairs, axial load to head, high-speed or rollover crash, ejection, motorised recreational vehicle, bicycle collision); or paraesthesia in the limbs.'),
      YES('low', 'Any low-risk factor that allows safe range-of-motion testing?', 'Simple rear-end car crash, sitting up in the emergency department, walked at any time, delayed onset of neck pain, or no midline cervical tenderness.', (v) => v.high === 0),
      YES('rot', 'Can the patient actively rotate the neck 45° to the left and to the right?', undefined, (v) => v.high === 0 && v.low === 1)
    ],
    compute: ccr, refs: ['stiell-ccr-2001'],
    caveat: 'Only for alert (GCS 15), stable adults with neck trauma. Not for under 16s, penetrating trauma, known spine disease or new paralysis.',
    check: ['High-risk factors, low-risk factors and the 45° rotation test checked on 2026-12-23 against a Radiopaedia summary of Stiell 2001. Dangerous mechanism uses 3 feet (about 1 m) or 5 stairs.']
  },
  {
    id: 'tad', title: 'Tip–apex distance (TAD)', sub: 'Lag screw position in trochanteric fractures', group: 'fixation',
    fields: [
      { id: 'xap', kind: 'number', label: 'Xap: tip to apex on AP view', unit: 'mm', step: 0.5 },
      { id: 'dap', kind: 'number', label: 'Dap: screw shaft diameter on AP view', unit: 'mm', step: 0.1 },
      { id: 'xlat', kind: 'number', label: 'Xlat: tip to apex on lateral view', unit: 'mm', step: 0.5 },
      { id: 'dlat', kind: 'number', label: 'Dlat: screw shaft diameter on lateral view', unit: 'mm', step: 0.1 },
      { id: 'dtrue', kind: 'number', label: 'Dtrue: true screw diameter', unit: 'mm', step: 0.1 }
    ],
    compute: tad, refs: ['baumgaertner-1995'],
    check: ['TAD under 25 mm read in McRae 4e, chapter 17 (Fig. 17.22). The formula is Baumgaertner 1995.']
  },
  {
    id: 'drf-check', title: 'Distal radius: acceptable reduction?', sub: 'AAOS/ASSH thresholds by age', group: 'fixation',
    fields: [], compute: () => null, refs: ['aaos-drf-2020'], topic: 'distal-radius-fracture',
    check: ['Thresholds checked on 2026-12-23 against the AAOS/ASSH 2020 guideline fact sheet: under 65, operative treatment is better when shortening is over 3 mm, dorsal tilt over 10° or step-off over 2 mm. At 65 and over, surgery does not improve long-term patient-reported outcome.']
  },
  {
    id: 'mirels', title: 'Mirels score', sub: 'Impending pathological fracture in a metastatic long bone', group: 'oncology',
    fields: [
      { id: 'site', kind: 'choice', label: 'Site', options: [{ label: 'Upper limb', value: 1 }, { label: 'Lower limb', value: 2 }, { label: 'Peritrochanteric', value: 3 }] },
      { id: 'pain', kind: 'choice', label: 'Pain', options: [{ label: 'Mild', value: 1 }, { label: 'Moderate', value: 2 }, { label: 'Functional', sub: 'Pain on using the limb', value: 3 }] },
      { id: 'lesion', kind: 'choice', label: 'Lesion type', options: [{ label: 'Blastic', value: 1 }, { label: 'Mixed', value: 2 }, { label: 'Lytic', value: 3 }] },
      { id: 'size', kind: 'choice', label: 'Size (fraction of cortical width)', options: [{ label: 'Under 1/3', value: 1 }, { label: '1/3 to 2/3', value: 2 }, { label: 'Over 2/3', value: 3 }] }
    ],
    compute: mirels, refs: ['mirels-1989'],
    caveat: 'Specificity is low, so some fixed lesions would not have fractured. Discuss in the oncology MDT.',
    check: ['Scores read in Apley 10e (Table 9.6, p. 222) and Essential Orthopedics (Table 16, p. 245). Both books say fixation is advised from 8; the original paper’s 9 is shown as well.']
  },
  {
    id: 'ottawa-knee', title: 'Ottawa knee rule', sub: 'Does this acute knee injury need an X-ray?', group: 'imaging',
    fields: [
      YES('age55', 'Age 55 years or older?'),
      YES('fibula', 'Tenderness at the head of the fibula?'),
      YES('patella', 'Isolated tenderness of the patella?', 'Patellar tenderness with no other bony tenderness in the knee.'),
      YES('flex', 'Unable to flex the knee to 90°?'),
      YES('weight', 'Unable to bear weight both immediately and in the emergency department?', 'Four steps, whether or not limping.')
    ],
    compute: ottawaKnee, refs: ['stiell-ottawa-knee-1997'],
    caveat: 'Derived and validated for acute knee injuries in adults. Check the paper for the exclusion criteria before relying on it in other settings.',
    check: ['Five criteria checked on 2026-12-23 against the RACGP summary of Stiell 1996: age 55 or over, isolated patellar tenderness, fibular head tenderness, cannot flex to 90°, cannot take four steps.']
  },
  {
    id: 'wells-dvt', title: 'Wells score for DVT', sub: 'Pre-test probability of deep vein thrombosis', group: 'periop',
    fields: [
      YES('cancer', 'Active cancer (treatment or palliation within 6 months)?'),
      YES('paresis', 'Paralysis, paresis or recent plaster immobilisation of the leg?'),
      YES('bed', 'Bedridden over 3 days, or major surgery within 12 weeks?'),
      YES('tender', 'Localised tenderness along the deep venous system?'),
      YES('swollen', 'Entire leg swollen?'),
      YES('calf', 'Calf swelling over 3 cm more than the other leg?', 'Measured 10 cm below the tibial tuberosity.'),
      YES('pitting', 'Pitting oedema confined to the symptomatic leg?'),
      YES('collateral', 'Collateral superficial veins (not varicose)?'),
      YES('prior', 'Previously documented DVT?'),
      YES('alt', 'Alternative diagnosis at least as likely as DVT?', 'Scores minus 2.')
    ],
    compute: wellsDvt, refs: ['wells-dvt-2003']
  },
  {
    id: 'beighton', title: 'Beighton score', sub: 'Generalised joint hypermobility, 9 points', group: 'clinic',
    fields: [
      { id: 'age', kind: 'choice', label: 'Age group', options: [{ label: 'Before puberty', value: 0 }, { label: 'Puberty to 50', value: 1 }, { label: 'Over 50', value: 2 }] },
      YES('lpinky', 'Left little finger bends back past 90°?'),
      YES('rpinky', 'Right little finger bends back past 90°?'),
      YES('lthumb', 'Left thumb touches the forearm?', 'Passive, wrist flexed.'),
      YES('rthumb', 'Right thumb touches the forearm?', 'Passive, wrist flexed.'),
      YES('lelbow', 'Left elbow extends more than 10° past straight?'),
      YES('relbow', 'Right elbow extends more than 10° past straight?'),
      YES('lknee', 'Left knee extends more than 10° past straight?'),
      YES('rknee', 'Right knee extends more than 10° past straight?'),
      YES('palms', 'Palms flat on the floor with knees straight?')
    ],
    compute: beighton, refs: ['beighton-1973', 'malfait-eds-2017'],
    check: ['Five items per side and the 2017 age cut-offs (6, 5, 4) checked on 2026-12-23 against a table of the 2017 hEDS criteria (PMC6134354).']
  },
  {
    id: 'nhfs', title: 'Nottingham Hip Fracture Score', sub: '30-day mortality risk after hip fracture surgery', group: 'trauma',
    fields: [
      { id: 'age', kind: 'choice', label: 'Age', options: [{ label: 'Under 66', value: 0 }, { label: '66 to 85', value: 3 }, { label: '86 or over', value: 4 }] },
      YES('male', 'Male sex?'),
      YES('hb', 'Admission haemoglobin 10 g/dL (100 g/L) or less?'),
      YES('amts', 'Abbreviated Mental Test Score 6 or less (out of 10)?'),
      YES('inst', 'Living in an institution?'),
      YES('comorb', 'Two or more comorbidities?'),
      YES('malig', 'Malignancy (active or within the past 20 years)?')
    ],
    compute: nhfs, refs: ['maxwell-nhfs-2008'], topic: 'neck-of-femur-fracture',
    check: ['Points read on 2026-12-23 in an open-access NHFS validation paper (PMC7497295): age 66 to 85 = 3, 86 or over = 4; male, Hb 100 g/L or less, AMTS 6 or less, institution, two or more comorbidities, malignancy in the past 20 years = 1 each; maximum 10. Mortality there: 2.0% (0 to 4), 5.6% (5 to 6), 7.1% (7 to 10) in hospital.']
  },
  {
    id: 'cpak', title: 'CPAK: coronal plane alignment of the knee', sub: 'Pre-operative phenotype from two long-leg angles', group: 'knee',
    figures: [{ src: 'figures/cpak-grid.svg', caption: 'The nine CPAK phenotypes: aHKA across, joint line obliquity down.', credit: 'Drawn for OrthoCore Vault as a schematic. Not to scale.' },
      { src: 'figures/measure-17-16-ldfa-mpta.webp', caption: 'Where to measure on a long leg film. LDFA: outer side of the femur. MPTA: inner side of the tibia. JLCA: between the two joint lines.', credit: MEASURE_FIG('17.16', '698') }],
    fields: [
      { id: 'mldfa', kind: 'number', label: 'mLDFA: mechanical lateral distal femoral angle', unit: '°', step: 0.5, help: 'Normal about 87°.' },
      { id: 'mpta', kind: 'number', label: 'MPTA: medial proximal tibial angle', unit: '°', step: 0.5, help: 'Normal about 87°.' }
    ],
    compute: cpak, refs: ['macdessi-cpak-2021', 'wynell-mayow-2025'],
    check: ['Definitions (arithmetic HKA = MPTA − mLDFA, ±2° neutral; joint line obliquity = mLDFA + MPTA, 177° and 183° limits; nine types) read in Wynell-Mayow 2025 (free full text), which tests the MacDessi 2021 system. The 85° to 90° normal ranges read in Measurements in Musculoskeletal Radiology, ch. 17, p. 699.']
  },
  {
    id: 'insall-salvati', title: 'Patellar height', sub: 'Insall–Salvati, Caton–Deschamps and Blackburne–Peel on a lateral X-ray', group: 'knee',
    figures: [
      { src: 'figures/measure-14-patellar-height.webp', caption: 'Tap to enlarge. Insall–Salvati: tendon (B) ÷ patella (A). Caton–Deschamps: joint surface to front corner of tibia (B) ÷ joint surface (A). Blackburne–Peel: height above the plateau line (A) ÷ joint surface (B).', credit: MEASURE_FIG('14.23', '579 (with Figures 14.24 and 14.26, pp. 580–581, placed side by side)') }
    ],
    fields: [
      { id: 'lt', kind: 'number', label: 'Insall–Salvati: LT, patellar tendon length', unit: 'mm', step: 0.5 },
      { id: 'lp', kind: 'number', label: 'Insall–Salvati: LP, patellar length', unit: 'mm', step: 0.5 },
      { id: 'at', kind: 'number', label: 'Caton–Deschamps: AT, articular edge to tibia', unit: 'mm', step: 0.5 },
      { id: 'ap', kind: 'number', label: 'Caton–Deschamps: AP, patellar articular length', unit: 'mm', step: 0.5 },
      { id: 'ba', kind: 'number', label: 'Blackburne–Peel: A, plateau line to articular edge', unit: 'mm', step: 0.5 },
      { id: 'bb', kind: 'number', label: 'Blackburne–Peel: B, patellar articular length', unit: 'mm', step: 0.5 }
    ],
    compute: insallSalvati, refs: ['insall-salvati-1971'],
    check: ['Limits read in Measurements in Musculoskeletal Radiology ch. 14 and Insall & Scott 6th ed. ch. 65. They agree on Insall–Salvati (0.8 to 1.2) and Caton–Deschamps (0.6 or under is low, over 1.2 is high). For Blackburne–Peel the first calls under 0.8 low, the second under 0.5.'],
    caveat: 'Fill in one pair or all three. Use the same index each time when you compare films.'
  },
  {
    id: 'cup-position', title: 'Cup position check', sub: 'Lewinnek safe zone and spinopelvic targets', group: 'hip',
    figures: [{ src: 'figures/cls-femoral-anteversion.webp', caption: 'Stem anteversion is estimated against the tibial axis with the knee at 90°. Neutral is 90°.', credit: 'Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (Harkess JW, Crockarell JR Jr), Figure 3.114, p. 261.' }],
    fields: [
      { id: 'inc', kind: 'number', label: 'Cup inclination', unit: '°' },
      { id: 'ante', kind: 'number', label: 'Cup anteversion', unit: '°' },
      { id: 'mobility', kind: 'choice', label: 'Spine and pelvis pattern', help: 'From standing and sitting lateral films.', options: [
        { label: 'Normal', value: 0 }, { label: 'Stiff', sub: 'Stiff lumbosacral junction', value: 1 }, { label: 'Kyphotic', value: 2 }, { label: 'Hypermobile', value: 3 }
      ] },
      { id: 'stem', kind: 'number', label: 'Stem anteversion (optional)', unit: '°', help: 'Adds the combined anteversion.' }
    ],
    compute: cupPosition, refs: ['lewinnek-1978', 'campbell-2021-ch3'], topic: 'hip-osteoarthritis-tha',
    check: ['Lewinnek ranges (40° ± 10° and 15° ± 10°) and Table 3.1 were read in Campbell ch. 3. The optional stem field is not needed for the result: it is only added to the combined anteversion line.'],
    caveat: 'Campbell notes that many dislocations occur despite cups in the Lewinnek zone, and that patients with spinopelvic imbalance may need positions outside it.'
  },
  {
    id: 'icm-2018', title: 'ICM 2018 PJI score', sub: 'Weighted criteria for periprosthetic joint infection', group: 'infection',
    fields: [
      YES('culture2', 'Two positive cultures of the same organism?'),
      YES('sinus', 'Sinus tract communicating with the joint?'),
      YES('crp', 'Serum CRP over 10 mg/L (1 mg/dL), or D-dimer over 860 ng/mL?', 'Worth 2 points.'),
      YES('esr', 'Serum ESR over 30 mm/h?', 'Worth 1 point.'),
      YES('swbc', 'Synovial WBC over 3000 cells/µL, or leucocyte esterase ++?', 'Worth 3 points.'),
      YES('defensin', 'Positive synovial alpha-defensin?', 'Worth 3 points.'),
      YES('pmn', 'Synovial PMN over 80%?', 'Worth 2 points.'),
      YES('scrp', 'Synovial CRP over 6.9 mg/L?', 'Worth 1 point.')
    ],
    compute: icm2018, refs: ['parvizi-icm-2018', 'pji-defs-2022'],
    check: ['Read in the ICM 2018 table in Campbell (2021) ch. 3, p. 274, and in Sigmund 2022 (PMC9533249), which gives synovial CRP over 6.9 mg/L = 1 point, neutrophils over 80% = 2 points and 2 to 5 = possibly infected. Campbell prints 70% and 3 to 5 instead; we follow the 2018 paper.'],
    caveat: 'Serum markers stay raised for weeks after surgery, so read early postoperative values with care.'
  },
  {
    id: 'msis-2011', title: 'MSIS 2011 criteria for PJI', sub: 'Major criteria, or four of six minor criteria', group: 'infection',
    fields: [
      YES('msinus', 'Sinus tract communicating with the prosthesis?'),
      YES('mtwo', 'Same pathogen from two separate tissue or fluid samples?'),
      YES('mserum', 'Elevated serum ESR and CRP?'),
      YES('mswbc', 'Elevated synovial white cell count?'),
      YES('mpmn', 'Elevated synovial neutrophil percentage?'),
      YES('mpus', 'Purulence in the affected joint?'),
      YES('mone', 'A pathogen isolated from one tissue or fluid sample?'),
      YES('mhist', 'More than 5 neutrophils per high-power field in 5 fields on histology of periprosthetic tissue?')
    ],
    compute: msis2011, refs: ['parvizi-pji-2014'],
    check: ['All six minor criteria and both major criteria were read in Springer & Parvizi, Table 5.1. Table 14.1 in the same book omits the histology item. The test is the 2011 definition; the 2018 ICM score is a separate tool.']
  },
  {
    id: 'allowable-blood-loss', title: 'Allowable blood loss', sub: 'Planning for blood loss in a joint replacement', group: 'periop',
    fields: [
      { id: 'wt', kind: 'number', label: 'Weight', unit: 'kg', step: 0.5 },
      { id: 'sex', kind: 'choice', label: 'Sex (for blood volume)', options: [{ label: 'Male', sub: '75 mL/kg', value: 75 }, { label: 'Female', sub: '65 mL/kg', value: 65 }] },
      { id: 'hi', kind: 'number', label: 'Starting haemoglobin', unit: 'g/dL', step: 0.1 },
      { id: 'hf', kind: 'number', label: 'Lowest haemoglobin you will accept', unit: 'g/dL', step: 0.1 }
    ],
    compute: allowableBloodLoss, refs: ['aahks-txa-2018'],
    check: ['Blood volume per kg (75 male, 65 female) and the Gross formula are general anaesthesia teaching, not from a supplied source. The AAHKS tranexamic acid guideline is cited for context only.']
  },
  {
    id: 'harris-hip', title: 'Harris Hip Score', sub: 'Pain, function, deformity and movement, 100 points', group: 'hip',
    fields: [
      { id: 'pain', kind: 'choice', label: 'Pain (44)', options: [
        { label: 'None or ignores it', value: 44 }, { label: 'Slight, occasional, no compromise', value: 40 }, { label: 'Mild, no effect on average activity', sub: 'Pain after unusual activity, uses aspirin', value: 30 },
        { label: 'Moderate, tolerable', sub: 'Makes concessions, occasional codeine', value: 20 }, { label: 'Marked, serious limitation', value: 10 }, { label: 'Totally disabled', value: 0 }
      ] },
      { id: 'limp', kind: 'choice', label: 'Limp (11)', options: [{ label: 'None', value: 11 }, { label: 'Slight', value: 8 }, { label: 'Moderate', value: 5 }, { label: 'Severe', value: 0 }] },
      { id: 'support', kind: 'choice', label: 'Support (11)', options: [
        { label: 'None', value: 11 }, { label: 'Cane for long walks', value: 7 }, { label: 'Cane most of the time', value: 5 }, { label: 'One crutch', value: 3 }, { label: 'Two canes', value: 2 }, { label: 'Two crutches or unable to walk', value: 0 }
      ] },
      { id: 'distance', kind: 'choice', label: 'Distance walked (11)', options: [{ label: 'Unlimited', value: 11 }, { label: 'Six blocks', value: 8 }, { label: 'Two or three blocks', value: 5 }, { label: 'Indoors only', value: 2 }, { label: 'Bed and chair', value: 0 }] },
      { id: 'stairs', kind: 'choice', label: 'Stairs (4)', options: [{ label: 'Normally, without a rail', value: 4 }, { label: 'Normally, using a rail', value: 2 }, { label: 'In any manner', value: 1 }, { label: 'Unable', value: 0 }] },
      { id: 'shoes', kind: 'choice', label: 'Shoes and socks (4)', options: [{ label: 'With ease', value: 4 }, { label: 'With difficulty', value: 2 }, { label: 'Unable', value: 0 }] },
      { id: 'sitting', kind: 'choice', label: 'Sitting (5)', options: [{ label: 'Comfortably in an ordinary chair for 1 hour', value: 5 }, { label: 'On a high chair for 30 minutes', value: 3 }, { label: 'Unable to sit comfortably in any chair', value: 0 }] },
      { id: 'transport', kind: 'choice', label: 'Public transport (1)', options: [{ label: 'Able to use', value: 1 }, { label: 'Unable', value: 0 }] },
      YES('deform', 'No deformity: fixed adduction under 10°, fixed internal rotation in extension under 10°, leg length difference under 3.2 cm and flexion contracture under 30°?', 'Answer Yes only if all four hold (4 points).'),
      { id: 'flex', kind: 'number', label: 'Flexion', unit: '°' },
      { id: 'abd', kind: 'number', label: 'Abduction', unit: '°' },
      { id: 'er', kind: 'number', label: 'External rotation in extension', unit: '°' },
      { id: 'add', kind: 'number', label: 'Adduction', unit: '°' }
    ],
    compute: harrisHip, refs: ['harris-1969', 'onfh-china-2020'],
    check: ['Movement weights, their limits and the deformity rule read in Zhao 2020 (PMC7152793, Table 7). The totals per part (pain 44, function 47, deformity 4, movement 5) read in Pulik 2020 (PMC7249528).']
  },
  {
    id: 'bmi', title: 'BMI', sub: 'WHO and Asian cut-offs, with the arthroplasty link', group: 'periop',
    fields: [
      { id: 'bmiWt', kind: 'number', label: 'Weight', unit: 'kg', step: 0.5 },
      { id: 'bmiHt', kind: 'number', label: 'Height', unit: 'cm' }
    ],
    compute: bmiCalc, refs: ['who-expert-2004', 'parvizi-pji-2014', 'bmi-asian-2017'],
    check: ['WHO cut-offs (18.5, 25, 30) and the Asian ones (18.5, 23, 27.5) read in Murphy 2017 (PMC5579065), which cites WHO 2004. Obesity as a PJI risk factor read in Springer & Parvizi, Table 5.2.']
  },
  {
    id: 'hip-offset-lld', title: 'Hip offset and leg length', sub: 'Compare the operated hip with the other side on a pelvis X-ray', group: 'hip',
    fields: [
      { id: 'foOp', kind: 'number', label: 'Femoral offset, operated side', unit: 'mm', step: 0.5 },
      { id: 'foCo', kind: 'number', label: 'Femoral offset, other side', unit: 'mm', step: 0.5 },
      { id: 'aoOp', kind: 'number', label: 'Acetabular offset, operated side (optional)', unit: 'mm', step: 0.5 },
      { id: 'aoCo', kind: 'number', label: 'Acetabular offset, other side (optional)', unit: 'mm', step: 0.5 },
      { id: 'llOp', kind: 'number', label: 'Interteardrop line to lesser trochanter, operated side (optional)', unit: 'mm', step: 0.5 },
      { id: 'llCo', kind: 'number', label: 'Interteardrop line to lesser trochanter, other side (optional)', unit: 'mm', step: 0.5 }
    ],
    compute: offsetLength, refs: ['campbell-2021-ch3'], topic: 'hip-osteoarthritis-tha',
    check: ['The 5 mm line is our working target, not a printed limit. Campbell ch. 3 reports a navigation study that restored length and offset within 6 mm in over 95% of hips, and that under 1 cm is usually tolerated.']
  },
  {
    id: 'charlson', title: 'Charlson Comorbidity Index', sub: 'Comorbidity burden, with age points', group: 'periop',
    fields: [
      { id: 'cciAge', kind: 'choice', label: 'Age', options: [{ label: 'Under 50', value: 0 }, { label: '50 to 59', value: 1 }, { label: '60 to 69', value: 2 }, { label: '70 to 79', value: 3 }, { label: '80 or more', value: 4 }] },
      YES('mi', 'Myocardial infarction (1)'), YES('chf', 'Congestive heart failure (1)'), YES('pvd', 'Peripheral vascular disease (1)'), YES('cva', 'Cerebrovascular disease (1)'),
      YES('dementia', 'Dementia (1)'), YES('copd', 'Chronic pulmonary disease (1)'), YES('ctd', 'Connective tissue disease (1)'), YES('pud', 'Peptic ulcer disease (1)'),
      YES('mliver', 'Mild liver disease (1)'), YES('dm', 'Diabetes without end-organ damage (1)'),
      YES('hemi', 'Hemiplegia (2)'), YES('renal', 'Moderate or severe renal disease (2)'), YES('dmend', 'Diabetes with end-organ damage (2)'),
      YES('tumour', 'Any tumour without metastases (2)'), YES('leuk', 'Leukaemia (2)'), YES('lymph', 'Lymphoma (2)'),
      YES('sliver', 'Moderate or severe liver disease (3)'), YES('mets', 'Metastatic solid tumour (6)'), YES('aids', 'AIDS (6)')
    ],
    compute: charlson, refs: ['parvizi-pji-2014', 'charlson-1987', 'charlson-age-2013'],
    check: ['Items and weights (1, 2, 3, 6) read in Springer & Parvizi, ch. 2, Table 2.1. One extra point for each decade over 50 read in PMC3623106, Table 1.']
  }

];

export const CALCULATORS: Calculator[] = [...CORE_CALCULATORS, ...EXTRA_CALCULATORS, ...JOINT_CALCULATORS, ...SPORTS_CALCULATORS, ...REHAB_CALCULATORS, ...METABOLIC_CALCULATORS, ...RADIOLOGY_CALCULATORS, ...SPINE_CALCULATORS, ...ACL_CALCULATORS, ...TKA_CUT_CALCULATORS, ...ONCOLOGY_CALCULATORS];

/** Calculators shown in the app (arthroplasty scope). Others stay built and reachable by direct link. */
export const LIVE_CALCULATORS: Calculator[] = CALCULATORS.filter((c) => LIVE_CALC_IDS.has(c.id));
export const CALC_MAP: Record<string, Calculator> = Object.fromEntries(CALCULATORS.map((c) => [c.id, c]));
