import { ATLAS_KNEE_FIG, INSALL_FIG, MRIBOOK_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const AT = (fg: string, pg: string) => ATLAS_KNEE_FIG(1, 'Vermesan D, Prejbeanu R', fg, pg);
const INS = (fg: string, pg: string) => INSALL_FIG(fg, pg);

/* ------------------------------------------------------------------ K1 */
export const scopyKneeView = pack({
  id: 'scopy-knee-view-guide', title: 'The Knee Seen Through the Scope, Compartment by Compartment', place: 'scopyKneeAnat', updated: '2026-12-23',
  summary: 'What a normal knee looks like on the monitor, compartment by compartment, with probe checks, plicae, the popliteal tendon, the notch and the Outerbridge grades',
  aliases: ['normal arthroscopic anatomy', 'arthroscopic anatomy knee', 'monitor view knee', 'suprapatellar pouch', 'medial gutter', 'lateral gutter', 'plica', 'medial patellar plica', 'infrapatellar plica', 'ligamentum mucosum', 'popliteal hiatus', 'popliteus tendon', 'discoid meniscus', 'synovitis', 'probe the meniscus', 'intercondylar notch', 'normal ACL arthroscopy', 'Outerbridge arthroscopic', 'chondral flap'],
  badges: ['Atlas ch. 1', 'Insall & Scott ch. 1'],
  basis: 'Atlas of Knee Arthroscopy ch. 1 (Vermesan, Prejbeanu) · Insall & Scott Surgery of the Knee, 6th ed., ch. 1 (Anatomy)',
  tagline: 'Know the normal picture first. A plica, the popliteal tendon, a discoid rim or synovitis around the ACL can all look like disease to someone who has not seen them before.',
  stats: [
    ['0 to IV', 'Outerbridge grades to name cartilage at the worst area', 'op', 'Insall & Scott ch. 1, Fig. 1.15: panels show grade 0 to IV and a chondral flap.'],
    ['3', 'Plicae you will meet: infrapatellar, medial patellar, suprapatellar', 'info', 'Insall & Scott ch. 1, Fig. 1.41.'],
    ['2', 'Views of the notch: knee near extension and at 90°', 'info', 'Atlas ch. 1, Fig. 1.15 shows the normal ACL in both positions.'],
    ['~50%', 'Popliteal bursa that communicates with the joint', 'warn', 'Insall & Scott ch. 1: the popliteal bursa communicates with the joint in about half of knees.']
  ],
  look: [
    ['Pouch, gutters and kneecap first. Normal synovium is a thin translucent layer.', 'Insall & Scott ch. 1, Fig. 1.40.'],
    'Each meniscus on its top and under surface, and the back of the medial meniscus with the probe'
  ],
  act: [
    ['Probe every meniscus and the ACL. Do not decide by sight alone.', 'Atlas ch. 1, Figs. 1.11 to 1.16 show probing of both surfaces, the posterior horn, the lateral meniscus and the ACL.'],
    ['Look at the knee near extension and at 90° of flexion when you judge the notch.', 'Atlas ch. 1, Fig. 1.15.'],
    ['Name cartilage damage with the Outerbridge grade of the worst area.', 'Insall & Scott ch. 1, Fig. 1.15.']
  ],
  flags: [
    ['Calling a normal structure a lesion: plica, popliteal tendon, discoid rim.', 'Insall & Scott ch. 1 Figs. 1.37 and 1.41; Atlas ch. 1 Fig. 1.8.'],
    ['Synovitis around a normal ACL can hide it or look like a tear.', 'Atlas ch. 1, Fig. 1.16: synovitis around normal, well-structured ACLs, tested by pulling with a probe.'],
    ['A thick medial patellar plica with a worn edge is the one that matters.', 'Insall & Scott ch. 1, Fig. 1.41: thickening along its margin from irritation against the femoral condyle.']
  ],
  numbers: ['Outerbridge: 0 white and smooth; I softening; II small fissure and fibrillation; III extensive fibrillation; IV erosion to bone (Insall & Scott Fig. 1.15).', 'Popliteal bursa joins the joint in about 50% (Insall & Scott ch. 1).'],
  key: [
    ['Probe what you see. A meniscus can look intact on its top surface and be torn underneath.', 'Atlas ch. 1 shows probing of both the tibial and femoral surfaces (Fig. 1.11).'],
    ['The popliteal tendon passes through a gap in the lateral meniscus rim. That gap is normal.', 'Insall & Scott ch. 1: the capsular attachment of the lateral meniscus is interrupted at the popliteal hiatus.'],
    ['A discoid lateral meniscus is a known variant. Check it with the probe.', 'Atlas ch. 1, Fig. 1.8.']
  ],
  glance: [
    cards('What normal looks like', ['Droplet', 'Synovium', 'Thin and translucent', 'ok'], ['Layers', 'Cartilage', 'White, smooth, no softening under the probe', 'ok'], ['Link', 'ACL', 'Fibres fan out to the tibia. The PCL origin lies behind it', 'info'], ['AlertTriangle', 'Not disease', 'Plica, popliteal hiatus, discoid rim', 'warn']),
    sequence('Look, then probe', 'Pouch and gutters', 'Kneecap and trochlea', 'Medial compartment', 'Notch', 'Lateral compartment', 'Probe menisci and ACL', 'Name cartilage grade'),
    dodont(['Probe both surfaces of each meniscus', 'Check the popliteal tendon before calling a lateral tear', 'Pull the ACL with a probe'], ['Call a plica a tear', 'Grade cartilage by colour alone', 'Judge the notch in one position only'])
  ],
  mistakes: [
    ['Calling the popliteal hiatus a peripheral lateral meniscus tear', 'The tendon passes between the rim and the capsule here, so the rim is free of the capsule. This is normal.', 'Know the hiatus (Fig. 1.37). Look for the tendon, and only call a tear if the rim itself is split.'],
    ['Judging the ACL by sight with synovitis in front of it', 'Synovitis can surround normal ligaments and hide them. The ACL may be fine, or its fibres may be torn behind the swelling.', 'Pull the ACL with a probe from the anterior portal (Atlas Fig. 1.16) and look at the lateral wall of the notch.'],
    ['Probing only the top of the meniscus', 'An under-surface tear is missed.', 'Probe both the femoral and tibial surfaces and the posterior horn (Atlas Figs. 1.11 and 1.12).']
  ],
  from: 'Atlas of Knee Arthroscopy ch. 1; Insall & Scott Surgery of the Knee, 6th ed., ch. 1.',
  refs: ['atlas-knee-ch1', 'insall-6e-ch1'],
  verify: [
    'Outerbridge grade II and III use different size limits in different sources: this app’s classification page gives about 1.3 cm, and Insall & Scott ch. 9 gives 1.5 cm. We do not quote a size here; see the Outerbridge page.',
    'This page shows the normal picture only. Tear patterns on the monitor are on the meniscus and ACL pages that follow.'
  ],
  parts: [
    { id: 'pouch-gutters', title: 'Pouch, gutters and kneecap', blocks: [
      p('The first look inside is the suprapatellar pouch. Then the gutters and the joint between the kneecap and the femur. This order is on the portals page. This page tells you what each place looks like when it is normal.'),
      quickFig('scopy-atlas-normal-medial-meniscus', 'Arthroscopic views of a normal medial meniscus, through the anteromedial and the anterolateral portal.', AT('1.7', '9')),
      fig('scopy-ins-suprapatellar-pouch', 'Arthroscopic view of the suprapatellar pouch. A thin layer of translucent synovium covers the inside surfaces.', INS('1.40', '21')),
      fig('scopy-atlas-medial-gutter-pf', 'The medial gutter through the anteromedial portal, and the patellofemoral joint. Check for chondral damage and for how the kneecap tracks.', AT('1.13', '15')),
      fig('scopy-ins-plicae', 'Plicae. (A) Infrapatellar plica (ligamentum mucosum) between the notch and the fat pad. (B) Large medial patellar plica between the medial femoral condyle and the patella. (C) Thick edge of a large medial patellar plica, from irritation on the condyle. (D) A suprapatellar plica can close off the pouch.', INS('1.41', '22')),
      link('/topic/scopy-portals-guide', 'Portals and the order of looking')
    ] },
    { id: 'medial', title: 'Medial compartment', blocks: [
      p('Normal medial meniscus is C-shaped and attached to the capsule all the way round. Its back horn is wider than its front horn.'),
      fig('scopy-atlas-probe-medial-meniscus', 'Probing the medial meniscus on its tibial and femoral surfaces.', AT('1.11', '14')),
      fig('scopy-atlas-posterior-horn-medial', 'Inspecting the posterior horn and the insertion of the medial meniscus with the probe.', AT('1.12', '15')),
      fig('scopy-ins-deep-mcl-meniscus', '(A) Tibial plateau: the C-shaped medial meniscus has a continuous attachment to the capsule, and the deep MCL attaches to the periphery of its mid-body. (B) Arthroscopic view of the deep MCL, a thickening of the medial capsule, at the probe tip.', INS('1.34', '18'))
    ], more: [
      table('Medial meniscus, as seen', ['Feature', 'What to expect', 'Source'], [
        ['Shape', 'Almost a semicircle, triangular in cross-section, posterior horn wider than the anterior horn', 'Insall & Scott ch. 1'],
        ['Rim', 'Attached to the capsule all round; the deep MCL is a thickening of the capsule attached to its mid-body', 'Insall & Scott ch. 1, Fig. 1.34'],
        ['Front attachment', 'About 7 mm in front of the ACL margin; can be thin. The transverse ligament joins the two front horns.', 'Insall & Scott ch. 1']
      ], 'Insall & Scott ch. 1. For the zones, blood supply and roots see the meniscus anatomy page.'),
      link('/topic/scopy-meniscus-anatomy-guide', 'Meniscus anatomy: zones, blood supply, roots')
    ] },
    { id: 'lateral', title: 'Lateral compartment and the popliteal tendon', blocks: [
      p('The lateral meniscus is nearly circular and covers more of the plateau than the medial one. Its rim is open at the popliteal hiatus, where the popliteal tendon goes into the joint. This is normal.'),
      fig('scopy-atlas-normal-lateral-meniscus', 'A normal lateral meniscus. There is no capsular attachment around the part of the popliteal tendon that lies inside the joint. A discoid lateral meniscus (a variant) is checked with a probe.', AT('1.8', '10')),
      fig('scopy-atlas-lateral-meniscus-popliteus', 'Front horn of the lateral meniscus. The popliteal tendon is seen at the back of the outer rim. The top surface of the meniscus is checked with the probe.', AT('1.14', '15')),
      fig('scopy-ins-popliteal-hiatus', 'Popliteal hiatus. (A) Dissection: the popliteal tendon passes deep to the LCL through the hiatus. (B) and (C) Arthroscopic views with the lateral meniscus lifted, and the tendon between the meniscus rim and the capsule. (D) Sagittal MRI: the popliteus tendon behind the lateral meniscus.', INS('1.37', '20'))
    ], more: [
      warn('The popliteal bursa communicates with the joint in about half of knees (Insall & Scott ch. 1). A bursa that fills is not always a cyst.')
    ] },
    { id: 'notch', title: 'The notch and the ACL', blocks: [
      p('Look at the notch from both portals, with the knee near extension and then at 90°. A normal ACL has its fibres fanning out to the tibia, and the PCL origin is behind it.'),
      fig('scopy-atlas-notch-acl', 'The intercondylar notch from the anterolateral and the medial portal: a normal ACL with the knee close to extension and at 90° of flexion.', AT('1.15', '16')),
      fig('scopy-atlas-acl-synovitis-probe', 'Synovitis around normal, well-structured ACLs, seen from the anterolateral and the medial portal. The ligament is tested by pulling on it with a probe.', AT('1.16', '16')),
      fig('scopy-ins-acl-normal-arthro', 'Arthroscopic view of a normal ACL. The fibres fan out distally, forward and medially to insert on the tibia. The PCL origin can be seen behind the ACL.', INS('1.48', '25')),
      link('/topic/scopy-cruciates-guide', 'Cruciate anatomy and function')
    ] },
    { id: 'cartilage', title: 'Cartilage: what each grade looks like', blocks: [
      p('Grade the worst area. The panels below are all arthroscopic views from Insall & Scott. For the full table use the Outerbridge page in Tools.'),
      fig('scopy-ins-cartilage-arthroscopic', 'Arthroscopic views of articular cartilage. (A to D) Normal, white, smooth cartilage (Outerbridge 0) in the medial, lateral and patellofemoral compartments. (E, F) Softening with indentation at the probe tip (grade I). (G) Small fissure and fibrillation (grade II). (H, I) Extensive fibrillation of tibial plateau and patella (grade III). (J, K) Erosion to subchondral bone (grade IV). (L) A chondral flap tear: the probe tip is deep to a flap of delaminated cartilage.', INS('1.15', '10')),
      link('/classifications/outerbridge', 'Outerbridge grade', 'In Tools, Classifications')
    ] }
  ]
});

/* ------------------------------------------------------------------ K2 */
export const scopyCruciates = pack({
  id: 'scopy-cruciates-guide', title: 'Cruciate Ligaments: Anatomy and Function', place: 'scopyKneeAnat', updated: '2026-12-23',
  summary: 'ACL and PCL: bundles, footprints, what each restrains in flexion and extension, blood supply, and how they look at arthroscopy and on MRI',
  aliases: ['ACL anatomy', 'PCL anatomy', 'anteromedial bundle', 'posterolateral bundle', 'AM bundle', 'PL bundle', 'cruciate footprint', 'femoral footprint', 'tibial footprint', 'ligament of Humphry', 'ligament of Wrisberg', 'meniscofemoral ligament', 'empty wall sign', 'primary restraint anterior translation', 'restraint to posterior translation'],
  badges: ['Insall & Scott ch. 1', 'Atlas ch. 1'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1 (Anatomy) · Atlas of Knee Arthroscopy ch. 1',
  tagline: 'The ACL has two bundles that tighten at different angles. The PCL is the strongest restraint in the knee and is tight in flexion.',
  stats: [
    ['38 mm', 'Mean ACL length, 11 mm wide', 'info', 'Insall & Scott ch. 1.'],
    ['AM + PL', 'ACL bundles: AM tightens in flexion, PL in extension', 'op', 'Insall & Scott ch. 1, Fig. 1.50.'],
    ['~86%', 'Share of the restraint to anterior drawer that the ACL provides', 'info', 'Insall & Scott ch. 1, quoting cutting studies.'],
    ['~95%', 'Share of the restraint to posterior translation that the PCL provides', 'warn', 'Insall & Scott ch. 1, quoting Butler.']
  ],
  look: [
    ['Look at the lateral wall of the notch for the ACL origin. A bare wall is the empty wall sign.', 'Insall & Scott ch. 1, Fig. 1.53.'],
    'Look behind the ACL for the PCL origin and the meniscofemoral ligaments'
  ],
  act: [
    ['Link the test to the bundle: Lachman at 30° for the PL bundle, drawer at 90° for the AM bundle.', 'Insall & Scott ch. 1: isolated AM failure affects the drawer more, PL failure affects the Lachman more.'],
    ['Check the PCL at arthroscopy and on MRI when the knee has been hit from the front or hyperextended.', 'Insall & Scott ch. 1: that is the usual mechanism of PCL injury.']
  ],
  flags: [
    ['Chronic PCL injury: medial compartment cartilage wear in 90%.', 'Insall & Scott ch. 1, quoting Insall.'],
    ['An ACL that looks in continuity at arthroscopy can still be partly torn.', 'Insall & Scott ch. 1: arthroscopy is the gold standard for partial tears, so probe it.'],
    ['A meniscofemoral ligament can be mistaken for a PCL fibre or a tear.', 'Insall & Scott ch. 1, Fig. 1.36: Humphry in front of the PCL, Wrisberg behind it.']
  ],
  numbers: ['ACL: 38 mm long, 11 mm wide. Maximum tensile strength about 1725 ± 270 N.', 'PCL: 38 mm long, 13 mm wide.', 'ACL femoral origin: AM at about 10:30, PL at about 9:30 on the lateral wall.'],
  key: [
    ['The AM bundle tightens as the knee flexes and the PL bundle as it comes to extension.', 'Insall & Scott ch. 1, Fig. 1.50: the femoral origin of the PL bundle moves forward in flexion and the bundles cross.'],
    ['The ACL is the main restraint to the anterior drawer. The PCL is the main restraint to posterior translation.', 'Insall & Scott ch. 1.'],
    ['Cutting the LCL and popliteus as well as the PCL raises posterior translation further.', 'Insall & Scott ch. 1, cutting studies.']
  ],
  glance: [
    cards('Which bundle, which test', ['Hand', 'Lachman, 30°', 'Affected more when the PL bundle fails', 'op'], ['Hand', 'Drawer, 90°', 'Affected more when the AM bundle fails', 'op'], ['Link', 'PCL', 'Tight in flexion, about 95% of posterior restraint', 'warn'], ['Zap', 'PL bundle', 'Also resists rotation', 'info']),
    dodont(['Probe the ACL for partial tears', 'Look at the origin on the lateral wall', 'Check the PCL when the mechanism fits'], ['Trust a ligament “in continuity”', 'Mix up the meniscofemoral ligaments with the PCL'])
  ],
  mistakes: [
    ['Calling a partial ACL tear intact because the ligament is in continuity', 'The remaining fibres may be lax, and the knee can still give way.', 'Probe the ligament and compare with the Lachman and drawer. Arthroscopy is the gold standard for partial tears (Insall & Scott ch. 1).'],
    ['Taking the ligament of Humphry or Wrisberg for a PCL tear or an anterior horn problem', 'It passes in front of or behind the PCL and ends on the lateral meniscus, so it can look like an extra band.', 'Know the two ligaments (Fig. 1.36). Follow the band to its attachment on the posterior horn of the lateral meniscus.'],
    ['Missing the PCL in a knee that was hit from the front', 'The ACL gets the attention, and the PCL tear is left, with later medial compartment wear.', 'Look at the PCL on the MRI and at arthroscopy, and examine with the posterior drawer and the sag sign.']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1; Atlas of Knee Arthroscopy ch. 1.',
  refs: ['insall-6e-ch1', 'atlas-knee-ch1', 'mri-ortho-knee'],
  verify: [
    'Percentages for restraint (86% and 95%) come from cutting studies as quoted in Insall & Scott ch. 1. We did not open the original studies.',
    'Insall & Scott describes two functional ACL bundles. We did not enter the double-bundle against single-bundle debate here; it belongs on the ACL surgery pages.'
  ],
  parts: [
    { id: 'acl', title: 'ACL: where it runs and what it does', blocks: [
      p('The ACL runs from the inner side of the lateral femoral condyle to the tibia, in front of and lateral to the medial tibial tubercle. A slip goes to the front horn of the lateral meniscus.'),
      quickFig('scopy-ins-acl-pcl-notch', '(A) ACL and (B) PCL. (C) Anatomic specimen from the front: ACL (a), ligament of Humphry (h) and PCL (p) from front to back. (D) Arthroscopic view of the notch contents: ligamentum mucosum, PCL and ACL (probe behind the ACL).', INS('1.46', '24')),
      fig('scopy-ins-acl-bundles-flexion', 'Diagram of the ACL in extension and flexion. In extension the PL bulk is taut. In flexion the AM band is tight and the PL bulk is relaxed.', INS('1.50', '26')),
      facts(
        ['Two functional bundles, AM and PL, that are not isometric through the range of motion.', 'Insall & Scott ch. 1.'],
        ['The ACL is supplied by the middle and inferior genicular arteries, outside the synovium.', 'Insall & Scott ch. 1.'],
        ['Collagen is about 90% type I and 10% type III.', 'Insall & Scott ch. 1.']
      )
    ], more: [
      fig('scopy-ins-cruciate-femoral-footprint', 'Attachments of the ACL and PCL to the femur (diagram with measurements from Girgis, Marshall and Al Monajem, 1975).', INS('1.47', '25')),
      fig('scopy-ins-cruciate-tibial-footprint', 'Attachments of the ACL and PCL to the tibia (same source).', INS('1.49', '25')),
      table('ACL: what it holds, by test', ['Test', 'Flexion', 'More affected when', 'Source'], [
        ['Lachman', '30°', 'PL bundle fails', 'Insall & Scott ch. 1'],
        ['Anterior drawer', '90°', 'AM bundle fails', 'Insall & Scott ch. 1']
      ], 'The PL bundle also takes part in resisting internal and external rotation.')
    ] },
    { id: 'pcl', title: 'PCL: strong, tight in flexion', blocks: [
      p('The PCL runs from the outer face of the medial femoral condyle to a hollow on the back of the tibia and up to 1 cm onto the posterior tibia. A slip goes to the back horn of the lateral meniscus.'),
      fig('scopy-ins-pcl-flexion', 'Posterior cruciate ligament. In flexion the bulk of the ligament is tight, in extension it is relaxed.', INS('1.56', '28')),
      facts(
        ['The PCL gives about 95% of the restraint to posterior translation. It is almost twice as strong as the ACL.', 'Insall & Scott ch. 1, quoting Butler and others.'],
        ['Usual mechanism: a fall or blow on the front of the flexed knee, or hyperextension.', 'Insall & Scott ch. 1.'],
        ['Chronic PCL deficiency often goes with medial compartment cartilage wear: 90% in one series.', 'Insall & Scott ch. 1, quoting Insall.']
      )
    ], more: [
      fig('scopy-ins-meniscofemoral-lig', 'Meniscofemoral ligaments. (A) The ligament of Humphry arises from the posterior horn of the lateral meniscus and passes in front of the PCL. (B, C) The ligament of Wrisberg passes behind the PCL. (D) Sagittal MRI: Wrisberg behind the PCL.', INS('1.36', '19')),
      p('One or the other meniscofemoral ligament is found in 71 to 100% of cadavers, and Wrisberg is the more constant (Insall & Scott ch. 1).')
    ] },
    { id: 'seen', title: 'How the cruciates look when torn', blocks: [
      p('At arthroscopy a complete ACL tear often leaves a stump and a bare lateral wall of the notch, called the empty wall sign. On MRI, torn fibres show a wavy contour or an abnormal signal, and haemorrhage around the ligament.'),
      fig('scopy-ins-arthro-acl-tear', 'Arthroscopic views of ACL tears. (A) A large partial proximal tear with a few intact fibres. (B) Complete tear with the stump retracted medially and the empty wall sign. (C) Close-up of the empty wall sign.', INS('1.53', '27')),
      link('/topic/scopy-mri-ligament-guide', 'Cruciates on MRI')
    ] }
  ]
});

/* ------------------------------------------------------------------ K3 */
export const scopyMeniscusAnatomy = pack({
  id: 'scopy-meniscus-anatomy-guide', title: 'Meniscus Anatomy: Zones, Blood Supply, Roots and Load', place: 'scopyKneeAnat', updated: '2026-12-23',
  summary: 'Shape, attachments, roots, structure of the fibres, blood supply and what the meniscus does, and what that means for repair against removal',
  aliases: ['meniscus anatomy', 'meniscal anatomy', 'meniscus vascularity', 'red-red zone', 'red-white zone', 'white-white zone', 'meniscal root', 'posterior root', 'transverse ligament', 'coronary ligament', 'meniscotibial', 'meniscofemoral ligament', 'popliteal hiatus', 'meniscus function', 'hoop stress', 'meniscectomy', 'Fairbank changes', 'meniscal healing'],
  badges: ['Insall & Scott ch. 1', 'DeLee & Drez ch. 1', 'Atlas ch. 2'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1 · DeLee & Drez Orthopaedic Sports Medicine, 4th ed., ch. 1 (tissue physiology) · Atlas of Knee Arthroscopy ch. 2',
  tagline: 'Only the outer edge has a blood supply. That one fact decides which tears can heal, and why the root matters as much as the body.',
  stats: [
    ['25–30%', 'Lateral meniscus that has a blood supply; about 30% for the medial', 'op', 'DeLee & Drez ch. 1: peripheral 25 to 30% of the lateral and about 30% of the medial meniscus are vascular.'],
    ['65–75%', 'Water by weight', 'info', 'DeLee & Drez ch. 1.'],
    ['3.5 cm', 'Length of the medial meniscus, almost a semicircle', 'info', 'Insall & Scott ch. 1.'],
    ['up to 1 cm', 'Movement of the lateral meniscus, which is the more mobile one', 'ok', 'Insall & Scott ch. 1: displacement up to 1 cm, which may explain why lateral injuries are fewer.']
  ],
  look: [
    ['The root: firmly attached in front of the PCL insertion. A root tear loosens the whole meniscus.', 'Insall & Scott ch. 1: root tears destabilise the meniscus and go with extrusion on MRI.'],
    'The lateral rim at the popliteal hiatus: open, with no direct collateral ligament attachment'
  ],
  act: [
    ['Match the plan to blood supply: outer-edge tears can heal, inner-zone tears do not.', 'DeLee & Drez ch. 1: tears in the vascular region heal and tears in the avascular region do not.'],
    ['Treat a posterior medial root tear as a load problem and not only as a tear.', 'Insall & Scott ch. 1: the theory is that it gives the same change as total meniscectomy, and repair appears to improve function.']
  ],
  flags: [
    ['Regrowth after peripheral resection is not normal meniscus.', 'DeLee & Drez ch. 1.'],
    ['The transverse intermeniscal ligament can be taken for a tear on sagittal MRI.', 'Insall & Scott ch. 1, Fig. 1.33.'],
    ['After meniscectomy, osteophytes, a flat femoral condyle and joint narrowing follow (Fairbank).', 'Insall & Scott ch. 1.']
  ],
  numbers: ['Medial meniscus: about 3.5 cm long, posterior horn wider than anterior horn.', 'Blood supply: peripheral 25 to 30% (lateral) and about 30% (medial) (DeLee & Drez).', 'Meniscofemoral ligament (Humphry or Wrisberg) found in 71 to 100% of cadavers (Insall & Scott).'],
  key: [
    ['The meniscus carries load, fits the two surfaces, spreads synovial fluid and stops impingement.', 'Insall & Scott ch. 1.'],
    ['The medial meniscus back horn is a wedge against forward slide in an ACL-deficient knee. The lateral does not do this.', 'Insall & Scott ch. 1.'],
    ['Traumatic tears are common in the young. Degenerative tears are common after 40 and often start with no injury.', 'DeLee & Drez ch. 1.']
  ],
  glance: [
    cards('Meniscus at a glance', ['Droplet', 'Outer third', 'Has blood supply. Can heal.', 'ok'], ['Ban', 'Inner part', 'No blood supply. Does not heal.', 'danger'], ['Anchor', 'Roots', 'Hold the meniscus in place', 'op'], ['Activity', 'Function', 'Load sharing and stability', 'info']),
    dodont(['Preserve meniscus where it can heal', 'Check the root in a posterior tear', 'Think of extrusion as a sign'], ['Treat all tears alike', 'Expect regrown tissue to work like the original'])
  ],
  mistakes: [
    ['Assuming every meniscal tear heals if it is sewn', 'Only tears in the vascular outer zone can heal. Inner-zone tears have no blood supply.', 'Judge the tear by where it lies. Use the zone, the pattern and the age of the patient to decide (see the meniscus repair pages when they are released).'],
    ['Forgetting that the root holds the whole meniscus', 'A root tear lets the meniscus move out of the joint, so it cannot share load, and cartilage wears early.', 'Look for the root and for extrusion on MRI and at arthroscopy. Repair when it is suitable.'],
    ['Reading regrown tissue after a meniscectomy as normal meniscus', 'It is not the same tissue and does not do the same work.', 'Preserve what you can. Do not count on regrowth.']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1; DeLee & Drez, 4th ed., ch. 1; Atlas of Knee Arthroscopy ch. 2.',
  refs: ['insall-6e-ch1', 'delee-4e-basic', 'atlas-knee-ch1'],
  verify: [
    'Blood supply percentages differ in the literature, and we quote DeLee & Drez ch. 1. The DeLee & Drez chapters on meniscal repair were not supplied, so repair rules on zones are left for the meniscus pages.',
    'The “theory” that a root tear acts like total meniscectomy is stated that way in Insall & Scott. We kept the word.',
    'We left out red-red, red-white and white-white zone names until a source describing them has been opened.'
  ],
  parts: [
    { id: 'shape', title: 'Shape and attachments', blocks: [
      p('The two menisci are not the same. The medial one is almost a semicircle. The lateral one is almost a full circle and covers more of the plateau.'),
      quickFig('scopy-ins-tibial-plateau-menisci', 'Superior aspect of the tibial plateau, showing the menisci and their attachments.', INS('1.32', '17')),
      table('Medial against lateral', ['', 'Medial', 'Lateral'], [
        ['Shape', 'Almost a semicircle, about 3.5 cm long, triangular in cross-section, back horn wider than front horn', 'Almost circular, covers more of the plateau'],
        ['Rim', 'Attached all round. Deep MCL ties it to the femur at mid-body. Coronary (meniscotibial) ligament a few mm below the surface.', 'Interrupted at the popliteal hiatus. No direct collateral ligament attachment.'],
        ['Horns', 'Anterior horn about 7 mm in front of the ACL margin. Root firmly attached in front of the PCL insertion.', 'Horns close together. Front horn next to the ACL. Back horn in front of the medial back horn.'],
        ['Mobility', 'Less mobile. Semimembranosus sends a part to the posteromedial meniscus.', 'More mobile, up to 1 cm. Up to half of popliteus fibres attach to it.']
      ], 'Insall & Scott ch. 1.')
    ], more: [
      fig('scopy-ins-deep-mcl-meniscus', '(A) The C-shaped medial meniscus has a continuous attachment to the capsule. The deep MCL (d) attaches to its periphery. Laterally the popliteus tendon (p) enters the joint at the popliteal hiatus, where the lateral meniscus (l) is not attached to the capsule. (B) Arthroscopic view of the deep MCL.', INS('1.34', '18')),
      fig('scopy-ins-mri-transverse-lig', '(A) Axial MRI: the transverse intermeniscal ligament joins the anterior horns. (B) Sagittal MRI: the join between the transverse ligament and the anterior horn can be taken for a tear.', INS('1.33', '17')),
      fig('scopy-ins-meniscofemoral-lig', 'Meniscofemoral ligaments. Humphry in front of the PCL, Wrisberg behind it.', INS('1.36', '19')),
      fig('scopy-ins-semimembranosus', 'Semimembranosus: direct insertion on the posteromedial tibia, an extension deep to the superficial MCL, and the oblique popliteal ligament.', INS('1.69', '36'))
    ] },
    { id: 'fibres-blood', title: 'Fibres and blood supply', blocks: [
      p('Surface fibres run randomly and are mostly type II collagen. Deeper, large type I bundles run around the meniscus like a hoop. Radial tie fibres, more abundant at the back, bind the bundles together (DeLee & Drez ch. 1).'),
      facts(
        ['Only the outer 25 to 30% of the lateral meniscus and about 30% of the medial meniscus has a blood supply, from a capillary network fed by the geniculate arteries.', 'DeLee & Drez ch. 1.'],
        ['Nerve supply is also at the outer edge, mostly at the horns.', 'DeLee & Drez ch. 1.'],
        ['Tears in the vascular region can heal. Tears in the avascular region do not.', 'DeLee & Drez ch. 1.'],
        ['Meniscus “regrown” after peripheral resection is not normal tissue.', 'DeLee & Drez ch. 1.']
      ),
      warn('A repair decision needs the zone of the tear, the pattern, the stability of the knee and the age. This page gives only the anatomy.')
    ] },
    { id: 'function', title: 'What it does, and what its loss costs', blocks: [
      facts(
        ['Load transmission, fit between femur and tibia, spread of synovial fluid, and protection against impingement.', 'Insall & Scott ch. 1.'],
        ['The back horn of the medial meniscus acts as a wedge against forward slide of the tibia in an ACL-deficient knee. The lateral meniscus does not.', 'Insall & Scott ch. 1.'],
        ['After meniscectomy, Fairbank changes appear: osteophytes, a flattened femoral condyle, and a narrower joint space.', 'Insall & Scott ch. 1.'],
        ['Traumatic tears are more common in young people. Degenerative tears are more common after 40, often complex or horizontal, often with no remembered injury.', 'DeLee & Drez ch. 1.']
      ),
      p('Root tears of the medial meniscus: the root is firmly attached in front of the PCL insertion. A tear leaves the meniscus unattached, and extrusion appears on MRI. The theory is that this gives the same change in function as total meniscectomy, and repair seems to improve function and may lessen early arthritis (Insall & Scott ch. 1).'),
      link('/topic/scopy-mri-meniscus-guide', 'Meniscus on MRI: tears, roots and pitfalls')
    ], more: [
      pearl('The Atlas notes that a long delay to ACL reconstruction raises the risk of medial meniscal and cartilage injury. More than 12 months greatly raises the risk of a medial meniscal tear, and about 5 months doubles it (Atlas ch. 2).'),
      p('Medial tears are more common overall, but the lateral meniscus is the one more often torn with an acute ACL rupture (Atlas ch. 2).')
    ] }
  ]
});

/* ------------------------------------------------------------------ K4 */
export const scopyCorners = pack({
  id: 'scopy-corners-guide', title: 'Medial, Posteromedial and Posterolateral Corners', place: 'scopyKneeAnat', updated: '2026-12-23',
  summary: 'The layers of the medial and lateral knee, the superficial and deep MCL, the five semimembranosus insertions, the LCL, popliteus, fabellofibular and arcuate ligaments, and the ALL',
  aliases: ['medial collateral ligament', 'MCL', 'superficial MCL', 'deep MCL', 'posterior oblique ligament', 'posteromedial corner', 'posterolateral corner', 'PLC', 'LCL', 'lateral collateral ligament', 'popliteus tendon', 'fabellofibular ligament', 'arcuate ligament', 'oblique popliteal ligament', 'anterolateral ligament', 'ALL', 'Segond fracture', 'Warren and Marshall layers', 'Seebacher layers', 'semimembranosus'],
  badges: ['Insall & Scott ch. 1'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1 (Anatomy: medial and lateral layers) · MRI for Orthopaedic Surgeons ch. 8 (The Knee)',
  tagline: 'The superficial MCL is the main restraint to valgus. On the lateral side, the LCL, popliteus and arcuate complex work together against varus, external rotation and posterior translation.',
  stats: [
    ['3', 'Layers on the medial side (Warren and Marshall)', 'info', 'Insall & Scott ch. 1.'],
    ['5', 'Semimembranosus insertions on the posteromedial corner', 'op', 'Insall & Scott ch. 1.'],
    ['4.6 cm', 'Average distance of the superficial MCL insertion below the joint line', 'info', 'Insall & Scott ch. 1.'],
    ['11–72%', 'ALL fully seen on 1.5 T MRI', 'warn', 'Insall & Scott ch. 1: the ALL is seen fully in only 11 to 72% of knees on 1.5 T.']
  ],
  look: [
    ['MCL: superficial layer is the main valgus restraint. The deep MCL is a weak secondary restraint.', 'Insall & Scott ch. 1.'],
    'Posterolateral corner: LCL, popliteus tendon and the fabellofibular and arcuate ligaments, together'
  ],
  act: [
    ['Think of the corners as a group. LCL, PCL and the popliteal–arcuate complex act together against varus, external rotation and posterior translation.', 'Insall & Scott ch. 1.'],
    ['Check the common peroneal nerve and use coronal oblique MRI for the posterolateral corner.', 'MRI for Orthopaedic Surgeons ch. 8.']
  ],
  flags: [
    ['A Segond fracture is an avulsion of the ALL and signals an ACL tear.', 'Insall & Scott ch. 1; MRI for Orthopaedic Surgeons ch. 8 lists it among the secondary signs of ACL tear.'],
    ['A complete MCL tear is usually treated without surgery, while a complete LCL tear is a surgical injury.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['The popliteal bursa communicates with the joint in about half of knees.', 'Insall & Scott ch. 1.']
  ],
  numbers: ['Superficial MCL insertion about 4.6 cm below the joint line, behind the pes anserinus.', 'Fabellofibular and arcuate both present in 67%; fabellofibular only 20%; arcuate only 13%.', 'Popliteus tendon about 2.5 cm; up to half its fibres attach to the lateral meniscus.'],
  key: [
    ['The superficial MCL has parallel fibres in front and oblique fibres behind. The anterior fibres are tight from 0 to 90° and tightest at 45 to 90°.', 'Insall & Scott ch. 1.'],
    ['The popliteus unlocks the knee by turning the femur externally.', 'Insall & Scott ch. 1.'],
    ['The ALL controls internal rotation, mostly beyond 35°.', 'Insall & Scott ch. 1.']
  ],
  glance: [
    cards('Medial and lateral at a glance', ['Link', 'Superficial MCL', 'Main valgus restraint', 'op'], ['Anchor', 'Deep MCL', 'Capsular thickening. Weak restraint.', 'info'], ['Zap', 'LCL', 'Varus restraint, with popliteal–arcuate complex', 'op'], ['Activity', 'Popliteus', 'Unlocks the knee', 'ok']),
    dodont(['Look at all layers on the side that is injured', 'Check the peroneal nerve in lateral injuries'], ['Treat the MCL and LCL as the same injury', 'Ignore a Segond fracture'])
  ],
  mistakes: [
    ['Calling a complete MCL and a complete LCL tear the same problem', 'A complete MCL tear is treated without surgery, while a complete LCL injury is a surgical one.', 'Grade the ligament and treat each side by its own rule (MRI for Orthopaedic Surgeons ch. 8).'],
    ['Looking only at the LCL in a lateral injury', 'The popliteus, the fabellofibular and the arcuate ligaments work with it. Missing them leaves rotatory and posterior laxity.', 'Name each structure on the MRI with coronal oblique images, and examine with the dial and reverse pivot tests.'],
    ['Taking a Segond fracture for a trivial avulsion', 'It marks an ALL avulsion and goes with an ACL tear.', 'Look for the ACL and for a meniscal tear when you see it.']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1; MRI for Orthopaedic Surgeons ch. 8.',
  refs: ['insall-6e-ch1', 'mri-ortho-knee'],
  verify: [
    'The layer systems (Warren and Marshall on the medial side, Seebacher on the lateral side) are taken as described in Insall & Scott ch. 1. We did not compare them with other anatomy books.',
    'Percentages for the fabellofibular and arcuate ligaments and for how often the ALL is seen on MRI are as quoted in Insall & Scott ch. 1, and we could not open the original studies.',
    'We left out the treatment of corner injuries. It belongs on later pages.'
  ],
  parts: [
    { id: 'medial', title: 'Medial side: three layers', blocks: [
      p('On the medial side, layer 1 is the fascia over the sartorius. Layer 2 holds the superficial MCL. Layer 3 is the capsule, with the deep MCL.'),
      quickFig('scopy-ins-medial-layer2', '(A) Medial aspect of the knee, layer 2. (B) Dissection of the medial knee with the pes tendons retracted, showing the anterior parallel fibres (a) and the posterior oblique fibres (p) of the superficial MCL.', INS('1.64', '32')),
      fig('scopy-ins-medial-layer3', 'Medial aspect of the knee, layer 3.', INS('1.66', '34')),
      fig('scopy-ins-deep-mcl-dissection', 'Dissections of the medial knee. (A) The superficial MCL sectioned and retracted to show the deep MCL (d) and capsule (c). (B) Fibres of the deep MCL from the femur to the periphery of the meniscus, with the superficial MCL (s) sectioned.', INS('1.67', '34')),
      facts(
        ['The superficial MCL starts at the medial epicondyle and ends about 4.6 cm below the joint line, behind the pes tendons.', 'Insall & Scott ch. 1.'],
        ['It is the main restraint to valgus. The deep MCL is a weak secondary restraint.', 'Insall & Scott ch. 1.']
      )
    ], more: [
      fig('scopy-ins-semimembranosus', '(A) The superficial MCL has been sectioned to show the direct semimembranosus insertion on the posteromedial tibia and its extension under the MCL. (B, C) The oblique popliteal ligament crosses the posterior capsule to the lateral femoral condyle.', INS('1.69', '36')),
      p('Semimembranosus has five insertions on the posteromedial corner: the direct tibial, one deep to the MCL, one to the oblique fibres, a part that turns back to the capsule over the meniscus, and the oblique popliteal ligament (Insall & Scott ch. 1).'),
      p('The MPFL gives 50 to 60% of the restraint to lateral patellar dislocation in the first 20 to 30° of flexion. The patellomeniscal ligament gives 10 to 20% (Insall & Scott ch. 1).')
    ] },
    { id: 'lateral', title: 'Lateral side: the posterolateral corner', blocks: [
      p('Seebacher’s layers: layer 1 is the iliotibial band and biceps. Layer 2 is the retinaculum. Layer 3 is the capsule, which has a superficial lamina (the LCL and the fabellofibular ligament) and a deep lamina (the coronary and arcuate ligaments). The inferior lateral geniculate artery runs between the laminae.'),
      fig('scopy-ins-posterolateral-dissection', 'Dissections of the posterolateral knee. (A) Layer 3 with the LCL (l) inserting deep to the biceps (b) on the fibular head. (B) The lateral gastrocnemius retracted to show the fabellofibular (f) and arcuate (a) ligaments, with the inferior lateral geniculate artery between them.', INS('1.72', '38')),
      facts(
        ['The LCL runs from the lateral epicondyle to the fibular head and blends with the biceps.', 'Insall & Scott ch. 1.'],
        ['Both fabellofibular and arcuate ligaments are present in 67%; fabellofibular alone in 20%; arcuate alone in 13%.', 'Insall & Scott ch. 1.'],
        ['The popliteus tendon is about 2.5 cm long, from the lateral femoral condyle. Its main job is to unlock the knee by external rotation of the femur. Up to half its fibres attach to the lateral meniscus.', 'Insall & Scott ch. 1.'],
        ['LCL, PCL and the popliteal–arcuate complex act together against varus, external rotation and posterior translation.', 'Insall & Scott ch. 1.']
      )
    ], more: [
      fig('scopy-ins-popliteal-hiatus', 'Popliteal hiatus: dissection, arthroscopic views and sagittal MRI.', INS('1.37', '20')),
      fig('scopy-ins-lateral-all', '(A) Lateral aspect of the knee, layer 3. (B to D) The ALL on coronal T1-weighted MRI: a fibrous structure surrounded by fat, typically 1 to 3 mm thick, just in front of the femoral attachment of the LCL.', INS('1.71', '37')),
      p('The ALL lies in front of the LCL origin and controls internal rotation, mostly beyond 35°. A Segond fracture is an avulsion of the ALL. It is fully seen on 1.5 T MRI in only 11 to 72% of knees (Insall & Scott ch. 1).')
    ] },
    { id: 'mri', title: 'The corners on MRI', blocks: [
      p('Use coronal oblique images for the posterolateral corner and look at the common peroneal nerve (MRI for Orthopaedic Surgeons ch. 8).'),
      fig('scopy-mri-plc-lcl-biceps', 'Coronal fat-suppressed T2 MRI of a right knee: tears of the fibular collateral ligament (LCL) and of the biceps femoris tendon at the fibular head.', MRIBOOK_FIG('8.26', '180')),
      fig('scopy-mri-pmc-mcl', 'Coronal fat-suppressed T2 MRI in an MCL sprain: the deep and superficial components of the MCL complex are separated by fluid and oedema.', MRIBOOK_FIG('8.28', '181')),
      link('/topic/scopy-mri-ligament-guide', 'Ligaments and corners on MRI')
    ] }
  ]
});
