import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H6 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 6 (The Spine).';

export const traumaApproachI = pack({
  id: 'trauma-approach-cervical-guide', title: 'Approaches: Cervical Spine', place: 'traumaApproachI', updated: '2026-12-25',
  summary: 'Surgical exposures of the cervical spine: the anterior approach (C3 to T1) for discs, corpectomy, fusion, tumour and infection; the posterior midline approach to the subaxial spine; and the posterior approach to C1-2. Position, incision, plane, layers, dangers, with the book figures.',
  aliases: ['anterior cervical approach', 'smith robinson approach', 'acdf approach', 'anterior approach cervical spine', 'posterior cervical approach', 'laminectomy cervical approach', 'c1 c2 approach', 'posterior approach c1-2', 'recurrent laryngeal nerve injury', 'horner syndrome after neck surgery', 'vertebral artery injury approach', 'cervical spine exposure'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 6 (single anatomical source)',
  tagline: 'Front for discs and bodies, back for laminae and facets. In front, protect the recurrent laryngeal nerve and stay under the longus colli; at the back, stay in the midline and never retract the cord.',
  stats: [
    ['Anterior', 'Exposes the vertebral bodies from C3 to T1; the approach cannot be extended', 'info', 'Hoppenfeld ch. 6, anterior approach to the cervical spine.'],
    ['Recurrent laryngeal nerve', 'The main structure at risk in front; the right nerve is slightly more vulnerable than the left', 'warn', 'Hoppenfeld ch. 6.'],
    ['Posterior', 'Most commonly used cervical approach: quick, safe access to all the posterior elements', 'info', 'Hoppenfeld ch. 6, posterior approach to the subaxial cervical spine.'],
    ['Cord', 'Do not retract the cord; at C1-2 overzealous retraction can cause death from respiratory paralysis', 'warn', 'Hoppenfeld ch. 6, posterior approach to C1-2.']
  ],
  look: [
    'Where is the problem: in front (disc, body, anterior lip, tumour, abscess) or behind (laminae, facets, canal)?',
    'Which level: use the palpable landmarks, then confirm with a needle and a lateral film',
    'Upper cervical (C1-2): always posterior in this chapter; lower cervical in front: C3 to T1'
  ],
  act: [
    'Front: supine, roll between the shoulders, head turned away; skin-crease incision; plane between sternocleidomastoid and the strap muscles, then between the two longus colli',
    'Back: prone, head in tongs and slightly flexed, midline incision down to the spinous processes, strictly subperiosteal',
    'Mark the level with a needle and take a lateral film before you go deep'
  ],
  flags: [
    'In front, place retractors under the longus colli, never lateral to it',
    'Stay on the vertebral body: do not dissect out onto the transverse processes (sympathetic chain, vertebral artery)',
    'At the back, stay in the midline; in spina bifida the canal can be entered by mistake'
  ],
  numbers: ['Table raised 30 degrees to cut venous bleeding (anterior)', 'Carotid tubercle at C6'],
  key: [
    ['Anterior cervical: no internervous plane in the skin, but the deep plane is between the sternocleidomastoid (accessory nerve) and the strap muscles (C1 to C3), and deeper between the two longus colli.', 'Hoppenfeld ch. 6, anterior approach.'],
    ['Landmarks in front: hyoid C3, thyroid cartilage C4-5, cricoid and carotid tubercle C6.', 'Hoppenfeld ch. 6, anterior approach.'],
    ['Posterior: the plane is the midline between the left and right paracervical muscles, supplied segmentally by the posterior rami.', 'Hoppenfeld ch. 6, posterior approach.']
  ],
  glance: [
    cards('Cervical approaches', ['Anterior', 'Discs, bodies, fusion, tumour, abscess, C3 to T1', 'Recurrent laryngeal nerve, sympathetic chain, carotid sheath', 'warn'], ['Posterior, subaxial', 'Laminectomy, fusion, facet dislocation, root', 'Cord, venous plexus, vertebral artery lies well forward', 'info'], ['Posterior, C1-2', 'C1-2 fusion, wiring, occipitocervical', 'Vertebral artery, greater and third occipital nerves, cord', 'warn']),
    dodont(['Mark the level with a needle and a lateral film', 'Place front retractors under the longus colli', 'Use hand-held rounded retractors near the carotid sheath'], ['Put a self-retaining retractor on the carotid sheath', 'Dissect out onto the transverse processes', 'Retract the cord or pull hard on a nerve root'])
  ],
  mistakes: [
    ['Retractor blade lateral to the longus colli', 'The trachea, oesophagus and recurrent laryngeal nerve are then pressed by the blade and can be injured.', 'Elevate the longus colli subperiosteally and put the retractors underneath each muscle, or use rounded hand-held retractors (Hoppenfeld ch. 6).'],
    ['Wandering laterally onto the transverse processes', 'The sympathetic chain and stellate ganglion lie on the longus colli, so Horner syndrome can follow; the vertebral artery lies in the foramen.', 'Stay midline on the vertebral body and take the longus colli off the bone subperiosteally only as far as needed.'],
    ['Wrong level', 'The cervical facet joints and interspaces are tiny, so a large part of the neck may be dissected for nothing.', 'Needle in the spinous process or vertebral body and a lateral radiograph before you commit (Hoppenfeld ch. 6).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 6, text and figures.',
  refs: ['hop4-ch6'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; no comparison of outcomes between approaches, and no operative fixation techniques.',
    'The anterior approach to the upper cervical spine (transoral or retropharyngeal) is not in this chapter and is not described here.',
    'Not cross-checked against Rockwood, AO or a spine surgery text.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch6'], blocks: [
      ifthen('Cervical spine', [
        ['Disc, uncovertebral osteophyte, anterior lip, body tumour, osteomyelitis, abscess, biopsy at C3 to T1', 'Anterior approach', 'Direct view of the bodies and disc spaces; interbody fusion with graft goes through the same wound.'],
        ['Laminectomy or laminoplasty, posterior fusion, facet dislocation, root exploration, some herniated discs', 'Posterior midline, subaxial', 'Quick, safe access to the posterior elements of the whole cervical spine; extensile.'],
        ['Posterior fusion or wiring of C1-2, exposure of the arch of C1', 'Posterior approach to C1-2', 'Carry the incision to the occiput if needed; the same midline can be extended down to the sacrum.']
      ], H6),
      table('Limits', ['Approach', 'Limit'], [
        ['Anterior', 'C3 to T1 only; cannot be extended; left or right side is a choice (the right recurrent nerve is slightly more at risk)'],
        ['Posterior subaxial', 'Skin is thick and the scar broad; the vertebral artery lies well in front of the facet joints, so keep to the laminae and facets'],
        ['Posterior C1-2', 'Cord and vertebral artery both close; no retraction of the cord']
      ], H6),
      p('Single source: no disagreement to show. Fixation and decision-making for each injury are on the spine fracture pages.'),
      link('/topic/trauma-spine-cervical-guide', 'Cervical spine injuries'),
      link('/topic/cervical-myelopathy', 'Cervical myelopathy'),
      link('/topic/trauma-approach-thoracic-guide', 'Approaches: thoracic spine and ribs'),
      link('/topic/trauma-approach-lumbar-guide', 'Approaches: lumbar spine')
    ] },
    { id: 'anterior', title: 'Anterior approach (C3 to T1)', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-cx-an-body', 'Longus colli split and retracted: the vertebral body and disc exposed, retractors under the muscle.', HOP('6-76', '321')),
      facts(
        ['Exposes the anterior vertebral bodies from C3 to T1: discs and uncinate processes, interbody fusion, tumour, osteomyelitis, biopsy and abscess drainage.', 'Hoppenfeld ch. 6.'],
        ['Landmarks: hyoid C3, thyroid cartilage C4-5, cricoid ring and carotid tubercle (Chassaignac) at C6. A transverse skin-crease incision at the level is cosmetically best.', 'Hoppenfeld ch. 6.'],
        ['The left recurrent laryngeal nerve ascends between trachea and oesophagus; the right hooks round the subclavian artery and crosses to the midline low in the neck, so it is slightly more vulnerable; some surgeons therefore operate from the left.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-cx-an-land', 'Palpable landmarks of the neck in front: hyoid C3, thyroid cartilage C4-5, cricoid and carotid tubercle at C6.', HOP('6-82', '328')),
      fig('tr-ap-cx-an-pos', 'Supine with a small sandbag between the shoulder blades; head turned away from the incision.', HOP('6-70', '316')),
      fig('tr-ap-cx-an-inc', 'Oblique skin-crease incision at the level, from the midline to the back edge of sternocleidomastoid.', HOP('6-71', '317')),
      fig('tr-ap-cx-an-plat', 'Platysma split along its fibres.', HOP('6-72', '318')),
      fig('tr-ap-cx-an-scm', 'Fascia incised just in front of the sternocleidomastoid.', HOP('6-73', '318')),
      fig('tr-ap-cx-an-sheath', 'Sternocleidomastoid and carotid sheath retracted laterally, strap muscles and thyroid medially; pretracheal fascia cut medial to the sheath.', HOP('6-74', '319')),
      fig('tr-ap-cx-an-longus', 'Prevertebral fascia and the longus colli; the muscle is split in the midline.', HOP('6-75', '320')),
      how(['Position', 'Supine, roll between the scapulae, head turned away, table raised 30 degrees to reduce venous bleeding, arm padded at the side; halter traction may be set up if distraction is needed.']),
      how(['Superficial', 'Inject dilute adrenaline if you wish; split the platysma, find the anterior border of sternocleidomastoid, retract it and the carotid sheath laterally and the strap muscles, trachea and oesophagus medially.']),
      how(['Deep', 'The superior and inferior thyroid arteries may limit the plane above C3-4 and sometimes need ligating. Split the longus colli in the midline with cautery, lift it subperiosteally and retract each half laterally. Mark the level with a needle and take a lateral film.']),
      fig('tr-ap-cx-an-xs', 'Cross-section at C5: every layer from skin to cord, and the position of the carotid sheath, vertebral artery and longus colli.', HOP('6-77', '323')),
      fig('tr-ap-cx-an-d-rln', 'Dissection with the sternocleidomastoid and strap muscles removed: the recurrent laryngeal nerve in the groove between trachea and oesophagus.', HOP('6-79', '325')),
      fig('tr-ap-cx-an-d-symp', 'Carotid sheath removed: sympathetic chain lies on the longus colli; inferior thyroid artery crosses the field.', HOP('6-80', '326')),
      fig('tr-ap-cx-an-d-va', 'Longus colli and longus capitis removed: the vertebral artery in the foramen of the transverse process.', HOP('6-81', '327')),
      warn('Recurrent laryngeal nerve: put the retractors well under the medial edge of the longus colli. Sympathetic chain and stellate ganglion (Horner syndrome): stay subperiosteal from the midline and avoid the transverse processes. Inferior thyroid artery: if cut it retracts behind the carotid sheath.'),
      p('Enlarging: take the longus colli origins off the body subperiosteally, but not too far laterally because of the sympathetic chain. No self-retaining retractor on the carotid sheath; use rounded hand-held retractors.')
    ] },
    { id: 'posterior', title: 'Posterior approach to the subaxial spine', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-cx-po-lam', 'Both sides stripped; the laminae and spinous process exposed in the midline.', HOP('6-55', '301')),
      facts(
        ['Most commonly used cervical approach: posterior fusion, laminectomy or laminoplasty, tumour, facet dislocation, root exploration and some herniated discs.', 'Hoppenfeld ch. 6.'],
        ['Prone, head in tongs (Mayfield or similar) and in a few degrees of flexion to open the interspinous spaces; sitting is possible but is linked with air embolism.', 'Hoppenfeld ch. 6.'],
        ['C2, C7 and T1 spinous processes are the palpable landmarks; C7 and T1 are easily confused, so put a needle marker in the spinous process at the pathology and take a film.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-cx-po-pos', 'Prone in head tongs, neck slightly flexed.', HOP('6-50', '298')),
      fig('tr-ap-cx-po-inc', 'Straight midline incision centred on the marked spinous process.', HOP('6-51', '299')),
      fig('tr-ap-cx-po-fascia', 'Fascia incised in the midline; the third occipital nerve lies close.', HOP('6-52', '299')),
      fig('tr-ap-cx-po-musc', 'Paracervical muscles stripped subperiosteally from the spinous processes with a Cobb elevator or cautery.', HOP('6-54', '300')),
      fig('tr-ap-cx-po-disc', 'After the laminectomy: root retracted gently to show a herniated disc.', HOP('6-58', '303')),
      how(['Superficial', 'Straight down the midline through the nuchal ligament to the spinous processes; cauterise the venous plexuses crossing the midline; strip the muscles subperiosteally on one side (disc) or both (fusion) out to the facets.']),
      how(['Deep', 'Remove the ligamentum flavum from the leading edge of the lamina below, protect the dura with a flat instrument, then do a partial or complete laminectomy until the blue-white dura shows. Epidural veins can bleed, mostly between cord and vertebral body.']),
      fig('tr-ap-cx-po-xs', 'Cross-section: the vertebral artery lies well in front of the facet joints, so work on the laminae and facets.', HOP('6-64', '310')),
      warn('Never retract the cord; if enough bone is taken both medially and laterally the root does not need to be pulled. Stray from the midline and the muscle bleeds heavily. In spina bifida the canal can be entered by mistake.')
    ] },
    { id: 'c12', title: 'Posterior approach to C1-2', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-cx-c12-musc', 'Paracervical muscles removed from C1 and C2: the arch of C1, the lamina of C2 and the atlanto-occipital membrane.', HOP('6-68', '314')),
      facts(
        ['Midline from the external occipital protuberance down about 6 to 10 cm; internervous and extensile (left and right paracervical muscles, posterior rami).', 'Hoppenfeld ch. 6.'],
        ['The ring of C1 lies further forward than the C2 spinous process and the C1-2 facets about an inch in front of those at C2-3.', 'Hoppenfeld ch. 6.'],
        ['A wide elevator keeps the dissection on bone, so the canal is not breached.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-cx-c12-inc', 'Midline incision from the external occipital protuberance (inion) distally.', HOP('6-65', '311')),
      fig('tr-ap-cx-c12-fascia', 'Fascia incised; the third occipital nerve lies lateral to the midline.', HOP('6-66', '312')),
      fig('tr-ap-cx-c12-nuchal', 'Nuchal ligament split to the C2 spinous process; side view shows C1 lying in front of the C2 spine.', HOP('6-67', '313')),
      fig('tr-ap-cx-c12-memb', 'Posterior atlanto-axial and atlanto-occipital membranes; a wire is passed under the arch of C1.', HOP('6-69', '314')),
      fig('tr-ap-cx-c12-va', 'Suboccipital muscles, third occipital nerve, greater occipital nerve and the vertebral artery behind the atlanto-occipital joint.', HOP('6-62', '308')),
      how(['Dissection', 'Fascia and nuchal ligament to the C2 spinous process, extend up to the occiput and down to C3, remove the muscles from the posterior elements with a wide elevator; the ligamentum flavum and posterior atlanto-occipital membrane rarely need removing: separating them from bone usually lets you pass a wire under the arch of C1.']),
      warn('Vertebral artery: crosses behind the atlanto-occipital joint and pierces the lateral angle of the posterior atlanto-occipital membrane; do not go lateral on C1. Greater occipital (C2) and third occipital (C3) nerves cross the field: midline dissection spares them. Do not retract the cord.')
    ] }
  ]
});
