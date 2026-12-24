import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table } from './kit';

const S = (fig: string, page: string) => MCRAE_FIG(14, 'Spine', fig, page);
const T = (what: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter 14 (Spine), ${what}, p. ${page}.`;

export const traumaSpineFirst = pack({
  id: 'trauma-spine-first-guide', title: 'Spine Injury: First Care, Clearing the Neck, Cord Injury', place: 'traumaSpineFirst', updated: '2026-12-24',
  summary: 'Spinal injury first care: immobilisation, log roll, clearing the cervical spine in the alert patient, imaging, neurogenic and spinal shock, ASIA grade, incomplete cord syndromes, complications, children and SCIWORA',
  aliases: ['spinal injury', 'spine immobilisation', 'log roll', 'clear the cervical spine', 'C-spine clearance', 'spinal cord injury', 'ASIA', 'neurogenic shock', 'spinal shock', 'central cord syndrome', 'Brown-Sequard', 'anterior cord syndrome', 'autonomic dysreflexia', 'SCIWORA', 'halo', 'cervical collar'],
  badges: ['McRae ch. 14'],
  basis: 'McRae 4e ch. 14 (Spine): general principles and spinal cord injuries',
  tagline: 'Assume the spine is unstable until proved otherwise. Move it as a unit, examine it fully, clear it only in an alert patient with a normal neurology.',
  stats: [
    ['5 people', 'Minimum for a log roll: one for the head, three on the side, one to examine', 'info', 'McRae ch. 14, Box 14.1.'],
    ['40 to 60%', 'Of spinal fractures involve T12, L1 or L2', 'info', 'McRae ch. 14, thoracolumbar spine.'],
    ['10%', 'Of spinal fractures have a second fracture at another level; image the whole spine', 'warn', 'McRae ch. 14, key points.'],
    ['3 months', 'No contact sport after a child spinal cord injury without radiological abnormality', 'op', 'McRae ch. 14, SCIWORA.']
  ],
  look: [
    ['Low blood pressure with warm hands and a slow pulse suggests neurogenic shock; do not assume it explains all hypotension after trauma.', 'McRae ch. 14, circulation.'],
    ['Look and feel along the spine after a log roll: bruising, boggy swelling, a step, uneven gaps, midline tenderness.', 'McRae ch. 14, Box 14.1.'],
    'Rectal exam: tone, voluntary contraction, perianal sensation'
  ],
  act: [
    ['Keep a collar, blocks and board on. Keep the airway open without moving the neck. Look for a retropharyngeal haematoma.', 'McRae ch. 14, airway.'],
    ['Record power by MRC grade, light touch and pin prick in all dermatomes, reflexes and anal function on the ASIA chart.', 'McRae ch. 14, disability.'],
    ['Whole-spine CT if a fracture, a deficit or a poor X-ray. Nurse flat, remove the board early, catheterise.', 'McRae ch. 14, imaging and cord injury.']
  ],
  flags: [
    ['Any sign of cord injury means urgent scan. Light-touch loss alone is unreliable for the level of an incomplete injury.', 'McRae ch. 14, Box 14.2 and spinal cord.'],
    ['Children under 16: CT alone cannot clear the neck because ligament injuries are common.', 'McRae ch. 14, clearing the spine in the unconscious patient.']
  ],
  numbers: ['Neurogenic shock: low BP, warm, slow pulse', 'Spinal shock resolves in a few days', 'ASIA A complete to E normal'],
  key: [
    ['Clear the spine clinically only if the patient is alert, sober, with no head injury, no distracting injury and a normal neurology.', 'McRae ch. 14, Box 14.2.'],
    ['Spinal shock is cord dysfunction that settles over days; neurogenic shock is vascular.', 'McRae ch. 14, circulation and spinal shock.'],
    ['Under 7 years the large occiput flexes the neck on a flat board: pad under the trunk.', 'McRae ch. 14, children.']
  ],
  glance: [
    cards('Incomplete cord syndromes', ['Central cord', 'Extension injury, old neck; arms worse than legs', '50 to 60% regain leg function; poor hand', 'warn'], ['Brown-Sequard', 'One side of the cord', '90% regain bladder, bowel and walking', 'info'], ['Anterior cord', 'Motor, pain, temperature lost; touch kept', 'Guarded unless recovery in 24 hours', 'op']),
    sequence('Spinal injury', 'Immobilise', 'ABCDE with spine protection', 'Neurology and rectal exam', 'Clear or image', 'Refer'),
    dodont(['Log roll with five people', 'Image the whole spine when one fracture is found', 'Nurse flat, turn every 2 hours'], ['Clear the neck in a drunk or distracted patient', 'Rely on light touch alone', 'Sit a cord-injured patient up'])
  ],
  mistakes: [
    ['Calling hypotension neurogenic and not bleeding', 'A cord injury also blunts the response to blood loss.', 'Look for haemorrhage first (McRae ch. 14, circulation).'],
    ['Clearing the neck in a patient with a distracting injury', 'Pain elsewhere hides neck pain.', 'Keep the collar and image (McRae ch. 14, Box 14.2).'],
    ['Leaving the patient on the board', 'Pressure sores form within hours.', 'Remove the board as soon as safely possible (McRae ch. 14).']
  ],
  from: 'McRae 4e ch. 14.',
  refs: ['mcrae4-c14'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 14 only. The Handbook of Fractures chapters on the general spine were not read for this page.'],
  parts: [
    { id: 'first', title: 'First care and log roll', refs: ['mcrae4-c14'], blocks: [
      quickFig('tr-sp-logroll', 'Log roll: six hands, with the fifth person examining the back.', S('14.6', '300')),
      facts(
        ['Spinal fractures occur at zones of change: T12 to L2 first, then the skull base and neck-chest junctions.', 'McRae ch. 14, general principles.'],
        ['A drop in breathing movement after a cervical or upper thoracic injury is expected; a high cervical injury (C3, 4, 5) can stop diaphragm breathing.', 'McRae ch. 14, breathing.'],
        ['Children under 7: place a pad under the trunk or use a modified board.', 'McRae ch. 14, children.']
      ),
      link('/topic/trauma-primary-survey-guide', 'Primary survey')
    ] },
    { id: 'clear', title: 'Clearing the neck', refs: ['mcrae4-c14'], blocks: [
      ifthen('Can I clear the cervical spine?', [
        ['Alert, sober, no head injury, no distracting injury, normal neurology, no midline tenderness, full painless rotation and flexion', 'Clinically clear: no X-ray needed', 'McRae ch. 14, Box 14.2.'],
        ['Midline pain or tenderness', 'Cervical series (lateral, open mouth, AP) or CT; keep the collar', 'McRae ch. 14.'],
        ['Normal films but moderate or severe pain', 'Keep immobilisation; senior review; CT or MRI', 'McRae ch. 14.'],
        ['Unconscious adult', 'Fine-slice helical CT reported by a consultant radiologist', 'McRae ch. 14.'],
        ['Under 16, unconscious', 'CT alone is not enough', 'McRae ch. 14.']
      ]),
      link('/tools/c-spine', 'Cervical spine calculator')
    ] },
    { id: 'cord', title: 'Cord injury', refs: ['mcrae4-c14'], blocks: [
      quickFig('tr-sp-tracts', 'Long tracts of the spinal cord: spinothalamic, dorsal columns, spinocerebellar, corticospinal.', S('14.4', '297')),
      table('ASIA impairment scale', ['Grade', 'Meaning'], [
        ['A', 'Complete paralysis'],
        ['B', 'Sensory incomplete: sensation but no movement below the level'],
        ['C', 'Motor incomplete: more than half of key muscles at MRC grade 2 or less'],
        ['D', 'Motor incomplete: more than half at MRC grade 3 or more'],
        ['E', 'Normal']
      ], T('text on ASIA grading', '319')),
      facts(
        ['Injuries above mid-thoracic level cause neurogenic shock; treat with fluid cautiously and remember that blood loss may also be present.', 'McRae ch. 14.'],
        ['Complications: pressure ulcers, stress ulcer (give a proton pump inhibitor), ileus, constipation, urine retention (catheterise early), autonomic dysreflexia (remove the trigger such as a blocked catheter), DVT (balance anticoagulant against epidural haematoma), contractures.', 'McRae ch. 14, management of cord injuries.'],
        ['Child with cord signs after trauma: exclude instability and advise no contact sport for 3 months (SCIWORA).', 'McRae ch. 14.']
      ),
      link('/tools/asia', 'ASIA calculator')
    ] }
  ]
});

export const traumaSpineCervical = pack({
  id: 'trauma-spine-cervical-guide', title: 'Cervical Spine Injury: Atlas, Axis, Facet Dislocation', place: 'traumaSpineCervical', updated: '2026-12-24',
  summary: 'Cervical spine fractures: reading the lateral film, atlas (Levine), odontoid (Anderson-D Alonzo), hangman (Effendi), transverse ligament, subaxial injuries (Allen-Ferguson), facet dislocation, collar, halo, traction, surgery',
  aliases: ['cervical spine fracture', 'odontoid fracture', 'dens fracture', 'Jefferson fracture', 'hangman fracture', 'C2', 'C1 fracture', 'atlas fracture', 'facet dislocation', 'locked facet', 'Allen Ferguson', 'halo vest', 'transverse ligament', 'atlantoaxial instability', 'atlas dens interval', 'Powers ratio', 'lateral cervical spine X-ray', 'swimmers view'],
  badges: ['McRae ch. 14', 'Handbook ch. 9'],
  basis: 'McRae 4e ch. 14 (Spine) and Handbook of Fractures 6e ch. 9',
  tagline: 'Read the lateral film line by line, count to T1, and treat a type II odontoid or a facet dislocation as an emergency for the spinal team.',
  stats: [
    ['Under 3 mm', 'Normal atlanto-dens interval in an adult (under 5 mm in a child); the space for the cord is over 14 mm', 'info', 'McRae ch. 14, Box 14.3.'],
    ['Over 5 mm', 'Displacement of a type II odontoid fracture linked to instability and non-union', 'warn', 'McRae ch. 14, atlanto-axial fractures.'],
    ['12 weeks', 'Non-operative treatment for stable atlas or axis fractures', 'op', 'McRae ch. 14, non-operative.'],
    ['One-third', 'Of body weight is the most traction used to reduce a facet dislocation', 'warn', 'McRae ch. 14, subaxial injuries.']
  ],
  look: [
    ['Neck pain after trauma, often with other injuries (head injury and cervical injury commonly go together).', 'McRae ch. 14, key points.'],
    ['Soft tissue swelling in front of the spine; critical airway swelling can follow a retropharyngeal haematoma.', 'McRae ch. 14, Fig. 14.8.'],
    'A facet dislocation is often missed on the lateral film'
  ],
  act: [
    ['Keep the collar on. Lateral from the skull base to T1, open mouth and AP, or CT of the whole neck. Use a swimmer view if C7 is hidden.', 'McRae ch. 14, cervical spine series.'],
    ['Stable atlas or axis fracture: collar or halo vest for about 12 weeks; unstable, displaced or ligament injury: refer for surgery.', 'McRae ch. 14, orthopaedic management.'],
    ['Do not order flexion-extension films in the department.', 'McRae ch. 14, radiological features.']
  ],
  flags: [
    ['Atlanto-occipital dislocation: do not apply traction because of the risk of over-distraction; use a halo vest.', 'McRae ch. 14, atlanto-occipital injuries.'],
    ['One fracture of C1 or C2 means look for another.', 'McRae ch. 14.']
  ],
  numbers: ['ADI under 3 mm (adult), SAC over 14 mm', 'Prevertebral shadow: half a body width to C4, a full width below', 'Lateral mass spread over 7 mm: transverse ligament torn'],
  key: [
    ['A step in the anterior vertebral body line means an unstable injury.', 'McRae ch. 14, Box 14.3.'],
    ['A mid-substance transverse ligament tear will not heal: C1 to C2 fusion.', 'McRae ch. 14, operative.'],
    ['Power ratio above or below 1 on CT suggests atlanto-occipital dislocation.', 'McRae ch. 14.']
  ],
  glance: [
    cards('Upper cervical injuries', ['Atlas', 'Levine 1 to 5, Jefferson burst', 'Stable posterior arch; Jefferson is unstable', 'info'], ['Odontoid', 'Anderson-D Alonzo I, II, III', 'Type II is the problem: fuse or screw', 'warn'], ['Hangman', 'Effendi I, II, III', 'Collar for I; fusion if II or III with disc or facet injury', 'op']),
    sequence('Reading the neck film', 'Adequate to T1?', 'Five lines', 'C1, peg, C2', 'Facets', 'C7/T1 junction'),
    dodont(['Count down to T1', 'Check the five lines', 'Reduce a facet dislocation with traction and then stabilise'], ['Order flexion-extension films in the department', 'Apply traction to an atlanto-occipital dislocation', 'Miss the C7/T1 junction'])
  ],
  mistakes: [
    ['Accepting a film that does not show T1', 'Most injuries at C6 to C7 are hidden by the shoulders.', 'Pull the arms down, take a swimmer view or scan (McRae ch. 14).'],
    ['Reading the peg only on the lateral', 'Open mouth view shows the lateral masses.', 'Compare the lateral mass corners and the peg spaces (McRae ch. 14).'],
    ['Missing a facet dislocation', 'It looks subtle on the lateral film.', 'Check the rhomboid of every facet and the spinous process on AP (McRae ch. 14).']
  ],
  from: 'McRae 4e ch. 14; Handbook of Fractures 6e ch. 9.',
  refs: ['mcrae4-c14', 'koval-hof6'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 14 and Handbook of Fractures 6e ch. 9 were used. The two give slightly different numbers for the transverse ligament: McRae lateral mass displacement over 7 mm or ADI over 3 mm; Handbook offset over 6.9 mm and ADI over 3 mm. Both are shown.'],
  parts: [
    { id: 'read', title: 'Reading the neck film', refs: ['mcrae4-c14'], blocks: [
      quickFig('tr-sp-lat', 'Lateral cervical spine: overall alignment and the prevertebral soft tissue.', S('14.7', '303')),
      fig('tr-sp-retro', 'Retropharyngeal swelling after a C5/6 injury with retropharyngeal haematoma.', S('14.8', '303')),
      fig('tr-sp-adi', 'Lateral view: atlas, axis, and the atlanto-dens interval (ADI) and space available for the cord (SAC).', S('14.9', '304')),
      fig('tr-sp-facets', 'Facet joints on the lateral view: a regular line of rhomboids.', S('14.10', '304')),
      fig('tr-sp-swim', 'Swimmer view: shows C7 and the cervicothoracic junction.', S('14.11', '305')),
      fig('tr-sp-openmouth', 'Open mouth view: peg and lateral masses of C1.', S('14.12', '305')),
      fig('tr-sp-ap', 'AP view: spinous processes in line.', S('14.13', '306')),
      table('Five lines on the lateral film', ['Line', 'Look for'], [
        ['1 Prevertebral soft tissue', 'Not over half a body width at C1 to C4, not over one body width at C5 to C7'],
        ['2 Anterior vertebral body line', 'Any step is an unstable injury'],
        ['3 Posterior vertebral body line', 'Front of the canal'],
        ['4 Spinolaminar line', 'Back of the canal'],
        ['5 Tips of spinous processes', 'Avulsion; C2 process is longer']
      ], T('Box 14.3', '302')),
      link('/tools/c-spine', 'Cervical spine calculator')
    ] },
    { id: 'upper', title: 'Skull base, atlas and axis', refs: ['mcrae4-c14', 'koval-hof6'], blocks: [
      quickFig('tr-sp-c1c2', 'Injuries to the atlas and axis: Jefferson fracture, transverse ligament injury, odontoid types I to III, hangman fracture.', S('14.17', '308')),
      fig('tr-sp-peg', 'Type II odontoid peg fracture: abnormal film, highlighted, and CT.', S('14.18', '309')),
      fig('tr-sp-hangman', 'Hangman fracture.', S('14.19', '309')),
      fig('tr-sp-dynamic', 'Dynamic atlanto-axial instability: the interval widens in flexion; treated with posterior fusion.', S('14.20', '310')),
      ifthen('Which one, and when', [
        ['Occipital condyle fracture', 'Rigid collar (usually stable); rare avulsion may be unstable', 'McRae ch. 14.'],
        ['Atlanto-occipital dislocation', 'Halo vest, no traction; consider occiput to upper cervical fusion', 'McRae ch. 14.'],
        ['Atlas: posterior arch, stable', 'Collar', 'McRae ch. 14; Handbook ch. 9.'],
        ['Atlas: Jefferson burst or unstable lateral mass', 'Halo (Handbook: prolonged); traction first if the lateral masses are displaced; occiput-cervical fusion if unstable', 'McRae ch. 14; Handbook ch. 9.'],
        ['Transverse ligament torn (ADI over 3 mm, lateral masses over 7 mm)', 'C1 to C2 fusion; if there is a bone avulsion, halo until healed (Handbook)', 'McRae ch. 14; Handbook ch. 9.'],
        ['Odontoid type I', 'Collar', 'McRae ch. 14; Handbook ch. 9.'],
        ['Odontoid type II with displacement over 5 mm', 'Posterior C1 to C2 fusion, or odontoid lag screw in a younger patient with good bone; elderly: controversial', 'McRae ch. 14.'],
        ['Odontoid type III', 'Usually stable: collar or halo', 'McRae ch. 14.'],
        ['Hangman type I', 'Collar', 'McRae ch. 14.'],
        ['Hangman type II or III with disc or facet injury', 'C2 to C3 fusion may be needed', 'McRae ch. 14.']
      ]),
      facts(
        ['Handbook: type II odontoid non-union is about 36%; risks are age over 50, over 5 mm displacement and posterior displacement.', 'Handbook ch. 9.'],
        ['Handbook: Levine groups; Fielding rotary subluxation types I to V; ADI over 5 mm also implies alar ligament rupture.', 'Handbook ch. 9.']
      ),
      link('/classifications/levine-c1', 'Levine C1 classification'),
      link('/classifications/anderson-dalonzo', 'Anderson-D Alonzo odontoid'),
      link('/classifications/effendi-hangman', 'Effendi hangman')
    ] },
    { id: 'subaxial', title: 'C3 to C7 (subaxial)', refs: ['mcrae4-c14'], blocks: [
      quickFig('tr-sp-c6flex', 'C6 flexion-compression fracture.', S('14.21', '311')),
      fig('tr-sp-facetdis', 'C6/C7 facet joint dislocation: lateral film and the same film with lines showing the loss of facet and body line alignment.', S('14.22', '311')),
      fig('tr-sp-antfusion', 'Anterior cervical fusion with plate.', S('14.23', '312')),
      fig('tr-sp-braces', 'Non-operative support: cervical hard collar, halo, traction, lumbar corset, extension brace.', S('14.16', '307')),
      table('Allen and Ferguson mechanisms', ['Mechanism', 'Usual management'], [
        ['Flexion-compression', 'Minimal: collar or halo; higher grades may need surgery'],
        ['Flexion-distraction (facet dislocation)', 'Traction reduction (up to one-third body weight), then stabilise'],
        ['Vertical compression', 'Collar or halo; displaced or fragmented: surgery'],
        ['Extension-compression', 'Laminar fracture: collar or halo; bilateral displaced: posterior fusion'],
        ['Extension-distraction', 'Body fracture with ALL failure: halo; posterior injury: surgery'],
        ['Lateral flexion', 'Undisplaced unilateral: collar; displaced with ligament injury: surgery']
      ], T('text on the Allen and Ferguson classification', '310')),
      facts(
        ['Surgery is by anterior approach (between sternocleidomastoid and carotid laterally and trachea medially) or posterior with the patient prone.', 'McRae ch. 14, operative.'],
        ['Halo vests give stability at the skull base where a collar allows pivoting; avoid them in the elderly.', 'McRae ch. 14, non-operative.']
      )
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c14'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Transverse ligament tear', 'Atlantoaxial offset over 6.9 mm; ADI over 3 mm; ADI over 5 mm means alar rupture too', 'Lateral mass displacement over 7 mm; ADI over 3 mm'],
        ['Odontoid type II', 'Non-union 36%; screw or fusion; risk age over 50, over 5 mm, posterior displacement', 'Over 5 mm displaced: fusion or lag screw'],
        ['Atlas treatment', 'Rigid orthosis for stable; halo for unstable; C1 to C2 fusion for chronic instability', 'Collar, halo; traction if displaced; occiput-cervical fusion if unstable'],
        ['Rotary subluxation', 'Fielding types I to V; halter traction then orthosis', 'Not described']
      ], KOVAL_CH(9, 'Cervical Spine'))
    ] }
  ]
});

export const traumaSpineThoracolumbar = pack({
  id: 'trauma-spine-thoracolumbar-guide', title: 'Thoracolumbar Fracture: AO Types, TLICS, Brace or Surgery', place: 'traumaSpineTL', updated: '2026-12-24',
  summary: 'Thoracolumbar spine fractures: AO Spine types A0 to A4, B1 to B3, C, neurological score N0 to NX, TLICS score, wedge and burst, stable and unstable, brace or posterior fusion, follow-up',
  aliases: ['thoracolumbar fracture', 'burst fracture', 'compression fracture', 'wedge fracture', 'Chance fracture', 'AO Spine classification', 'TLICS', 'Denis three column', 'T12 L1 fracture', 'kyphosis angle', 'pedicle screw fixation', 'Jewett brace', 'spinous process fracture', 'clay-shoveler', 'coccyx fracture', 'sacral fracture', 'retropulsion'],
  badges: ['McRae ch. 14', 'Handbook ch. 10'],
  basis: 'McRae 4e ch. 14 (Spine) and Handbook of Fractures 6e ch. 10',
  tagline: 'Score it, do not guess: AO type for the shape, N grade for the nerves, TLICS for surgery. A score of 3 or less is usually a brace; 5 or more usually surgery.',
  stats: [
    ['3 or less', 'TLICS score usually treated without surgery', 'op', 'McRae ch. 14, TLICS.'],
    ['5 or more', 'TLICS score usually treated with surgery', 'warn', 'McRae ch. 14, TLICS.'],
    ['30 degrees', 'Kyphosis angle, or 50% loss of front height, flagged as a marker of instability (empirical)', 'info', 'McRae ch. 14, assessing stability.'],
    ['6 weeks, 3 months', 'Follow-up films for stable fractures; 20% still have pain at 1 year', 'info', 'McRae ch. 14, outpatient follow-up.']
  ],
  look: [
    ['High-energy trauma in the young, bone weakness in the elderly (rheumatoid arthritis, osteoporosis, steroids).', 'McRae ch. 14, thoracolumbar spine.'],
    ['Midline tenderness, steps, widened interspinous gap; neurological exam including rectal.', 'McRae ch. 14.'],
    'Rib or sternal fractures raise the chance of instability'
  ],
  act: [
    ['AP and lateral of the whole spine; CT for any significant fracture, deficit or poor film; MRI for cord, disc and ligament.', 'McRae ch. 14, radiological features.'],
    ['Stable A0 and simple A1 (under 50% height loss, under 30 degrees): analgesia, mobilise, clinic.', 'McRae ch. 14, outpatient follow-up.'],
    ['All others, and any deficit: senior review and refer.', 'McRae ch. 14, inpatient referral.']
  ],
  flags: [
    ['A spinous or transverse process fracture with an anterior injury means the posterior band is torn.', 'McRae ch. 14, key point.'],
    ['Do not decompress by laminectomy alone: it destabilises the spine.', 'McRae ch. 14, operative.']
  ],
  numbers: ['A4 burst: retropulsion on CT, wide pedicles on AP', 'B1 Chance: bony posterior failure, unstable even with 15% height loss', 'TLICS: morphology 1 to 4, nerves 0 to 3, posterior ligament 0 to 3'],
  key: [
    ['Neurological score N0 intact, N1 transient, N2 root, N3 incomplete cord or cauda equina, N4 complete cord, NX unknown.', 'McRae ch. 14, AO neurological score.'],
    ['TLICS scores a complete cord injury lower than an incomplete one because surgery rarely helps a complete injury.', 'McRae ch. 14, TLICS.'],
    ['Experts still disagree on which fractures are unstable and when to operate: ask a senior.', 'McRae ch. 14, key point.']
  ],
  glance: [
    cards('AO thoracolumbar types', ['A', 'Compression (A0 to A4)', 'Wedge, split, incomplete or complete burst', 'info'], ['B', 'Tension band failure', 'B1 bone (Chance), B2 ligament, B3 extension', 'warn'], ['C', 'Displacement', 'Always unstable; cord injury common', 'op']),
    sequence('Thoracolumbar fracture', 'Neurology and rectal exam', 'X-ray, CT', 'AO type and N grade', 'TLICS', 'Brace or surgery'),
    dodont(['Check the whole spine', 'Use the TLICS to decide', 'Follow stable fractures at 6 weeks and 3 months'], ['Call a burst fracture stable from the Denis theory alone', 'Do a laminectomy alone', 'Ignore a transverse process fracture'])
  ],
  mistakes: [
    ['Treating a Chance fracture as a wedge', 'Only the front height looks mildly lost.', 'Look at the posterior bony elements for failure in tension (McRae ch. 14, Fig. 14.26).'],
    ['Using Denis theory to call every two-column burst unstable', 'Many are stable and heal without surgery.', 'Use AO type and TLICS (McRae ch. 14).'],
    ['Missing a second injury', 'About 10% of spinal fractures have another.', 'Image the whole spine (McRae ch. 14).']
  ],
  from: 'McRae 4e ch. 14; Handbook of Fractures 6e ch. 10.',
  refs: ['mcrae4-c14', 'koval-hof6'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 14 and Handbook of Fractures 6e ch. 10 were used. The Handbook describes the White and Punjabi stability scale and TLICS; McRae gives the TLICS table used here. Both sources are shown where they differ.'],
  parts: [
    { id: 'ao', title: 'AO classification', refs: ['mcrae4-c14'], blocks: [
      quickFig('tr-sp-aoa', 'AO thoracolumbar classification: C displacement, B3 hyperextension, B2 osseoligamentous flexion, B1 Chance fracture.', S('14.24', '313')),
      fig('tr-sp-aob', 'AO classification continued: A4 complete burst, A3 incomplete burst, A2 split or pincer, A1 wedge, A0 process fracture.', S('14.24 cont\'d', '314')),
      fig('tr-sp-aoc', 'AO type C: dislocation.', S('14.25', '315')),
      fig('tr-sp-chance', 'AO type B1: only 15% anterior height loss but a Chance fracture through the arch makes it unstable.', S('14.26', '315')),
      fig('tr-sp-burstap', 'AO type A4 complete burst: pedicle widening on the AP film.', S('14.27', '315')),
      fig('tr-sp-burst', 'AO type A4 complete burst. A, B, Lateral film and axial CT with retropulsion. C, D, Posterior reduction and fixation.', S('14.28', '316')),
      fig('tr-sp-wedge', 'AO type A1 wedge.', S('14.29', '317')),
      fig('tr-sp-kyph', 'Kyphosis angle over 30 degrees or over 50% anterior height loss: markers of possible instability.', S('14.30', '317')),
      fig('tr-sp-tspine', 'Normal thoracic spine: A, lateral. B, AP.', S('14.14', '306')),
      fig('tr-sp-lspine', 'Normal lumbar spine: A, lateral. B, AP.', S('14.15', '306')),
      facts(
        ['A0 process fractures can mark other injuries, such as unstable pelvic fractures or kidney injury.', 'McRae ch. 14.']
      )
    ] },
    { id: 'tlics', title: 'TLICS and which one, and when', refs: ['mcrae4-c14', 'koval-hof6'], blocks: [
      table('TLICS score', ['Item', 'Points'], [
        ['Morphology: compression 1, burst 2, translation or rotation 3, distraction 4', '1 to 4'],
        ['Neurology: intact 0, nerve root 2, complete cord 2, incomplete cord 3, cauda equina 3', '0 to 3'],
        ['Posterior ligament complex: intact 0, indeterminate 2, injured 3', '0 to 3']
      ], T('Box 14.4', '317')),
      ifthen('Which one, and when', [
        ['TLICS 3 or less, stable A0 or A1', 'Analgesia, early mobilisation, brace for comfort if wanted; follow-up 6 weeks and 3 months', 'McRae ch. 14.'],
        ['TLICS 4', 'Borderline: senior and spinal team decide', 'McRae ch. 14.'],
        ['TLICS 5 or more, unstable', 'Posterior decompression and instrumented fusion; ligamentotaxis for height and canal; avoid laminectomy alone', 'McRae ch. 14.'],
        ['No neurological deficit and fusion only needed', 'Posterior fusion without decompression may be done', 'McRae ch. 14.'],
        ['Need to see and clear the canal and support the front', 'Anterior or combined approach (thoracotomy for thoracic, extraperitoneal or transperitoneal for lumbar)', 'McRae ch. 14.']
      ]),
      facts(
        ['Handbook: White and Punjabi stability scale scores anterior and posterior element failure, displacement over 2.5 mm or angulation over 5 degrees, cord damage, and rates 5 points or more as unstable.', 'Handbook ch. 10.'],
        ['Trunk control (rolling, tensing the abdomen, sitting up) is a clinical sign of stability, but not in the first days, in intoxication or head injury.', 'McRae ch. 14.']
      ),
      link('/tools/tlics', 'TLICS calculator'),
      link('/tools/asia', 'ASIA calculator'),
      link('/topic/trauma-spine-first-guide', 'First care and cord injury')
    ] },
    { id: 'minor', title: 'Minor injuries and sacrum', refs: ['mcrae4-c14'], blocks: [
      ifthen('What to do', [
        ['Clay-shoveller fracture (C6 or C7 spinous tip)', 'Analgesia and a collar 2 to 3 weeks; excise a painful non-union', 'McRae ch. 14.'],
        ['Transverse process fracture', 'Treat for pain; look for pelvic or renal injury', 'McRae ch. 14.'],
        ['Coccyx fracture', 'No X-ray needed; reassurance and analgesia; coccygectomy only for rare intractable pain', 'McRae ch. 14.'],
        ['Sacral fracture', 'Often missed and part of the pelvic ring: see the pelvis page', 'McRae ch. 14.']
      ]),
      link('/topic/trauma-pelvis-ring-guide', 'Pelvic ring')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c14'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Classification used', 'TLICS and stability scales (White and Punjabi)', 'AO Spine A, B, C types with N grade; TLICS'],
        ['Unstable definition', 'Normal loads cause neurological harm, pain or deformity; scale 5 points or more', 'Kyphosis over 30 degrees or over 50% height loss are only markers; use TLICS'],
        ['Denis theory', 'Three columns; all three involved is unstable', 'Outdated: many two-column bursts are stable']
      ], KOVAL_CH(10, 'Thoracolumbar Spine'))
    ] }
  ]
});
