import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H6 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 6 (The Spine).';

export const traumaApproachJ = pack({
  id: 'trauma-approach-thoracic-guide', title: 'Approaches: Thoracic Spine and Ribs', place: 'traumaApproachJ', updated: '2026-12-25',
  summary: 'Surgical exposures of the thoracic spine: the posterolateral costotransversectomy approach, the anterior transthoracic approach (T2 to T12), the posterior midline approach used for scoliosis and thoracolumbar fusion, and the posterolateral rib excision after scoliosis surgery. Position, incision, plane, dangers, with the book figures.',
  aliases: ['costotransversectomy', 'transthoracic approach spine', 'thoracotomy approach spine', 'posterior approach thoracic spine', 'scoliosis approach', 'rib hump excision', 'thoracoplasty approach', 'spinal tuberculosis approach', 'thoracic corpectomy approach', 'intercostal artery', 'pneumothorax after costotransversectomy', 'thoracic spine exposure'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 6 (single anatomical source)',
  tagline: 'Costotransversectomy is the limited back door, transthoracic is the unrivalled but dangerous front door, and the posterior midline is the safe workhorse for scoliosis and fusion.',
  stats: [
    ['Transthoracic', 'Unrivalled view of the front of the bodies from T2 to T12; seldom used because of its dangers', 'warn', 'Hoppenfeld ch. 6, anterior transthoracic approach.'],
    ['Costotransversectomy', 'Classic for tuberculous abscess drainage; poorer exposure than a thoracotomy but far less encroachment on the chest', 'info', 'Hoppenfeld ch. 6.'],
    ['Posterior midline', 'The most frequently used approach for scoliosis; truly internervous in the midline', 'info', 'Hoppenfeld ch. 6.'],
    ['Right side', 'Easier for the transthoracic approach because the aortic arch and aorta are avoided', 'info', 'Hoppenfeld ch. 6.']
  ],
  look: [
    'What do you need: abscess drainage or a limited anterolateral decompression (back door), full front of the bodies (transthoracic), or the posterior elements (midline)?',
    'Is the patient high risk for a thoracotomy? Costotransversectomy suits limited exposure in such patients',
    'Level: mark with a needle in a spinous process and take a lateral film; thoracic spinous processes are long and overlap the level below'
  ],
  act: [
    'Costotransversectomy: prone, curved incision 8 cm lateral to the midline over the diseased rib, resect rib and transverse process, enter the retropleural plane',
    'Transthoracic: lateral, arm over the head, incision from two fingerbreadths below the scapular tip toward the inframammary crease, enter through the fifth intercostal space for most levels',
    'Posterior midline: prone with bolsters, straight midline between C7-T1 and the gluteal cleft, subperiosteal strip distal to proximal'
  ],
  flags: [
    'The intercostal vessels and nerve lie under each rib: enter the pleura from the upper border of the rib',
    'Costotransversectomy can open the pleura: a sucking sound or a tear needs a chest tube after closure',
    'Use bolsters so the abdomen is free: the vertebral venous plexus drains to the vena cava and bleeding falls'
  ],
  numbers: ['Costotransversectomy incision 10 to 13 cm, 8 cm from the midline', 'Rib division 6 to 8 cm from the midline'],
  key: [
    ['Costotransversectomy has no true internervous plane: the trapezius and then the paraspinal muscles are cut; the paraspinal muscles are segmental, so no significant denervation occurs.', 'Hoppenfeld ch. 6.'],
    ['Transthoracic: no intermuscular plane, so bleeding is a problem; use cutting cautery. The cut ribs can serve as bone graft.', 'Hoppenfeld ch. 6.'],
    ['Posterior midline: the posterior primary rami do not cross the midline, so the plane is truly internervous.', 'Hoppenfeld ch. 6.']
  ],
  glance: [
    cards('Thoracic approaches', ['Costotransversectomy', 'TB abscess, partial body resection, limited anterior fusion', 'Intercostal artery, pleura, dura', 'warn'], ['Transthoracic', 'Infection, tumour, fusion, anterior decompression T2 to T12', 'Pleura, azygos, esophagus, great vessels, diaphragm', 'warn'], ['Posterior midline', 'Scoliosis, fusion, tumour, fracture fixation', 'Segmental vessels, posterior rami (low risk)', 'info']),
    dodont(['Cut the rib periosteum on its upper border', 'Free the anterior abdominal wall so the plexus drains', 'Involve a thoracic surgeon if you rarely do the transthoracic approach'], ['Strip the rib below its lower border without ligating the intercostal vessels', 'Dissect extensively around the body through costotransversectomy: the canal can be entered', 'Forget a chest tube after a torn pleura'])
  ],
  mistakes: [
    ['Pleura opened and not noticed', 'Costotransversectomy and anterolateral dissection can open the pleural cavity, giving a pneumothorax.', 'Blunt, careful retropleural dissection; a sucking sound or tear needs a chest tube after closure (Hoppenfeld ch. 6).'],
    ['Intercostal vessels torn while stripping the rib', 'The segmental intercostal arteries lie on the lower border of each rib and bleed.', 'Cut the periosteum on the upper border and strip superiorly; ligate any vessel that is cut (Hoppenfeld ch. 6).'],
    ['Dural tear in the canal', 'Extensive dissection around the vertebral body can enter the central canal.', 'If the dura is damaged it must be closed to prevent a CSF leak (Hoppenfeld ch. 6).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 6, text and figures.',
  refs: ['hop4-ch6'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas; no outcome comparison, no instrumentation or deformity correction technique.',
    'The thoracoabdominal and the thoracoscopic approaches are not in this chapter and are not described here.',
    'Not cross-checked against Rockwood, AO or a spine surgery text.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch6'], blocks: [
      ifthen('Thoracic spine', [
        ['Tuberculous or pyogenic abscess, limited partial body resection or anterolateral decompression, high-risk patient', 'Costotransversectomy (posterolateral)', 'Least encroachment on the chest; poorer exposure.'],
        ['Front of the thoracic bodies T2 to T12: infection, fusion, tumour, anterior decompression', 'Transthoracic approach', 'Unrivalled exposure; dangerous: a thoracic surgeon if you do it only occasionally.'],
        ['Scoliosis, posterior fusion, posterior tumour, fracture stabilisation', 'Posterior midline approach', 'Safe, avoids vital structures; extensile.'],
        ['Rib hump remaining after scoliosis surgery', 'Posterolateral rib excision', 'Through the midline wound centred on the apical rib.']
      ], H6),
      table('Limits', ['Approach', 'Limit'], [
        ['Costotransversectomy', 'Cannot be extended; enlarged by including adjacent ribs and vertebrae'],
        ['Transthoracic', 'Reaches T2 to T12; lower part may need the diaphragm released (arcuate ligament off L1) and then two cavities are in play'],
        ['Posterior midline', 'Skin is thick; muscle layers are three; can be extended one level up or down']
      ], H6),
      p('Single source: no disagreement to show.'),
      link('/topic/trauma-spine-thoracolumbar-guide', 'Thoracolumbar spine injuries'),
      link('/topic/thoracolumbar-fracture', 'Thoracolumbar fracture'),
      link('/topic/spinal-tb', 'Spinal tuberculosis'),
      link('/topic/trauma-approach-lumbar-guide', 'Approaches: lumbar spine'),
      link('/topic/trauma-approach-cervical-guide', 'Approaches: cervical spine')
    ] },
    { id: 'costo', title: 'Costotransversectomy', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-th-ct-xs', 'Rib cut and removed with the transverse process: the retropleural plane to the abscess beside the vertebral body.', HOP('6-88', '332')),
      facts(
        ['Developed to drain tuberculous abscesses; also partial vertebral body resection, limited anterior fusion and anterolateral cord decompression.', 'Hoppenfeld ch. 6.'],
        ['Prone with bolsters on each side of the rib cage so the chest can expand; drape widely; a gibbus can be a landmark; place a needle in the spinous process and take a lateral film.', 'Hoppenfeld ch. 6.'],
        ['Curved incision 10 to 13 cm, 8 cm lateral to the spinous process, centred over the rib involved.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-th-ct-inc', 'Incision centred on the rib to be resected.', HOP('6-83', '329')),
      fig('tr-ap-th-ct-musc', 'Trapezius split along its fibres over the rib; paraspinal muscles below.', HOP('6-84', '330')),
      fig('tr-ap-th-ct-rib', 'Muscle stripped from the rib subperiosteally; rib in cross-section with the intercostal vessels along its lower border.', HOP('6-86', '331')),
      how(['Rib and process', 'Divide the rib 6 to 8 cm from the midline, lift it, cut the remaining attachments and the costotransverse ligament and twist the medial end out; the field may flood with pus. Divide the transverse process at its junction with the lamina and pedicle for a wider view.']),
      how(['Deep', 'Enter the retropleural space by finger, peeling the parietal pleura off the vertebral body. This plane is safe only if the pleura is thickened by disease.']),
      warn('Intercostal arteries lie on the lower border of the rib: ligate if cut. Pneumothorax is possible: treat a sucking sound or a tear with a chest tube after closure. If the central canal is entered and the dura torn, close it to prevent a CSF leak.')
    ] },
    { id: 'transthoracic', title: 'Anterior transthoracic approach', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-th-tt-spine', 'Rib cage exposed after dividing latissimus dorsi and serratus anterior; the scapula elevated.', HOP('6-99', '341')),
      facts(
        ['Gives unrivalled exposure of the front of the vertebral bodies from T2 to T12 for infection, fusion, tumour resection with grafting, and anterior cord decompression.', 'Hoppenfeld ch. 6.'],
        ['Lateral position on a kidney rest, arm up on an airplane splint, pad in the dependent axilla, check the radial pulse and venous return; right side is easier because it avoids the aortic arch and aorta.', 'Hoppenfeld ch. 6.'],
        ['Incision from two fingerbreadths below the tip of the scapula, curving forward toward the inframammary crease and backward and up halfway between the spine and the medial scapular border; it usually overlies the seventh or eighth rib.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-th-tt-pos', 'Lateral position, arm above the head.', HOP('6-89', '333')),
      fig('tr-ap-th-tt-inc', 'Landmarks: scapular tip, medial border, spinous processes, inframammary crease; the incision.', HOP('6-90', '334')),
      fig('tr-ap-th-tt-lat', 'Latissimus dorsi divided in line with the skin incision.', HOP('6-91', '335')),
      fig('tr-ap-th-tt-ser', 'Serratus anterior divided down to the ribs.', HOP('6-92', '336')),
      fig('tr-ap-th-tt-rib', 'Scapula elevated; periosteum of the rib incised, intercostal muscles detached subperiosteally.', HOP('6-93', '337')),
      fig('tr-ap-th-tt-ics', 'Entering the chest from the upper border of the rib to spare the intercostal nerve and vessels; the rib spreader.', HOP('6-94', '338')),
      fig('tr-ap-th-tt-resect', 'Resecting the posterior three quarters of a rib for more exposure.', HOP('6-95', '338')),
      how(['Level', 'Use the fifth intercostal space unless the vertebrae are T10 to T12, then the sixth, because the scapula can override the healing site without clicking; rib resection gives a better view and graft.']),
      how(['Deep', 'Incise the pleura lateral to the oesophagus to retract it; ligate the intercostal vessels crossing the field; spread the ribs slowly.']),
      fig('tr-ap-th-tt-xs', 'Anterolateral thoracic spine: azygos vein, esophagus, aorta and intercostal vessels; the sympathetic chain lies by the rib heads.', HOP('6-100', '342')),
      warn('Azygos vein and esophagus lie in front of the bodies and must be mobilised. Intercostal vessels cross the field: ligate. At the lower end the diaphragm may need release from the arcuate ligament at L1: two body cavities are then in play; repair the diaphragm before closure.'),
      p('The incision cannot be extended; enlarge by resecting the next rib and spreading the cage further.')
    ] },
    { id: 'posterior', title: 'Posterior approach (scoliosis and fusion)', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-th-ps-tp', 'Both sides of the thoracic and lumbar column stripped out to the tips of the transverse processes.', HOP('6-107', '348')),
      facts(
        ['The approach used most for scoliosis surgery; also posterior fusion, posterior tumour removal and stabilisation of fractures.', 'Hoppenfeld ch. 6.'],
        ['Prone on long bolsters reaching the anterior superior iliac spines so the chest and abdomen are free; this empties the vertebral venous plexus into the vena cava and reduces bleeding.', 'Hoppenfeld ch. 6.'],
        ['Midline from C7 and T1 spinous processes (largest) to the gluteal cleft; in scoliosis the spinous processes may be rotated, but the incision still goes in the midline.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-th-ps-pos', 'Prone with bolsters: the chest wall and abdomen clear the table.', HOP('6-101', '343')),
      fig('tr-ap-th-ps-inc', 'Midline incision from C7-T1 to the gluteal cleft; a scalpel along a straight edge gives the line.', HOP('6-102', '344')),
      fig('tr-ap-th-ps-apoph', 'Spinous process apophysis split in a child and muscle stripped to each side.', HOP('6-103', '345')),
      fig('tr-ap-th-ps-strip', 'Paraspinal muscles stripped from the spinous processes and laminae distal to proximal along the fibres.', HOP('6-104', '346')),
      fig('tr-ap-th-ps-lam', 'Short rotators removed, laminae and facets exposed; segmental vessels perforate near the transverse processes.', HOP('6-106', '347')),
      fig('tr-ap-th-ps-xs', 'The three muscle layers of the back, the structure behind the midline dissection.', HOP('6-108', '350')),
      how(['Superficial', 'Palpate and count the spinous processes; Cobb elevators strip the muscle origins to each side; in children split the apophysis longitudinally.']),
      how(['Deep', 'Remove the short rotators from the base of the spinous process to the lamina edge, strip laterally onto the transverse processes; thoracic facets lie in the frontal plane, lumbar facets in the sagittal plane; the last rib, the facet direction and the first lumbar transverse process identify the T12-L1 level.']),
      warn('Segmental vessels coming from the aorta appear between the transverse processes and bleed as muscle is stripped: cauterise. The posterior primary rami run with them; loss of a single ramus is not harmful because of the overlap of innervation.')
    ] },
    { id: 'rib', title: 'Posterolateral rib excision', refs: ['hop4-ch6'], blocks: [
      quickFig('tr-ap-th-rib-3', 'Subperiosteal removal of the prominent ribs through the same midline wound.', HOP('6-114', '356')),
      facts(
        ['Used after scoliosis correction when ribs still protrude as a hump on the posterolateral chest.', 'Hoppenfeld ch. 6.'],
        ['Prone on longitudinal bolsters; the standard midline scoliosis incision is used; the internervous plane lies between trapezius (accessory nerve) and latissimus dorsi (thoracodorsal nerve).', 'Hoppenfeld ch. 6.'],
        ['The deeper iliocostalis is segmental, so splitting it longitudinally does not denervate it.', 'Hoppenfeld ch. 6.']
      ),
      fig('tr-ap-th-rib-1', 'Skin and subcutaneous tissue lifted and the dissection centred on the apical rib.', HOP('6-112', '355')),
      fig('tr-ap-th-rib-2', 'Muscle fibres of iliocostalis split along the rib.', HOP('6-113', '355')),
      p('Centre the dissection over the most prominent, apical rib and extend it laterally as far as the hump needs.')
    ] }
  ]
});
