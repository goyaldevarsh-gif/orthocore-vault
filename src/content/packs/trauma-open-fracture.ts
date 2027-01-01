import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
const EL_ = (f: string) => `Courtesy: Elniel AR, Giannoudis PV. Open fractures of the lower extremity: current management and clinical outcomes. EFORT Open Rev 2018;3(5):316\u2013325, ${f}. CC BY-NC 4.0.`;
import { cards, dodont, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const traumaOpenFracture = pack({
  id: 'trauma-open-fracture-guide', title: 'Open Fracture: The First Hours', place: 'traumaLimb', updated: '2026-12-24',
  summary: 'Photograph, cover, splint, give antibiotics early, then debride and stabilise. Grade with Gustilo and Anderson',
  aliases: ['open fracture', 'compound fracture', 'Gustilo', 'Gustilo Anderson', 'antibiotics open fracture', 'debridement', 'tug test', 'four Cs', 'bead pouch', 'reconstructive ladder', 'wound irrigation', 'tetanus', 'delayed primary closure', 'orthoplastic'],
  badges: ['McRae ch. 3', 'Rockwood & Green ch. 16'],
  basis: 'McRae 4e ch. 3 (open fractures) · Rockwood and Green 10e ch. 16 (antibiotics, timing of debridement)',
  tagline: 'Any wound near a fracture is open until proved otherwise. Antibiotics early, surgery by an experienced team, cover the bone.',
  stats: [
    ['1 hour', 'Give antibiotics as early as possible, ideally within 1 hour of injury', 'op', 'Rockwood ch. 16: early antibiotics reduce fracture-related infection. Do not delay transport for it.'],
    ['24 hours', 'Debridement within 24 hours for most open fractures', 'info', 'McRae ch. 3 and Rockwood ch. 16: no clear advantage of under 6 hours versus 6 to 24 hours. Emergency in some cases (see below).'],
    ['6 L', 'Low-pressure saline wash, about 6 litres', 'ok', 'McRae ch. 3: pulsatile lavage forces contaminants deeper. Rockwood ch. 16: more than 9 L may be needed in type IIIB.'],
    ['6 days', 'Soft tissue cover as soon as practicable, at least within 6 days', 'warn', 'McRae ch. 3.']
  ],
  look: [
    ['A wound in the same limb segment as a fracture is an open fracture.', 'McRae ch. 3: assume communication even if the wound is not over the fracture.'],
    'How it happened: farmyard, water, high energy, crush',
    ['Take a photograph, then cover with a saline-soaked dressing.', 'McRae ch. 3 and Rockwood ch. 16: the photo avoids uncovering the wound again and again.']
  ],
  act: [
    ['IV antibiotics early, as per local protocol. Check tetanus.', 'Rockwood ch. 16: treat as therapy, not prophylaxis: every open fracture is contaminated.'],
    ['Realign, splint, check nerves and pulses before and after.', 'McRae ch. 3 and Rockwood ch. 16.'],
    'Do not clean or probe the wound in the department'
  ],
  flags: [
    ['Gross contamination, dysvascular limb, or compartment syndrome: emergency surgery.', 'McRae ch. 3: these three need surgery at once, not within 24 hours.'],
    ['Tibia grade III: high complication risk.', 'McRae ch. 3: tibial fractures are at greater risk than other open fractures.']
  ],
  numbers: ['Antibiotics within 1 hour (Rockwood)', 'Debridement under 24 hours; emergency if contaminated, dysvascular or compartment syndrome (McRae)', 'Irrigation about 6 L, low pressure; cover within 6 days (McRae). Rockwood: at least 3 L, and 9 L or more in type IIIB'],
  key: [
    ['Early antibiotics, careful debridement, stabilisation and early soft tissue cover are the established principles of care.', 'Rockwood ch. 16.'],
    ['The expertise of the team matters more than the exact hour of surgery. Transfer rather than operate without the right team.', 'McRae ch. 3.'],
    ['Pulsatile lavage and antibiotics in the wash fluid have no benefit.', 'McRae ch. 3. Rockwood ch. 16: no clear advantage of antibiotic in irrigation fluid.']
  ],
  glance: [
    sequence('Open fracture in order', 'Primary and secondary survey first', 'Photograph, saline dressing, splint', 'IV antibiotics, tetanus', 'Neurovascular check, document', 'Theatre: debride, irrigate, stabilise', 'Close or leave open, cover within 6 days'),
    cards('Gustilo and Anderson', ['I', 'Wound under 1 cm', 'Clean', 'ok'], ['II', '1 to 10 cm', 'Not extensive', 'info'], ['IIIA', 'Over 10 cm or high energy, contaminated', 'Cover possible', 'warn'], ['IIIB', 'Periosteal stripping, needs flap or graft', 'Cover needs plastics', 'warn'], ['IIIC', 'Vascular injury needing repair', 'Limb threatened', 'warn']),
    dodont(['Antibiotics early, then local protocol', 'One photograph, then a sterile dressing', 'Debride with an experienced team'], ['Wash or probe the wound in the department', 'Graft a bone defect at the first operation', 'Use a continuous long antibiotic course'])
  ],
  mistakes: [
    ['Looking at the wound again and again', 'Each exposure adds contamination.', 'Photograph it once and keep it covered (McRae ch. 3, Rockwood ch. 16).'],
    ['Waiting for theatre before giving antibiotics', 'Infection risk rises with delay.', 'Give them as early as possible, ideally within 1 hour (Rockwood ch. 16).'],
    ['Primary bone grafting of a defect at the first procedure', 'Infection risk in a contaminated bed.', 'Span the defect (fixator or cement spacer) and graft later (McRae ch. 3).']
  ],
  from: 'McRae 4e ch. 3; Rockwood and Green 10e ch. 16.',
  refs: ['rg10-ch16', 'rg10-ch17', 'koval-hof6', 'mcrae4-c3', 'elniel-2018-open'],
  verify: [
    'ATLS is not among our sources.',
    'Antibiotic choice and dose follow local protocol. McRae gives cefuroxime 1.5 g or co-amoxiclav 1.2 g three times a day, clindamycin 600 mg four times a day for penicillin allergy, gentamicin 1.5 mg/kg three times a day for heavy contamination. Rockwood ch. 16 (Table 16-4) names cefazolin, adds gentamicin for type III and penicillin for faecal or clostridial contamination, and favours once-daily aminoglycoside. Both are shown; check your hospital policy.',
    'Rockwood says 72 hours of antibiotics in type III fractures, and not beyond 24 hours after soft tissue cover. McRae does not give a duration.',
    'Gustilo grade is finally decided in theatre. Use the live Gustilo calculator and classification page for grading.'
  ],
  parts: [
    { id: 'department', title: 'In the department', refs: ['mcrae4-c3', 'rg10-ch16', 'elniel-2018-open'], blocks: [
      p('An open fracture is a fractured bone and a break in the dermis in the same limb segment. Treat it as open even if the wound is not over the fracture.'),
      quickFig('tr-gustilo-draw', 'Gustilo and Anderson classification of open fractures, grades I to IIIC.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.1', '41')),
      fig('tr-open-spectrum', 'The spectrum of open tibial fracture wounds, from a small puncture to a crushed, contaminated limb. Grade by soft-tissue damage and contamination, not by skin wound size alone.', EL_('Figure 1')),
      fig('tr-open-debride', 'Why debridement matters. A grade I open tibial fracture (a), the skin incision marked before debridement (b), the zone of injury exposed (c), and devitalised bone fragments removed (d). A small wound can hide dead bone.', EL_('Figure 2')),
      table('Gustilo and Anderson grade', ['Grade', 'Description'], [
        ['I', 'Wound under 1 cm'],
        ['II', 'Wound over 1 cm and under 10 cm'],
        ['III', 'Wound over 10 cm, or any size with high energy or comminution, crushed soft tissue, or extensive contamination (farmyard, marine)'],
        ['IIIA', 'No extensive periosteal stripping or soft tissue loss'],
        ['IIIB', 'Extensive periosteal stripping or not enough soft tissue to close: flap or graft needed'],
        ['IIIC', 'Vascular injury needing repair']
      ], 'Courtesy: McRae 4e ch. 3, Table 3.1.'),
      how(
        ['History', 'How it happened, and whether the bone met farmyard waste or water.', 'McRae ch. 3.'],
        ['Look, feel, move', 'Inspect and photograph the wound, then cover with a sterile saline-soaked dressing. Crepitus is expected. Move only what the nerve test needs.', 'McRae ch. 3.'],
        ['Nerves and pulses', 'Examine the distal nerves and circulation carefully, before and after any reduction.', 'McRae ch. 3 and Rockwood ch. 16.'],
        ['Antibiotics and tetanus', 'IV antibiotics as early as possible. Give tetanus where immunity is in doubt.', 'McRae ch. 3.'],
        ['Splint', 'Bring the limb to length and alignment, then splint or cast.', 'McRae ch. 3.'],
        ['Do not clean it here', 'No attempt to remove anything other than gross contamination.', 'McRae ch. 3.']
      ),
      table('Antibiotic recommendation (2017 table)', ['Type', 'Systemic antibiotic'], [
        ['I and II', 'First-generation cephalosporin (cefazolin). Clindamycin if anaphylactic penicillin allergy'],
        ['III', 'Cephalosporin (or clindamycin) plus an aminoglycoside (gentamicin). Alternatives: ceftriaxone or piperacillin/tazobactam'],
        ['Faecal or clostridial contamination', 'Add penicillin (or clindamycin if allergic)']
      ], 'Courtesy: Carver DC et al., Orthop Clin North Am 2017, as reproduced in Rockwood and Green 10e ch. 16, Table 16-4.'),
      warn('Doses and the final choice follow your hospital protocol. Both books agree on early dosing, broader cover for type III and penicillin for farmyard soil.')
    ] },
    { id: 'theatre', title: 'Surgery: seven steps', refs: ['mcrae4-c3', 'rg10-ch16'], blocks: [
      p('Best done together by an orthopaedic and a plastic surgeon. Think of primary amputation early in very severe injuries.'),
      fig('tr-debride', 'Left: zone of debridement. Right: vacuum dressing applied to the wound.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.2 and 3.3', '44')),
      how(
        ['1. Set up', 'General anaesthetic, no traction. Tourniquet for the first look. Pre-scrub grit, glass and plaster off the skin. Free-drape the limb.', 'McRae ch. 3.'],
        ['2. Debride', 'Extend the wound to see the whole zone of injury. Excise dead tissue layer by layer: skin, fat, fascia, muscle, bone. Muscle is judged by the four Cs: colour, contractility, consistency, capacity to bleed. Bone fragments that come out easily with forceps (tug test) are discarded, except large articular pieces. Irrigate with about 6 L warmed saline at low pressure.', 'McRae ch. 3.'],
        ['3. Stabilise', 'Re-prep, re-drape and use new instruments. Nail or plate if debridement is adequate. If very contaminated, temporary external fixator with pins well away from the wound.', 'McRae ch. 3.'],
        ['4. Close or leave open', 'Primary closure only if: no major comorbidity, resuscitated, no farmyard or marine contamination, tissue healthy, fracture stable, no tension. Interrupted sutures. Otherwise leave open.', 'McRae ch. 3.'],
        ['5. Look again', 'If there is doubt, use a gentamicin bead pouch or vacuum dressing and return at 48 hours.', 'McRae ch. 3.'],
        ['6. Cover', 'Within 6 days. Climb the ladder only as far as needed.', 'McRae ch. 3.'],
        ['7. Bone defect', 'Do not graft at once. Span it with a fixator or nail, or a cement spacer, or shorten the limb acutely.', 'McRae ch. 3.']
      ),
      fig('tr-ladder', 'Soft tissue reconstructive ladder, from secondary intention up to free flap.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.4', '44')),
      ifthen('How soon to theatre?', [
        ['Gross contamination (farmyard, marine)', 'Emergency surgery', 'McRae ch. 3.'],
        ['Dysvascular limb or compartment syndrome', 'Emergency surgery', 'McRae ch. 3.'],
        ['Multiple injuries, suspected vascular injury', 'Immediately', 'Rockwood ch. 16, Table 16-11.'],
        ['Uncontaminated high-energy (IIIA, IIIB)', 'Within 12 hours', 'Rockwood ch. 16, Table 16-11.'],
        ['Low-energy uncontaminated', 'Within 24 hours', 'Rockwood ch. 16 and McRae ch. 3.']
      ]),
      pearl('If your hospital cannot offer an experienced team, transfer the patient rather than start the surgery locally (McRae ch. 3).'),
      link('/tools/gustilo', 'Gustilo grade calculator')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c3', 'rg10-ch16'], blocks: [
      table('Handbook of Fractures against McRae and Rockwood', ['Point', 'Handbook of Fractures', 'This page (McRae, Rockwood)'], [
        ['Timing of surgery', 'Optimal timing unclear; the only measure shown to cut infection is early IV antibiotics; open fractures without limb-threatening injury can wait up to 24 hours', 'Antibiotics within 1 hour; debridement within 24 hours; emergency if gross contamination, dysvascular limb or compartment syndrome'],
        ['Antibiotics', 'Types I and II: first-generation cephalosporin; type III: add an aminoglycoside; farm injuries: add penicillin and an aminoglycoside', 'Local protocol; cefazolin for I and II, clindamycin if anaphylactic penicillin allergy; 72 hours for type III (Rockwood)'],
        ['Wound in the department', 'Do not irrigate, debride or probe if immediate surgery is planned; gentle saline irrigation only if a delay over 24 hours is expected; do not remove bone fragments; control bleeding with direct pressure, not tourniquet or blind clamping', 'Photograph, saline dressing, splint; do not wash or probe the wound in the department'],
        ['Cultures', 'Initial debridement cultures are not recommended', 'Not covered'],
        ['Grading', 'Gustilo type II is a laceration over 1 cm; segmental, farmyard, shotgun and high-velocity gunshot injuries are type III automatically; final typing after debridement; Tscherne grades I to IV also given', 'Gustilo grade decided in theatre; type II 1 to 10 cm'],
        ['Tetanus', 'Toxoid 0.5 mL at any age; immune globulin 75 U under 5 years, 125 U for 5 to 10, 250 U over 10, separate syringe and site', 'Check tetanus; give where immunity is in doubt']
      ], KOVAL_CH(3, 'Open Fractures')),
      p('The books agree on early antibiotics, debridement and no probing in the department. The Handbook adds a delay-up-to-24-hours statement and a 1 cm minimum for type II, with no upper size limit: grade by the Gustilo calculator after debridement.')
    ] }
  ]
});
