import { FLOWS } from '../content/opflow';
import { stripDuty, dutyIntents } from './duty';
import { DUTIES } from '../content/workflow';
import { QUESTIONS } from '../content/decisions';
import { PATH_TRACKS } from '../content/learnpaths';
import { GAP_GRID, GAP_WORD } from '../content/gaps';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
import { toolAreaLabel } from '../content/toolIndex';
import { VIDEOS } from '../content/videos';
import { TOPICS, LIVE_GUIDELINES as GUIDELINES, LIVE_PATHWAYS as PATHWAYS, REFERENCES, LIVE_EVIDENCE as EVIDENCE, CATEGORY_MAP } from '../content';
import { CURRICULUM, PLACE_OF_PAGE, GROUPS } from '../content/curriculum';
import { MISTAKES } from '../content/mistakes';
import { TERMS } from '../content/glossary';
import { readableText } from './terms';
import { sectionAnchor, sectionTitle, type Block, type Topic } from '../content/types';

export type Group = 'Conditions' | 'Tools' | 'Inside topics' | 'Pictures' | 'Related' | 'Videos' | 'Pathways' | 'Guidelines' | 'Evidence' | 'Browse' | 'References';
/** What a result is, shown as a small label on its row. */
export type Kind = 'Topic' | 'Part' | 'Commandments' | 'Calculator' | 'Classification' | 'Checklist' | 'Video' | 'Figure' | 'Pathway' | 'Guideline' | 'Evidence' | 'Page' | 'Source';
export type Hit = { /** Arthroplasty, Arthroscopy, Trauma, Sports medicine, Rehabilitation or General. */ area?: string; group: Group; kind: Kind; id: string; title: string; sub: string; to: string; score: number; stub?: boolean; /** Every word matches the title or its other names, not only the text. */ named?: boolean; /** The statement that answers the search, for results inside a topic. */ line?: string; /** Words to look for on the page, so that it opens at that line. */ find?: string; /** The one place where a named item (Lachman, Böhler, Gustilo) is explained. */ go?: boolean };
export const GROUP_ORDER: Group[] = ['Conditions', 'Tools', 'Inside topics', 'Pictures', 'Related', 'Videos', 'Pathways', 'Guidelines', 'Evidence', 'Browse', 'References'];

/** Spellings that split in two are joined, so that "X-ray", "x ray" and "xray" are one word. */
const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/\bx ray(s?)\b/g, 'xray$1').replace(/\b(pre|post|intra) op(?=[a-z]*\b)/g, '$1op').replace(/\bstop bang\b/g, 'stopbang');

/** Short forms and everyday names of the tools. The title already counts. */
export const TOOL_NAMES: Record<string, string[]> = {
  rcri: ['heart risk', 'rcri', 'cardiac risk', 'revised cardiac risk', 'lee index'],
  compartment: ['delta p', 'compartment pressure', 'perfusion pressure', 'compartment pressure difference'],
  nhfs: ['neck of femur risk', 'hip fracture risk', 'nhfs', 'nottingham hip fracture score', 'hip fracture mortality', 'nof score'],
  xray: ['xray measure', 'measure xray', 'xray tool', 'angle measure', 'hka', 'mldfa', 'mpta', 'jlca', 'templating tool', 'tibial slope', 'ce angle', 'wiberg', 'tonnis angle', 'neck shaft angle', 'mechanical axis', 'upload xray', 'measure angle'],
  'snyder-slap': ['slap', 'slap lesion', 'slap types', 'superior labrum', 'biceps anchor'], 'kim-posterior-labrum': ['kim lesion', 'posterior labrum', 'back labral tear'], 'neviaser-stages': ['frozen shoulder', 'adhesive capsulitis', 'stiff shoulder stages'], goutallier: ['fatty infiltration', 'cuff fat', 'muscle fat grade'], 'lafosse-subscap': ['subscapularis tear', 'subscap tear', 'lafosse'], 'isis-score': ['isis', 'instability severity index', 'bankart recurrence', 'latarjet or bankart'], 'load-and-shift': ['load shift', 'shoulder translation'], 'laprade-root': ['root tear', 'meniscal root', 'medial root'], 'forkel-petersen-root': ['lateral root tear', 'lateral meniscal root'], 'watanabe-discoid': ['discoid types', 'wrisberg'], 'posterior-drawer-grade': ['pcl grade', 'posterior drawer', 'pcl laxity'],
  'rehab-aid-height': ['crutch height', 'cane height', 'walker height', 'wrist crease', 'axillary crutch size', 'aid height calculator'], 'rehab-bedridden-checklist': ['bedridden checklist', 'bed sore checklist', 'carer checklist', 'turning chart'], 'rehab-weight-bearing': ['weight bearing calculator', 'partial weight bearing kg', 'pwb', 'nwb', 'toe touch'], 'rehab-side-difference': ['girth difference', 'side to side difference', 'rom difference', 'swelling measure'], 'casting-checklist': ['casting checklist', 'cast checklist', 'plaster checklist', 'before after cast'], 'traction-checklist': ['traction checklist', 'care of patient on traction', 'traction daily check', 'skin traction checklist', 'skeletal traction checklist'], 'ward-round-prep-checklist': ['ward round preparation', 'ward round checklist', 'prepare for ward round', 'round prep', 'before ward round'], 'postop-round-checklist': ['post op round', 'postoperative round checklist', 'post op day 1', 'pod1 checklist', 'post op ward round', 'what to check after surgery'], 'rehab-phase-check': ['rehab phase checklist', 'ready for next phase', 'phase progression'], 'rehab-order-checklist': ['rehab order', 'physio order', 'what to write in rehab order'], 'limb-symmetry': ['lsi', 'limb symmetry index', 'hop test', 'single hop', 'crossover hop', 'symmetry', 'hop test calculator', 'strength deficit', 'return to sport test'], 'sports-rts-knee': ['return to sport checklist', 'rts knee', 'acl return to sport', 'return to play knee'], 'sports-rtp-general': ['return to play checklist', 'rtp', 'creighton'], 'sports-concussion-sideline': ['concussion checklist', 'sideline concussion', 'scat', 'head injury checklist'], 'sports-onfield-spine': ['spine board checklist', 'neck injury on field', 'log roll checklist', 'helmet removal'], 'lysholm-score': ['lysholm', 'knee score', 'lysholm calculator', 'ligament score'], 'score-change': ['mcid', 'minimal clinically important difference', 'mdc', 'score change', 'ikdc change', 'outcome score change'], 'sports-inject-before': ['injection checklist', 'steroid injection checklist', 'before injection'],
  'scopy-knee-mri-read': ['knee mri checklist', 'knee mri order', 'read knee mri'],
  'rad-cervical-check': ['cervical measurements', 'chamberlain', 'mcgregor', 'basion dens interval', 'powers ratio', 'swischuk', 'atlantodens interval', 'cervical xray check'], 'rad-ankle-check': ['syndesmosis', 'tibiofibular clear space', 'medial clear space', 'talocrural angle', 'talar tilt', 'ankle stress view'], 'rad-child-foot-check': ['clubfoot angles', 'ctev xray', 'kite angle', 'talocalcaneal angle child', 'metatarsus adductus angle', 'tibiocalcaneal angle', 'child foot xray'], 'rad-foot-check': ['boehler angle', 'calcaneal pitch', 'hallux valgus angle', 'intermetatarsal angle', 'dmaa', 'talocalcaneal angle', 'flatfoot', 'foot angles'], 'rad-sufe-check': ['klein line', 'southwick angle', 'sufe', 'slip angle', 'neck shaft angle', 'coxa vara'], 'rad-child-hip-check': ['acetabular index', 'alpha angle', 'graf', 'migration percentage', 'reimers', 'ddh xray', 'femoral head coverage'], 'rad-wrist-check': ['scapholunate gap', 'scapholunate angle', 'ulnar variance', 'radial inclination', 'palmar tilt', 'carpal height ratio', 'wrist measurements'], 'rad-shoulder-check': ['critical shoulder angle', 'acromial index', 'glenoid version', 'glenoid defect', 'shoulder measurements'], 'rad-elbow-check': ['baumann angle', 'elbow measurements', 'elbow reduction check', 'carrying angle'], 'rad-meyerding': ['meyerding', 'slip percentage', 'spondylolisthesis grade', 'slip grade'],
  'cierny-mader': ['cierny', 'cierny mader', 'chronic osteomyelitis stage', 'osteomyelitis classification', 'host type a b c', 'bone infection staging'], 'inf-sampling-checklist': ['culture checklist', 'samples before antibiotics', 'infection sampling', 'osteomyelitis work up', 'septic arthritis work up'], 'axspa-asas': ['asas criteria', 'axial spa criteria', 'ankylosing spondylitis criteria', 'inflammatory back pain criteria', 'modified new york', 'sacroiliitis criteria'], 'psa-caspar': ['caspar', 'psoriatic arthritis criteria', 'psoriatic score'], 'mbd-tscore': ['t score', 'z score', 'dxa calculator', 'bone density calculator', 'bmd calculator'], 'who-bone-density': ['osteopenia', 'osteoporosis definition', 'dxa bands', 't score bands'], 'vertebral-height-grade': ['vertebral fracture grade', 'compression fracture grade', 'genant'], 'ra-classification-2010': ['ra criteria', 'acr eular ra', 'rheumatoid criteria', 'rheumatoid score', '2010 criteria'], 'ra-cdai-sdai': ['cdai', 'sdai', 'ra activity', 'disease activity score', 'das28', 'rheumatoid activity'], 'gout-classification-2015': ['gout criteria', 'acr eular gout', 'gout score', 'gout calculator'], 'ra-craniocervical': ['ranawat', 'redlund johnell', 'basilar invagination', 'rheumatoid neck', 'cervical ra measure'], 'mbd-ra-preop': ['ra preop checklist', 'rheumatoid before surgery', 'dmard before surgery checklist'], 'mbd-ca-phosphate': ['ca x p', 'calcium phosphate product', 'osteomalacia calculator'], 'mbd-osteomalacia-workup': ['rickets checklist', 'osteomalacia checklist', 'vitamin d deficiency work up'], 'mbd-hypercalcaemia-path': ['hypercalcaemia checklist', 'high calcium checklist', 'pth path'], 'mbd-hot-joint-aspirate': ['hot joint checklist', 'joint aspiration checklist', 'septic or crystal'], 'mbd-op-workup': ['osteoporosis work up', 'fragility fracture checklist', 'bone health checklist'],
  'tka-cut-check': ['patella thickness', 'patellar remnant', 'bone left on patella', 'patella overstuffing', 'patellar resection', 'distal femoral cut', 'distal femur resection', 'joint line', 'joint line elevation', 'how much to cut distal femur', 'patella cut kitna'],
  'acl-tunnel-length': ['acl tunnel length', 'acl loop length', 'loop length', 'button loop', 'endobutton loop', 'tightrope loop', 'suspensory loop', 'tunnel length', 'socket depth', 'graft bottom out', 'bottoming out', 'graft length calculator', 'flip space', 'intra-articular distance', 'acl loops', 'ACL loop kitna', 'tunnel kitna lamba'],
  slic: ['slic', 'subaxial cervical injury classification', 'cervical injury score', 'c3 c7 injury score', 'neck injury score'], 'isncsci-totals': ['motor score', 'asia motor score', 'ums', 'lems', 'uems', 'asia totals', 'isncsci', 'light touch pin prick total', 'motor index'], 'joa-cervical': ['joa', 'joa score', 'japanese orthopaedic association', 'myelopathy score', 'cervical myelopathy score'], 'aospine-tl': ['aospine', 'ao spine', 'thoracolumbar classification', 'chance fracture', 'burst fracture type', 'a3 a4 b2'], 'aospine-subaxial': ['aospine cervical', 'subaxial classification', 'facet injury type'], 'denis-three-column': ['denis', 'three column', 'column theory', 'middle column'], 'incomplete-cord-syndromes': ['central cord', 'brown sequard', 'anterior cord', 'cord syndrome', 'incomplete cord injury'], modic: ['modic', 'endplate changes', 'modic type 1', 'disc mri', 'back pain mri'],
  'kellgren-lawrence': ['kl', 'kl grade', 'kellgren', 'xray grade of oa'], ahlback: ['ahlback'], tonnis: ['tonnis'], 'arco-2019': ['arco', 'arco stage'], 'ficat-arlet': ['ficat'], outerbridge: ['cartilage grade'],
  crowe: ['ddh grade', 'dysplasia grade'], hartofilakidis: ['ddh grade', 'dysplasia grade'], dorr: ['femoral canal type'], aori: ['knee bone loss', 'bone loss', 'bone defect'], 'paprosky-acetabular': ['paprosky', 'cup bone loss', 'bone loss'], 'paprosky-femoral': ['paprosky', 'stem bone loss', 'bone loss'],
  'aaos-acetabular': ['bone loss'], 'aaos-femoral': ['bone loss'], vancouver: ['periprosthetic fracture', 'periprosthetic hip fracture'], rorabeck: ['lewis rorabeck', 'periprosthetic fracture', 'periprosthetic knee fracture'], felix: ['periprosthetic fracture', 'periprosthetic tibia fracture'], su: ['su', 'su classification', 'periprosthetic fracture'], ucs: ['periprosthetic fracture'], 'ortiguera-berry': ['periprosthetic fracture', 'periprosthetic patella fracture'],
  brooker: ['ho', 'heterotopic ossification'], gruen: ['stem zones'], 'delee-charnley': ['cup zones'], 'asa-ps': ['asa', 'asa grade'], barrack: ['cement grade', 'cement mantle'], engh: ['cementless stem fixation'], tsukayama: ['pji type', 'infection type'], 'ranawat-valgus': ['ranawat', 'krackow valgus', 'valgus knee type'],
  'harris-hip': ['hhs', 'hip score'], 'oxford-score': ['oks', 'ohs', 'oxford hip', 'oxford knee', 'oxford hip score', 'oxford knee score'], 'fjs-12': ['fjs', 'forgotten joint', 'forgotten joint score'], 'womac-normalised': ['womac'], 'kss-1989': ['kss', 'knee society score', 'knee score'],
  'hip-offset-lld': ['lld', 'leg length', 'leg length discrepancy', 'offset', 'hip offset'], 'cup-position': ['safe zone', 'lewinnek', 'cup position', 'inclination', 'anteversion', 'combined anteversion'], 'insall-salvati': ['patella baja', 'patella alta', 'insall salvati', 'caton deschamps', 'blackburne peel', 'patellar height'],
  'stop-bang': ['stopbang', 'osa', 'sleep apnoea', 'sleep apnea', 'snoring'], 'cockcroft-gault': ['egfr', 'gfr', 'crcl', 'kidney function', 'renal function', 'creatinine clearance'], '4at': ['delirium', 'confusion'], cfs: ['frailty', 'frailty scale'],
  'icm-2018': ['pji score', 'icm', 'pji criteria'], 'msis-2011': ['msis', 'pji criteria'], 'wells-dvt': ['dvt score', 'wells'], caprini: ['vte risk', 'dvt risk'], 'allowable-blood-loss': ['abl', 'blood loss'], bmi: ['body mass index', 'obesity'], charlson: ['cci', 'comorbidity'], cpak: ['knee phenotype'], 'gap-planner': ['gap calculator', 'flexion extension gap'],
  'periop-optimisation': ['preop checklist', 'preoperative checklist', 'before surgery'], 'tkr-planning': ['preop tkr', 'tkr checklist'], 'thr-planning': ['preop thr', 'thr checklist'], 'tkr-theatre': ['ot checklist', 'theatre checklist'], 'thr-theatre': ['ot checklist', 'theatre checklist'],
  'knee-followup': ['follow up'], 'hip-followup': ['follow up'], 'painful-arthroplasty': ['painful tkr', 'painful tka', 'painful thr', 'painful knee replacement', 'painful hip replacement'], 'pji-workup': ['pji', 'infected tkr', 'infected thr'],
  'ebjis-2021': ['ebjis', 'pji criteria', 'pji calculator'], 'ebjis-levels': ['ebjis', 'pji criteria'], 'pji-risk': ['infection risk', 'pji risk', 'risk of infection'], klic: ['klic', 'dair score'], crime80: ['crime 80', 'crime80', 'dair score'], 'avn-decision': ['avn', 'avn option', 'osteonecrosis', 'kerboul', 'combined necrotic angle', 'jic', 'ficat'], 'poly-wear': ['wear rate', 'polyethylene wear', 'linear wear', 'plastic wear'],
  'morgan-jones-zones': ['zonal fixation', 'fixation zones', 'morgan jones'], 'rand-tibia': ['rand', 'tibial defect', 'bone loss'], 'tibial-loss-patterns': ['ice cream cone', 'tibial defect', 'bone loss'], 'berry-discontinuity': ['berry', 'pelvic discontinuity', 'type iv'], 'cemented-stem-loosening': ['harris loosening', 'stem loosening', 'loose stem'],
  'vancouver-intraop': ['intraoperative fracture', 'calcar crack', 'femur crack'], 'wera-instability': ['wera', 'recurrent dislocation', 'cause of dislocation', 'unstable hip'], 'khanuja-stems': ['khanuja', 'stem types', 'cementless stem types', 'single wedge'],
  dair: ['dair', 'debridement', 'washout'], 'revision-tkr-planning': ['revision tkr checklist', 'revision knee'], 'revision-thr-planning': ['revision thr checklist', 'revision hip'], 'safe-discharge': ['discharge checklist', 'discharge'], 'scopy-setup': ['arthroscopy checklist', 'scope checklist', 'before first incision'], 'scopy-knee-survey': ['knee arthroscopy survey', 'diagnostic knee scope'], 'scopy-shoulder-survey': ['shoulder arthroscopy survey', '14 point survey', 'diagnostic shoulder scope'], 'scopy-knot': ['knot checklist', 'arthroscopic knot'], 'scopy-cuff-repair': ['cuff repair checklist', 'rotator cuff repair steps'], 'scopy-acl-recon': ['acl reconstruction checklist', 'acl tunnel checklist'],
};
// More everyday names for tools (third regression set).
for (const [id, names] of Object.entries({
  'allowable-blood-loss': ['blood loss estimation', 'abl', 'how much blood can be lost', 'maximum allowable blood loss'],
  '4at': ['delirium risk', 'delirium screen', 'confusion screen'],
  'cockcroft-gault': ['egfr', 'estimated glomerular filtration', 'gfr', 'renal function', 'kidney function'],
  cpak: ['limb alignment cpak', 'knee phenotype', 'alignment phenotype'],
  gustilo: ['open fracture grade', 'open fracture classification', 'gustilo grade', 'grade open fracture'],
  'fnclcc-grade': ['sarcoma grade', 'soft tissue sarcoma grade', 'fnclcc', 'mitoses necrosis differentiation'],
  mirels: ['tumour fracture risk', 'tumor fracture risk', 'impending pathological fracture', 'femur lesion risk'],
  'cup-position': ['xray cup angle', 'cup angle', 'inclination anteversion check', 'lewinnek'],
  'c-spine': ['cervical spine imaging rule', 'neck imaging rule', 'cspine rule'],
  'icm-2018': ['infection probability pji', 'pji probability', 'pji score'],
  'pji-risk': ['infection risk score', 'risk of infection'],
} as Record<string, string[]>)) TOOL_NAMES[id] = [...(TOOL_NAMES[id] ?? []), ...names];
const toolNames = (id: string) => TOOL_NAMES[id] ?? [];
const GROUP_TITLE: Record<string, string> = Object.fromEntries(GROUPS.map((g) => [g.id, g.title]));
/** The area a topic belongs to, for the small label on a result. */
export const topicArea = (id: string): string | undefined => { const g = PLACE_OF_PAGE[id]?.section.group; return g ? GROUP_TITLE[g] : undefined; };
export const AREA_ORDER = ['Arthroplasty', 'Arthroscopy', 'Trauma', 'Sports Medicine', 'Rehabilitation'];

type Doc = Omit<Hit, 'score'> & { tn: string; primary: string; secondary: string; pw: string[]; sw: string[]; /** Full names. Typing one of these exactly opens this result first. */ names: string[]; section?: { topicNorm: string; lines: (Line & { doc: Doc })[] } };

/** One statement a reader can find on the page: what search shows, and the words to look for in the page. */
interface Line { show: string; find: string; /** The name this statement explains, e.g. "Lachman" in "Lachman: 30° flexion". */ lead?: string; /** Captions rank a little lower than statements. */ minor?: boolean }
/** "Kaplan line is ...", "Merchant view shows ...": a sentence that opens with a named item explains it. */
const NAMED_KIND = 'test|sign|view|line|angle|classification|score|grade|index|manoeuvre|maneuver|syndrome|lesion|rule|criteria|triad|procedure|method|technique|approach|osteotomy|fracture|tear|stage|type|scale';
const START_NAME = new RegExp(`^((?:[A-Z][\\wà-ÿ'’-]+ ){1,3}(?:${NAMED_KIND}))\\b(?= (?:is|are|was|shows?|measures?|tests?|checks?|looks?|means|uses|gives|helps|tells|needs|compares|divides|describes|grades|rates|asks)\\b)`);
const nameAtStart = (x: string) => x.match(START_NAME)?.[1];
const sentences = (text: string): Line[] => {
  const all = text.match(/[^.?!]+(?:[.?!]+(?!\s|$)[^.?!]*)*(?:[.?!]+["”’)]*|$)/g)?.map((x) => x.trim()).filter(Boolean) ?? [];
  // A short sentence often needs the next one to make sense.
  return all.map((x, i) => ({ find: x, show: x.length < 90 && all[i + 1] ? `${x} ${all[i + 1]}` : x, lead: nameAtStart(x) }));
};
const leadOf = (x: string) => { const i = x.indexOf(':'); return i > 2 && i <= 45 ? x.slice(0, i) : undefined; };
const joined = (title: string, text = '') => (text ? `${title.replace(/[.:]$/, '')}: ${text}` : title);

/** Every statement in a block, in reading order. */
function blockLines(b: Block): Line[] {
  switch (b.t) {
    case 'p': case 'warn': case 'pearl': case 'why': case 'rec': return sentences(b.text);
    case 'list': return b.items.map((x) => ({ show: x, find: x, lead: leadOf(x) }));
    case 'table': return b.rows.map((r) => ({
      lead: r[0],
      show: b.head.length === 2 ? `${joined(r[0], r[1])}${b.caption ? ` (${b.caption.replace(/[.?]$/, '')})` : ''}` : joined(r[0], r.slice(1).map((c, i) => (b.head[i + 1] ? `${b.head[i + 1]}: ${c}` : c)).join('. ')),
      find: r.join(' ')
    }));
    case 'steps': return b.items.map((i) => ({ show: joined(i.title, i.text), find: i.title, lead: i.title }));
    case 'figure': return sentences(b.caption).map((l, i) => ({ ...l, minor: true, ...(i === 0 ? { lead: l.find.replace(/[.:]+$/, '') } : {}) }));
    case 'link': return [{ show: b.label, find: b.label }];
    case 'ladder': return b.tabs.flatMap((x) => [{ show: joined(x.label, x.tight), find: x.tight }, ...x.steps.map((s) => ({ show: `${x.label}: ${s.name}. ${s.text}`, find: s.text, lead: s.name })), ...(x.note ? [{ show: x.note, find: x.note }] : [])]);
    case 'remember': return b.items.map((x) => ({ show: joined(x.hook, x.text), find: x.text, lead: x.hook }));
    case 'ifthen': return b.items.map((x) => ({ show: `${x.if}: ${x.then}.${x.why ? ` ${x.why}` : ''}`, find: x.if, lead: x.if }));
    default: return [];
  }
}
/** Headings of a block, searchable but never shown as an answer. */
const blockHeads = (b: Block): string => (b.t === 'gapgrid' ? GAP_GRID.map((c) => `Extension ${GAP_WORD[c.ext]}, flexion ${GAP_WORD[c.flex]}: ${c.act}. ${c.steps.join(' ')}`).join(' ') : b.t === 'table' ? [b.caption ?? '', ...b.head].join(' ') : b.t === 'ladder' || b.t === 'ifthen' ? b.title : '');
const quickCardText = (t: Topic) => t.quickCard ? [...t.quickCard.look, ...t.quickCard.act, ...t.quickCard.flags, ...t.quickCard.numbers].join(' ') : '';

const tArea = (type: 'calc' | 'cls' | 'chk', id: string) => { const a = toolAreaLabel(type, id); return a === 'Sports medicine' ? 'Sports Medicine' : a || undefined; };
const mk = ({ aka = [], ...d }: Omit<Doc, 'pw' | 'sw' | 'tn' | 'names'> & { aka?: string[] }): Doc => ({ ...d, tn: norm(d.title), names: [d.title, ...(d.title.includes(':') ? [d.title.split(':')[0]] : []), ...aka].map(norm), pw: d.primary.split(' '), sw: d.secondary.split(' ') });

const BROWSE: [string, string, string, string, string][] = [
  ['curriculum', 'Master Curriculum', '84 topics on hip and knee', '/curriculum', 'curriculum topics joints knee hip arthroplasty replacement tka tha tkr thr'],
  ['tools', 'Tools & calculators', 'Scores and calculators', '/tools', 'tools calculators scores classification calculator'],
  ['guidelines', 'Guidelines library', 'AAOS, NICE, BOAST, AO', '/guidelines', 'guidelines library aaos nice boast ao esska'],
  ['pathways', 'Pathways', 'Step-by-step decisions', '/pathways', 'pathways flowchart algorithm decision'],
  ['evidence', 'Evidence feed', 'Trials and consensus', '/evidence', 'evidence trials research papers'],
  ['saved', 'Bookmarks & offline', 'Saved topics', '/saved', 'bookmarks saved library offline'],
  ['settings', 'Settings', 'Theme, text size, tour', '/settings', 'settings theme dark night text size font tour'],
  ['classifications', 'All classifications', 'Grades, types and zones for knee and hip', '/classifications', 'classification grade type zone'],
  ['checklists', 'All checklists', 'Tick-off lists for clinic and theatre', '/checklists', 'checklist list tick theatre clinic'],
  ['videos', 'Video library', 'Operations and examination, by joint', '/videos', 'video videos library watch operation film'],
  ['install', 'Install the app', 'Android and iPhone: add to Home Screen, offline, updates', '/install', 'install app add to home screen android iphone ios ipad chrome safari pwa download shortcut icon offline update stuck old version not updating'],
  ['whats-new', 'What’s new', 'New topics and changes', '/whats-new', 'whats new news update latest'],
  ['ai', 'Ask Expert AI', 'Written answers with sources', '/ai', 'ai expert ask chatbot question']
];

const WIDE = 'tka tkr tha thr oa avn knee hip arthroplasty replacement osteoarthritis total joint surgery';

let docs: Doc[] | undefined;
let vocab: string[] | undefined;
function build(): Doc[] {
  const out: Doc[] = [];
  for (const t of TOPICS) {
    out.push(mk({
      area: topicArea(t.id), group: 'Conditions', kind: t.id.endsWith('-commandments') ? 'Commandments' : 'Topic', aka: t.aliases, id: t.id, title: t.title, stub: t.status === 'stub',
      sub: `${t.crumb.split(' / ').join(' · ')}${t.status === 'stub' ? ' · coming soon' : ''}`,
      to: `/topic/${t.id}`,
      primary: norm([t.title, ...(t.aliases ?? [])].join(' ')),
      secondary: norm([t.region, CATEGORY_MAP[t.category].title, t.summary, ...(t.keyPoints ?? []), quickCardText(t)].join(' '))
    }));
    if (t.status === 'full') {
      const seenFig = new Set<string>();
      for (const sec of t.sections ?? []) for (const b of [...sec.quick, ...(sec.detailed ?? [])]) {
        if (b.t !== 'figure' || seenFig.has(b.src) || b.caption.length < 12) continue;
        seenFig.add(b.src);
        out.push(mk({ area: topicArea(t.id), group: 'Pictures', kind: 'Figure', id: `fig-${t.id}-${seenFig.size}`, title: b.caption.split(/(?<=[.!?])\s/)[0].slice(0, 120), sub: t.title, to: `/topic/${t.id}?s=${sectionAnchor(sec)}`, find: b.caption.slice(0, 60), primary: norm(b.caption), secondary: norm(t.title) }));
      }
      // Words that fit the whole topic, not one part of it. A specific other name, such as "peroneal nerve palsy", still finds its lines.
      const topicNorm = norm(`${t.title} ${WIDE}`);
      for (const s of t.sections ?? []) {
        if (s.kind === 'references') continue;
        const blocks = [...s.quick, ...(s.detailed ?? [])];
        // Key points and numbers are shown on the first part, common mistakes on the complications part.
        const extra = s === t.sections![0] ? [...(t.keyPoints ?? []), ...(t.quickCard?.numbers ?? [])] : s.kind === 'complications' ? (MISTAKES[t.id]?.items ?? []).map((m) => `${m.wrong}: ${m.leads} ${m.instead}`) : [];
        const lines = [...blocks.flatMap(blockLines), ...extra.map((x) => ({ show: x, find: x }))];
        const body = [...blocks.map(blockHeads), ...lines.map((l) => `${l.show} ${l.find}`)].join(' ');
        out.push(mk({
          area: topicArea(t.id), group: 'Inside topics', kind: 'Part', id: `${t.id}#${sectionAnchor(s)}`, title: sectionTitle(s), sub: t.title,
          to: `/topic/${t.id}?s=${sectionAnchor(s)}`, primary: norm(sectionTitle(s)), secondary: norm(`${t.title} ${t.crumb} ${(t.aliases ?? []).join(' ')} ${body}`), section: { topicNorm, lines: lines.map((l) => ({ ...l, doc: mk({ group: 'Inside topics', kind: 'Part', id: '', title: '', sub: '', to: '', primary: norm(l.show), secondary: '' }) })) }
        }));
      }
    }
  }
  for (const c of LIVE_CALCULATORS) out.push(mk({ area: tArea('calc', c.id), group: 'Tools', kind: 'Calculator', aka: toolNames(c.id), id: c.id, title: c.title, sub: `${toolAreaLabel('calc', c.id)} · ${c.sub}`, to: `/tools/${c.id}`, primary: norm([c.title, ...toolNames(c.id)].join(' ')), secondary: norm(`${c.sub} calculator score`) }));
  for (const c of CLASSIFICATIONS) out.push(mk({ area: tArea('cls', c.id), group: 'Tools', kind: 'Classification', aka: toolNames(c.id), id: `cls-${c.id}`, title: c.title, sub: `${toolAreaLabel('cls', c.id)} · ${c.sub}`, to: `/classifications/${c.id}`, primary: norm([c.title, ...toolNames(c.id)].join(' ')), secondary: norm(`${c.sub} classification grade stage type ${c.grades.map((g) => g.grade).join(' ')}`) }));
  for (const c of CHECKLISTS) out.push(mk({ area: tArea('chk', c.id), group: 'Tools', kind: 'Checklist', aka: toolNames(c.id), id: `chk-${c.id}`, title: c.title, sub: `${toolAreaLabel('chk', c.id)} · ${c.sub}`, to: `/checklists/${c.id}`, primary: norm([c.title, ...toolNames(c.id)].join(' ')), secondary: norm(`${c.sub} checklist ${c.sections.flatMap((s) => s.items).join(' ')}`) }));
  for (const v of VIDEOS) out.push(mk({ group: 'Videos', kind: 'Video', id: `vid-${v.id}`, title: v.title, sub: v.by, to: `/videos?v=${v.id}`, primary: norm(v.title), secondary: norm(`${v.note} ${v.by} ${v.source} video`) }));
  for (const p of PATHWAYS) out.push(mk({ group: 'Pathways', kind: 'Pathway', id: p.id, title: p.title, sub: p.summary, to: `/pathways/${p.id}`, primary: norm(p.title), secondary: norm(p.summary) }));
  for (const g of GUIDELINES) out.push(mk({ group: 'Guidelines', kind: 'Guideline', id: g.id, title: g.title, sub: `${g.org} · ${g.year} · ${g.country}`, to: `/guidelines?q=${encodeURIComponent(g.org)}`, primary: norm(`${g.title} ${g.org}`), secondary: norm(`${g.subspecialty} ${g.type} ${g.country}`) }));
  for (const e of EVIDENCE) out.push(mk({ group: 'Evidence', kind: 'Evidence', id: e.id, title: e.title, sub: `${e.kind} · ${e.date}`, to: '/evidence', primary: norm(e.title), secondary: norm(e.takeaway) }));
  for (const [id, title, sub, to, kw] of BROWSE) out.push(mk({ group: 'Browse', kind: 'Page', aka: id === 'ai' ? ['ai'] : [], id, title, sub, to, primary: norm(title), secondary: norm(kw) }));
  out.push(mk({ group: 'Browse', kind: 'Page', id: 'duty-home', title: 'Duty mode', sub: 'Casualty, OPD, elective surgery: start from what you are doing', to: '/duty', primary: 'duty mode', secondary: 'workflow on call duty casualty ward ot post op follow up opd elective' }));
  for (const du of DUTIES) for (const [i, st] of du.steps.entries()) out.push(mk({ group: 'Browse', kind: 'Page', id: `duty-${du.id}-${st.id}`, title: `${st.title} (${du.title})`, sub: `Duty mode · step ${i + 1}: ${st.sub}`, to: `/duty/${du.id}/${st.id}`, primary: norm(`${st.title} ${du.title}`), secondary: norm(`${st.sub} duty mode workflow`) }));
  out.push(mk({ group: 'Browse', kind: 'Page', id: 'flow-home', title: 'Operation flow', sub: 'One operation from patient selection to follow-up, with steps, tray and draft op note', to: '/flow', primary: 'operation flow', secondary: 'operative steps surgical steps op note operative note technique walkthrough step by step' }));
  for (const f of FLOWS) out.push(mk({ group: 'Browse', kind: 'Page', id: `flow-${f.id}`, title: `${f.title}: operation flow`, sub: `${f.group} · ${f.sub}`, to: `/flow/${f.id}`, aka: f.aka, primary: norm(`${f.title} operation flow`), secondary: norm(`${f.aka.join(' ')} steps tray op note technique`) }));
  out.push(mk({ group: 'Browse', kind: 'Page', id: 'learn-home', title: 'Learning paths', sub: 'Arthroplasty and arthroscopy in learning order: start here, do the operation, hard cases', to: '/learn', primary: 'learning paths', secondary: 'learning path roadmap syllabus where to start beginner intermediate advanced order study plan arthroplasty arthroscopy' }));
  for (const tr of PATH_TRACKS) out.push(mk({ group: 'Browse', kind: 'Page', id: `learn-${tr.id}`, title: `Learning path: ${tr.title}`, sub: tr.sub, to: `/learn/${tr.id}`, primary: norm(`learning path ${tr.title}`), secondary: norm('roadmap syllabus beginner intermediate advanced') }));
  out.push(mk({ group: 'Browse', kind: 'Page', id: 'decisions-home', title: 'Decision centre', sub: 'Which implant, operate or conservative, which approach, which classification, complications', to: '/decisions', primary: 'decision centre', secondary: 'decisions which implant operate conservative approach classification changes management complication' }));
  for (const q of QUESTIONS) out.push(mk({ group: 'Browse', kind: 'Page', id: `decisions-${q.id}`, title: q.title, sub: `Decision centre · ${q.sub}`, to: `/decisions/${q.id}`, primary: norm(q.title), secondary: norm(`${q.sub} decision centre`) }));
  for (const s of CURRICULUM) out.push(mk({ group: 'Browse', kind: 'Page', id: `sec-${s.id}`, title: s.title, sub: s.categories.map((c) => c.title).join(' · '), to: `/section/${s.id}`, primary: norm(s.title), secondary: norm(s.categories.map((c) => c.title).join(' ')) }));
  for (const r of REFERENCES) out.push(mk({ group: 'References', kind: 'Source', id: r.id, title: r.short, sub: r.citation, to: '/sources', primary: norm(r.short), secondary: norm(r.citation) }));
  return out;
}

/** Call once when the search screen opens so the first keystroke is instant. */
let warmed = false;
/** Builds the index, then runs one search while the phone is idle, so that the first real search does not pay for the lazy tables (typo words, named items). */
export function warmSearch() {
  docs ??= build();
  if (warmed) return;
  warmed = true;
  const idle = (typeof requestIdleCallback === 'function' ? (f: () => void) => requestIdleCallback(f, { timeout: 1500 }) : (f: () => void) => setTimeout(f, 60));
  idle(() => { try { searchWithMeta('knee arthroplasty rckwd'); suggest('kn'); } catch { /* warming only */ } });
}

/**
 * Abbreviations and everyday names residents type, mapped to words that appear in titles and
 * aliases. A term matches a document if the term itself or any listed phrase matches.
 */
export const SYNONYMS: Record<string, string[]> = {
  nof: ['neck of femur', 'hip fracture'], dhs: ['hip fracture', 'intertrochanteric'], pfn: ['hip fracture', 'intertrochanteric'],
  hemi: ['hemiarthroplasty'], bipolar: ['hemiarthroplasty'],
  tka: ['total knee arthroplasty'], tkr: ['total knee arthroplasty'], tha: ['total hip arthroplasty'], thr: ['total hip arthroplasty'], uka: ['unicompartmental'],
  orif: ['fracture'], crif: ['fracture'], exfix: ['pin site'], ilizarov: ['pin site'],
  ctev: ['clubfoot'], tev: ['clubfoot'], cdh: ['developmental dysplasia'], scfe: ['slipped'],
  pop: ['plaster', 'backslab'], slab: ['backslab'], bk: ['below knee'], ak: ['above knee'], cast: ['backslab'], splint: ['backslab', 'thomas'],
  dvt: ['vte', 'wells'], pe: ['vte'], lmwh: ['vte'], clexane: ['vte'], enoxaparin: ['vte'], heparin: ['vte'],
  cs: ['compartment syndrome'], fasciotomy: ['compartment'], cts: ['carpal tunnel'],
  pivd: ['lumbar disc'], sciatica: ['lumbar disc'], cauda: ['lumbar disc'], oa: ['osteoarthritis'], gct: ['giant cell'],
  pyrexia: ['fever'], temp: ['fever'], temperature: ['fever'], sepsis: ['fever'],
  bedsore: ['pressure ulcer'], sore: ['pressure ulcer'], vac: ['negative pressure'],
  dressing: ['wound dressings'], dressings: ['wound dressings'], round: ['ward round'], handover: ['ward round'],
  poly: ['primary survey'], atls: ['primary survey'], abcde: ['primary survey'], rta: ['primary survey'], polytrauma: ['primary survey'],
  gsw: ['open fracture'], compound: ['open fracture'], amputation: ['mangled'],
  paeds: ['paediatric'], pediatric: ['paediatric'], peds: ['paediatric'], kid: ['child'], children: ['child'],
  snuffbox: ['scaphoid'], boxers: ['metacarpal'], colles: ['distal radius'],
  tennis: ['lateral epicondylitis'], rcr: ['rotator cuff'], cuff: ['rotator cuff'], pott: ['spinal tuberculosis'], tb: ['spinal tuberculosis'],
  bunion: ['hallux valgus'], hto: ['osteotomy'], apnea: ['apnoea'], hb: ['haemoglobin'], hemoglobin: ['haemoglobin'], anemia: ['anaemia'], txa: ['tranexamic acid'], ddh: ['dysplas', 'dysplastic'], bharat: ['india'], cspine: ['c spine'], hypermobility: ['beighton'], mortality: ['nottingham']
};


/*
 * Everyday words residents type, including Hinglish body-part words and symptom phrases.
 * Keys can be two or three words ("back pain"). Each phrase is looked for in titles and aliases first, then in the text.
 */
Object.assign(SYNONYMS, {
  plaster: ['plaster', 'backslab', 'casts and slabs'], bandage: ['dressing', 'sling'], sling: ['sling'], traction: ['traction'],
  kamar: ['lumbar', 'low back pain'], peeth: ['lumbar', 'thoracolumbar'], reedh: ['spine'], gardan: ['cervical', 'neck'],
  ghutna: ['knee'], ghutne: ['knee'], ghutnon: ['knee'], kandha: ['shoulder'], kandhe: ['shoulder'], kulha: ['hip'], kuhla: ['hip'], kulhe: ['hip'],
  kohni: ['elbow'], kuhni: ['elbow'], kalai: ['wrist'], takhna: ['ankle'], takhne: ['ankle'], pair: ['foot', 'ankle'], paon: ['foot', 'ankle'], pav: ['foot', 'ankle'],
  ediya: ['heel', 'plantar'], edi: ['heel', 'plantar'], hath: ['hand'], haath: ['hand'], ungli: ['finger', 'hand fractures'], angutha: ['thumb'], jangh: ['femur', 'femoral shaft'], pindli: ['tibia', 'tibial shaft'],
  haddi: ['fracture'], hadi: ['fracture'], toot: ['fracture'], tootna: ['fracture'], tuta: ['fracture'], toota: ['fracture'], tutna: ['fracture'], fracher: ['fracture'],
  bukhar: ['fever'], ghav: ['wound dressings', 'open fracture'], zakhm: ['wound dressings', 'open fracture'], patti: ['dressing', 'casts and slabs'], pus: ['infection', 'septic'], peep: ['infection'], sujan: ['compartment', 'infection'],
  bachcha: ['child', 'paediatric'], bachche: ['child', 'paediatric'], bacha: ['child', 'paediatric'], bachon: ['child', 'paediatric'],
  chalna: ['limping', 'weight bearing'], langda: ['limping'], langdana: ['limping'], akdan: ['frozen shoulder'], jakdan: ['frozen shoulder'],
  sunn: ['carpal tunnel', 'myelopathy'], jhunjhuni: ['carpal tunnel', 'myelopathy'], numbness: ['carpal tunnel', 'myelopathy'], tingling: ['carpal tunnel'],
  limp: ['limping'], clubfoot: ['clubfoot'],
  physio: ['rehab'], physiotherapy: ['rehab'], rehabilitation: ['rehab'], exercises: ['rehab'], exercise: ['rehab'], protocol: ['rehab'], 'return to play': ['return to sport', 'return to play'], rts: ['return to sport'], 'post op': ['rehab'], postop: ['rehab'],
  'frozen shoulder': ['stiff shoulder', 'capsular release'], 'adhesive capsulitis': ['stiff shoulder', 'capsular release'], 'stiff shoulder': ['stiff shoulder', 'capsular release'],
  scan: ['mri'], 'sports med': ['sports medicine'],
  fx: ['fracture'], dislocated: ['dislocation'], kneecap: ['patella'], shin: ['tibia'], collarbone: ['clavicle'], 'collar bone': ['clavicle'], 'shoulder blade': ['scapula'], 'knee cap': ['patella'], kneecaps: ['patella'], 'shin bone': ['tibia'], shinbone: ['tibia'], 'heel bone': ['calcaneus'], heelbone: ['calcaneus'], 'breast bone': ['sternum'], breastbone: ['sternum'], 'upper arm bone': ['humerus'], 'thigh bone': ['femur'], thighbone: ['femur'], 'tail bone': ['coccyx'], tailbone: ['coccyx'], 'ankle bone': ['malleolus'], 'hip bone': ['pelvis'], thigh: ['femur'], 'funny bone': ['elbow'],
  'back pain': ['low back pain', 'lumbar', 'thoracolumbar'], 'low back': ['lumbar'], 'kamar dard': ['lumbar', 'low back pain'], 'kamar me dard': ['lumbar'], 'kamar mein dard': ['lumbar'],
  'neck pain': ['cervical', 'myelopathy'], 'knee pain': ['knee osteoarthritis', 'meniscal', 'acl'], 'ghutne me dard': ['knee'], 'ghutne mein dard': ['knee'], 'ghutna dard': ['knee'],
  'shoulder pain': ['rotator cuff', 'frozen shoulder', 'shoulder'], 'kandhe me dard': ['shoulder'], 'kandhe mein dard': ['shoulder'],
  'wrist pain': ['wrist pain', 'distal radius', 'scaphoid', 'carpal tunnel'], 'elbow pain': ['tennis elbow', 'elbow'], 'heel pain': ['plantar', 'calcaneus'], 'hip pain': ['hip osteoarthritis', 'limping', 'hip fracture'],
  'foot pain': ['plantar', 'hallux valgus', 'lisfranc'], 'ankle pain': ['ankle fracture'], 'hand pain': ['hand fractures', 'carpal tunnel'],
  'cant walk': ['weight bearing', 'hip fracture', 'limping'], 'cannot walk': ['weight bearing', 'hip fracture', 'limping'], 'not weight bearing': ['weight bearing', 'limping'],
  'swollen leg': ['vte', 'compartment'], 'leg swelling': ['vte', 'compartment'], 'hot swollen joint': ['septic arthritis'], 'swollen joint': ['septic arthritis'],
  'broken bone': ['fracture'], 'bone break': ['fracture'], 'tight cast': ['tight cast', 'compartment'], 'pain after surgery': ['compartment', 'infection'],
  'high fever': ['fever', 'septic'], 'wound infection': ['surgical site infection', 'fracture related infection'], 'bone infection': ['fracture related infection', 'septic'],
  'urine retention': ['cauda equina'], 'saddle numbness': ['cauda equina'], 'foot drop': ['lumbar disc'],
  'haddi toot': ['fracture'], 'haddi tootna': ['fracture']
});

Object.assign(SYNONYMS, {
  loose: ['loosening', 'aseptic loosening'], 'gives way': ['instability', 'giving way'], 'giving way': ['instability'], 'gave way': ['instability'], discrepancy: ['leg length', 'offset'],
  examine: ['examination'], examining: ['examination'], exam: ['examination'], limping: ['limp', 'child hip', 'perthes', 'irritable hip'], 'red flags': ['red flag', 'cauda equina', 'infection', 'tumour'], 'red flag': ['cauda equina', 'infection', 'tumour'],
  infected: ['infection', 'pji', 'septic'], infection: ['infection'], numb: ['numbness', 'nerve injury', 'sensation'], xray: ['film', 'radiograph', 'xray'], film: ['xray'], radiograph: ['xray', 'film'], radiographs: ['xray', 'film'],
  tray: ['tibial component', 'tibial tray', 'baseplate'], baseplate: ['tibial tray', 'tibial component', 'glenoid baseplate'], 'base plate': ['tibial tray', 'baseplate'], 'tibial component': ['tibial tray', 'tibial position'], 'tibial plate': ['tibial tray'],
  'femoral component': ['femoral rotation', 'distal femur', 'femoral cut'], 'acetabular component': ['cup', 'acetabular'], cup: ['acetabular component', 'cup position'], stem: ['femoral stem'],
  placement: ['position', 'positioning'], positioning: ['position'], orientation: ['position', 'rotation'], sizing: ['size', 'templating'], size: ['sizing', 'templating'], template: ['templating'], planning: ['templating', 'preoperative'],
  cuts: ['bone cuts'], cut: ['bone cuts'], resection: ['bone cuts'], balancing: ['gap balancing', 'soft tissue'], release: ['soft tissue release', 'release'], liner: ['polyethylene', 'insert'], insert: ['polyethylene', 'liner'], cemented: ['cement'], reaming: ['reamer', 'reaming'],
  prophylaxis: ['vte', 'thromboprophylaxis'], thromboprophylaxis: ['vte'], clot: ['vte', 'clots'], clots: ['vte'], 'blood thinner': ['vte'], aspirin: ['vte'], 'uric acid': ['gout'], urate: ['gout'], 'drug holiday': ['osteoporosis', 'bisphosphonate'], bisphosphonate: ['osteoporosis'], zoledronate: ['osteoporosis'], zoledronic: ['osteoporosis', 'zoledronic'], 'zoledronic acid': ['osteoporosis', 'bisphosphonate'], 'periprosthetic joint infection': ['pji', 'prosthetic joint infection'], 'prosthetic joint infection': ['pji'], periprosthetic: ['pji', 'periprosthetic'], denosumab: ['osteoporosis'], dexa: ['dxa'],
  tunnel: ['acl reconstruction', 'tunnels'], graft: ['acl reconstruction', 'graft'], bankart: ['instability', 'bankart'], dislocation: ['instability', 'dislocation'], 'union time': ['union', 'healing'], healing: ['union', 'healing'], duration: ['weeks', 'duration']
});
// Symptoms, Hinglish and everyday phrases -> the page that explains them (second regression set).
Object.assign(SYNONYMS, {
  locks: ['meniscus', 'locked knee', 'loose body'], locking: ['meniscus', 'locked knee', 'loose body'], locked: ['meniscus', 'locked knee', 'loose body'],
  'pops out': ['instability', 'dislocation'], 'popped out': ['instability', 'dislocation'], 'pop out': ['instability', 'dislocation'],
  'behind the heel': ['achilles'], 'back of the heel': ['achilles'], 'outside of the elbow': ['tennis elbow', 'epicondylitis'], 'outer elbow': ['tennis elbow', 'epicondylitis'], 'inside elbow': ['golfer', 'epicondylitis', 'ucl'], 'inner elbow': ['golfer', 'epicondylitis', 'ucl'],
  'outside elbow': ['tennis elbow', 'epicondylitis'], 'lateral elbow': ['tennis elbow', 'epicondylitis'], 'painful hip child': ['kocher', 'septic hip', 'child hip'], 'fever hip child': ['kocher', 'septic hip'], 'classify open fractures': ['gustilo', 'open fracture'], 'classify open fracture': ['gustilo', 'open fracture'],
  'numb fingers': ['carpal tunnel', 'nerve injury'], 'tingling fingers': ['carpal tunnel', 'nerve injury'], 'painful hip in child': ['kocher', 'septic hip', 'child hip'], 'wound discharge': ['pji', 'infection', 'periprosthetic'], discharging: ['pji', 'infection'],
  'wont settle': ['painful knee or hip replacement'], shin: ['stress fracture', 'tibial shaft'], 'big toe': ['gout'], 'pop in the calf': ['achilles tendon rupture'], 'sudden pop': ['achilles tendon rupture', 'acl'],
  'open fractures': ['open fracture', 'gustilo'], 'type 3 open': ['open fracture', 'gustilo'], pe: ['pulmonary embolism', 'vte'],
  orif: ['fixation principles', 'plates', 'screws'], mipo: ['plates', 'fixation principles'], 'metal on metal': ['bearings', 'tribology'], tumour: ['bone lesion'], tumor: ['bone lesion'], splint: ['backslab', 'thomas', 'casts'], 'splint technique': ['backslab', 'casts'],
  'anterior cruciate': ['acl'], 'posterior cruciate': ['pcl'], 'remove sutures': ['after fracture surgery'], 'suture removal': ['after fracture surgery'], stitches: ['after fracture surgery'], discharge: ['ready to go home', 'infection'], 'discharge criteria': ['ready to go home'],
  dysplastic: ['special hips', 'crowe', 'dysplasia'], dysplasia: ['special hips', 'crowe', 'hartofilakidis'], polytrauma: ['shock', 'lethal triad', 'primary survey', 'secondary and tertiary survey'], 'damage control': ['shock', 'lethal triad'],
  'spinal fusion': ['spinal fusion and disc replacement'], 'deep vein thrombosis': ['vte', 'clots', 'wells'], 'jump distance': ['dual mobility'], roentgenographic: ['x-ray after tkr', 'knee society'], 'bone stress': ['stress fracture'],
  gathiya: ['gout', 'rheumatoid', 'osteoarthritis'], haddi: ['fracture', 'bone'], judi: ['nonunion'], 'nahi judi': ['nonunion'], moch: ['ankle sprain', 'sprain'], 'ankle twist': ['ankle sprain'], twisted: ['sprain', 'ankle sprain'],
  jamna: ['vte', 'clots'], jam: ['vte'], thakka: ['vte', 'clots'], tootti: ['fracture'], tooti: ['fracture'], toota: ['fracture'], 'beh raha': ['bleeding', 'shock'], kamzor: ['osteoporosis'], cancer: ['bone lesion', 'mirels', 'sins', 'metastasis'], bistar: ['bedridden'], dekhbhal: ['care'],
});

// Spelt-out names of the arthroplasty short forms, and named tests that are written without their apostrophe (search thread, Jan 2027).
Object.assign(SYNONYMS, {
  'total knee replacement': ['tkr', 'total knee replacement'], 'total knee arthroplasty': ['tkr', 'total knee replacement'], 'knee replacement': ['tkr', 'knee replacement'], 'knee arthroplasty': ['tkr', 'knee replacement'],
  'total hip replacement': ['thr', 'total hip replacement'], 'total hip arthroplasty': ['thr', 'total hip replacement'], 'hip replacement': ['thr', 'hip replacement'], 'hip arthroplasty': ['thr', 'hip replacement'],
  'partial knee replacement': ['uka', 'unicompartmental'], 'half knee replacement': ['uka', 'unicompartmental'], 'unicompartmental knee': ['uka', 'unicompartmental'], 'anterior cruciate ligament': ['acl'], 'posterior cruciate ligament': ['pcl'],
  'femoroacetabular impingement': ['fai', 'hip arthroscopy'], 'cam impingement': ['fai', 'hip arthroscopy'], 'pincer impingement': ['fai', 'hip arthroscopy'], fai: ['femoroacetabular impingement'], uka: ['unicompartmental knee arthroplasty'],
  jobe: ['cuff and impingement examination', 'empty can'], 'empty can': ['cuff and impingement examination', 'supraspinatus'], 'full can': ['cuff and impingement examination'], 'drop arm': ['cuff and impingement examination'], 'lift off': ['subscapularis', 'cuff and impingement examination'], 'belly press': ['subscapularis'],
  obrien: ['biceps slap and ac examination', 'slap'], 'o brien': ['biceps slap and ac examination', 'slap'], obriens: ['biceps slap and ac examination', 'slap'], 'active compression': ['biceps slap and ac examination', 'slap'], speeds: ['biceps slap and ac examination', 'biceps'], yergason: ['biceps slap and ac examination', 'biceps'], yergasons: ['biceps slap and ac examination', 'biceps'],
  'apprehension test': ['instability examination'], relocation: ['instability examination'], sulcus: ['instability examination', 'posterior instability'], latarjet: ['remplissage', 'bone procedures', 'glenoid bone loss', 'front instability'],
  'acl revision': ['revision acl reconstruction'], 'redo acl': ['revision acl reconstruction'], 'failed acl': ['revision acl reconstruction'], 'acl child': ['acl tear in the growing child'], 'acl in children': ['acl tear in the growing child'], 'acl in kids': ['acl tear in the growing child'], 'paediatric acl': ['acl tear in the growing child'], 'pediatric acl': ['acl tear in the growing child'],
  'figure of four': ['knee seen through the scope', 'portals', 'positioning'], 'figure of 4': ['knee seen through the scope', 'portals', 'positioning'],
  'fluid pressure': ['fluid pumps and pressure'], 'pump pressure': ['fluid pumps and pressure'], 'arthroscopy fluid': ['fluid pumps and pressure'],
  'flexion contracture': ['stiff knee', 'fixed flexion'], 'fixed flexion': ['stiff knee', 'flexion contracture'],
  'lag screw technique': ['screws'], 'lag screw': ['screws'], 'weight bearing terms': ['rehab orders'], 'pwb nwb': ['rehab orders'], nwb: ['rehab orders'], pwb: ['rehab orders'], fwb: ['rehab orders'],
  'pji diagnosis': ['pji prove it'], 'diagnose pji': ['pji prove it'], 'infected replacement': ['pji'], 'infected tkr': ['pji'], 'infected thr': ['pji'],
  'aspirin vs enoxaparin': ['clots after tkr and thr'], 'dvt prophylaxis': ['clots after tkr and thr'], 'vte prophylaxis': ['clots after tkr and thr'], 'thromboprophylaxis': ['clots after tkr and thr'],
  'groin pain after': ['painful knee or hip replacement'], 'thigh pain after': ['painful knee or hip replacement'],
  'physio after': ['rehab'], 'physiotherapy after': ['rehab'], 'ke baad physio': ['rehab'], 'ke baad': ['after'], 'operation ke baad': ['after', 'rehab'], 'surgery ke baad': ['after', 'rehab'],
  'distal femur': ['distal femoral'], 'distal femoral': ['distal femur'], 'vascular injury': ['knee dislocation', 'cold limb', 'vessel'], 'popliteal artery': ['knee dislocation', 'cold limb'],
  'ankle sprain grading': ['ankle sprain'], 'sprain grading': ['ligament sprain'], 'plantar fasciitis': ['heel'], 'heel pain': ['heel foot and ankle pain', 'foot and heel exercise'],
  'radiation safety': ['radiation safety in the operating room'],
  'frozen shoulder exercises': ['frozen shoulder', 'shoulder exercise menu'], 'frozen shoulder exercise': ['frozen shoulder', 'shoulder exercise menu'], 'stiff shoulder exercises': ['frozen shoulder', 'shoulder exercise menu'],
  colles: ['distal radius'], 'colles cast': ['distal radius', 'backslabs for the arm']
});

/** Filler words: dropped when other words are present, so "wrist pain" or "kamar dard" are not blocked by them. */
const FILLER = new Set(['app', 'pdf', 'ppt', 'mcq', 'mcqs', 'table', 'cutoff', 'cutoffs', 'interpretation', 'summary', 'overview', 'recap', 'pain', 'dard', 'problem', 'ka', 'ki', 'ke', 'me', 'mein', 'main', 'ko', 'se', 'hai', 'ho', 'how', 'to', 'for', 'of', 'the', 'in', 'a', 'an', 'and', 'on', 'with', 'treatment', 'ilaj', 'read', 'reading', 'interpret', 'first', 'time', 'times', 'timing', 'what', 'is', 'my', 'patient', 'management', 'after', 'before', 'during', 'about', 'when', 'where', 'which', 'does', 'do', 'should', 'can', 'are', 'at', 'by', 'from', 'use', 'using', 'explain', 'tips', 'step', 'steps', 'vs', 'versus', 'or', 'kaise', 'kya', 'kab', 'kahan', 'karna', 'kare', 'hota', 'hoga', 'ke', 'liye', 'karte', 'hain', 'lagate', 'lagana', 'lagao', 'lagaye', 'picture', 'pictures', 'image', 'images', 'diagram', 'figure', 'showing', 'photo', 'online', 'viva', 'please', 'wont', 'settle', 'that', 'show', 'tell', 'need', 'want', 'notes', 'note', 'short', 'answer', 'answers', 'chart', 'tool', 'calculate', 'define', 'open', 'page', 'topic', 'key', 'points', 'revision', 'quick', 'basics', 'easy', 'made', 'latest', 'detail', 'summary', 'important', 'jaldi', 'samjhao', 'batao', 'matlab', 'jaankari', 'padhna', 'dikhao', 'chahiye', 'mujhe', 'baare', 'why', 'ortho', 'meaning', 'cutoff', 'interpretation', 'simple', 'explained']);

/** Edit distance (insert, delete, replace, swap of neighbours) with an early exit once it exceeds `max`. */
function within(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < best) best = v;
    }
    if (best > max) return false;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length] <= max;
}
const typoBudget = (len: number) => (len >= 8 ? 2 : len >= 5 ? 1 : 0);

const hasWord = (str: string, term: string) => (` ${str} `).includes(` ${term} `);
const hasPrefix = (str: string, term: string) => (` ${str}`).includes(` ${term}`);

function scoreTerm(d: Doc, term: string): number {
  if (d.primary === term) return 20;
  if (hasWord(d.primary, term)) return 10;
  if (hasPrefix(d.primary, term)) return 7;
  if (d.primary.includes(term)) return 4;
  if (hasPrefix(d.secondary, term)) return 2;
  return 0;
}

/** The same word is scored against every page several times in one search: remember it. */
const unitCache = new Map<string, Map<Doc, number>>();
function scoreUnit(d: Doc, unit: string, phrase: boolean): number {
  const key = phrase ? `${unit}|p` : unit;
  let m = unitCache.get(key);
  if (!m) { if (unitCache.size > 40) unitCache.clear(); m = new Map(); unitCache.set(key, m); }
  let v = m.get(d);
  if (v === undefined) { v = scoreUnitRaw(d, unit, phrase); m.set(d, v); }
  return v;
}
function scoreUnitRaw(d: Doc, unit: string, phrase: boolean): number {
  let best = phrase ? 0 : scoreTerm(d, unit);
  for (const p0 of SYNONYMS[unit] ?? []) {
    const p = norm(p0);
    const hit = d.primary.includes(p) ? (d.tn.includes(p) ? 12 : 8) : d.secondary.includes(p) ? 3 : 0;
    if (hit > best) best = hit;
  }
  if (!phrase && best >= 2 && d.tn.includes(unit)) best += 3;
  if (best > 0 || phrase) return best;
  // positioning / positions -> position: try the word without its ending.
  const stem = unit.length >= 6 ? unit.replace(/(ing|ion|ment|es|ed|s)$/, '') : '';
  if (stem.length >= 4 && stem !== unit) {
    if (hasPrefix(d.primary, stem)) return 5;
    if (hasPrefix(d.secondary, stem)) return 2;
  }
  const near = typoWords(unit);
  if (near) {
    if ([...near].some((w) => hasWord(d.tn, w))) return 12;
    if (d.pw.some((w) => near.has(w))) return 3;
    if (d.sw.some((w) => near.has(w))) return 1;
  }
  return 0;
}

/** Words of the content that are one or two typos away from what was typed. A real word is never "corrected". Worked out once per word. */
let allWords: Set<string> | undefined;
const nearCache = new Map<string, Set<string> | null>();
/** Text-message spelling keeps the first letter and the consonants: "rckwd" is rockwood, "mnscs" is meniscus. */
const skeleton = (w: string) => w[0] + w.slice(1).replace(/[aeiou]/g, '');
let skeletons: Map<string, Set<string>> | undefined;
function bySkeleton(unit: string): Set<string> | null {
  if (unit.length < 3 || unit.length > 12 || /[aeiou]/.test(unit.slice(1)) || !/^[a-z]+$/.test(unit)) return null;
  if (!skeletons) {
    skeletons = new Map();
    for (const w of allWords!) if (w.length >= 5 && /^[a-z]+$/.test(w)) { const k = skeleton(w); (skeletons.get(k) ?? skeletons.set(k, new Set()).get(k)!).add(w); }
  }
  const r = skeletons.get(unit);
  return r && r.size <= 4 ? r : null;
}
function typoWords(unit: string): Set<string> | null {
  const hit = nearCache.get(unit);
  if (hit !== undefined) return hit;
  const budget = typoBudget(unit.length);
  let out: Set<string> | null = null;
  if (!budget) { allWords ??= new Set(docs!.flatMap((d) => [...d.pw, ...d.sw])); if (!allWords.has(unit)) out = bySkeleton(unit); }
  if (budget) {
    allWords ??= new Set(docs!.flatMap((d) => [...d.pw, ...d.sw]));
    if (!allWords.has(unit)) {
      // spelt as it sounds: scafoid -> scaphoid, cardiak -> cardiac
      const sounds = [unit.replace(/f/g, 'ph'), unit.replace(/ph/g, 'f'), unit.replace(/k/g, 'c'), unit.replace(/c(?![he])/g, 'k'), unit.replace(/(.)\1/g, '$1'), unit.replace(/ie/g, 'ei'), unit.replace(/ei/g, 'ie')].filter((x) => x !== unit && allWords!.has(x));
      let s = new Set<string>(sounds);
      // a typo rarely changes the first letter, and the nearest words are the likely ones
      if (!s.size) for (let b = 1; b <= budget && !s.size; b++) for (const w of allWords) if (w[0] === unit[0] && within(w, unit, b)) s.add(w);
      if (!s.size) { const k = bySkeleton(unit); if (k) s = new Set(k); }
      out = s.size ? s : null;
    }
  }
  if (nearCache.size > 500) nearCache.clear();
  nearCache.set(unit, out);
  return out;
}

type Unit = { text: string; phrase: boolean };

/** Split a query into units: known two/three-word phrases first, then single words; filler words dropped. */
let known: Set<string> | undefined;
/** "sportsmedicine" or "kneearthroscopy": one long word that is really two known words. */
function splitCompound(w: string): string[] {
  docs ??= build();
  known ??= new Set([...docs.filter((d) => d.group !== 'Inside topics' && d.group !== 'References' && d.group !== 'Pictures').flatMap((d) => d.pw), ...Object.keys(SYNONYMS)].filter((x) => x.length >= 3));
  if (w.length < 7 || known.has(w) || SYNONYMS[w]) return [w];
  for (let i = w.length - 3; i >= 3; i--) {
    const a = w.slice(0, i), b = w.slice(i);
    if (known.has(a) && known.has(b)) return [a, b];
  }
  return [w];
}

const GLUE = new Set(['the', 'of', 'a', 'an', 'in', 'on', 'at', 'to', 'and', 'for', 'with']);
let gluelessKeys: Map<string, string> | undefined;
function takePhrases(words: string[], find: (key: string) => string | undefined): Unit[] {
  const units: Unit[] = [];
  for (let i = 0; i < words.length;) {
    let took = 0;
    for (const n of [3, 2]) {
      const key = i + n <= words.length ? find(words.slice(i, i + n).join(' ')) : undefined;
      if (key) { units.push({ text: key, phrase: true }); took = n; break; }
    }
    if (!took) { units.push({ text: words[i], phrase: false }); took = 1; }
    i += took;
  }
  return units;
}

export function queryUnits(q: string): Unit[] {
  const words = norm(q).replace(/\b(exam|viva) answers?\b/g, ' ').split(' ').filter(Boolean).flatMap(splitCompound);
  let units = takePhrases(words, (k) => (SYNONYMS[k] ? k : undefined));
  if (!units.some((u) => u.phrase)) {
    // "pain on the outside of the elbow": the little words may be in the way of a known phrase
    const bare = words.filter((w) => !GLUE.has(w));
    if (bare.length < words.length) {
      gluelessKeys ??= new Map(Object.keys(SYNONYMS).filter((k) => k.includes(' ')).map((k) => [k.split(' ').filter((w) => !GLUE.has(w)).join(' '), k]));
      const u2 = takePhrases(bare, (k) => gluelessKeys!.get(k));
      if (u2.some((u) => u.phrase)) units = u2;
    }
  }
  const kept = units.filter((u) => u.phrase || !FILLER.has(u.text));
  return kept.length ? kept : units;
}

/** Words to highlight in results: what the person typed, 2+ letters. */
export const highlightTerms = (q: string) => { const w = norm(q).split(' ').filter((x) => x.length >= 2); const keep = w.filter((x) => !FILLER.has(x)); return keep.length ? keep : w; };

/** A rare word (ACL, Lysholm) counts for more than a common one (knee), so "ghutne ka acl" opens ACL pages before general knee pages. */
function unitWeights(units: Unit[]): number[] {
  const base = docs!.filter((d) => !d.section && d.group !== 'References' && d.group !== 'Pictures');
  return units.map((u) => {
    let df = 0;
    for (const d of base) if (scoreUnit(d, u.text, u.phrase) > 0) df++;
    return df ? Math.min(1.7, Math.max(0.7, 0.5 + 1.5 * Math.log(base.length / df) / Math.log(base.length))) : 1;
  });
}

function scoreDoc(d: Doc, units: Unit[], w: number[]): number {
  let score = 0;
  let discriminating = !d.section;
  for (const [i, u] of units.entries()) {
    const sc = scoreUnit(d, u.text, u.phrase);
    if (!sc) return 0;
    score += sc * (units.length > 1 ? w[i] : 1);
    if (d.section && (u.phrase || hasPrefix(d.primary, u.text) || ![u.text, ...(SYNONYMS[u.text] ?? []).map(norm)].some((x) => hasPrefix(d.section!.topicNorm, x)))) discriminating = true;
  }
  if (!discriminating) return 0;
  if (d.group === 'Conditions' && !d.stub) score += 6;
  if (d.section) score = Math.max(1, score - 3);
  if (d.group === 'Pictures') score = Math.max(1, score - 8);
  return score;
}

/** The statement in a section that matches the most words. Ties go to the one with a number in it, then to the shorter one. */
function bestLine(d: Doc, units: Unit[]): { line: Line; all: boolean; score: number } | undefined {
  let top: { line: Line; n: number; score: number } | undefined;
  const need = units.filter((u) => u.phrase || !hasPrefix(d.section!.topicNorm, u.text)).length;
  for (const l of d.section!.lines) {
    let n = 0, score = 0;
    for (const u of units) { const sc = scoreUnit(l.doc, u.text, u.phrase); if (sc) { n++; score += Math.min(sc, 10); } }
    if (!n) continue;
    const at = l.doc.primary.indexOf(units.map((u) => u.text).join(' '));
    score += (/\d/.test(l.show) ? 2 : 0) + (at === 0 ? 6 : at > 0 ? 4 : 0) - (l.minor ? 3 : 0) - l.show.length / 200;
    if (!top || n > top.n || (n === top.n && score > top.score)) top = { line: l, n, score };
  }
  return top && { line: top.line, all: top.n >= Math.max(1, need), score: top.score };
}

function toHit(d: Doc, score: number): Hit {
  const { primary: _p, secondary: _s, pw: _pw, sw: _sw, names: _n, section: _sec, tn: _tn, ...rest } = d;
  return { ...rest, score };
}

const STOP = new Set(['with', 'from', 'after', 'before', 'that', 'this', 'what', 'when', 'into', 'over', 'part', 'parts', 'guide', 'topic', 'rules', 'check', 'checks', 'common', 'basic', 'basics', 'fracture']);
const crumbOf = (sub: string) => sub.split(' · ').slice(0, 2).join(' · ');

/**
 * "Related": things a reader reaches for next, found without a hand-made list. Anchors are the best topics and sections;
 * topics in the same part of the curriculum, and tools that share their key words, come next.
 */
function relatedHits(main: Hit[], units: Unit[]): Hit[] {
  const anchors = main.filter((h) => h.group === 'Conditions' || h.group === 'Inside topics').slice(0, 3);
  if (!anchors.length) return [];
  const topicIds = new Set(anchors.map((a) => a.id.split('#')[0]));
  const crumbs = new Set(anchors.map((a) => (a.group === 'Conditions' ? crumbOf(a.sub) : docs!.find((d) => d.group === 'Conditions' && d.id === a.id.split('#')[0]) ? crumbOf(docs!.find((d) => d.group === 'Conditions' && d.id === a.id.split('#')[0])!.sub) : '')).filter(Boolean));
  const areas = new Set(anchors.map((a) => a.area).filter(Boolean));
  const words = new Set([...units.filter((u) => !u.phrase).map((u) => u.text), ...anchors.flatMap((a) => norm(a.group === 'Conditions' ? a.title : a.sub).split(' '))].filter((w) => w.length >= 4 && !STOP.has(w) && !FILLER.has(w) && !WIDE.split(' ').includes(w)));
  const shown = new Set(main.map((h) => `${h.group}:${h.id}`));
  const cand: Hit[] = [];
  for (const d of docs!) {
    if (d.section || shown.has(`${d.group}:${d.id}`)) continue;
    const topic = d.group === 'Conditions' && !d.stub && !topicIds.has(d.id) && (!d.area || areas.has(d.area));
    const tool = d.group === 'Tools' && (!d.area || areas.has(d.area));
    if (!topic && !tool) continue;
    let sc = 0;
    for (const w of words) { if (hasPrefix(d.primary, w)) sc += 3; else if (hasPrefix(d.secondary, w)) sc += 1; }
    if (topic && crumbs.has(crumbOf(d.sub))) sc += 3;
    if (tool ? sc < 3 : sc < 4) continue;
    cand.push(toHit(d, sc));
  }
  cand.sort((a, b) => b.score - a.score);
  const topics = cand.filter((h) => h.group === 'Conditions').slice(0, 4);
  const tools = cand.filter((h) => h.group === 'Tools').slice(0, 3);
  return [...topics, ...tools].map((h) => ({ ...h, group: 'Related' as const, score: 0 }));
}

/* ---- Named items: the one place where each is explained ---- */
const GENERIC = new Set(['test', 'tests', 'sign', 'signs', 'classification', 'classifications', 'score', 'scores', 'angle', 'angles', 'line', 'lines', 'view', 'views', 'technique', 'method', 'manoeuvre', 'maneuver', 'manoeuvres', 'maneuvers', 'how', 'to', 'do', 'perform', 'the', 'of', 'a', 'an', 'in', 'ka', 'ki', 'ke', 'kaise', 'karte', 'karna', 'kare', 'what', 'is', 'explained', 'definition', 'meaning', 'kya', 'hai', 'ko', 'kaisa']);
/** Words that are always written with a capital letter in the content: the names of people ("Bennett", "Kaplan"). */
let lowerSeen: Set<string> | undefined;
const isPersonName = (w: string) => {
  lowerSeen ??= new Set(readableText(TOPICS).join(' ').match(new RegExp(`(?<![A-Za-zÀ-ÿ])[a-zà-ÿ]{3,}(?![A-Za-zÀ-ÿ])(?! (?:${NAMED_KIND})\\b)`, 'g'))?.map(norm));
  return w.length >= 4 && !lowerSeen.has(w);
};
const KIND_WORDS = new Set(NAMED_KIND.split('|'));
/** "Bennett fracture", "Kaplan line", "Kocher approach" and "Bennett" are the same item; "femoral fracture" is not. */
const core = (x: string) => {
  const w = norm(x).split(' ').filter((t) => t && !GENERIC.has(t));
  return (w.length >= 2 && KIND_WORDS.has(w[w.length - 1]) && w.slice(0, -1).some(isPersonName) ? w.slice(0, -1) : w).join(' ');
};
/** Sound-alike form, so "lakman", "lachmann" and "lachman" meet. */
const phon = (x: string) => x.replace(/oe/g, 'o').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/ch(?=m)/g, 'k').replace(/[cqk]+/g, 'k').replace(/w/g, 'v').replace(/z/g, 's').replace(/h/g, '').replace(/(.)\1+/g, '$1');
interface Def { /** Looks like the name of a test, sign, angle, score or person, not an everyday phrase. */ named: boolean; core: string; ph: string; weight: number; id: string; topic: string; title: string; lead: string; show: string; find?: string; to: string; area?: string; sub: string }
let defs: Def[] | undefined;
function buildDefs(): Def[] {
  docs ??= build();
  const out: Def[] = [];
  const examish = (d: Doc) => /exam|test|assess|classif|score|angle|measure|view|line|sign|criteria|grade|stage/i.test(`${d.title} ${d.sub}`);
  const add = (c: string, weight: number, d: Doc, lead: string, show: string, find?: string) => { if (c.length >= 3) out.push({ named: c.split(' ').some(isPersonName) || KIND_WORDS.has(norm(lead).split(' ').pop() ?? '') || examish(d), core: c, ph: phon(c), weight, id: d.id, topic: d.id.split('#')[0], title: d.title, lead, show, find, to: d.to, area: d.area, sub: d.sub }); };
  for (const d of docs) {
    if (d.group === 'Conditions' && !d.stub) {
      for (const seg of d.title.split(/[,;:/()]| and /i)) if (seg.trim() !== d.title && core(seg).length >= 4) out.push({ named: core(seg).split(' ').some(isPersonName), core: core(seg), ph: phon(core(seg)), weight: 5, id: d.id, topic: d.id, title: 'the topic', lead: seg.trim(), show: d.title, to: d.to, area: d.area, sub: d.title });
      continue;
    }
    if (!d.section) continue;
    add(core(d.title), 35, d, d.title, d.title);
    for (const seg of d.title.split(/[,;:/()]| and /i)) if (seg.trim() !== d.title) add(core(seg), 30, d, seg.trim(), d.title);
    for (const l of d.section.lines) {
      if (!l.lead || l.lead.length > 45) continue;
      const w = l.minor ? 20 : 40, lead = l.lead.replace(/^\W+|\W+$/g, '');
      add(core(l.lead), w, d, lead, l.show, l.find);
      // "FABER (Patrick)", "Thompson / Simmonds": each name opens the same place.
      const paren = lead.match(/^(.*?)\s*\((.+)\)$/);
      if (paren) { add(core(paren[1]), w, d, lead, l.show, l.find); add(core(paren[2]), w - 5, d, lead, l.show, l.find); }
      else for (const part of lead.split(/ \/ | or /i)) if (part !== lead) add(core(part), w - 5, d, lead, l.show, l.find);
    }
  }
  return out;
}
/** How much the search can point to. Used by tests and the audit. */
export function indexStats() {
  defs ??= buildDefs();
  const names = new Set(defs.map((d) => d.core));
  return { places: docs!.filter((d) => d.section).length, entries: defs.length, names: names.size, glossary: TERMS.length };
}
export const hasTarget = (name: string) => { const r = searchWithMeta(name), c = core(name); return !!r.hits[0]?.go || r.hits.some((h) => h.group === 'Tools' && core(h.title).includes(c)) || !!r.meaning; };

/** Other names for the same test or sign. Only pairs that are the same thing. */
const NAME_ALIAS: Record<string, string> = { slr: 'straight leg raise', lasegue: 'straight leg raise', 'lasegues': 'straight leg raise', simmonds: 'thompson', 'calf squeeze': 'thompson', patrick: 'faber', 'lachmans': 'lachman', 'drawer test': 'anterior drawer', 'pivot': 'pivot shift', 'trendelenberg': 'trendelenburg', 'macmurray': 'mcmurray', 'mc murray': 'mcmurray' };
const DROPPABLE = new Set(['ghutna', 'ghutne', 'ghutnon', 'kandha', 'kandhe', 'kulha', 'kuhla', 'kulhe', 'kohni', 'kuhni', 'kalai', 'takhna', 'takhne', 'pair', 'paon', 'hath', 'haath', 'kamar', 'gardan', 'peeth', 'my', 'patient', 'dard', 'pain']);
const matchCore = (q: string, qp: string, d: Def): number => (d.core === q ? 100 : d.ph === qp && q.length >= 4 ? 92 : q.length >= 7 && d.core.length >= 6 && within(q, d.core, 1) ? 85 : d.core.startsWith(`${q} `) && q.length >= 5 ? 75 : 0);

/** The single page and part where a named item is explained, or nothing when the word is not a name (position, cement) or is explained in many places. */
function findGo(q: string): Hit | undefined {
  defs ??= buildDefs();
  const words = core(q).split(' ').filter(Boolean);
  if (!words.length || words.length > 5) return undefined;
  // The whole query first, then without Hinglish body words and fillers, so "ghutne ka lachman" still finds "lachman".
  const tries = [words.join(' '), words.filter((w) => !DROPPABLE.has(w)).join(' ')].filter((x, i, a) => x && a.indexOf(x) === i);
  for (const t of tries) {
    const qc = NAME_ALIAS[t] ?? t;
    if (qc.length < 4) continue;
    const qp = phon(qc);
    const all = defs.map((d) => [d, matchCore(qc, qp, d)] as const).filter(([, v]) => v > 0);
    // A common word ("position", "cement") is explained in many topics: it is not a name.
    if (new Set(all.map(([d]) => d.topic)).size > 6) continue;
    // A name goes straight to its place. A longer phrase that only one topic uses as a row or step name does too.
    const one = new Set(all.map(([d]) => d.topic)).size === 1 && qc.split(' ').length >= 3;
    const m = all.filter(([d]) => d.named || one);
    if (!m.length) continue;
    let best: Def | undefined, top = 0;
    for (const [d, v] of m) {
      const sc = v + d.weight + Math.min(d.show.length, 300) / 30 + (d.show.length < 25 ? -15 : 0)
        + (/\b(How|Position|Start|Method|Technique|Steps?):/.test(d.show) ? 10 : 0) + (/exam|test/i.test(d.sub) ? 8 : 0) + (/anatomy/i.test(d.sub) ? -8 : 0) + (/^cross-check/i.test(d.title) ? -25 : 0);
      if (sc > top) { top = sc; best = d; }
    }
    if (!best) continue;
    return { area: best.area, group: 'Inside topics', kind: 'Part', id: best.id, title: best.lead, sub: best.title === 'the topic' ? `In the topic ${best.sub}` : `Explained in ${best.sub} · ${best.title}`, to: best.to, line: best.show.length > 14 ? best.show : undefined, find: best.find ?? best.lead, score: 1000, go: true };
  }
  return undefined;
}

/** A short form or mnemonic typed on its own ("four Cs", "ABCDE", "STIR"): its plain-words meaning. */
function meaningOf(q: string): { key: string; text: string } | undefined {
  const n = norm(q);
  const t = TERMS.find((x) => norm(x.key) === n);
  return t && { key: t.key, text: t.meaning };
}

/** What the person may be about to type: names of topics, tools, tests and everyday words, matched from the start of each word. */
let suggestPool: { text: string; n: string; rank: number }[] | undefined;
export function suggest(q: string, limit = 5): string[] {
  const nq = norm(q);
  if (nq.length < 2) return [];
  docs ??= build();
  if (!suggestPool) {
    const seen = new Set<string>(), pool: { text: string; n: string; rank: number }[] = [];
    const add = (text: string, rank: number) => { const t = text.replace(/\s+/g, ' ').trim(), n = norm(t); if (t.length < 3 || t.length > 60 || seen.has(n)) return; seen.add(n); pool.push({ text: t, n, rank }); };
    for (const d of docs) {
      if (d.group === 'Tools') { add(d.title.split(':')[0], 1); for (const a of d.names.slice(1, 4)) add(a, 3); }
      else if (d.group === 'Conditions' && !d.stub) { add(d.title.split(':')[0], 0); for (const a of d.names.slice(1)) add(a, 2); }
    }
    defs ??= buildDefs();
    for (const d of defs) if (d.named && d.lead.length <= 30 && d.weight >= 30) add(d.lead, 2);
    for (const t of TERMS) if (!t.ambiguous) add(t.key, 2);
    suggestPool = pool;
  }
  const words = nq.split(' ');
  const out: { text: string; score: number }[] = [];
  for (const c of suggestPool) {
    if (c.n === nq) continue;
    const cw = c.n.split(' ');
    // every typed word starts some word of the suggestion, in order
    let at = 0, ok = true;
    for (const w of words) { const j = cw.findIndex((x, i) => i >= at && x.startsWith(w)); if (j < 0) { ok = false; break; } at = j + 1; }
    if (!ok) continue;
    out.push({ text: c.text, score: (c.n.startsWith(nq) ? 0 : 10) + c.rank + c.n.length / 40 });
  }
  return out.sort((a, b) => a.score - b.score).slice(0, limit).map((x) => x.text);
}

/** Results for a query. `partial` is true when nothing matched every word, so these match only some of them. */
function searchCore(q: string, limit = 40): { hits: Hit[]; partial: boolean; meaning?: { key: string; text: string } } {
  const units = queryUnits(q);
  if (!units.length) return { hits: [], partial: false };
  docs ??= build();
  const whole = norm(q);
  let hits: Hit[] = [];
  const w = units.length > 1 ? unitWeights(units) : [1];
  const sing = (x: string) => x.split(' ').map((w) => (w.length > 3 ? w.replace(/(es|s)$/, '') : w)).join(' ');
  const swhole = sing(whole);
  const nameIs = (d: Doc, i?: number) => (i === 0 ? sing(d.names[0]) === swhole : d.names.some((n) => sing(n) === swhole));
  const topicNamed = docs.some((d) => d.group === 'Conditions' && !d.stub && (d.names[0] === whole || (d.names.length > 1 && d.title.includes(':') && sing(d.names[1]) === swhole)));
  for (const d of docs) {
    let score = scoreDoc(d, units, w);
    if (score <= 0) continue;
    // A tool whose name starts with what was typed ("weber", "lysholm") is what was asked for, ahead of topics that merely mention it.
    if (!d.section && d.group === 'Tools' && !topicNamed && (d.tn === whole || d.tn.startsWith(`${whole} `) || d.names.some((n) => n === whole || n.startsWith(`${whole} `)))) score += 30;
    // A full name typed in full: that tool or topic is what was asked for. A tool beats a topic that only lists the name.
    if (!d.section && nameIs(d)) score += (d.group === 'Tools' ? 30 : 20) / (nameIs(d, 0) ? 1 : 2.5);
    // Of pages that list a short form among their names, the one that carries it in its title is the page for it.
    if (!d.section && d.group !== 'References' && whole.length >= 2 && whole.length <= 6 && !whole.includes(' ') && hasWord(d.tn, whole)) score += 4;
    // Words typed in the order the page has them ("through the tibial tunnel") are a stronger sign than the same words scattered.
    if (d.group !== 'References' && d.group !== 'Pictures' && whole.split(' ').length >= 3 && whole.length >= 14 && (d.secondary.includes(whole) || d.primary.includes(whole))) score += d.primary.includes(whole) ? 14 : 5;
    // A book citation or a "Cross-check" part only answers a question about the book; it never outranks the page itself.
    if (d.group === 'References') score *= 0.35;
    else if (d.section && /^cross-check/i.test(d.title)) score *= 0.6;
    const hit = toHit(d, score);
    if (d.section) {
      const b = bestLine(d, units);
      if (b) { hit.line = b.line.show; hit.find = b.line.find; hit.score += b.score / 4 + (b.all ? 5 + (units.filter((u) => u.phrase || !WIDE.split(' ').includes(u.text)).length > 1 ? 8 : 0) : 0); }
    } else hit.named = units.every((u) => scoreUnit(d, u.text, u.phrase) >= 4);
    hits.push(hit);
  }
  let partial = false;
  // One weak word ("exercises", "duration") should not hide a topic that matches all the other words.
  if (units.length > 1 && hits.filter((h) => h.group === 'Conditions').length < 8) {
    const near: Hit[] = [];
    for (const d of docs) {
      if (d.section || d.group !== 'Conditions' || d.stub) continue;
      let n = 0, score = 0;
      let missW = 1;
      for (const [i, u] of units.entries()) { const sc = scoreUnit(d, u.text, u.phrase); if (sc) { n++; score += sc * w[i]; } else missW = w[i]; }
      if (n === units.length - 1 && score >= 12 && !hits.some((h) => h.id === d.id)) near.push(toHit(d, score * (missW < 1 ? 2 : 1)));
    }
    // A page that lacks one weak word can come close to the pages that have every word, but never above them.
    const topScore = Math.max(0, ...hits.filter((h) => h.group === 'Conditions').map((h) => h.score));
    const ceiling = 0.9 * topScore;
    for (const h of near) if (ceiling > 0) h.score = Math.min(h.score, ceiling);
    near.sort((x, y) => y.score - x.score);
    hits.push(...near.slice(0, 3));
  }
  if (!hits.length && units.length > 1) {
    // Nothing matches every word: show what matches most of them.
    const ranked: { d: Doc; n: number; score: number }[] = [];
    for (const d of docs) {
      if (d.group === 'References' || d.group === 'Pictures') continue;
      let n = 0, score = 0;
      for (const u of units) { const sc = scoreUnit(d, u.text, u.phrase); if (sc) { n++; score += sc; } }
      if (n >= Math.max(1, Math.ceil(units.length / 3)) && n < units.length) ranked.push({ d, n, score: d.section ? score - 3 : score });
    }
    ranked.sort((a, b) => b.n - a.n || b.score - a.score);
    hits = ranked.map((r) => {
      const hit = toHit(r.d, r.score);
      if (r.d.section) { const b = bestLine(r.d, units); if (b) { hit.line = b.line.show; hit.find = b.line.find; } }
      return hit;
    });
    partial = hits.length > 0;
  }
  if (!partial) hits.sort((a, b) => b.score - a.score);
  // Keep "inside topics" and book references to a handful so they do not bury whole topics.
  let inside = 0, books = 0, pics = 0;
  const seen = new Set<string>();
  const fresh = (h: Hit) => { const k = h.line ?? h.id; if (seen.has(k)) return false; seen.add(k); return true; };
  const main = hits.filter((h) => h.group !== 'Inside topics' || (fresh(h) && ++inside <= 6)).filter((h) => h.group !== 'References' || ++books <= 8).filter((h) => h.group !== 'Pictures' || ++pics <= 6).filter((h, i) => i < limit || h.group === 'Browse'); 
  const qcore = core(q), qph = phon(qcore);
  // A tool called by a sound-alike or shorter name ("bohler" for "Boehler angle") comes first, like an exact name.
  const sameName = (d: Doc) => qcore.split(' ').length <= 2 && d.group === 'Tools' && !d.section && d.names.some((n) => { const c = core(n); return c === qcore || (qcore.length >= 4 && phon(c) === qph); });
  const exactTool = docs.some((d) => d.group === 'Tools' && !d.section && d.names.some((n) => n === whole || n.startsWith(`${whole} `)));
  const namedTools = exactTool ? [] : docs.filter(sameName);
  const toolNamed = namedTools.length > 0 || exactTool;
  if (toolNamed && !partial) for (const d of namedTools) { const h = main.find((x) => x.id === d.id && x.group === 'Tools'); if (h) h.score += 60; else main.unshift(toHit(d, 120)); }
  if (toolNamed && !partial) main.sort((a, b) => b.score - a.score);
  const out = partial ? main : [...main, ...relatedHits(main, units)];
  const go = topicNamed || toolNamed ? undefined : findGo(q);
  if (go) {
    const rest = out.filter((h) => h.id !== go.id && !(h.group === 'Pictures' && h.to === go.to && go.find && h.find === go.find));
    return { hits: [go, ...rest], partial: false, meaning: meaningOf(q) };
  }
  return { hits: out, partial, meaning: meaningOf(q) };
}

/** "best way to learn X", "X viva questions", "X for neet pg": the asking words are not part of the name. Kept only when something is left. */
const OPEN_RE = /^(?:(?:please |pls )?(?:tell me about|tell me|explain to me|explain|best way to learn|how do i approach|how to approach|i want to (?:read|learn|study)|want to (?:read|learn|study)|quick revision of|quick revision|revise|show me|give me|what is the|what are the|what is|what are|mujhe|about|latest|quick|detail of|basics of)\s+)+/i;
const CLOSE_RE = /\s+(?:(?:for|in) (?:neet ?pg|ms ortho(?:paedics)?(?: exam)?|dnb|exam|mcq|viva|short)|viva questions?|mcqs?|ppt|pdf|notes|in short|recap|quick revision|summary|overview|key points|chahiye|padhna hai|dikhao|samjhao(?: jaldi)?|ke baare (?:mein|me)|ki jaankari|ka summary|ke important points|ke points|ka overview)$/i;
function stripAsking(q: string): string {
  let n = q.trim();
  const t = n.replace(OPEN_RE, '').replace(CLOSE_RE, '').trim();
  return t.split(/\s+/).filter((w) => w.length > 1).length >= 1 && t !== n ? t : q;
}

/** Duty questions ("what to do in casualty for open fracture"): drop the filler, then show the pages that answer it first. */
export function searchWithMeta(q: string, limit = 40): { hits: Hit[]; partial: boolean; meaning?: { key: string; text: string } } {
  const r = searchCore(stripDuty(stripAsking(q)), limit);
  const ids = dutyIntents(q);
  if (!ids.length) return r;
  docs ??= build();
  const first = ids.map((id, i) => { const d = docs!.find((x) => x.id === id && !x.section); return d ? toHit(d, 500 - i) : null; }).filter((h): h is Hit => !!h);
  if (!first.length) return r;
  const taken = new Set(first.map((h) => h.id));
  return { ...r, hits: [...first, ...r.hits.filter((h) => !(taken.has(h.id) && !h.line))] };
}

export const search = (q: string, limit = 40): Hit[] => searchWithMeta(q, limit).hits;

/** "Did you mean": corrects words that match nothing, using topic names, aliases and everyday words. */
export function didYouMean(q: string): string | null {
  docs ??= build();
  vocab ??= [...new Set([...docs.filter((d) => d.group !== 'Inside topics' && d.group !== 'References' && d.group !== 'Pictures').flatMap((d) => d.pw), ...Object.keys(SYNONYMS).filter((k) => !k.includes(' '))])].filter((w) => w.length >= 4);
  const words = norm(q).split(' ').filter(Boolean);
  let changed = false;
  const fixed = words.map((w) => {
    if (w.length < 4 || FILLER.has(w) || vocab!.includes(w) || SYNONYMS[w]) return w;
    const max = w.length >= 6 ? 2 : 1;
    let best: string | null = null;
    let bestGap = 99;
    for (const v of vocab!) {
      if (within(w, v, max) && Math.abs(v.length - w.length) < bestGap) { best = v; bestGap = Math.abs(v.length - w.length); }
    }
    if (best && best !== w) { changed = true; return best; }
    return w;
  });
  return changed ? fixed.join(' ') : null;
}
