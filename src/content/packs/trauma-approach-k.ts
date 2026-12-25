import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H6 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 6 (The Spine).';

export const traumaApproachK = pack({
  id: 'trauma-approach-lumbar-guide', title: 'Approaches: Lumbar Spine', place: 'traumaApproachK', updated: '2026-12-25',
  summary: 'Surgical exposures of the lumbar spine: the posterior midline approach (and the minimal-access tube version) for discs, roots, laminectomy and fusion; the anterior transperitoneal and retroperitoneal approaches for L4 to S1; and the anterolateral retroperitoneal approach for the upper lumbar bodies. Position, incision, layers, dangers, with the book figures.',
  aliases: ['posterior approach lumbar spine', 'lumbar discectomy approach', 'laminectomy approach', 'microdiscectomy tube', 'minimal access lumbar approach', 'anterior approach lumbar spine', 'alif approach', 'transperitoneal approach l5 s1', 'retroperitoneal approach lumbar', 'anterolateral approach lumbar spine', 'presacral plexus', 'retrograde ejaculation approach', 'ureter injury lumbar approach', 'wiltse', 'lumbar spine exposure'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 6 (single anatomical source)',
  tagline: 'Behind for the canal, roots and posterior elements; in front for the bodies and discs. In front, the vessels, ureter and presacral nerves decide how you work.',
  stats: [
    ['Posterior', 'The most common lumbar approach: midline, extensile, splits the erector spinae as one unit', 'info', 'Hoppenfeld ch. 6, posterior approach to the lumbar spine.'],
    ['Iliac crest line', 'A line across the highest points of the iliac crests crosses the L4-5 interspace; only a rough guide, confirm with a needle and film', 'warn', 'Hoppenfeld ch. 6.'],
    ['Transperitoneal', 'Usually kept for L5-S1; L4-5 needs the great vessels mobilised', 'warn', 'Hoppenfeld ch. 6, anterior approach.'],
    ['Retroperitoneal', 'Can expose from the lower T11 to S1', 'info', 'Hoppenfeld ch. 6, anterior retroperitoneal approach.']
  ],
  look: [
    'Where is the pathology: posterior elements, canal and root (behind), or body, disc and front of the column (in front)?',
    'Which level: L5-S1 below the aortic bifurcation, L4-5 at the bifurcation, upper lumbar higher',
    'Is a general or vascular surgeon needed for the front? The book advises help for the occasional user'
  ],
  act: [
    'Behind: prone, abdomen free, midline from the spinous process above to the one below, subperiosteal muscle strip in one layer',
    'Front L5-S1: supine, midline or transverse lower abdominal incision, between the recti or retroperitoneal, protect presacral nerves',
    'Upper levels and spinal infection: anterolateral flank incision, retroperitoneal, from the 12th rib to the rectus'
  ],
  flags: [
    'Never cut the lumbar vessels flush with the aorta: tie them away from it',
    'Do not use bipolar cautery loosely in front of L5-S1: the presacral plexus matters for sexual function',
    'Place a needle and take a film to confirm the level before you commit'
  ],
  numbers: ['Trendelenburg 30 degrees for the transperitoneal exposure', 'Umbilicus is opposite L3-4 on average, but varies with body weight'],
  key: [
    ['Posterior: the plane is the midline between the two erector spinae muscles, segmentally supplied by the posterior rami, so some branches can be lost without denervating the muscle.', 'Hoppenfeld ch. 6, posterior lumbar approach.'],
    ['Anterior transperitoneal: midline between the abdominal muscles supplied by T7 to T12 intercostal nerves, so it can be extended from xiphisternum to symphysis.', 'Hoppenfeld ch. 6, anterior transperitoneal approach.'],
    ['Anterolateral retroperitoneal: no internervous plane; the three flank muscles are split in line with the skin and denervation is not significant because they are supplied segmentally.', 'Hoppenfeld ch. 6, anterolateral approach.']
  ],
  glance: [
    cards('Lumbar approaches', ['Posterior', 'Discs, roots, laminectomy, fusion, pedicles', 'Segmental lumbar vessels bleed; ligament of the dura', 'info'], ['Anterior', 'L4 to S1 discs, fusion, infection, tumour', 'Great vessels, left ureter, presacral plexus, iliolumbar vein', 'warn'], ['Anterolateral', 'Upper and mid lumbar bodies, psoas abscess', 'Genitofemoral nerve, ureter, vena cava on the right', 'warn']),
    dodont(['Keep the abdomen free in the prone position', 'Gentle blunt dissection in front of L5-S1, all tissue moved as one layer', 'Identify the ureter by gently stroking it for peristalsis'], ['Cut a lumbar vessel flush with the aorta', 'Retract the iliac veins hard: thrombosis', 'Enter the psoas muscle when looking for an abscess before finding its fascia'])
  ],
  mistakes: [
    ['Abdomen compressed in the prone position', 'Pressure on the abdomen fills the epidural venous plexus and the field bleeds.', 'Bolsters longitudinally under the sides, abdomen entirely free so the plexus drains into the vena cava (Hoppenfeld ch. 6).'],
    ['Lumbar vessel cut flush with the aorta', 'A slipped tie leaves a hole in the aorta that is very hard to control.', 'Dissect each segmental vessel along the vertebral waist and tie it away from the aorta (Hoppenfeld ch. 6).'],
    ['Wide dissection in front of L5-S1', 'The presacral parasympathetic plexus is damaged: sexual dysfunction.', 'Blunt, gentle dissection moving the soft tissue as a unit with the retroperitoneum; bipolar cautery only selectively (Hoppenfeld ch. 6).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 6, text and figures.',
  refs: ['hop4-ch6'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas; no comparison of outcomes between approaches, and no instrumentation or fusion techniques.',
    'Lateral transpsoas and oblique lumbar approaches are not in this chapter and are not described here.',
    'Not cross-checked against Rockwood, AO or a spine surgery text.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch6'], blocks: [
      ifthen('Lumbar spine', [
        ['Herniated disc, root exploration, laminectomy, posterior fusion, pedicle screws', 'Posterior midline approach', 'The commonest approach; extends up and down; the minimal-access tube version suits one level.'],
        ['L5-S1 fusion; L4-5 fusion with vessels mobilised', 'Anterior transperitoneal approach', 'Midline; L5-S1 lies below the aortic bifurcation and needs no vessel mobilisation.'],
        ['L5-S1 and L4-5 anteriorly when you want to avoid the peritoneal cavity', 'Anterior retroperitoneal approach (left)', 'Lateral border of the rectus; psoas, genitofemoral nerve and the iliac vessels in view.'],
        ['Mid and upper lumbar body, psoas abscess, tuberculosis, tumour', 'Anterolateral retroperitoneal approach', 'Flank incision, patient semilateral; may be done with general or vascular surgeon help at higher levels.']
      ], H6),
      table('Limits', ['Approach', 'Limit'], [
        ['Posterior', 'Segmental lumbar vessels bleed near the facets and transverse processes; midline only gives the posterior elements and canal'],
        ['Transperitoneal', 'Mobilising the great vessels at L4-5 has a high rate of venous thrombosis; usually left for L5-S1'],
        ['Anterolateral', 'Limited to the lower lumbar bodies; higher levels need rib resection and carry pleural and kidney risk']
      ], H6),
      p('Single source: no disagreement to show. Spine fracture decisions are on the spine fracture pages.'),
      link('/topic/trauma-spine-thoracolumbar-guide', 'Thoracolumbar spine injuries'),
      link('/topic/lumbar-disc-herniation', 'Lumbar disc herniation'),
      link('/topic/lumbar-spinal-stenosis', 'Lumbar spinal stenosis'),
      link('/topic/trauma-approach-thoracic-guide', 'Approaches: thoracic spine and ribs'),
      link('/topic/trauma-approach-cervical-guide', 'Approaches: cervical spine')
    ] },
    { id: 'posterior', title: 'Posterior approach (open)', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-lu-po-apoph', 'Muscles stripped to the laminae; the ligamentum flavum, facet capsule and the root in the cross-section.', HOP('6-4', '261')),
      facts(
        ['Access to the cauda equina and discs, spinous processes, laminae, facets and pedicles; extended up and down.', 'Hoppenfeld ch. 6.'],
        ['Prone with bolsters under the sides and abdomen free; shoulders at no more than 90 degrees abduction; pad the ulnar nerve at the elbow, the median at the wrist, and the common peroneal region at the fibula; hips flexed for decompression and neutral or slightly extended for fusion. Lateral position is the alternative.', 'Hoppenfeld ch. 6.'],
        ['The tip of the spinous process is cartilage in a young patient and can be split.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-lu-po-pos', 'Prone position with the abdomen free, and the lateral alternative.', HOP('6-1', '259')),
      fig('tr-ap-lu-po-inc', 'Midline incision over the spinous processes; the iliac crest line crosses L4-5.', HOP('6-2', '260')),
      fig('tr-ap-lu-po-musc', 'Paraspinal muscles stripped off the spinous process and lamina in one unit.', HOP('6-3', '260')),
      fig('tr-ap-lu-po-dura', 'Ligamentum flavum removed from the leading edge of the lower lamina; blue-white dura underneath.', HOP('6-6', '262')),
      fig('tr-ap-lu-po-cord', 'Blunt dissector along the dura to the floor of the canal.', HOP('6-7', '263')),
      fig('tr-ap-lu-po-root', 'Dura and nerve root retracted medially to show the herniated disc.', HOP('6-8', '264')),
      how(['Superficial', 'Midline through fat and fascia to the spinous process; one-layer subperiosteal strip with a Cobb elevator or cautery down to the facet; strip the capsule medial to lateral only if you must reach the transverse process.']),
      how(['Deep', 'Cut the ligamentum flavum at the top of the lower lamina, with epidural fat and dura beneath, find the root and retract dura and root medially to see the disc.']),
      fig('tr-ap-lu-xs', 'Cross-section at the level: the muscles, the segmental vessels and posterior rami beside the facet and the aorta in front.', HOP('6-13', '269')),
      warn('Segmental lumbar vessels run beside the facet joints between the transverse processes and bleed as you go lateral; cauterise. Their posterior primary rami run with them, but loss of some does not denervate the muscle.')
    ] },
    { id: 'mis', title: 'Minimal-access posterior approach (tube)', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-lu-po-mis', 'The tube against the lamina and medial facet; ligamentum flavum cut; root retracted; the disc.', HOP('6-9', '265')),
      facts(
        ['Prone on a radiolucent table, abdomen free; fluoroscopy to find the level; about 3 cm incision with a microscope for a single-level disc.', 'Hoppenfeld ch. 6.'],
        ['The tube splits the erector spinae fibres and abuts the lamina and medial facet; remove the lower lamina and flavum on the side; part of the medial facet can go to decompress the lateral recess.', 'Hoppenfeld ch. 6.'],
        ['The tube can be re-angled for a sequestered or far-lateral disc, or to decompress the contralateral stenosis; larger tubes for larger pathology.', 'Hoppenfeld ch. 6.']
      ),
      warn('Small incision means little tolerance for a wrong trajectory: a too-medial incision lets the spinous processes block the tube; excessive angle makes working and microscope targeting hard (a tilting table helps). Bleeding quickly hides the small port: haemostasis meticulously.')
    ] },
    { id: 'anterior', title: 'Anterior approach, transperitoneal and retroperitoneal', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-lu-tp-l5s1', 'L5-S1: posterior peritoneum opened over the sacral promontory; the middle sacral vessels, presacral plexus and the iliac vessels.', HOP('6-21', '276')),
      facts(
        ['Transperitoneal is usually for L5-S1; L4-5 needs mobilising the great vessels. Help from a general surgeon is sensible for the occasional user.', 'Hoppenfeld ch. 6.'],
        ['Supine; bladder emptied by a catheter; calf compression for thromboembolism; keep the iliac crest bare for graft if needed; Trendelenburg 30 degrees and pack the bowel above the pubis.', 'Hoppenfeld ch. 6.'],
        ['L5-S1 lies below the aortic bifurcation and can be exposed without mobilising great vessels; the middle sacral artery must be tied; for L4-5 mobilise the left iliac vessels to the right after tying the left fourth and fifth lumbar vessels.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-lu-tp-pos', 'Cross-section: transperitoneal, left retroperitoneal and right retroperitoneal paths to the lumbar spine.', HOP('6-14', '270')),
      fig('tr-ap-lu-tp-inc', 'Midline incision from just below the umbilicus to just above the symphysis, curving left of the umbilicus above.', HOP('6-15', '271')),
      fig('tr-ap-lu-tp-rect', 'Rectus sheath opened in the midline and the recti separated.', HOP('6-16', '272')),
      fig('tr-ap-lu-tp-perit', 'Peritoneum lifted with forceps and incised; take care not to incise the bladder dome.', HOP('6-18', '273')),
      fig('tr-ap-lu-tp-ret', 'Self-retaining retractor, bowel packed above, posterior peritoneum over the bifurcation.', HOP('6-20', '275')),
      fig('tr-ap-lu-tp-vessels', 'Great vessels and the sacral promontory with the common iliac vessels moved for the L4-5 and L5-S1 view.', HOP('6-22', '277')),
      how(['Retroperitoneal (mini)', 'Incision over the disc level (more distal for L5-S1); open the rectus sheath, retract the muscle laterally or medially, go behind it to the arcuate line, push the peritoneum medially to the psoas with genitofemoral nerve on it and the iliac artery medial; vein is behind the artery.']),
      fig('tr-ap-lu-rp-land', 'Landmarks for the retroperitoneal skin incision over L5.', HOP('6-23', '278')),
      fig('tr-ap-lu-rp-fascia', 'Rectus sheath opened and the muscle lifted to the dorsal fascia and arcuate line.', HOP('6-25', '278')),
      fig('tr-ap-lu-rp-psoas', 'Psoas, left common iliac artery and vein, middle sacral vessels and the anterior longitudinal ligament.', HOP('6-28', '279')),
      fig('tr-ap-lu-rp-sacral', 'Middle sacral vessels ligated and the iliac vessels retracted to expose the promontory and disc.', HOP('6-29', '280')),
      warn('Presacral plexus: dissect bluntly and move the soft tissue in front of the disc as one unit; sexual function depends on it. Middle sacral artery: ligate. Ureter: normally falls forward with the peritoneum; if in doubt, stroke it with non-toothed forceps to provoke peristalsis. Iliac veins: thin-walled, thrombose with hard retraction; ligate the iliolumbar vein before retracting the iliac vein at L4-5.')
    ] },
    { id: 'anterolateral', title: 'Anterolateral retroperitoneal approach', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-lu-al-plane', 'Transversus divided, peritoneum and retroperitoneal fat swept forward; the psoas fascia, genitofemoral nerve and ureter seen.', HOP('6-44', '293')),
      facts(
        ['Works on the lower lumbar vertebrae for infection (psoas abscess, spinal tuberculosis), tumour and anterior reconstruction.', 'Hoppenfeld ch. 6.'],
        ['Semilateral position 45 to 90 degrees or supine with the table tilted 45 degrees away; this lets the peritoneum fall away and avoids stretching the psoas.', 'Hoppenfeld ch. 6.'],
        ['Oblique flank incision from the posterior half of the 12th rib toward the lateral border of the rectus, midway between umbilicus and symphysis.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-lu-al-pos', 'Patient semilateral, away from the surgeon.', HOP('6-37', '288')),
      fig('tr-ap-lu-al-inc', 'Oblique flank incision from the 12th rib toward the rectus.', HOP('6-39', '290')),
      fig('tr-ap-lu-al-ext', 'External oblique split in line with its fibres.', HOP('6-40', '291')),
      fig('tr-ap-lu-al-tvs', 'Internal oblique and transversus abdominis divided in line with the skin incision.', HOP('6-42', '292')),
      fig('tr-ap-lu-al-ret', 'Peritoneum and contents retracted medially; lumbar vessels and the psoas in view.', HOP('6-45', '293')),
      fig('tr-ap-lu-al-vessels', 'Segmental lumbar branches of the aorta ligated so the aorta can be mobilised from the vertebral bodies.', HOP('6-46', '294')),
      how(['Deep', 'Identify the psoas fascia but do not enter the muscle. A psoas abscess can be felt and is entered from its lateral side, following the cavity to the infected disc. Without an abscess follow the psoas surface medially to the anterolateral vertebral body.']),
      how(['Vessels', 'Aorta and vena cava are tied to the waist of each body by lumbar vessels: tie them individually, never flush with the aorta, to mobilise the great vessels.']),
      warn('Sympathetic chain lies on the lateral vertebral body and medial psoas. Genitofemoral nerve lies on the front of the psoas fascia: preserve it. The vena cava can be injured if the peritoneum is pulled hard from the right; the ureter hangs from the peritoneum and falls forward with it.'),
      p('Enlarge by taking more latissimus fibres and the quadratus lumborum, and use chest-wound retractors. The approach is limited to the lower lumbar bodies; higher levels need rib resection and carry a risk to the pleura and kidney.')
    ] }
  ]
});
