/**
 * Decision Centre: five questions a surgeon asks, each an index of the decisions already written in the app.
 * A row opens the page at its "Which one, and when" (or treatment) section. Nothing here is new clinical content:
 * `decides` is a one-line pointer to what the linked section settles. `s` is the section anchor on that page.
 */
export interface Decision { k: 'page' | 'cls' | 'calc'; id: string; /** Section anchor to open on the page. */ s?: string; /** What this settles, in a few words. */ decides: string }
export interface Question { id: string; title: string; sub: string; icon: string; rows: Decision[] }

const p = (id: string, decides: string, s?: string): Decision => ({ k: 'page', id, decides, s });
const l = (id: string, decides: string): Decision => ({ k: 'cls', id, decides });
const k = (id: string, decides: string): Decision => ({ k: 'calc', id, decides });

export const QUESTIONS: Question[] = [
  { id: 'implant', title: 'Which implant, and why?', sub: 'Fracture fixation, replacement design, fixation and bearing', icon: 'Bolt', rows: [
    p('trauma-implant-by-fracture-guide', 'Implant for each fracture site'),
    p('trauma-fixation-stability-guide', 'How stable the fixation must be, and what gives it', 'choose'),
    p('trauma-hip-fracture-guide', 'Hip fracture: which operation', 'choose'),
    p('trauma-pfn-compared-guide', 'Which proximal femoral nail', 'choose'),
    p('trauma-femoral-shaft-guide', 'Femoral shaft: nail, plate or fixator', 'choose'),
    p('trauma-tibial-shaft-guide', 'Tibial shaft: cast, nail, plate or fixator', 'choose'),
    p('trauma-dr-treatment-guide', 'Distal radius: cast, wires, plate or fixator', 'choose'),
    p('adv-neck-femur-guide', 'Neck of femur: fix, half hip or total hip', 'which'),
    p('tkr-implant-designs-guide', 'Knee design: CR, PS, ultracongruent or constrained'),
    p('thr-fixation-guide', 'Hip: cemented or cementless'),
    p('thr-bearings-guide', 'Hip: which bearing'),
    p('revision-bone-loss-fillers-guide', 'Revision: cement, graft, augment, cone or sleeve')
  ] },
  { id: 'operate', title: 'Operate or conservative?', sub: 'When a fracture or joint needs surgery and when it does not', icon: 'Scale', rows: [
    p('trauma-clavicle-guide', 'Clavicle: sling, plate or nothing', 'surgery'),
    p('trauma-prox-humerus-guide', 'Proximal humerus: who needs surgery', 'decide'),
    p('trauma-humeral-shaft-guide', 'Humeral shaft: brace or operate', 'which'),
    p('trauma-dr-treatment-guide', 'Distal radius: cast or surgery', 'choose'),
    p('trauma-scaphoid-guide', 'Scaphoid: cast or screw', 'treatment'),
    p('trauma-acetabulum-guide', 'Acetabulum: which fractures need surgery', 'choose'),
    p('trauma-tibial-plateau-guide', 'Tibial plateau: cast or fix', 'choose'),
    p('trauma-tibial-shaft-guide', 'Tibial shaft: cast or fix', 'choose'),
    p('trauma-ankle-fracture-guide', 'Ankle: cast or fix', 'choose'),
    p('trauma-calcaneus-guide', 'Calcaneus: cast or fix', 'choose'),
    p('trauma-paeds-supracondylar-guide', 'Child elbow: cast or pinning', 'choose'),
    p('trauma-spine-thoracolumbar-guide', 'Thoracolumbar: brace or surgery', 'tlics'),
    p('tkr-indications-guide', 'Knee: is it time for a replacement', 'when'),
    p('thr-indications-guide', 'Hip: when to operate and when to wait'),
    p('tkr-alternatives-guide', 'Knee: alternatives to replacement', 'choose')
  ] },
  { id: 'approach', title: 'Which approach?', sub: 'The exposure for each region', icon: 'Route', rows: [
    p('trauma-approach-shoulder-humerus-guide', 'Clavicle, shoulder and humerus', 'choose'),
    p('trauma-approach-elbow-forearm-guide', 'Elbow and forearm', 'choose'),
    p('trauma-approach-wrist-scaphoid-guide', 'Wrist and scaphoid', 'choose'),
    p('trauma-approach-pelvis-acetabulum-guide', 'Pelvis and acetabulum', 'choose'),
    p('trauma-approach-hip-femur-guide', 'Hip and femur', 'choose'),
    p('trauma-approach-knee-guide', 'Knee', 'choose'),
    p('trauma-approach-tibia-guide', 'Tibia and fibula', 'choose'),
    p('trauma-approach-ankle-guide', 'Ankle and hindfoot', 'choose'),
    p('trauma-approach-cervical-guide', 'Cervical spine', 'choose'),
    p('trauma-approach-thoracic-guide', 'Thoracic spine and ribs', 'choose'),
    p('trauma-approach-lumbar-guide', 'Lumbar spine', 'choose'),
    p('thr-approaches-guide', 'Hip replacement approaches'),
    p('tka-approaches', 'Knee replacement approaches', 'look-first')
  ] },
  { id: 'classification', title: 'Which classification changes management?', sub: 'The ones that decide what you do next', icon: 'ListTree', rows: [
    l('gustilo-anderson', 'Open fracture: antibiotic and cover'),
    l('garden', 'Femoral neck: fix or replace'),
    l('neer', 'Proximal humerus: sling, fix or replace'),
    l('schatzker', 'Tibial plateau: approach and fixation'),
    l('weber', 'Ankle: stable or unstable'),
    l('lauge-hansen', 'Ankle: injury mechanism, guides reduction'),
    l('judet-letournel', 'Acetabulum: pattern decides the approach'),
    l('sanders', 'Calcaneus: cast or fix'),
    l('hawkins', 'Talus: risk of avascular necrosis'),
    l('gartland', 'Child elbow: cast or pinning'),
    l('salter-harris', 'Growth plate: reduction and growth risk'),
    k('tlics', 'Thoracolumbar: brace or surgery'),
    l('vancouver', 'Periprosthetic femur fracture: fix or revise'),
    l('paprosky-acetabular', 'Revision cup: which implant'),
    l('paprosky-femoral', 'Revision stem: which implant'),
    l('crowe', 'Dysplastic hip: cup position and shortening'),
    l('kellgren-lawrence', 'Knee OA grade on X-ray'),
    l('ficat-arlet', 'AVN stage: preserve or replace the head')
  ] },
  { id: 'complication', title: 'A complication has happened', sub: 'What to do next, by problem', icon: 'TriangleAlert', rows: [
    p('trauma-compartment-guide', 'Compartment syndrome: recognise and split'),
    p('trauma-vte-fat-embolism-guide', 'Clot or fat embolism after fracture', 'choose'),
    p('trauma-nonunion-guide', 'Nonunion: which treatment', 'treat'),
    p('trauma-malunion-guide', 'Malunion: assess and correct', 'choose'),
    p('trauma-fracture-infection-guide', 'Infection after fracture: treatment', 'treat'),
    p('trauma-crps-guide', 'CRPS: spot it and act', 'treat'),
    p('tkr-troubleshooting-guide', 'Knee replacement: a problem on the table'),
    p('thr-troubleshooting-guide', 'Hip replacement: a problem on the table'),
    p('tkr-complications-guide', 'Knee replacement complications'),
    p('thr-complications-guide', 'Hip replacement complications, day by day', 'calendar'),
    p('instability-dislocation-guide', 'Dislocated or unstable replacement'),
    p('pji-treatment-guide', 'Infected replacement: keep, change or two steps', 'choose'),
    p('arthroplasty-periprosthetic-fractures-guide', 'Fracture around a replacement: classify and choose'),
    p('painful-arthroplasty-guide', 'Painful replacement: find the cause'),
    p('stiffness-extensor-guide', 'Stiff knee or extensor problem')
  ] }
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
