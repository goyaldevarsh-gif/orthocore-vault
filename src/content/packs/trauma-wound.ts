import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

const S = (f: string, page: string) => MCRAE_FIG(3, 'Limb-threatening injuries', f, page);
const R = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 16 (Ferguson J, Govaert G, McNally M), ${what}.`;

export const traumaWound = pack({
  id: 'trauma-debridement-irrigation-guide', title: 'Debridement and Wound Wash: Steps, Viable or Dead, Repeat, Cover', place: 'traumaWound', updated: '2026-12-24',
  summary: 'Wound debridement and irrigation in open fractures and traumatic wounds: timing, the steps layer by layer, judging dead tissue, what to wash with (saline, volume, pressure, additives), when to look again and when to cover',
  aliases: ['debridement', 'wound excision', 'irrigation', 'wound wash', 'lavage', 'pulsatile lavage', 'low pressure lavage', 'FLOW trial', 'soap in irrigation', 'povidone iodine irrigation', 'antibiotic in irrigation', 'tug test', 'four Cs', 'shotgun manoeuvre', 'second look', 'serial debridement', 'viable or dead muscle', 'bead pouch', 'wound cover', 'solution to pollution is dilution'],
  badges: ['McRae ch. 3', 'Rockwood ch. 16'],
  basis: 'McRae 4e ch. 3 (open fracture surgery) and Rockwood and Green 10e ch. 16 (debridement principles, excision, degloving, lavage)',
  tagline: 'Extend the wound, excise layer by layer until tissue bleeds, then wash with plenty of plain saline at low pressure.',
  stats: [
    ['6 L (McRae)', 'Warm saline at low pressure; Rockwood: at least 3 L, over 9 L in type IIIB', 'info', 'McRae ch. 3, Rockwood ch. 16 lavage.'],
    ['0 benefit', 'From pulsatile lavage or antibiotics in the fluid; soap raised reoperation in the FLOW trial', 'warn', 'McRae ch. 3; Rockwood ch. 16 (FLOW).'],
    ['48 h', 'McRae: return to theatre to look again; Rockwood prefers to avoid serial debridement', 'warn', 'McRae ch. 3; Rockwood ch. 16 degloving.'],
    ['72 h', 'Rockwood: definitive cover should not be delayed beyond this if possible', 'op', 'Rockwood ch. 16 degloving.']
  ],
  look: [
    ['Dead muscle fails the four Cs: Colour (dark, not pink), Contractility (no twitch to diathermy or forceps), Consistency (soft, mushy, falls apart), Capacity to bleed (no bright bleeding when cut).', 'McRae ch. 3; Rockwood ch. 16.'],
    ['Bone fragments with no soft tissue attachment: gentle pull. If they come away, they are dead.', 'McRae ch. 3 tug test; Rockwood ch. 16.'],
    'Skin that does not bleed from its edge or does not blanch on pressure'
  ],
  act: [
    ['Photograph first. Extend the wound along the line you would use for a fasciotomy, under the fascia, so skin is not degloved.', 'Rockwood ch. 16, debridement steps.'],
    ['Excise layer by layer: skin edge to bleeding dermis, fascia, fat, muscle, then bone ends; protect nerves and vessels.', 'McRae ch. 3; Rockwood ch. 16.'],
    ['Wash after excision with low-pressure normal saline until the fluid runs clear. Then re-prep, re-drape, new instruments.', 'McRae ch. 3; Rockwood ch. 16.']
  ],
  flags: [
    ['Do not add antiseptic, soap or antibiotic to the wash fluid.', 'Rockwood ch. 16, lavage.'],
    ['A small wound can hide wide degloving or crushed muscle; the zone of injury is bigger than the skin wound.', 'McRae ch. 3; Rockwood ch. 16.']
  ],
  numbers: ['Wash 6 L (McRae); 3 L minimum, over 9 L IIIB (Rockwood)', 'Debride: immediate if contaminated; within 24 h otherwise', 'Cover by 72 h (Rockwood) to 6 days (McRae)'],
  key: [
    ['Debridement is two steps: expose the zone of injury, then excise the dead and dirty tissue.', 'Rockwood ch. 16.'],
    ['The quality of the first debridement matters more than the exact hour.', 'McRae ch. 3; Rockwood ch. 16.'],
    ['Where there is doubt about muscle, excise; where there is doubt about a skin flap, keep it for the second look.', 'Rockwood ch. 16, muscle and superficial excision.']
  ],
  glance: [
    cards('Tissue by tissue', ['Skin', 'Trim to bleeding dermis; keep viable flaps', 'No tourniquet for the skin decision', 'info'], ['Muscle', 'Four Cs (colour, contractility, consistency, capacity to bleed); excise if doubtful', 'Retained dead muscle = anaerobic infection', 'warn'], ['Bone', 'Tug test; deliver the ends; clean the canal', 'Keep large articular fragments, clean them well', 'op']),
    sequence('Debridement', 'Photograph', 'Extend', 'Excise layer by layer', 'Wash low pressure', 'Re-prep and fix', 'Cover'),
    dodont(['Use warm or tepid normal saline', 'Judge skin without a tourniquet', 'Plan cover with the plastic surgeon'], ['Use pulsatile lavage', 'Add soap, antiseptic or antibiotic to the wash', 'Wash before excising (drives dirt deeper)'])
  ],
  mistakes: [
    ['Washing before excising', 'Dirt and bacteria are driven deeper.', 'Excise first, then wash (Rockwood ch. 16, lavage).'],
    ['Leaving dubious muscle', 'Retained dead muscle is a leading cause of anaerobic infection.', 'Excise doubtful muscle (Rockwood ch. 16, muscle excision).'],
    ['Taking all skin flaps off', 'Viable flaps cover bone and limit the reconstruction.', 'Keep flaps that bleed; relook if doubtful (Rockwood ch. 16, superficial excision).']
  ],
  from: 'McRae 4e ch. 3; Rockwood and Green 10e ch. 16.',
  refs: ['mcrae4-c3', 'rg10-ch16'],
  verify: ['ATLS is not among our sources.', 'Washing solutions such as Oxum, Placentrex, hydrogen peroxide, povidone-iodine for dressings are on the wound dressing page. No opened trauma source covers them for open fracture irrigation; Rockwood only discusses saline, soap, antiseptic and antibiotic additives.', 'Bedside or ward debridement of small wounds: neither book opened here describes it as a separate technique, so only theatre debridement is shown.', 'Sources disagree on volume (6 L, 3 L minimum, over 9 L), on a second look at 48 hours versus avoiding serial debridement, and on cover timing (6 days versus 72 hours). Both are shown.'],
  parts: [
    { id: 'timing', title: 'When to debride', refs: ['mcrae4-c3', 'rg10-ch16'], blocks: [
      table('Timing of debridement', ['Situation', 'McRae', 'Rockwood'], [
        ['Gross contamination (farmyard, marine)', 'Emergency surgery', 'Immediately'],
        ['Dysvascular limb or compartment syndrome', 'Emergency surgery', 'Immediately (also suspected vascular injury, multiple injuries)'],
        ['Uncontaminated high-energy (IIIA, IIIB)', 'Urgent, within 24 hours', 'Within 12 hours'],
        ['Low-energy, uncontaminated', 'Urgent, within 24 hours', 'Within 24 hours']
      ], R('Debridement Principles box (timing)')),
      facts(
        ['Timing matters less than expertise and quality: transfer the patient rather than debride poorly locally.', 'McRae ch. 3; Rockwood ch. 16.'],
        ['No clear benefit was found for debridement within 6 hours over 6 to 24 hours.', 'Rockwood ch. 16, timing.']
      ),
      link('/topic/trauma-open-fracture-guide', 'Open fracture: first hours')
    ] },
    { id: 'steps', title: 'The steps', refs: ['mcrae4-c3', 'rg10-ch16'], blocks: [
      quickFig('tr-st-debride', 'Wound debridement: excise all dead tissue within the zone of debridement.', S('3.2', '44')),
      table('Layer by layer', ['Layer', 'What to do', 'Viable or dead'], [
        ['Skin', 'Trim edges to bleeding dermis; no tourniquet for this decision', 'Dead: no bleeding, no blanching on pressure, thrombosed dermal veins'],
        ['Fascia and fat', 'Excise all avascular or shredded fascia; fat with thrombosis', 'Dead fascia causes infection'],
        ['Muscle', 'Check every compartment, especially the deep posterior one', 'Fails the four Cs (table below); dead muscle detaches easily on rongeur pull; dark under tourniquet'],
        ['Bone', 'Deliver the ends (shotgun manoeuvre); curette the canal; tug test fragments', 'Dead: detached fragments, no punctate bleeding; keep large articular fragments after cleaning'],
        ['Nerves and vessels', 'Identify and protect', '-']
      ], R('text on tissue excision')),
      table('The four Cs: is this muscle alive?', ['C', 'Healthy muscle', 'Dead muscle'], [
        ['Colour', 'Pink to red', 'Dark, purple or pale; stays dark red under a tourniquet and does not blush when it is released'],
        ['Contractility', 'Twitches when touched with diathermy or pinched with forceps; pulls away from the rongeur tips', 'No response; detaches easily when pulled with a rongeur'],
        ['Consistency', 'Firm, springs back', 'Soft and mushy; can be scooped out with a curette'],
        ['Capacity to bleed', 'Cut surface oozes bright red blood', 'Cut surface does not bleed']
      ], 'McRae 4e ch. 3 (colour, contractility, consistency, capacity to bleed; dead muscle scooped out with a curette). Rockwood and Green 10e ch. 16, muscle excision (diathermy, rongeur and tourniquet tests).'),
      facts(
        ['After excision: deflate the tourniquet to assess bleeding, classify, photograph, re-prep, re-drape, new instruments before fixation.', 'McRae ch. 3; Rockwood ch. 16.'],
        ['Orthoplastic decision on closure. If closure is not possible, plan the method and timing now.', 'Rockwood ch. 16, completion.']
      )
    ] },
    { id: 'wash', title: 'Wound wash: what, how much, how hard', refs: ['mcrae4-c3', 'rg10-ch16'], blocks: [
      table('Irrigation: what to use', ['Choice', 'Evidence'], [
        ['Normal saline, warm or tepid, low pressure', 'Recommended by both books; digital agitation helps'],
        ['High-pressure pulsatile lavage', 'Better at removing bacteria from a surface but damages muscle and cancellous bone; no benefit in FLOW; McRae: forces contaminants deeper'],
        ['Soap', 'FLOW trial: no benefit, higher reoperation rate'],
        ['Antiseptic (cytotoxic)', 'Impairs wound healing; not recommended. Diluted povidone-iodine kills bacteria but stains the field and may harm tendon sheath, cartilage, periosteum'],
        ['Antibiotic in the fluid', 'No clear advantage over saline; allergy risk and cost; not recommended'],
        ['Volume', 'McRae about 6 L. Rockwood at least 3 L, rising with severity, over 9 L in IIIB, until effluent is clear']
      ], R('Lavage section')),
      facts(
        ['Wash after excision, not before. The principle is that the solution to pollution is dilution.', 'McRae ch. 3; Rockwood ch. 16.'],
        ['Keep exposed bone and cartilage wet during the operation. Keep the saw cool with irrigation.', 'Rockwood ch. 16, bone excision.']
      ),
      link('/topic/wound-dressings', 'Dressing solutions and materials (Oxum, Placentrex, betadine, peroxide)')
    ] },
    { id: 'repeat', title: 'Which one, and when: look again and cover', refs: ['mcrae4-c3', 'rg10-ch16'], blocks: [
      quickFig('tr-st-vac', 'Vacuum dressing over a wound left open between looks.', S('3.3', '44')),
      ifthen('Close, look again, or cover?', [
        ['Healthy patient, fully resuscitated, healthy tissue after complete debridement, no farmyard or marine contamination', 'Primary closure may be considered at the first operation', 'McRae ch. 3, wound closure.'],
        ['Any doubt about the tissue', 'Leave open; bead pouch or vacuum dressing; return after 48 hours', 'McRae ch. 3, repeated inspection.'],
        ['Skin damage is hard to judge (e.g. degloving)', 'Second look in 24 to 48 hours; Rockwood prefers to avoid serial debridement and cover within 72 hours', 'Rockwood ch. 16, degloving.'],
        ['Tissue loss, or wound cannot close without tension', 'Graft, local, regional or free flap; McRae: as soon as practicable and within 6 days', 'McRae ch. 3, soft tissue reconstruction.'],
        ['Very extensive contamination', 'Temporary external fixator at the first stage; pins away from the wound', 'McRae ch. 3, fracture stabilisation.']
      ]),
      facts(['Gap: McRae allows several repeat debridements; Rockwood prefers to avoid them and cover by 72 hours. Neither gives a maximum count.', 'Stated in verify.']),
      link('/topic/trauma-soft-tissue-guide', 'Soft tissue and the reconstructive ladder')
    ] }
  ]
});
