/**
 * One file per learning page. `pack()` turns a short description into the topic, its "at a glance" card, its three common
 * mistakes and the reasons behind its "i" buttons, so that a page is never spread over several files.
 *
 * A fact is written as 'text', or as ['text', 'why'] when it needs an "i" button.
 */
import type { Block, Section, SectionKind, Topic } from '../types';
import type { Glance, Tone, VBlock } from '../visuals';
import type { MistakeSet } from '../mistakes';

export type Fact = string | [text: string, why: string];
export interface Part { id: string; title: string; blocks: PBlock[]; more?: PBlock[]; refs?: string[] }
/** Blocks as written in a pack. Lists and steps may carry their reasons. */
export type PBlock = Block | { t: 'facts'; items: Fact[] } | { t: 'how'; items: [title: string, text?: string, why?: string][] };

/** A step is known by its title and text together: titles such as "Plan A" repeat on one page. */
export const stepKey = (title: string, text = '') => `${title} > ${text}`;

/** Where a page sits. Must match curriculum.ts (tested). */
const PLACE = {
  kneeBasics: ['Knee Arthroplasty / Fundamentals and clinical assessment', 'Knee'],
  kneeSurgery: ['Knee Arthroplasty / Primary TKR: surgical principles', 'Knee'],
  kneeAfter: ['Knee Arthroplasty / TKR complications and advanced assessment', 'Knee'],
  hipBasics: ['Hip Arthroplasty / Fundamentals and clinical assessment', 'Hip'],
  hipSurgery: ['Hip Arthroplasty / Primary THR: surgical principles', 'Hip'],
  hipAfter: ['Hip Arthroplasty / THR complications and advanced assessment', 'Hip'],
  kneeRules: ['Knee Arthroplasty / Golden rules', 'Knee'],
  hipRules: ['Hip Arthroplasty / Golden rules', 'Hip'],
  scopyBasics: ['Common Foundations / Equipment, set-up and decisions', 'Arthroscopy'],
  scopyKneeAnat: ['Knee Arthroscopy / Anatomy for the arthroscopist', 'Arthroscopy'],
  scopyKneeAssess: ['Knee Arthroscopy / Assessment', 'Arthroscopy'],
  scopyKneeImaging: ['Knee Arthroscopy / Imaging', 'Arthroscopy'],
  scopyKneeMeniscus: ['Knee Arthroscopy / Meniscus surgery', 'Arthroscopy'],
  scopyKneeAcl: ['Knee Arthroscopy / ACL surgery', 'Arthroscopy'],
  scopyKneeLigament: ['Knee Arthroscopy / PCL and multiligament', 'Arthroscopy'],
  scopyKneeCartilage: ['Knee Arthroscopy / Cartilage and OCD', 'Arthroscopy'],
  scopyKneeFracture: ['Knee Arthroscopy / Fractures around the knee', 'Arthroscopy'],
  scopyKneePatella: ['Knee Arthroscopy / Patella and synovium', 'Arthroscopy'],
  scopyKneeAfter: ['Knee Arthroscopy / Complications and rehab', 'Arthroscopy'],
  scopyShoulderAnat: ['Shoulder Arthroscopy / Anatomy for the arthroscopist', 'Arthroscopy'],
  scopyShoulderAssess: ['Shoulder Arthroscopy / Assessment', 'Arthroscopy'],
  scopyShoulderImaging: ['Shoulder Arthroscopy / Imaging', 'Arthroscopy'],
  scopyShoulderSetup: ['Shoulder Arthroscopy / Set-up and survey', 'Arthroscopy'],
  scopyShoulderCuff: ['Shoulder Arthroscopy / Rotator cuff surgery', 'Arthroscopy'],
  scopyShoulderInstab: ['Shoulder Arthroscopy / Instability surgery', 'Arthroscopy'],
  scopyShoulderBiceps: ['Shoulder Arthroscopy / SLAP and biceps', 'Arthroscopy'],
  scopyShoulderStiff: ['Shoulder Arthroscopy / Stiff shoulder', 'Arthroscopy'],
  scopyShoulderArthritis: ['Shoulder Arthroscopy / Cartilage and arthritis', 'Arthroscopy'],
  scopyShoulderAc: ['Shoulder Arthroscopy / AC joint', 'Arthroscopy'],
  scopyShoulderAfter: ['Shoulder Arthroscopy / Complications and rehab', 'Arthroscopy'],
  shoulderArthroplasty: ['Shoulder Arthroplasty / Indications, designs and complications', 'Shoulder'],
  scopyHipElbowAnkle: ['Hip, Elbow and Ankle Arthroscopy / Basics and portals', 'Arthroscopy'],
  traumaCasualty: ['Casualty and Emergency / Initial assessment', 'Trauma'],
  traumaCasts: ['Splints, Casts and Slings / Reduce, hold, move', 'Trauma'],
  traumaWrist: ['Upper Limb Fractures / Wrist and carpus', 'Trauma'],
  traumaPelvis: ['Lower Limb Fractures / Pelvis and acetabulum', 'Trauma'],
  traumaHip: ['Lower Limb Fractures / Hip', 'Trauma'],
  traumaTibia: ['Lower Limb Fractures / Tibia', 'Trauma'],
  traumaAnkle: ['Lower Limb Fractures / Ankle', 'Trauma'],
  traumaFoot: ['Lower Limb Fractures / Foot', 'Trauma'],
  traumaPaedsPrinc: ['Paediatric Trauma / Principles', 'Trauma'],
  traumaPaedsElbow: ['Paediatric Trauma / Elbow', 'Trauma'],
  traumaPaedsForearm: ['Paediatric Trauma / Forearm and Wrist', 'Trauma'],
  traumaPaedsLower: ['Paediatric Trauma / Hip and Femur', 'Trauma'],
  traumaPaedsKneeLeg: ['Paediatric Trauma / Knee, Tibia, Ankle and Foot', 'Trauma'],
  traumaSpineFirst: ['Spine / First Care and Cord Injury', 'Trauma'],
  traumaSpineCervical: ['Spine / Cervical Spine', 'Trauma'],
  traumaSpineTL: ['Spine / Thoracolumbar Spine', 'Trauma'],
  traumaSoftTissue: ['Soft Tissue and Nerve / Soft Tissue Injury', 'Trauma'],
  traumaWound: ['Ward and Wound / Debridement and Wound Wash', 'Trauma'],
  traumaApproachH: ['Surgical Approaches / Ankle and Hindfoot','Trauma'],
  traumaApproachI: ['Surgical Approaches / Cervical Spine','Trauma'],
  traumaApproachJ: ['Surgical Approaches / Thoracic Spine and Ribs','Trauma'],
  traumaApproachK: ['Surgical Approaches / Lumbar Spine','Trauma'],
  traumaApproachL: ['Surgical Approaches / Hand and Finger Tendons','Trauma'],
  traumaApproachM: ['Surgical Approaches / Hand Infections','Trauma'],
  traumaApproachN: ['Surgical Approaches / Hindfoot (further)','Trauma'],
  traumaApproachO: ['Surgical Approaches / Midfoot and Forefoot','Trauma'],
  traumaApproachQ: ['Surgical Approaches / Knee (further)','Trauma'],
  traumaApproachR: ['Surgical Approaches / Shoulder and Humerus (further)','Trauma'],
  traumaApproachP: ['Surgical Approaches / Hip and Femur (further)','Trauma'],
  traumaApproachG: ['Surgical Approaches / Knee','Trauma'],
  traumaApproachF: ['Surgical Approaches / Tibia and Fibula','Trauma'],
  traumaApproachE: ['Surgical Approaches / Hip and Femur','Trauma'],
  traumaApproachD: ['Surgical Approaches / Pelvis and Acetabulum','Trauma'],
  traumaApproachC: ['Surgical Approaches / Wrist and Scaphoid','Trauma'],
  traumaApproachB: ['Surgical Approaches / Elbow and Forearm','Trauma'],
  traumaApproachA: ['Surgical Approaches / Shoulder and Humerus','Trauma'],
  traumaDuty: ['Casualty and Emergency / On call','Trauma'],
  traumaAnalgesia: ['Casualty and Emergency / Pain relief and blocks','Trauma'],
  traumaAfter: ['After Surgery / After Fracture Surgery Map','Trauma'],
  traumaClassLib: ['Classifications / Master Library','Trauma'],
  traumaWardMap: ['Ward and Wound / Ward and Wound Map','Trauma'],
  traumaCrps: ['Complications / CRPS', 'Trauma'],
  traumaVte: ['Complications / VTE and Fat Embolism', 'Trauma'],
  traumaMalunion: ['Complications / Malunion', 'Trauma'],
  traumaInfection: ['Complications / Fracture Infection', 'Trauma'],
  traumaNonunion: ['Complications / Nonunion', 'Trauma'],
  traumaNerve: ['Soft Tissue and Nerve / Nerve Injury', 'Trauma'],
  traumaOtDiscipline: ['Operative Principles / Theatre Ethics and Discipline', 'Trauma'],
  traumaOtLandmarks: ['Operative Principles / Theatre Ethics and Discipline', 'Trauma'],
  traumaFixStability: ['Operative Principles / Stability and Implant Choice', 'Trauma'],
  traumaFixScrews: ['Operative Principles / Screws and Plates', 'Trauma'],
  traumaFixPlates: ['Operative Principles / Screws and Plates', 'Trauma'],
  traumaFixNails: ['Operative Principles / Nails, Fixators and Wires', 'Trauma'],
  traumaImplants: ['Operative Principles / Implants and Instruments', 'Trauma'],
  traumaKnee: ['Lower Limb Fractures / Knee', 'Trauma'],
  traumaFemur: ['Lower Limb Fractures / Femur', 'Trauma'],
  traumaHand: ['Upper Limb Fractures / Hand', 'Trauma'],
  traumaForearm: ['Upper Limb Fractures / Forearm', 'Trauma'],
  traumaElbow: ['Upper Limb Fractures / Elbow', 'Trauma'],
  traumaHumerus: ['Upper Limb Fractures / Shoulder girdle and humerus', 'Trauma'],
  traumaLimb: ['Casualty and Emergency / Limb-threatening injuries', 'Trauma'],
  opdSpine: ['OPD Common Conditions / Back, leg and neck pain', 'Opd'],
  opdShoulder: ['OPD Common Conditions / Shoulder', 'Opd'],
  opdChild: ['OPD Common Conditions / Children’s hip', 'Opd'],
  paedsHipGrowth: ['The Child’s Hip / Growth-related hip problems', 'Paeds'],
  paedsHipPain: ['The Child’s Hip / The painful hip', 'Paeds'],
  paedsLimb: ['Limb Length / Measure, predict and treat', 'Paeds'],
  paedsDeform: ['Deformity and Gait / Deformity, gait and neuromuscular', 'Paeds'],
  opdApLower: ['OPD Approach by Symptom / Lower limb pain', 'Opd'],
  opdApUpper: ['OPD Approach by Symptom / Upper limb pain', 'Opd'],
  opdApGeneral: ['OPD Approach by Symptom / Child, lump and many joints', 'Opd'],
  opdHand: ['OPD Approach by Symptom / Hand', 'Opd'],
  traumaReduction: ['Casualty and Emergency / Dislocations and reduction', 'Trauma'],
  sportsHealing: ['Injury Core / Load and tissue healing', 'Sports'],
  sportsMuscle: ['Injury Core / Muscle', 'Sports'],
  sportsTendon: ['Injury Core / Tendon', 'Sports'],
  sportsLigament: ['Injury Core / Ligament', 'Sports'],
  sportsBone: ['Injury Core / Bone stress', 'Sports'],
  sportsAssess: ['Region Assessment and Imaging / Which scan and region guides', 'Sports'],
  sportsRtp: ['Return to Play and Rehab / Principles', 'Sports'],
  rehabPrinciples: ['Foundations of Rehabilitation / Principles, phases and orders', 'Rehab'],
  rehabGait: ['Foundations of Rehabilitation / Gait, aids and assessment', 'Rehab'],
  rehabExUpper: ['Exercise Library / Upper limb', 'Rehab'],
  rehabExLower: ['Exercise Library / Lower limb', 'Rehab'],
  rehabExSpine: ['Exercise Library / Spine', 'Rehab'],
  rehabPathUpper: ['Rehab by Region and Pathology / Upper limb', 'Rehab'],
  rehabPathLower: ['Rehab by Region and Pathology / Lower limb', 'Rehab'],
  rehabPathFracture: ['Rehab by Region and Pathology / Fractures', 'Rehab'],
  rehabPathSpine: ['Rehab by Region and Pathology / Spine', 'Rehab'],
  rehabPathHip: ['Rehab by Region and Pathology / Hip', 'Rehab'],
  rehabAidsWalk: ['Aids and Bedridden Care / Walking aids and wheelchairs', 'Rehab'],
  rehabAidsBed: ['Aids and Bedridden Care / Bed care and pressure injury', 'Rehab'],
  rehabAmputation: ['Amputation and Prosthesis / Amputation and the stump', 'Rehab'],
  sportsScores: ['Key Scores and Tests / Knee scores and change', 'Sports'],
  sportsOnfield: ['Concussion and On-Field Emergencies / Recognise and act', 'Sports'],
  sportsInject: ['Injections and Medicines / Choose and evidence', 'Sports'],
  sportsRehab: ['Return to Play and Rehab / Joint-wise rehab and criteria', 'Sports'],
  infFound: ['Foundations / Principles and sampling', 'Infection'],
  infSpine: ['Spine Infection / Pyogenic spine', 'Infection'],
  infTbSpine: ['TB of Bone and Joint / Spinal tuberculosis', 'Infection'],
  infTbDx: ['TB of Bone and Joint / Proof and drug resistance', 'Infection'],
  infSoft: ['Soft Tissue and Special Infections / Emergencies', 'Infection'],
  infSpecial: ['Soft Tissue and Special Infections / Special hosts and sites', 'Infection'],
  infRare: ['Soft Tissue and Special Infections / Rare and look-alike conditions', 'Infection'],
  infPrev: ['Prevention and Map / Prevention and pointers', 'Infection'],
  infDiab: ['Soft Tissue and Special Infections / Diabetic foot and wounds', 'Infection'],
  infWounds: ['Soft Tissue and Special Infections / Diabetic foot and wounds', 'Infection'],
  infAbx: ['Antibiotics and Local Delivery / Systemic and local', 'Infection'],
  infChildren: ['Children / Bone and joint infection in children', 'Infection'],
  infAdult: ['Septic Arthritis in Adults / Native joint', 'Infection'],
  infOm: ['Osteomyelitis / Acute, subacute and chronic', 'Infection'],
  infTb: ['TB of Bone and Joint / Joint tuberculosis', 'Infection'],
  mbdBasics: ['Bone Biology and Investigation / Regulation and tests', 'Metabolic'],
  mbdOsteoporosis: ['Osteoporosis and Fragility Fracture / Osteoporosis', 'Metabolic'],
  mbdSpa: ['Spondyloarthritis, Juvenile and Connective Tissue Disease / Spondyloarthritis and psoriatic arthritis', 'Metabolic'],
  mbdJia: ['Spondyloarthritis, Juvenile and Connective Tissue Disease / Juvenile arthritis and lupus', 'Metabolic'],
  mbdMineral: ['Rickets, Hypercalcaemia and Bone Disease / Mineral and bone disorders', 'Metabolic'],
  mbdJoint: ['Inflammatory and Crystal Joint Disease / Hot joint, gout and rheumatoid arthritis', 'Metabolic'],
  radSpine: ['Spine Imaging / Cervical and thoracolumbar', 'Radiology'],
  radIntraop: ['Intra-operative Imaging and Safety / C-arm and radiation', 'Radiology'],
  radInfection: ['Tumour, Infection and Metabolic Imaging / Infection', 'Radiology'],
  radArthritis: ['Tumour, Infection and Metabolic Imaging / Arthritis and joint disease', 'Radiology'],
  radChildren: ['Children’s Imaging / Fractures and growth plate', 'Radiology'],
  radChildFoot: ['Children’s Imaging / Foot', 'Radiology'],
  radImplant: ['Implants and Artefacts / The painful implant', 'Radiology'],
  radFluoro: ['Intra-operative Imaging and Safety / Fluoroscopic views by region', 'Radiology'],
  radSystem: ['Systematic Approach / Reading and describing a film', 'Radiology'],
  radTools: ['Tools Library / Measuring tools', 'Radiology'],
  radBone: ['Tumour, Infection and Metabolic Imaging / Bone lesions', 'Radiology'],
  radKnee: ['Knee Imaging / Knee film and measures', 'Radiology'],
  radFoot: ['Foot and Ankle Imaging / Ankle films and foot angles', 'Radiology'],
  radHip: ['Pelvis and Hip Imaging / Child hip and adult hip', 'Radiology'],
  radWrist: ['Wrist and Hand Imaging / Wrist films and measures', 'Radiology'],
  radShoulderElbow: ['Shoulder and Elbow Imaging / Films, CT and lines', 'Radiology'],
  radFound: ['Foundations of Imaging / Which test and how it works', 'Radiology'],
  oncWork: ['Work-up and Staging / Diagnose, biopsy and stage', 'Oncology'],
  oncBenign: ['Benign Bone Tumours / Bone-forming, cartilage, cystic and fibrous', 'Oncology'],
  oncGct: ['Benign Bone Tumours / Giant cell tumour', 'Oncology'],
  oncMalig: ['Malignant Bone Tumours / Primary and metastatic', 'Oncology'],
  oncSoft: ['Soft Tissue Tumours and Treatment / Sarcoma, salvage and follow-up', 'Oncology'],
  perioperative: ['Common to Hip and Knee / Perioperative management and rehabilitation', 'Knee'],
  implantScience: ['Common to Hip and Knee / Foundation and implant science', 'Knee'],
  planning: ['Common to Hip and Knee / Patient selection and preoperative planning', 'Knee'],
  complications: ['Common to Hip and Knee / Complications, revision and follow-up', 'Knee'],
  kneeAdvanced: ['Knee Arthroplasty / Advanced', 'Knee'],
  hipAdvanced: ['Hip Arthroplasty / Advanced', 'Hip'],
  commonAdvanced: ['Common to Hip and Knee / Advanced', 'Knee'],
  drugNsaid: ['Pain Drugs / Paracetamol and NSAIDs', 'Drugs'],
  drugOpioid: ['Pain Drugs / Opioids', 'Drugs'],
  drugNeuro: ['Pain Drugs / Neuropathic and muscle drugs', 'Drugs'],
  drugTopical: ['Topical and Injected / Topical gels, patches and sprays', 'Drugs'],
  drugInject: ['Topical and Injected / Injectable drugs', 'Drugs'],
  drugOsteoporosis: ['Bone, Joint and Healing / Osteoporosis drugs', 'Drugs'],
  drugRheum: ['Bone, Joint and Healing / Rheumatology and gout drugs', 'Drugs'],
  drugSupp: ['Bone, Joint and Healing / Tendon healing and supplements', 'Drugs'],
  drugChoose: ['Choose the Drug / Which drug for which problem', 'Drugs']
} as const;

export interface PackInput {
  id: string; title: string; place: keyof typeof PLACE; summary: string; aliases: string[]; badges: string[]; updated: string; basis: string; tagline: string;
  stats: [value: string, label: string, tone: Tone, why?: string][];
  look: Fact[]; act: Fact[]; flags: Fact[]; numbers: Fact[];
  key: [text: string, why: string][];
  glance: VBlock[];
  mistakes: [wrong: string, leads: string, instead: string][];
  /** Where the glance card and the mistakes come from. */
  from: string;
  parts: Part[];
  refs: string[];
  verify: string[];
}
export interface Pack { topic: Topic; glance: Glance; mistakes: MistakeSet; why: Record<string, string> }

const OWN_REASONS = 'The reasons behind the “i” buttons are partly our own explanations from anatomy and mechanics. Where a reason names a source, it comes from that source.';

export function pack(d: PackInput): Pack {
  const why: Record<string, string> = {};
  const note = (text: string, reason: string) => {
    if (why[text] && why[text] !== reason) throw new Error(`${d.id}: two different reasons for "${text}"`);
    why[text] = reason;
  };
  const fact = (f: Fact): string => {
    if (typeof f === 'string') return f;
    note(f[0], f[1]);
    return f[0];
  };
  const block = (b: PBlock): Block => {
    if (b.t === 'facts') return { t: 'list', items: b.items.map(fact) };
    if (b.t === 'how') return { t: 'steps', items: b.items.map(([title, text, w]) => { if (w) note(stepKey(title, text), w); return { title, ...(text ? { text } : {}) }; }) };
    return b;
  };
  const [crumb, region] = PLACE[d.place];
  const sections: Section[] = [
    ...d.parts.map((p) => ({ kind: 'guide' as SectionKind, id: p.id, title: p.title, quick: p.blocks.map(block), ...(p.more ? { detailed: p.more.map(block) } : {}), refs: p.refs ?? d.refs })),
    { kind: 'references', quick: [], refs: d.refs }
  ];
  const topic: Topic = {
    id: d.id, title: d.title, area: 'cold', category: region === 'Hip' ? 'hip-arthroplasty' : region === 'Arthroscopy' ? 'arthroscopy' : region === 'Trauma' ? 'trauma-track' : region === 'Sports' ? 'sports-medicine-track' : region === 'Metabolic' ? 'metabolic-track' : region === 'Infection' ? 'infection-track' : region === 'Radiology' ? 'radiology-track' : region === 'Opd' ? 'opd-track' : region === 'Oncology' ? 'oncology-track' : region === 'Drugs' ? 'drug-library' : region === 'Paeds' ? 'paeds-track' : region === 'Rehab' ? 'rehab-track' : 'knee-arthroplasty', region, crumb, summary: d.summary, aliases: d.aliases,
    format: 'guide', status: 'full', review: { status: 'draft' }, verify: [...d.verify, OWN_REASONS], updated: d.updated, badges: d.badges,
    quickCard: { basis: d.basis, look: d.look.map(fact), act: d.act.map(fact), flags: d.flags.map(fact), numbers: d.numbers.map(fact) },
    keyPoints: d.key.map(fact), refs: d.refs, sections
  };
  const items = d.stats.map(([v, l, tone, w]) => { if (w) note(l, w); return { v, l, tone }; });
  return { topic, why, glance: { tagline: d.tagline, from: d.from, blocks: [{ k: 'stats', items }, ...d.glance] }, mistakes: { items: d.mistakes.map(([wrong, leads, instead]) => ({ wrong, leads, instead })), from: d.from } };
}

/* ---------- Short forms for blocks ---------- */
export const p = (text: string): PBlock => ({ t: 'p', text });
export const warn = (text: string): PBlock => ({ t: 'warn', text });
export const pearl = (text: string): PBlock => ({ t: 'pearl', text });
export const facts = (...items: Fact[]): PBlock => ({ t: 'facts', items });
export const how = (...items: [string, string?, string?][]): PBlock => ({ t: 'how', items });
export const fig = (file: string, caption: string, credit: string): PBlock => ({ t: 'figure', src: `figures/${file}.webp`, caption, credit });
/** The one figure of the Quick page. */
export const quickFig = (file: string, caption: string, credit: string): PBlock => ({ t: 'figure', quick: true, src: `figures/${file}.webp`, caption, credit });
export const table = (caption: string, head: string[], rows: string[][], credit?: string): PBlock => ({ t: 'table', caption, head, rows, ...(credit ? { credit } : {}) });
export const remember = (...items: [hook: string, text: string][]): PBlock => ({ t: 'remember', items: items.map(([hook, text]) => ({ hook, text })) });
/** Practical theatre tips. The credit names the source of every line. */
export const otTips = (credit: string, ...items: [tip: string, how: string][]): PBlock => ({ t: 'remember', title: 'OT tips and tricks', items: items.map(([hook, text]) => ({ hook, text })), credit });
export const ifthen = (title: string, items: [when: string, then: string, why?: string][], credit?: string): PBlock => ({ t: 'ifthen', title, items: items.map(([i, then, w]) => ({ if: i, then, ...(w ? { why: w } : {}) })), ...(credit ? { credit } : {}) });
export const link = (to: string, label: string, sub?: string): PBlock => ({ t: 'link', to, label, ...(sub ? { sub } : {}) });
export const rec = (org: string, text: string, ref: string, strength?: 'Strong' | 'Moderate' | 'Limited' | 'Consensus' | 'Standard' | 'Expert consensus'): PBlock => ({ t: 'rec', org, text, ref, ...(strength ? { strength } : {}) });
export const cards = (title: string, ...items: [icon: string, title: string, text: string, tone: Tone][]): VBlock => ({ k: 'cards', title, items: items.map(([icon, t, text, tone]) => ({ icon, title: t, text, tone })) });
export const sequence = (title: string, ...items: string[]): VBlock => ({ k: 'sequence', title, items });
export const dodont = (d: string[], dont: string[]): VBlock => ({ k: 'dodont', do: d, dont });
