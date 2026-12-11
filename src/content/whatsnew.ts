/**
 * What's new feed, newest FIRST. Shown on Home and at /whats-new.
 *
 * Auto-update: a scheduled check on the 1st and 16th of each month looks for new or
 * changed guidelines (AAOS, BOA/BOAST, NICE, ESSKA, AO, Indian societies) on the topics
 * in the app and opens a pull request adding entries here. Every entry must link to the
 * publisher's page. Nothing is added without a real source.
 */
export interface NewsItem {
  id: string;
  date: string;
  kind: 'Guideline' | 'Trial' | 'Consensus' | 'New topic' | 'App';
  title: string;
  text: string;
  url?: string;
  topic?: string;
}

export const WHATS_NEW: NewsItem[] = [
  { id: 'n-2026-12-11-nails', date: '2026-12-11', kind: 'New topic', title: 'Intramedullary nails: types and how they work', text: 'Tibial, femoral, proximal femoral and humeral nails; static vs dynamic locking; reaming tips; which-nail pathway with Tanna figures. Single textbook source, flagged in the Review checklist.', topic: 'intramedullary-nails' },
  { id: 'n-2026-12-11-cuff', date: '2026-12-11', kind: 'New topic', title: 'Rotator cuff tear and frozen shoulder', text: 'Shoulder-pain pathway, cuff tear decision pathway (AAOS 2025 guideline), frozen shoulder diagnosis and treatment ladder (UK FROST trial), with Apley figures.', topic: 'rotator-cuff-tear' },
  { id: 'n-2026-12-11-shoulder', date: '2026-12-11', kind: 'New topic', title: 'Proximal humerus fracture and shoulder dislocation', text: 'Proximal humerus: Neer figure, who needs surgery (ProFHER trial), avascular necrosis risk, deltopectoral approach pearls. Shoulder dislocation: anterior, posterior and inferior; step-by-step reduction methods (Hippocratic, Milch, Stimson, Kocher) with McRae figures, posterior light-bulb X-rays, meta-analysis of success rates. Two new step-by-step pathways.', topic: 'shoulder-dislocation' },
  { id: 'n-2026-12-11-hip3', date: '2026-12-11', kind: 'New topic', title: 'Hip fracture is now three topics: NOF, IT, ST', text: 'Neck of femur (Garden, Pauwels), intertrochanteric (Kyle, AO lateral wall, sliding hip screw vs nail, tip–apex distance) and subtrochanteric (Seinsheimer, Russell-Taylor, long nail), all from the AAOS 2021 and NICE CG124 guidelines. New step-by-step pathways: painful hip diagnosis, which operation, which implant. 8 textbook figures. Quick card now names the guideline it rests on.', topic: 'neck-of-femur-fracture' },
  { id: 'n-2026-12-11-finder', date: '2026-12-11', kind: 'App', title: 'New: Which splint, cast or brace?', text: 'Pick adult or child, the region and the injury (21 so far, from clavicle to ankle). You get the support to use, position, duration, what to watch for and a step-by-step application with McRae figures. Find it under Tools, in the menu and in the Casts & Splints guide.' },
  { id: 'n-2026-12-11-quick1', date: '2026-12-11', kind: 'App', title: 'Quick summaries for all 31 topics', text: 'Quick mode now opens with a short card (look for, do, red flags, key numbers), then only the warnings and the classification and decision tables. Detailed shows the full topic.' },
  { id: 'n-2026-12-11-fixes', date: '2026-12-11', kind: 'App', title: 'Quick and Detailed now differ; tables fit phones', text: 'Quick shows the essentials (key points, red flags, steps, graded recommendations); Detailed shows everything. Tables turn into stacked cards on phones so no column is cut off.' },
  { id: 'n-2026-12-10-tools2', date: '2026-12-10', kind: 'App', title: 'Four new scores and rules', text: 'Ottawa knee rule, Wells score for DVT, Beighton score and the Nottingham Hip Fracture Score, each from its original paper. Copyright footer added.' },
  { id: 'n-2026-12-10-welcome', date: '2026-12-10', kind: 'App', title: 'New welcome screens', text: 'A three-step welcome (what the app is, what you get, save topics) replaces the old intro. New app icon and shield mark. The menu is now a few broad sections that open into topic groups.' },
  { id: 'n-2026-12-10-registry', date: '2026-12-10', kind: 'App', title: 'Sources Registry and Indian ICMR workflow', text: 'The Guidelines Library now starts with a Sources Registry: the nine organisations the app draws on, with official links and how many documents are used. 29 documents are listed. New: the ICMR Standard Treatment Workflow for supracondylar fracture in children (India) is added to that topic.', topic: 'supracondylar-humerus-child' },
  { id: 'n-2026-12-10-ward', date: '2026-12-10', kind: 'New topic', title: 'Ward & Perioperative Care', text: 'Six practical guides: ward round (RCP/RCN 2021), VTE prophylaxis (NICE NG89), pressure ulcers (NICE CG179, NPIAP staging), pin site care (RCN 2022), negative pressure wound therapy (NICE MTG43, with textbook figures) and post-operative fever after arthroplasty.', topic: 'ward-round' },
  { id: 'n-2026-12-10-paeds', date: '2026-12-10', kind: 'New topic', title: 'Paediatric trauma set', text: 'Four topics: supracondylar humerus fracture (BOAST 2020, AAOS, Gartland, Baumann figure), physeal injuries (Salter–Harris figure), paediatric forearm and wrist fractures (NICE NG38 torus advice) and non-accidental injury (NICE CG89).', topic: 'supracondylar-humerus-child' },
  { id: 'n-2026-12-10-shafts', date: '2026-12-10', kind: 'New topic', title: 'Shaft fractures set', text: 'Six topics: femoral shaft (Winquist, NICE NG38 children’s options), tibial shaft (Tscherne, Gustilo), humeral shaft (radial nerve), forearm shafts with Monteggia and Galeazzi, clavicle (Neer) and scaphoid (NICE NG38 MRI first-line). Figures from Apley 10e.', topic: 'femoral-shaft-fracture' },
  { id: 'n-2026-12-10-polytrauma', date: '2026-12-10', kind: 'New topic', title: 'Polytrauma set', text: 'Four pathways: major trauma primary survey and damage control (NICE NG39), pelvic ring injury (BOAST 2018), acute compartment syndrome (BOAST, updated July 2025) and thoracolumbar fracture with spinal injury first care (NICE NG41).', topic: 'primary-survey' },
  { id: 'n-2026-12-10-spine-tools', date: '2026-12-10', kind: 'App', title: 'Spine scores and a review checklist', text: 'New calculators: TLICS, ASIA impairment scale (ISNCSCI 2019), SINS and the Canadian C-spine rule. Plus a Review checklist in the menu listing the sources and the points to check for every topic and tool.' },
  { id: 'n-2026-12-10-cold1', date: '2026-12-10', kind: 'New topic', title: 'Knee OA, sciatica and carpal tunnel', text: 'Three cold pathways: knee osteoarthritis (NICE NG226, Kellgren–Lawrence), lumbar disc herniation and sciatica (NICE NG59, cauda equina) and carpal tunnel syndrome (AAOS 2024). New CTS-6 calculator in Clinical Tools.', topic: 'knee-osteoarthritis' },
  { id: 'n-2026-12-10-trauma3', date: '2026-12-10', kind: 'New topic', title: 'Hip, ankle and open fractures', text: 'Three full pathways: hip fracture (NICE CG124, HEALTH trial, Garden and Kyle figures), ankle fracture (BOAST 2016, AIM trial, Weber figure) and open fractures (BOAST 2017 timings, Gustilo, antibiotic table).', topic: 'neck-of-femur-fracture' },
  { id: 'n-2026-12-10-essentials', date: '2026-12-10', kind: 'New topic', title: 'Practical Essentials', text: 'Three step-by-step guides with figures from McRae and Apley: backslabs, casts and slings; traction and the Thomas splint; wound dressings and the dressing round (NICE NG125).', topic: 'casts-and-slabs' },
  { id: 'n-2026-12-10-calc', date: '2026-12-10', kind: 'App', title: '8 working calculators', text: 'MESS, Gustilo–Anderson, Ottawa ankle rules, compartment ΔP, LRINEC, Kocher criteria, tip–apex distance and Mirels score. Each one cites its source paper.' },
  { id: 'n-2026-12-10-acl', date: '2026-12-10', kind: 'New topic', title: 'ACL Injury', text: 'Full clinical pathway built on AAOS 2022, the Panther consensus, KANON and STABILITY.', topic: 'acl-injury' },
  { id: 'n-2026-12-10-drf', date: '2026-12-10', kind: 'New topic', title: 'Distal Radius Fracture', text: 'Full clinical pathway built on AAOS/ASSH 2020, BOAST 2017, DRAFFT and CROSSFIRE.', topic: 'distal-radius-fracture' },
  { id: 'n-2026-12-10-v2', date: '2026-12-10', kind: 'App', title: 'OrthoCore Vault 2.0', text: 'Guideline-based content: Trauma and Cold libraries, Guidelines Library, Evidence Updates and interactive pathways. Guideline changes now appear here on the 1st and 16th of each month.' }
];
