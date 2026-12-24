import { RG10_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

const F = (n: string) => RG10_FIG(30, 'Ricci WM, Ollivere BJ', n);
const T = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 30 (Ricci WM, Ollivere BJ), ${what}.`;

export const traumaNonunion = pack({
  id: 'trauma-nonunion-guide', title: 'Nonunion: Types, Work-up, Which Treatment', place: 'traumaNonunion', updated: '2026-12-24',
  summary: 'Delayed union and nonunion: definitions, risk factors, atrophic, hypertrophic, oligotrophic and pseudoarthrosis types, infection, imaging, and treatment by type (stability, graft, exchange nailing, dynamization, Masquelet, ring fixator)',
  aliases: ['nonunion', 'non-union', 'delayed union', 'atrophic nonunion', 'hypertrophic nonunion', 'oligotrophic nonunion', 'pseudoarthrosis', 'septic nonunion', 'infected nonunion', 'exchange nailing', 'dynamization', 'bone graft', 'iliac crest graft', 'Masquelet', 'induced membrane', 'bone transport', 'Ilizarov', 'fracture not healing', 'bone defect'],
  badges: ['Rockwood ch. 30'],
  basis: 'Rockwood and Green 10e ch. 30 (Principles of Nonunion and Bone Defect Treatment)',
  tagline: 'Name the type first: alive with callus means fix the stability; dead with no callus means graft; infected means treat the infection first.',
  stats: [
    ['4.9%', 'Overall nonunion rate in a large database study', 'info', 'Rockwood ch. 30, introduction.'],
    ['6 to 8 months', 'Common time rule for nonunion (arbitrary); 3 months for delayed union', 'info', 'Rockwood ch. 30, introduction.'],
    ['8 weeks', 'Rigid stabilisation of a hypertrophic nonunion usually mineralises it by about 8 weeks', 'op', 'Rockwood ch. 30, hypertrophic nonunion.'],
    ['6 weeks', 'Typical course of organism-specific IV antibiotics in a septic nonunion', 'info', 'Rockwood ch. 30, treatment principles.']
  ],
  look: [
    ['Hypertrophic: abundant callus with a dark cleft. Atrophic: no bone reaction. Oligotrophic: little callus, viable. Pseudoarthrosis: a synovial cleft.', 'Rockwood ch. 30, classification.'],
    ['Implant breakage or loosening comes late and warns that progress stopped long before.', 'Rockwood ch. 30, introduction.'],
    'Smoking, diabetes, NSAIDs, vitamin D, open fracture, infection?'
  ],
  act: [
    ['Classify: hypertrophic, oligotrophic, atrophic or pseudoarthrosis, septic or aseptic, and any deformity.', 'Rockwood ch. 30, general principles.'],
    ['Hypertrophic: more stability (plate, snug nail). No graft or debridement needed.', 'Rockwood ch. 30, hypertrophic nonunion.'],
    ['Atrophic or pseudoarthrosis: debride to bleeding bone, graft, stabilise. Infection: remove implants, debride, treat first.', 'Rockwood ch. 30, treatment principles.']
  ],
  flags: [
    ['If infection is found before treatment, treat the infection first; usually serial, not parallel.', 'Rockwood ch. 30, treatment principles.'],
    ['Locking nails and plates can give almost no symptoms with full weight-bearing in the absence of union.', 'Rockwood ch. 30, introduction.']
  ],
  numbers: ['Delayed union 3 months, nonunion 6 to 8 months (arbitrary)', 'Hypertrophic: 8 weeks after rigid fix', 'Masquelet: membrane 4 to 6 weeks'],
  key: [
    ['Hypertrophic nonunion is biologically alive and mechanically unstable: fix the mechanics.', 'Rockwood ch. 30, hypertrophic nonunion.'],
    ['Atrophic nonunion is biologically poor: debride the dead bone ends and give a graft with osteogenic or osteoinductive power.', 'Rockwood ch. 30, atrophic nonunion.'],
    ['Oligotrophic nonunion is in between: improve both the mechanics and the biology.', 'Rockwood ch. 30, oligotrophic nonunion.']
  ],
  glance: [
    cards('Nonunion types', ['Hypertrophic', 'Callus, unstable', 'Add stability; no graft needed', 'info'], ['Atrophic', 'No callus, poor blood supply', 'Debride, graft, stabilise', 'warn'], ['Oligotrophic', 'Viable, little callus', 'Compression plus graft', 'info'], ['Septic', 'Infected', 'Remove implants, debride, treat first', 'warn']),
    sequence('Nonunion work-up', 'Classify', 'Look for infection', 'Fix host factors', 'Choose type-based treatment', 'Follow to union'),
    dodont(['Classify before choosing', 'Fix smoking, diabetes and vitamin D', 'Treat infection first'], ['Graft a stable hypertrophic nonunion', 'Exchange-nail a malaligned bone without correcting it', 'Rely on hardware failure to make the diagnosis'])
  ],
  mistakes: [
    ['Bone grafting a hypertrophic nonunion with no added stability', 'It already has biology; it lacks stability.', 'Plate or snug nail (Rockwood ch. 30).'],
    ['Exchange nailing a malaligned bone', 'The new nail follows the old path and the deformity stays.', 'Correct with a plate or blocking screws (Rockwood ch. 30, Fig. 30-20).'],
    ['Fixing the nonunion before the infection', 'Infection makes even simple nonunions fail.', 'Remove implants, debride, stabilise by ex-fix, treat the infection (Rockwood ch. 30).']
  ],
  from: 'Rockwood and Green 10e ch. 30.',
  refs: ['rg10-ch30'],
  verify: ['ATLS is not among our sources.', 'Rockwood ch. 30 only. Other chapters (ch. 31 malunion, ch. 29 infection) and McRae were not read for this page.', 'Rockwood says that definitions of nonunion vary and the 3 and 6 to 8 month limits are arbitrary. It gives no single universal time.', 'The chapter has separate sections on bone stimulators, PTH, shockwave and recombinant proteins that are not summarised here.'],
  parts: [
    { id: 'define', title: 'What counts as nonunion', refs: ['rg10-ch30'], blocks: [
      facts(
        ['Time rule: commonly 6 to 8 months for nonunion and 3 months for delayed union, but arbitrary. Physiological rule: failure to heal in the expected time with a prediction that it will not heal without new intervention.', 'Rockwood ch. 30, introduction.'],
        ['Delayed union can still heal without more treatment; nonunion cannot. Expected time depends on bone, pattern, energy, soft tissue and the host.', 'Rockwood ch. 30, introduction.'],
        ['Risk factors: age, gender, renal disease, osteoporosis, nutrition, obesity, diabetes, smoking, high-energy fracture, open fracture, vitamin D deficiency, steroids, chemotherapy, NSAIDs, opioids and anticoagulants.', 'Rockwood ch. 30, risk factors.'],
        ['Treatment factors: poorly fitting nail, unstable cast, a fixation gap that stops primary healing, and soft tissue stripping.', 'Rockwood ch. 30, treatment factors.']
      )
    ] },
    { id: 'types', title: 'The four types', refs: ['rg10-ch30'], blocks: [
      quickFig('tr-nu-types', 'Three humeral nonunions: hypertrophic (A), oligotrophic (B), atrophic (C); D to F show healing after plating, with graft for the atrophic one.', F('30-2')),
      quickFig('tr-nu-hyper', 'Hypertrophic tibial nonunion after nailing, healed with plate and screws, no graft.', F('30-5')),
      quickFig('tr-nu-oligo', 'Oligotrophic femoral nonunion after nailing: exchange nailing healed it.', F('30-6')),
      quickFig('tr-nu-pseudo', 'Pseudoarthrosis two years after fracture, repaired with plate and iliac graft.', F('30-7')),
      table('Types of nonunion', ['Type', 'Biology', 'X-ray', 'Treat'], [
        ['Hypertrophic', 'Viable, hypervascular, unstable', 'Abundant callus with a dark cleft', 'Stability; no resection or graft needed; mineralises in about 8 weeks'],
        ['Atrophic', 'Avascular, poor biology', 'No bone reaction', 'Debride bone ends to bleeding bone; graft; stabilise'],
        ['Oligotrophic', 'Viable, poor contact', 'Little callus; bone scan hot (atrophic is cold)', 'Compression and/or graft'],
        ['Pseudoarthrosis', 'Hypertrophic with synovial pseudocapsule from chronic motion', 'Cold cleft on bone scan', 'Debride, open the canal, compression, graft the gap'],
        ['Septic', 'Infection present (any of the above)', 'May show sequestrum', 'Treat infection first']
      ], T('text on classification of nonunion'))
    ] },
    { id: 'treat', title: 'Which one, and when: the treatment', refs: ['rg10-ch30'], blocks: [
      ifthen('Which treatment?', [
        ['Hypertrophic, aseptic', 'Rigid plate or snug nail; no debridement or graft needed', 'Rockwood ch. 30, hypertrophic nonunion.'],
        ['Atrophic with healthy bone margins that key together, no defect', 'Compression plating after debridement; graft usually, but not always', 'Rockwood ch. 30, treatment principles (Fig. 30-14).'],
        ['Atrophic with a defect or poor bone', 'Debride to bleeding bone and add autogenous graft', 'Rockwood ch. 30, atrophic nonunion.'],
        ['Diaphyseal nonunion with a nail already in, aligned, no defect', 'Exchange nailing with a larger reamed nail (1 mm overreaming enough in new evidence; older advice at least 2 mm)', 'Rockwood ch. 30, nailing.'],
        ['Small gap, nail with dynamic slot', 'Dynamization: remove locking screws at one end to allow shortening', 'Rockwood ch. 30, dynamization.'],
        ['Exchange nailing with angular deformity', 'Add plate or blocking screws to correct the alignment', 'Rockwood ch. 30, Fig. 30-20.'],
        ['Segmental loss (4 to 25 cm in the original report)', 'Masquelet (cement spacer, then graft at 4 to 6 weeks) or shortening and lengthening; internal fixation with nail or locked plate', 'Rockwood ch. 30, Masquelet.'],
        ['Infected, deformity, bone loss', 'Remove implants, serial debridement, ex-fix; ring fixator and bone transport; 6 weeks of antibiotics; then definitive fixation', 'Rockwood ch. 30, septic nonunions.']
      ]),
      quickFig('tr-nu-exchange', 'Exchange nailing of a malaligned tibial nonunion: A, undersized nail in slight valgus; B, exchange nailing without addressing the malalignment gives the same valgus; C, persistent nonunion with fractured interlocking screws.', F('30-20')),
      quickFig('tr-nu-iliz', 'Malaligned tibial nonunion treated with a Taylor Spatial Frame, then nailed after correction.', F('30-21')),
      facts(
        ['Atrophic nonunion treated with plates needs little resection; a septic nonunion treated with bone transport may need a large resection.', 'Rockwood ch. 30, atrophic nonunion.'],
        ['Gaps: Rockwood describes many adjuncts (BMP, ultrasound, shockwave, PTH, vascularised grafts) that are not shown in detail here, and gives no single threshold for choosing between a plate and an exchange nail beyond the criteria above.', 'Stated in verify.']
      ),
      link('/topic/trauma-fixation-nails-guide', 'Nails, fixators and wires'),
      link('/topic/trauma-fixation-plates-guide', 'Plates')
    ] }
  ]
});
