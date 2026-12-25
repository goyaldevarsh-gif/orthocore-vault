import { TOPICS } from '../content';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
import { sectionAnchor, sectionTitle } from '../content/types';
import type { Hit } from './search';
import { HAND2 } from './search-hand2';

/**
 * A large set of realistic queries with the page (and part) each should open, built from the content itself plus a hand-written sample.
 * `to` is a path prefix: /topic/<id>, /tools/<id>, /classifications/<id>, /checklists/<id>. `s` is a section anchor when the part matters.
 * `top` is how far down the first match may be.
 */
export interface Case { q: string; style: string; to: string; s?: string; top: number }

// Small deterministic generator so the set does not change between runs.
let seed = 12345;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = <T,>(a: T[], n: number): T[] => a.map((x) => [rnd(), x] as const).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]);

export const plain = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
export const head = (t: string) => t.split(':')[0];
const STOP = new Set(['the', 'a', 'an', 'and', 'of', 'in', 'on', 'for', 'to', 'with', 'or', 'by', 'after', 'at', 'is']);
export const sig = (s: string) => plain(s).split(' ').filter((w) => !STOP.has(w));
const dropLetter = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 2)); return w.slice(0, i) + w.slice(i + 1); };
const swapLetters = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 3)); return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2); };
const longest = (w: string[]) => w.reduce((a, b) => (b.length > a.length ? b : a), '');
const US: [RegExp, string][] = [[/paediatric/g, 'pediatric'], [/orthopaedic/g, 'orthopedic'], [/anaesthe/g, 'anesthe'], [/haemo/g, 'hemo'], [/oedema/g, 'edema'], [/oesteo/g, 'osteo'], [/foetal/g, 'fetal'], [/diarrhoea/g, 'diarrhea'], [/leucocyt/g, 'leukocyt'], [/anaemia/g, 'anemia'], [/tumour/g, 'tumor'], [/centre/g, 'center'], [/colour/g, 'color'], [/ischaemi/g, 'ischemi'], [/manoeuvre/g, 'maneuver'], [/apnoea/g, 'apnea'], [/haem/g, 'hem']];

export function buildCorpus(): Case[] {
  seed = 12345; // the same set every time it is built
  const out: Case[] = [];
  const full = TOPICS.filter((t) => t.status === 'full');
  const topicPath = (id: string) => `/topic/${id}`;
  // A query that two topics both answer ("approaches", "after the operation") cannot have one right answer, so it is left out.
  const heads = new Map<string, number>(), secs = new Map<string, number>();
  const rowCount = new Map<string, number>();
  for (const t of full) for (const s of t.sections ?? []) for (const b of [...s.quick, ...(s.detailed ?? [])]) { const names = b.t === 'steps' ? b.items.map((i) => i.title) : b.t === 'table' ? b.rows.map((r) => r[0]) : []; for (const n of names) rowCount.set(plain(n), (rowCount.get(plain(n)) ?? 0) + 1); }
  const aliasCount = new Map<string, number>(); for (const t of full) for (const a of t.aliases ?? []) aliasCount.set(plain(a), (aliasCount.get(plain(a)) ?? 0) + 1);
  for (const t of full) { heads.set(plain(head(t.title)), (heads.get(plain(head(t.title))) ?? 0) + 1); for (const x of t.sections ?? []) secs.set(plain(sectionTitle(x)), (secs.get(plain(sectionTitle(x))) ?? 0) + 1); }
  for (const t of full) {
    const h = plain(head(t.title)), words = sig(head(t.title));
    const to = topicPath(t.id);
    out.push({ q: t.title, style: 'title exact', to, top: 3 });
    if (heads.get(h)! > 1) continue;
    if (rnd() < 0.5) out.push({ q: h, style: 'title lowercase, no punctuation', to, top: 3 });
    if (words.length >= 3 && rnd() < 0.3) out.push({ q: words.slice(0, 3).join(' '), style: 'first three key words', to, top: 8 });
    if (words.length >= 2 && rnd() < 0.3) out.push({ q: [...words].reverse().join(' '), style: 'wrong word order', to, top: 8 });
    if (rnd() < 0.3) { const l = longest(words); if (l.length >= 6) out.push({ q: words.map((w) => (w === l ? dropLetter(w) : w)).join(' '), style: 'typo: missing letter', to, top: 8 }); }
    if (rnd() < 0.2) { const l = longest(words); if (l.length >= 6) out.push({ q: words.map((w) => (w === l ? swapLetters(w) : w)).join(' '), style: 'typo: swapped letters', to, top: 8 }); }
    if (rnd() < 0.25) { let u = h; for (const [re, r] of US) u = u.replace(re, r); if (u !== h) out.push({ q: u, style: 'US spelling', to, top: 5 }); }
    if (rnd() < 0.15) out.push({ q: `how to ${h}`, style: '"how to" question', to, top: 8 });
    if (rnd() < 0.1) out.push({ q: `when to ${h}`, style: '"when to" question', to, top: 8 });
    if (rnd() < 0.1) out.push({ q: `${h} kya hai`, style: 'Hinglish question', to, top: 8 });
    if (rnd() < 0.1) out.push({ q: `${h} ka ilaj`, style: 'Hinglish treatment', to, top: 8 });
    if (rnd() < 0.15) out.push({ q: h.split(' ').map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).join(' '), style: 'singular for plural', to, top: 5 });
    // aliases are the words the authors expect a doctor to type
    for (const a of pick((t.aliases ?? []).filter((x) => aliasCount.get(plain(x)) === 1), 2)) out.push({ q: a, style: 'alias (author-written)', to, top: 8 });
    for (const a of pick((t.aliases ?? []).filter((x) => aliasCount.get(plain(x)) === 1), 1)) out.push({ q: plain(a), style: 'alias, phone keyboard', to, top: 8 });
    // three words of a longer alias, in the order they were written
    for (const a of pick((t.aliases ?? []).filter((x) => aliasCount.get(plain(x)) === 1 && plain(x).split(' ').length >= 4), 1)) { const w = plain(a).split(' '); out.push({ q: [w[0], w[1], w[w.length - 1]].join(' '), style: 'part of a long alias', to, top: 8 }); }
    // a step or table row, asked by its own name
    const rowNames: string[] = [];
    for (const s of t.sections ?? []) for (const b of [...s.quick, ...(s.detailed ?? [])]) { if (b.t === 'steps') rowNames.push(...b.items.map((i) => i.title)); if (b.t === 'table') rowNames.push(...b.rows.map((r) => r[0])); }
    for (const r of pick(rowNames.filter((x) => plain(x).length >= 12 && plain(x).split(' ').length <= 6 && (rowCount.get(plain(x)) ?? 0) === 1), 1)) out.push({ q: plain(r), style: 'step or table row name', to, top: 8 });
    // a part of the topic, asked by its heading
    for (const s of pick((t.sections ?? []).filter((x) => x.kind !== 'references' && sectionTitle(x).length >= 14 && secs.get(plain(sectionTitle(x))) === 1), 1)) out.push({ q: plain(sectionTitle(s)), style: 'section heading', to, s: sectionAnchor(s), top: 8 });
    // a figure, asked by its caption
    const figs: { caption: string; anchor: string }[] = [];
    for (const s of t.sections ?? []) for (const b of [...s.quick, ...(s.detailed ?? [])]) if (b.t === 'figure' && b.caption.length >= 30 && b.caption.length <= 90) figs.push({ caption: b.caption, anchor: sectionAnchor(s) });
    for (const f of pick(figs, 1)) if (rnd() < 0.5) out.push({ q: plain(f.caption.replace(/\.$/, '')), style: 'figure caption', to, top: 8 });
  }
  for (const c of LIVE_CALCULATORS) { out.push({ q: c.title, style: 'tool title', to: `/tools/${c.id}`, top: 3 }); if (rnd() < 0.5) out.push({ q: plain(c.title), style: 'tool, phone keyboard', to: `/tools/${c.id}`, top: 3 }); }
  for (const c of CLASSIFICATIONS) { out.push({ q: c.title, style: 'tool title', to: `/classifications/${c.id}`, top: 3 }); if (rnd() < 0.5) out.push({ q: plain(c.title.split(':')[0]), style: 'tool, phone keyboard', to: `/classifications/${c.id}`, top: 3 }); }
  for (const c of CHECKLISTS) { out.push({ q: c.title, style: 'tool title', to: `/checklists/${c.id}`, top: 3 }); }
  // Adding a page shifts the random stream, so a generated query may now equal a hand-set one of the second set: the hand-set one keeps it.
  const second = new Set(HAND2.map((h) => plain(h[0])));
  return out.filter((c) => !second.has(plain(c.q)));
}

/** Written by hand from what a doctor would type, and checked by eye. Not made from the content. */
export const HAND: [string, string, string][] = [
  // [query, style, regex on the title of an acceptable top result]
  ['lachman', 'named test', 'Knee Examination|Ligament Examination'],
  ['pivot shift', 'named test', 'Pivot shift|Ligament Examination|Knee Examination'],
  ['thompson test', 'named test', 'Achilles'],
  ['trendelenburg', 'named test', 'Hip|Gait|Abductor'],
  ['mcmurray', 'named test', 'Meniscus'],
  ['ghutne ka lachman', 'Hinglish', 'Knee Examination|Ligament Examination'],
  ['kandhe me dard', 'Hinglish symptom', 'Shoulder|Cuff|Frozen|Stiff'],
  ['kamar dard', 'Hinglish symptom', 'Lumbar|Spine|Back'],
  ['ghutne me dard', 'Hinglish symptom', 'Knee'],
  ['haddi toot gayi', 'Hinglish', 'Fracture|Casualty|Primary'],
  ['plaster kaise lagate hain', 'Hinglish', 'Cast|Slab|Splint'],
  ['tibial tray', 'implant part', 'Femoral Rotation and Tibial Position|TKR Implants|Commandments'],
  ['baseplate', 'implant part', 'Tibial|Implant|Glenoid'],
  ['cemented stem', 'implant', 'Stem|Cement'],
  ['cup anteversion', 'THR', 'Cup'],
  ['hip fracture timing', 'question', 'Hip Fracture|Neck of Femur'],
  ['dvt prophylaxis after tka', 'question', 'Clots|VTE|Thromboprophylaxis|Blood'],
  ['aspirin after knee replacement', 'drug', 'Clots|VTE'],
  ['tranexamic acid', 'drug', 'Blood|Tranexamic|Bleeding'],
  ['zoledronic acid', 'drug', 'Osteoporosis'],
  ['denosumab', 'drug', 'Osteoporosis'],
  ['methotrexate before surgery', 'drug', 'Antirheumatic|Rheumatoid'],
  ['allopurinol', 'drug', 'Gout'],
  ['vancomycin cement', 'drug', 'Cement|Infection|PJI'],
  ['ceftriaxone', 'drug', 'Infection|Antibiotic|Open Fracture'],
  ['gustilo', 'classification', 'Gustilo|Open Fracture'],
  ['garden classification', 'classification', 'Garden|Hip Fracture'],
  ['weber ankle', 'classification', 'Weber|Ankle'],
  ['schatzker', 'classification', 'Schatzker|Plateau|Tibia'],
  ['neer classification', 'classification', 'Neer|Humerus'],
  ['salter harris', 'classification', 'Salter|Physeal|Growth'],
  ['gartland', 'classification', 'Gartland|Supracondylar'],
  ['paprosky', 'classification', 'Paprosky|Revision'],
  ['crowe', 'classification', 'Crowe|Dysplasia|Special Hips'],
  ['kellgren lawrence', 'classification', 'Kellgren'],
  ['ficat', 'classification', 'Ficat|AVN|Osteonecrosis'],
  ['harris hip score', 'score', 'Harris'],
  ['oxford knee score', 'score', 'Oxford'],
  ['koos', 'score', 'KOOS|Knee Scores'],
  ['lysholm', 'score', 'Lysholm'],
  ['wells score', 'score', 'Wells'],
  ['caprini', 'score', 'Caprini'],
  ['frax', 'score', 'FRAX|Osteoporosis'],
  ['das28', 'score', 'DAS|CDAI|Rheumatoid|Disease activity'],
  ['ottawa ankle rules', 'score', 'Ottawa|Ankle Sprain'],
  ['four cs', 'mnemonic', 'Open Fracture|Muscle|Compartment|Casualty'],
  ['abcde', 'mnemonic', 'Primary Survey'],
  ['hka angle', 'angle', 'Alignment|X-ray|Measure|Templating'],
  ['tibial slope', 'angle', 'Slope|X-ray|ACL'],
  ['bohler angle', 'angle', 'Foot Angles|Calcaneus'],
  ['cobb angle', 'angle', 'Cobb|Spine'],
  ['baumann angle', 'angle', 'Baumann|Elbow'],
  ['carrying angle', 'angle', 'Elbow'],
  ['kocher approach', 'approach', 'Approach|Elbow'],
  ['direct anterior approach', 'approach', 'THR Approaches|Approach'],
  ['posterior approach hip', 'approach', 'THR Approaches|Approach'],
  ['medial parapatellar', 'approach', 'TKR Approaches|Approach|Exposure'],
  ['deltopectoral', 'approach', 'Approach|Shoulder|Humerus'],
  ['hardinge', 'approach', 'THR Approaches|Approach'],
  ['acl reconstruction', 'procedure', 'ACL'],
  ['rotator cuff repair', 'procedure', 'Rotator Cuff|Cuff'],
  ['bankart', 'procedure', 'Instability|Dislocation|Bankart'],
  ['latarjet', 'procedure', 'Instability|Latarjet|Dislocation'],
  ['meniscus repair', 'procedure', 'Meniscus|Meniscal'],
  ['intramedullary nailing tibia', 'procedure', 'Tibial Shaft|Nail'],
  ['dynamic hip screw', 'implant', 'Hip Fracture|Trochanteric'],
  ['pfn nail', 'implant', 'Hip Fracture|Trochanteric|Nail'],
  ['locking plate', 'implant', 'Plates|Locking'],
  ['lag screw', 'implant', 'Screws|Plates'],
  ['external fixator', 'implant', 'Fixator|Open Fracture|Tibia'],
  ['thomas splint', 'device', 'Traction|Thomas|Femoral'],
  ['below knee slab', 'cast', 'Backslab|Slab|Cast'],
  ['scaphoid cast', 'cast', 'Scaphoid'],
  ['colles', 'eponym', 'Distal Radius'],
  ['smith fracture', 'eponym', 'Distal Radius'],
  ['monteggia', 'eponym', 'Monteggia|Forearm'],
  ['galeazzi', 'eponym', 'Galeazzi|Forearm'],
  ['jones fracture', 'eponym', 'Foot|Metatarsal|Fifth|Stress'],
  ['lisfranc', 'eponym', 'Lisfranc'],
  ['pott fracture', 'eponym', 'Ankle'],
  ['tennis elbow', 'condition', 'Epicondyl|Elbow'],
  ['frozen shoulder', 'condition', 'Stiff Shoulder|Frozen|Capsular'],
  ['carpal tunnel', 'condition', 'Carpal Tunnel'],
  ['trigger finger', 'condition', 'Trigger|Hand Tendons'],
  ['plantar fasciitis', 'condition', 'Plantar|Injections|Painful Foot'],
  ['achilles rupture', 'condition', 'Achilles'],
  ['perthes', 'condition', 'Perthes|Child Hip'],
  ['slipped capital femoral epiphysis', 'condition', 'Slipped'],
  ['clubfoot', 'condition', 'Clubfoot|CTEV'],
  ['ddh', 'abbreviation', 'Dysplasia|Child|Hip'],
  ['scfe', 'abbreviation', 'Slipped'],
  ['tka', 'abbreviation', 'Knee|TKR|TKA'],
  ['thr', 'abbreviation', 'Hip|THR'],
  ['pji', 'abbreviation', 'PJI'],
  ['acl', 'abbreviation', 'ACL'],
  ['pcl', 'abbreviation', 'PCL|Cruciate|Multiligament'],
  ['mpfl', 'abbreviation', 'Kneecap|Patell|MPFL'],
  ['avn', 'abbreviation', 'AVN|Osteonecrosis'],
  ['oa knee', 'abbreviation', 'Knee OA|Knee Osteoarthritis'],
  ['crps', 'abbreviation', 'CRPS|Pain'],
  ['cts', 'abbreviation', 'Carpal Tunnel'],
  ['dvt', 'abbreviation', 'VTE|Clots|Wells|Caprini'],
  ['nof', 'abbreviation', 'Hip Fracture|Neck of Femur'],
  ['rcr', 'abbreviation', 'Rotator Cuff|Cuff'],
  ['how to examine the knee', 'how to', 'Knee Examination'],
  ['how to examine the shoulder', 'how to', 'Shoulder|Cuff|Examination|Examine'],
  ['how to examine the hip', 'how to', 'Hip Examination|Examine'],
  ['how to apply a plaster', 'how to', 'Cast|Slab|Splint'],
  ['how to read hip xray', 'how to', 'Hip X-ray|Hip X'],
  ['how to read knee mri', 'how to', 'MRI'],
  ['when to operate on a scaphoid', 'when to', 'Scaphoid'],
  ['when to remove a cast', 'when to', 'Cast'],
  ['when to start weight bearing after ankle fracture', 'when to', 'Ankle'],
  ['when can i drive after knee replacement', 'when to', 'Rehab|Knee|Discharge|TKR'],
  ['return to sport after acl', 'when to', 'Return|ACL'],
  ['infected knee replacement', 'condition', 'PJI|Infection'],
  ['loose hip stem', 'complication', 'Loosening|Revision|Painful|Stem|Fail|Troubleshooting'],
  ['periprosthetic fracture', 'complication', 'Periprosthetic|Fractures Around'],
  ['dislocated hip replacement', 'complication', 'Dislocat|Stability|THR'],
  ['stiff knee after replacement', 'complication', 'Stiff|Stiffness|Manipulation|TKR'],
  ['foot drop', 'symptom', 'Nerve|Peroneal|Disc|Lumbar'],
  ['cant walk after fall elderly', 'symptom', 'Hip Fracture|Neck of Femur|Pelvic'],
  ['hot swollen joint', 'symptom', 'Hot|Septic|Infection'],
  ['child limping', 'symptom', 'Limp|Child Hip|Septic|Perthes'],
  ['back pain red flags', 'symptom', 'Back|Lumbar|Cauda|Spine'],
  ['wrist pain after fall', 'symptom', 'Scaphoid|Distal Radius|Wrist'],
  ['heel pain', 'symptom', 'Plantar|Calcane|Heel|Painful Foot|Injections'],
  ['knee locked', 'symptom', 'Meniscus|Locked|Bucket'],
  ['knee gives way', 'symptom', 'ACL|Instability|Ligament|gives way'],
  ['shoulder dislocation first time', 'condition', 'Shoulder Dislocation|Instability'],
  ['stress fracture', 'condition', 'Stress'],
  ['osteoporosis treatment', 'condition', 'Osteoporosis'],
  ['gout attack', 'condition', 'Gout'],
  ['rheumatoid arthritis surgery', 'condition', 'Rheumatoid'],
  ['rickets', 'condition', 'Rickets|Osteomalacia'],
  ['vitamin d deficiency', 'condition', 'Osteomalacia|Rickets|Bone Basics|Vitamin'],
  ['mri sequences', 'imaging', 'MRI Sequences'],
  ['dexa scan', 'imaging', 'DXA|Bone Density'],
  ['elbow xray child', 'imaging', 'Elbow'],
  ['how to read ankle xray', 'imaging', 'Ankle'],
  ['pelvis xray judet', 'imaging', 'Acetabul|Pelvi|Judet'],
  ['c arm view calcaneus', 'imaging', 'Calcaneus|Foot'],
  ['templating hip', 'preop', 'Templating'],
  ['preop checklist', 'preop', 'Pre-op|Preop|Pre-Op|Pre-Operative|Checklist|Evaluation|Before elective'],
  ['tourniquet pressure', 'intraop', 'Tourniquet'],
  ['bone cement', 'intraop', 'Cement'],
  ['gap balancing', 'intraop', 'Gap'],
  ['femoral rotation', 'intraop', 'Femoral Rotation'],
  ['patella resurfacing', 'intraop', 'Patella'],
  ['acetabular reaming', 'intraop', 'Cup|Reaming'],
  ['leg length discrepancy after hip replacement', 'complication', 'Offset|Leg Length|Hip Examination'],
  ['nerve block for knee surgery', 'anaesthesia', 'Nerve Block|ERAS|Anaesthesia'],
  ['spinal anaesthesia', 'anaesthesia', 'Anaesthesia|ERAS|Hypotensive|Nerve'],
  ['physiotherapy after acl', 'rehab', 'ACL|Knee Rehab'],
  ['shoulder exercises after cuff repair', 'rehab', 'Cuff|Shoulder Rehab|Shoulder and Elbow Rehab'],
  ['crutch height', 'rehab', 'Crutch|Aids|Walking'],
  ['walking aids', 'rehab', 'Walking Aids|Gait|Crutch'],
  ['sling for clavicle', 'cast', 'Sling|Clavicle'],
  ['thumb spica', 'cast', 'Spica|Scaphoid|Thumb|Backslab'],
  ['hip spica child', 'cast', 'Spica|Femur|Child'],
  ['pressure sore', 'ward', 'Pressure'],
  ['compartment syndrome', 'emergency', 'Compartment'],
  ['open fracture antibiotics', 'emergency', 'Open Fracture'],
  ['pelvic binder', 'emergency', 'Pelvic|Shock|Primary'],
  ['cervical spine clearance', 'emergency', 'C-Spine|Cervical|Primary'],
  ['hand infection', 'hand', 'Infection|Hand'],
  ['mallet finger', 'hand', 'Mallet|Tendon|Finger'],
  ['bennett fracture', 'hand', 'Metacarpal|Thumb'],
  ['boxer fracture', 'hand', 'Metacarpal'],
  ['bunion', 'foot', 'Hallux|Bunion'],
  ['flat foot', 'foot', 'Flat|Foot Angles|Foot'],
  ['ankle sprain', 'foot', 'Sprain'],
  ['disc prolapse', 'spine', 'Disc'],
  ['scoliosis', 'spine', 'Scoliosis|Cobb|Spine'],
  ['spondylolisthesis', 'spine', 'Spondylolisthesis|Meyerding'],
  ['bone tumour', 'oncology', 'Tumour|Tumor|Bone|Sarcoma'],
  ['osteosarcoma', 'oncology', 'Tumour|Tumor|Sarcoma|Osteosarcoma|Bone'],
  ['septic arthritis child', 'infection', 'Septic|Hot'],
  ['osteomyelitis', 'infection', 'Osteomyelitis|Infection'],
  ['tb spine', 'infection', 'Tubercul|Pott|Spine']
];

/** The path a result opens, without the part anchor. */
export const pathOf = (h: Hit) => h.to.split('?')[0];
export const okCase = (hits: Hit[], c: Case) => hits.filter((h) => h.group !== 'Browse').slice(0, c.top).some((h) => pathOf(h) === c.to && (!c.s || h.to.includes(`s=${c.s}`)));
export const okHand = (hits: Hit[], re: RegExp) => hits.filter((h) => h.group !== 'Browse' && h.group !== 'Related').slice(0, 6).some((h) => re.test(`${h.title} ${h.sub}`));

export function runCorpus(search: (q: string) => { hits: Hit[] }) {
  const cases = buildCorpus();
  const byStyle = new Map<string, { n: number; ok: number; fails: string[] }>();
  const bump = (style: string, ok: boolean, q: string) => { const r = byStyle.get(style) ?? { n: 0, ok: 0, fails: [] }; r.n++; if (ok) r.ok++; else if (r.fails.length < 40) r.fails.push(q); byStyle.set(style, r); };
  for (const c of cases) bump(c.style, okCase(search(c.q).hits, c), c.q);
  for (const [q, style, re] of HAND) bump(`hand: ${style}`, okHand(search(q).hits, new RegExp(re, 'i')), q);
  let n = 0, ok = 0; for (const r of byStyle.values()) { n += r.n; ok += r.ok; }
  return { n, ok, byStyle };
}

