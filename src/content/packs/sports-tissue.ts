import { APLEY_FIG, DELEE_SM_FIG, MRI_ORTHO_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const D1 = (f: string, pg: string) => DELEE_SM_FIG(1, 'Nakamura N, Rodeo SA, Alini M and colleagues', f, pg);
const D13 = (f: string, pg: string) => DELEE_SM_FIG(13, 'McCormack RG, Lopez CA', f, pg);

export const sportsTendinopathy = pack({
  id: 'sports-tendinopathy-guide', title: 'Tendinopathy: What It Is and How It Fails', place: 'sportsTendon', updated: '2026-12-24',
  summary: 'Why chronic tendon pain is degeneration and not inflammation, the five-part tendon injury grid, hypovascular sites, insertional compression, why healthy tendons rupture, and what MRI shows',
  aliases: ['tendinitis', 'tendinosis', 'tendonitis', 'tendinopathy', 'peritendinitis', 'angiofibroblastic hyperplasia', 'overuse tendon', 'jumper knee', 'tennis elbow', 'Achilles tendinopathy', 'rotator cuff tendinopathy', 'tendon rupture', 'degenerative tendon', 'insertional tendinopathy'],
  badges: ['DeLee & Drez ch. 1', 'MRI for Orthopaedic Surgeons ch. 4'],
  basis: 'DeLee & Drez 4e ch. 1 (tendon structure, injury, repair) · MRI for Orthopaedic Surgeons ch. 4',
  tagline: 'Chronic tendon pain is a degenerative problem, not an inflammatory one. That is why it is called tendinopathy. Know the site, the load and the age, and do not expect anti-inflammatories to fix it.',
  stats: [
    ['Degenerative', 'Biopsies of chronic tendon pain show degeneration, almost no inflammatory cells', 'info', 'DeLee ch. 1, tendon injury.'],
    ['Stronger than muscle', 'Healthy tendon is stronger than its muscle or junction', 'info', 'DeLee ch. 1.'],
    ['Most ruptures', 'Spontaneous ruptures show earlier degeneration on biopsy', 'warn', 'DeLee ch. 1.']
  ],
  look: [
    ['Age, repetitive load, and a hypovascular site (supraspinatus, Achilles) raise risk.', 'DeLee ch. 1: lack of blood flow and increasing age.'],
    ['Pain at the insertion (inferior pole of the patella) points to compression of the tendon at its origin.', 'DeLee ch. 1: insertional tendinopathy.']
  ],
  act: [
    ['Name the stage: peritendinitis, tendinosis, partial or total rupture. It sets the plan.', 'DeLee ch. 1: five-part Achilles classification.'],
    ['Do not rely on anti-inflammatories. Look at load, age, and site instead.', 'DeLee ch. 1: lesions are degenerative.']
  ],
  flags: [
    ['A tendon can be degenerate and painless, and then rupture in sport.', 'DeLee ch. 1: asymptomatic pathology precedes spontaneous rupture.'],
    ['Steroid near a tendon: large doses inhibit healing. See the injections section.', 'DeLee ch. 1.']
  ],
  numbers: ['Five-part grid: peritendinitis, tendinosis with peritendinitis, tendinosis alone, partial rupture, total rupture'],
  key: [
    ['Use the word tendinopathy. Human biopsies could not show inflammation inside the tendon substance.', 'DeLee ch. 1.'],
    ['Nirschl called the lesion angiofibroblastic hyperplasia: fibroblasts and atypical vessel-rich granulation tissue, with almost no acute inflammatory cells.', 'DeLee ch. 1.'],
    ['Lack of blood flow and ageing predispose. Tenocytes change shape next to areas of collagen degeneration, even in young patients.', 'DeLee ch. 1.']
  ],
  glance: [
    cards('Where it hurts', ['Activity', 'Achilles', 'Hypovascular zone', 'warn'], ['Dumbbell', 'Supraspinatus', 'Hypovascular zone', 'warn'], ['Bone', 'Patellar tendon', 'Compression at the inferior pole', 'info']),
    sequence('How a tendon fails', 'Repetitive overload', 'Cell and collagen change', 'Degeneration without inflammation', 'Partial tear', 'Rupture in sport'),
    dodont(['Call it tendinopathy', 'Stage it', 'Check load, age, site'], ['Treat it as simple inflammation', 'Inject steroid by habit', 'Ignore a painless degenerate tendon'])
  ],
  mistakes: [
    ['Calling every sore tendon tendinitis and giving an anti-inflammatory', 'The lesion is degenerative. Inflammatory cells are absent.', 'Think tendinopathy; look for load, age and blood supply (DeLee ch. 1).'],
    ['Assuming a healthy tendon ruptures from one big load', 'Biopsies show earlier degeneration in most ruptures.', 'Take a history of previous tendon pain and note that rupture can follow silent degeneration (DeLee ch. 1).'],
    ['Injecting steroid in the tendon', 'Large doses inhibit tendon healing.', 'Check the injections section for the site and technique (DeLee ch. 1).']
  ],
  from: 'DeLee & Drez 4e ch. 1 (Nakamura N, Rodeo SA, Alini M and colleagues); MRI for Orthopaedic Surgeons ch. 4 (Farber, Khanna, Fayad and colleagues).',
  refs: ['delee-4e-basic', 'mri-ortho-shoulder'],
  verify: [
    'The Cook and Purdam continuum model (reactive, disrepair, degenerative) was not in an opened source, so it is left out. Site-specific treatment pages (Achilles, patellar, elbow, cuff) follow when opened chapters are read.',
    'DeLee ch. 1 says the classification is not universal and some tendons lack a paratenon.',
    'Treatment of tendinopathy itself is not in ch. 1. This page does not give exercise or injection plans for it.'
  ],
  parts: [
    { id: 'what', title: 'What a tendon is, and what goes wrong', blocks: [
      quickFig('sp-tendon-structure', 'Structure of a tendon from tropocollagen to the peritendon (paratenon and epitenon).', D1('1-1', '4')),
      table('Five-part grid of tendon overuse injury', ['Stage', 'Meaning'], [
        ['1. Peritendinitis', 'Inflammation of the peritenon (paratenon and epitenon)'],
        ['2. Tendinosis with peritendinitis', 'Degeneration inside the tendon plus peritenon inflammation'],
        ['3. Tendinosis without peritendinitis', 'Degeneration of the tendon substance alone'],
        ['4. Partial rupture', 'Part of the tendon torn'],
        ['5. Total rupture', 'Complete tear']
      ], 'Source: DeLee & Drez ch. 1 (classification of Achilles tendon disorders). Some authors add a sixth, tendinitis.')
    ], more: [
      facts(
        ['Tendon has few cells and a lot of collagen, aligned along the tendon. That gives some of the highest tensile strength of any soft tissue.', 'DeLee ch. 1.'],
        ['Tendons with a paratenon get blood along their borders. Tendons in sheaths rely on the mesotenon (vincula) and on diffusion from synovial fluid.', 'DeLee ch. 1.'],
        ['Where a tendon meets bone, fibres pass through fibrocartilage and mineralised fibrocartilage. That spreads the force.', 'DeLee ch. 1, tendon-bone interface.']
      )
    ] },
    { id: 'why', title: 'Why tendons degenerate and rupture', blocks: [
      facts(
        ['Age: chronic tendon problems are commoner with age, and ageing tendon cells respond less.', 'DeLee ch. 1.'],
        ['Blood supply: areas of poor flow (supraspinatus, Achilles) may predispose to chronic tendinopathy or rupture.', 'DeLee ch. 1.'],
        ['Compression: at the origin on the inferior pole of the patella it may play a part in patellar tendinopathy (jumper’s knee).', 'DeLee ch. 1.'],
        ['Spontaneous rupture in sport: healthy tendon is the strong link. Most tendons that rupture already show degeneration, and degeneration can be silent.', 'DeLee ch. 1.']
      ),
      warn('A history of tendon pain before a sudden snap is common. Ask for it.')
    ] },
    { id: 'mri', title: 'What MRI shows', blocks: [
      fig('sp-cuff-tendinosis-mri', 'Sagittal oblique T2 MRI: high signal in the supraspinatus tendon without a defect, tendinosis (thin arrow). Fluid in the bursa is a separate finding (thick arrow).', MRI_ORTHO_FIG(4, 'Farber AJ, Khanna AJ, Fayad LM and colleagues', '4.16', '106')),
      facts(
        ['Normal cuff tendons are low signal on all sequences. Tendinosis: intermediate signal on T1 or proton density and no fluid signal on T2.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['Thickening and irregularity of the tendon are the other signs. Do not mistake the magic angle effect for disease.', 'MRI for Orthopaedic Surgeons ch. 4.']
      ),
      link('/topic/scopy-cuff-mri-guide', 'Rotator cuff MRI', 'Arthroscopy track: partial and full tears')
    ] }
  ]
});

export const sportsLigament = pack({
  id: 'sports-ligament-guide', title: 'Ligament Sprain: Strain, Rupture, Avulsion', place: 'sportsLigament', updated: '2026-12-24',
  summary: 'Sprain, strain and rupture; how ligaments heal; why an isolated MCL rupture is braced and moved; avulsion fragments; dislocation and subluxation care',
  aliases: ['sprain', 'ligament tear', 'ligament rupture', 'strained ligament', 'MCL sprain', 'ankle sprain', 'avulsion fracture ligament', 'joint instability', 'haemarthrosis', 'functional brace', 'ligament healing', 'dislocation subluxation'],
  badges: ['Apley ch. 23', 'DeLee & Drez ch. 1'],
  basis: 'Apley & Solomon 10e ch. 23 (injuries to joints) · DeLee & Drez 4e ch. 1 (ligament healing)',
  tagline: 'A strain is some fibres torn and the joint stays stable. A rupture is complete and the joint is unstable. Brace, move early, strengthen, and send avulsions with a large fragment to a surgeon.',
  stats: [
    ['1 to 2 weeks', 'Splint or locked brace, then a functional brace for an isolated MCL rupture', 'op', 'Apley ch. 23.'],
    ['Less fibrosis', 'Non-operative MCL care healed with better strength and less fibrosis', 'info', 'Apley ch. 23.'],
    ['2 weeks', 'Rest or immobilise a reduced dislocation until swelling settles', 'info', 'Apley ch. 23.']
  ],
  look: [
    ['Strain: painful, swollen, tender over the ligament, joint stable. Rupture: snap felt, rapid swelling (haemarthrosis), joint unstable.', 'Apley ch. 23.'],
    ['Test stability under anaesthesia if the acute exam is not possible. X-ray may show a flake of bone where the ligament pulls off.', 'Apley ch. 23.']
  ],
  act: [
    ['Strain: strap or brace but allow movement. Rest until acute pain settles, then active movement and strengthening.', 'Apley ch. 23.'],
    ['Isolated MCL rupture: splint or locked brace, then a functional brace at 1 to 2 weeks. Physio, then proprioception.', 'Apley ch. 23.']
  ],
  flags: [
    ['Avulsed ligament with a large bone fragment: refer for fixation.', 'Apley ch. 23.'],
    ['Intracapsular ligaments (ACL) often fail to heal, extracapsular ones usually do.', 'DeLee ch. 1.']
  ],
  numbers: ['Inflammation lasts 48 to 72 hours after most ligament injuries (DeLee ch. 1)'],
  key: [
    ['Forceful angulation tears the ligament rather than crushing bone. In old bone the bone may fail first. In a child the physis may fail.', 'Apley ch. 23.'],
    ['Joints most at risk are those the shape or the muscles do not protect well: knee, ankle, finger.', 'Apley ch. 23.'],
    ['Torn ligaments heal by scar. Support and early controlled movement give better scar than suturing in most knee ligaments.', 'Apley ch. 23.']
  ],
  glance: [
    cards('What kind of injury', ['CheckCircle2', 'Strain', 'Some fibres torn, joint stable', 'ok'], ['AlertTriangle', 'Rupture', 'Complete, joint unstable', 'danger'], ['Bone', 'Avulsion', 'Ligament holds, bone pulls off', 'warn']),
    sequence('Isolated MCL rupture', 'Splint or locked brace', 'Reduce swelling', '1 to 2 weeks: functional brace', 'Physio and proprioception', 'Reconstruct only if symptomatic laxity'),
    dodont(['Brace and move', 'Reattach large avulsion fragments', 'Strengthen the muscles'], ['Immobilise for weeks', 'Operate every complete tear', 'Ignore residual laxity that gives way'])
  ],
  mistakes: [
    ['Immobilising a sprain for weeks', 'Stiffness and weak scar. Early movement in a brace gave better healing.', 'Brace and allow movement (Apley ch. 23).'],
    ['Suturing every complete knee ligament tear', 'Isolated complete MCL ruptures often do better without surgery.', 'Support and move; operate for symptomatic laxity (Apley ch. 23).'],
    ['Missing the avulsion fragment', 'A large fragment can be fixed back with a good chance of healing.', 'Look for the bone flake on X-ray (Apley ch. 23).']
  ],
  from: 'Apley & Solomon 10e ch. 23; DeLee & Drez 4e ch. 1.',
  refs: ['apley10-ch23', 'delee-4e-basic'],
  verify: [
    'Apley uses strain and rupture. Numbered sprain grades are not given in the opened text. The ankle sprain page will add grades from an opened source.',
    'The MCL advice is from Apley ch. 23. Other ligaments (ACL, thumb UCL) need their own plans; Apley says suture is still valid for the thumb ulnar collateral ligament.'
  ],
  parts: [
    { id: 'types', title: 'Sprain, strain, rupture', blocks: [
      quickFig('sp-joint-injuries', 'Joint injuries: (a) ligament rupture with the bone intact, (b) bone crushed on the opposite side, (c) fragment pulled off by the taut ligament, (d) subluxation, (e) dislocation.', APLEY_FIG('23.48', '752')),
      table('Which one, and when', ['', 'Strain', 'Rupture'], [
        ['Fibres', 'Some torn', 'All torn'],
        ['Joint', 'Stable', 'Unstable'],
        ['Swelling', 'Local, some bruise', 'Often rapid haemarthrosis'],
        ['Care', 'Brace, move, strengthen', 'Brace and move for many; surgery for avulsion, thumb UCL, symptomatic laxity']
      ], 'Source: Apley & Solomon ch. 23.')
    ], more: [
      facts(
        ['Strictly a sprain is any painful wrench of a joint, usually less than complete tearing.', 'Apley ch. 23.'],
        ['The patient may hear or feel a snap.', 'Apley ch. 23.'],
        ['After a dislocation reduction: rest or immobilise about 2 weeks, then controlled movement in a functional brace.', 'Apley ch. 23.']
      )
    ] },
    { id: 'healing', title: 'How ligaments heal', blocks: [
      facts(
        ['Inflammation 48 to 72 hours. Fibroblasts arrive by day 2 to 3, vessels by day 3 to 4.', 'DeLee ch. 1.'],
        ['The repair tissue is soft at first and remodels over weeks to months.', 'DeLee ch. 1.'],
        ['Close, stable ends need less repair tissue. Early controlled loading helps. Excessive loading disrupts the repair.', 'DeLee ch. 1.']
      ),
      link('/topic/sports-healing-load-guide', 'Tissue healing and load', 'Phases and timelines for tendon, ligament and bone')
    ] }
  ]
});

export const sportsBoneStress = pack({
  id: 'sports-bone-stress-guide', title: 'Stress Fracture: Stress Reaction to Fracture, Low and High Risk Sites', place: 'sportsBone', updated: '2026-12-24',
  summary: 'Bone stress injury in athletes: causes, risk factors, which sites are high risk (tension side, femoral neck, anterior tibia, Jones, navicular), which imaging to use, and who needs surgery',
  aliases: ['stress fracture', 'bone stress injury', 'stress reaction', 'femoral neck stress fracture', 'tibial stress fracture', 'dreaded black line', 'Jones fracture', 'navicular stress fracture', 'march fracture', 'metatarsal stress fracture', 'pars stress fracture', 'spondylolysis', 'rib stress fracture', 'female athlete triad', 'high risk stress fracture', 'compression tension side'],
  badges: ['DeLee & Drez ch. 13', 'MRI for Orthopaedic Surgeons ch. 7'],
  basis: 'DeLee & Drez 4e ch. 13 (McCormack, Lopez), stress fractures · MRI for Orthopaedic Surgeons ch. 7',
  tagline: 'Find the cause in the training. Ask which side of the bone it is on: compression side usually settles with rest, tension side can displace or fail to unite. MRI is the best test, X-rays are often normal.',
  stats: [
    ['Tibia 23.6%', 'Commonest site, then navicular 17.6%, metatarsal 16.2%, femur 6.6%, spine 0.6%', 'info', 'DeLee ch. 13.'],
    ['65% / 35%', 'Femoral neck stress fractures on the compression side and the tension side', 'warn', 'DeLee ch. 13.'],
    ['6 to 8 weeks', 'Typical protected period for an incomplete navicular stress fracture', 'op', 'DeLee ch. 13.']
  ],
  look: [
    ['Pain that comes with impact and eases with rest. Look for a change in training: the FITT items (frequency, intensity, time, type).', 'DeLee ch. 13: training error is the commonest cause.'],
    ['Risk factors: high arch, leg-length difference, forefoot varus, female athlete triad, low vitamin D, nicotine.', 'DeLee ch. 13.']
  ],
  act: [
    ['X-ray first, but expect it to be normal. MRI is the most sensitive and specific. A bone scan is sensitive but not specific.', 'DeLee ch. 13, ACR advice.'],
    ['Compression side: activity change, non-impact training. Tension side: protect or fix.', 'DeLee ch. 13.']
  ],
  flags: [
    ['Femoral neck, anterior tibial cortex, proximal fifth metatarsal and navicular are high-risk sites.', 'DeLee ch. 13.'],
    ['Widening at the fracture line or a complete fracture means conservative care has failed.', 'DeLee ch. 13.']
  ],
  numbers: ['Femoral neck: tension side is superolateral, compression side is inferomedial', 'Pars: L5 in 85% to 90%'],
  key: [
    ['A stress reaction is bone weakening without cortical break. It can settle or progress to a fracture.', 'DeLee ch. 13.'],
    ['The side matters: compression-side fractures are stable, tension-side ones distract and risk delayed union or non-union.', 'DeLee ch. 13.'],
    ['Ultrasound and electrical stimulation did not speed healing in randomised trials.', 'DeLee ch. 13.']
  ],
  glance: [
    cards('Low risk, compression side', ['CheckCircle2', 'Posteromedial tibia', 'Rest from impact, cross-train', 'ok'], ['CheckCircle2', 'Femoral neck, inferomedial', 'Activity change, protected loading', 'ok'], ['CheckCircle2', 'Metatarsal shafts', 'Stiff shoe or short cast', 'ok']),
    cards('High risk, tension side', ['AlertTriangle', 'Femoral neck, superolateral', 'Surgery to prevent displacement', 'danger'], ['AlertTriangle', 'Anterior tibia', 'Black line: IM nail if it fails', 'danger'], ['AlertTriangle', 'Fifth metatarsal and navicular', 'Early surgery for athletes or 6 to 8 weeks off weight', 'danger']),
    dodont(['Ask about training change', 'MRI if X-ray is normal and pain persists', 'Cross-train without impact'], ['Dismiss it as shin splints at a high-risk site', 'Use NSAIDs freely', 'Return by date'])
  ],
  mistakes: [
    ['Reading a normal X-ray as no fracture', 'Early radiographs are often negative.', 'MRI is the most sensitive and specific test (DeLee ch. 13, ACR).'],
    ['Treating a tension-side fracture like a compression one', 'Tension-side fractures displace or do not unite.', 'Operate femoral neck tension-type; follow anterior tibia closely (DeLee ch. 13).'],
    ['Ignoring the cause', 'The bone breaks when load beats repair.', 'Fix training, nutrition, hormones and biomechanics (DeLee ch. 13).']
  ],
  from: 'DeLee & Drez 4e ch. 13 (McCormack RG, Lopez CA); MRI for Orthopaedic Surgeons ch. 7.',
  refs: ['delee-4e-ch13', 'mri-ortho-hip'],
  verify: [
    'Site frequencies are as quoted by DeLee ch. 13 from other studies.',
    'NSAIDs: DeLee says no conclusive evidence that NSAIDs cause or impair stress fracture healing, but animal studies show a negative effect. We show both.',
    'Not covered here: sacral and other insufficiency fractures. DeLee advice on Jones fracture says both conservative and early surgery are reasonable.'
  ],
  parts: [
    { id: 'where', title: 'Which site, which side', blocks: [
      quickFig('sp-tibia-black-line', 'Both tibiae: wedge-shaped defects of the anterior cortex, the “dreaded black lines” of high-risk tension-side stress fractures (arrows).', D13('13-5', '164')),
      table('Which one, and when', ['Site', 'Risk', 'Plan'], [
        ['Posteromedial tibia', 'Low (compression)', 'Activity change, cross-training, return algorithm'],
        ['Anterior tibial cortex', 'High (tension, poor blood supply)', 'Protect; partial weight-bearing; nail if widening or complete'],
        ['Femoral neck, inferomedial', 'Low (compression)', 'Activity modification, protected loading'],
        ['Femoral neck, superolateral', 'High (tension)', 'Operate before displacement'],
        ['Proximal fifth metatarsal (Jones)', 'High', 'Early surgery for athletes (IM screw), return about 8 weeks'],
        ['Navicular', 'High (middle third)', 'Incomplete: no weight-bearing or cast 6 to 8 weeks. Complete: screws and 6 weeks cast'],
        ['Metatarsal shaft', 'Low', 'Stiff-soled shoe or short cast up to 6 to 8 weeks'],
        ['Pars (L5)', 'Special', 'Rest and activity change; brace for 6 to 12 weeks is debated']
      ], 'Source: DeLee & Drez ch. 13.')
    ], more: [
      facts(
        ['Navicular fracture lies in the sagittal plane, mid third, where blood supply is weakest and shear stress highest.', 'DeLee ch. 13.'],
        ['Metatarsal (march fracture): dorsal pain and swelling; differential includes metatarsalgia, Freiberg and Morton neuroma.', 'DeLee ch. 13.'],
        ['Pars: pain on extension, radicular pain past the thigh or night pain should prompt another diagnosis. MRI avoids radiation in adolescents.', 'DeLee ch. 13.'],
        ['Ribs: first rib in baseball and basketball; ribs 5 to 9 in golfers and rowers. Treat with rest, ice, analgesia and fix the technique.', 'DeLee ch. 13.']
      )
    ] },
    { id: 'image', title: 'Imaging', blocks: [
      fig('sp-femoral-neck-stress-mri', 'Coronal fat-suppressed MRI: signal around a stress fracture at the medial left femoral neck.', MRI_ORTHO_FIG(7, 'The hip', '7.6', '151')),
      fig('sp-femoral-neck-tension', 'A, AP radiograph with tension-side cortical disruption across the femoral neck. B, bone scan with uptake on the superior side.', D13('13-3', '162')),
      fig('sp-jones-nonunion', 'Recurrent Jones fracture non-union after earlier surgery (A) and healing 10 weeks after revision intramedullary fixation and graft (B).', D13('13-7', '165')),
      facts(
        ['Radiographs first, often normal. MRI shows marrow oedema and the fracture line. A bone scan works if MRI is hard to get.', 'DeLee ch. 13, ACR guidance.'],
        ['CT shows whether a navicular fracture is complete.', 'DeLee ch. 13.'],
        ['MRI also excludes tumour or marrow disease behind a “stress” fracture.', 'MRI for Orthopaedic Surgeons ch. 7.']
      )
    ] },
    { id: 'cause', title: 'Causes and prevention', blocks: [
      facts(
        ['Overload: changing several parts of the exercise prescription at once has the effect of a big increase in one.', 'DeLee ch. 13.'],
        ['Female athlete triad: an eating disorder, osteoporosis and amenorrhoea. Poor nutrition and low vitamin D also feature.', 'DeLee ch. 13.'],
        ['Nicotine and steroids harm bone biology. NSAIDs: see the verify note.', 'DeLee ch. 13.']
      ),
      pearl('Return follows a graded, sport-specific programme, not a date. See the return to play page.'),
      link('/topic/sports-rtp-model-guide', 'Return to play: the three-step model', 'Health status, sport risk, decision modifiers')
    ] }
  ]
});

export const sportsRtp = pack({
  id: 'sports-rtp-model-guide', title: 'Return to Play: The Three-Step Decision Model', place: 'sportsRtp', updated: '2026-12-24',
  summary: 'How to decide when an athlete returns: health status, sport risk and decision modifiers, objective criteria, graded sport-specific progression, psychology and age, and who holds the decision',
  aliases: ['return to play', 'return to sport', 'RTP', 'RTS', 'clearance', 'Creighton model', 'decision based model', 'return to competition', 'limb symmetry', 'FITT', 'graduated programme', 'who decides', 'team physician'],
  badges: ['DeLee & Drez ch. 13'],
  basis: 'DeLee & Drez 4e ch. 13 (McCormack, Lopez), return to sport; model of Creighton and colleagues',
  tagline: 'Pain-free is not enough. Check healing, then the risk of the sport, then the pressures on the decision. Move through graded sport-specific steps, not dates.',
  stats: [
    ['3 steps', 'Health status, participation risk, decision modifiers', 'info', 'DeLee ch. 13, Creighton model.'],
    ['70% to 100%', 'Strength and motion targets against the other limb, expert opinion (level 5)', 'warn', 'DeLee ch. 13.'],
    ['Not enough alone', 'No pain, full strength or full motion each, by itself', 'warn', 'DeLee ch. 13.']
  ],
  look: [
    ['Step 1: symptoms, swelling, range, flexibility, strength, endurance, proprioception, mood, history.', 'DeLee ch. 13.'],
    ['Step 2: sport type, position, dominance, level, can the injury be protected (pad, brace, tape)?', 'DeLee ch. 13.']
  ],
  act: [
    ['Put the athlete through graded, sport-specific drills, good form and control at each level.', 'DeLee ch. 13.'],
    ['Step 3: name the pressures (season, coach, family, money, fear of litigation) and set them aside.', 'DeLee ch. 13.']
  ],
  flags: [
    ['Fear or anxiety goes with a higher reinjury rate. Depression slows rehab.', 'DeLee ch. 13.'],
    ['Pressure from parents or coaches on a young athlete: guard the medical advice.', 'DeLee ch. 13.']
  ],
  numbers: ['Targets of 70% to 100% of the other side are opinion only', 'Imaging lags behind the clinical picture'],
  key: [
    ['Progress by performance at each level, not by calendar time.', 'DeLee ch. 13.'],
    ['Your first duty is to the athlete, not the team. Agree your role with management before the season.', 'DeLee ch. 13.'],
    ['Documented informed consent is the best defence. The athlete decides, except in the most serious situations.', 'DeLee ch. 13.']
  ],
  glance: [
    cards('Three steps', ['Stethoscope', 'Health status', 'Healed enough to take the load?', 'info'], ['Shield', 'Sport risk', 'Collision, position, level, protection', 'warn'], ['Scale', 'Modifiers', 'Season, pressure, money, litigation', 'danger']),
    sequence('Return pathway', 'Symptoms settled, swelling gone', 'Range, strength, endurance, control', 'Graded sport-specific drills', 'Training with the team', 'Competition'),
    dodont(['Use the same three steps for every athlete', 'Document consent', 'Protect with pad, brace or tape if it helps'], ['Clear on pain-free alone', 'Return by date', 'Let the coach or parents decide'])
  ],
  mistakes: [
    ['Clearing an athlete because pain has gone', 'Strength, range and control may still be short and fear may be high.', 'Check all of step 1 and the graded drills (DeLee ch. 13).'],
    ['Waiting for the X-ray to look normal', 'Imaging lags behind the clinical picture.', 'Weight clinical function more (DeLee ch. 13).'],
    ['Same plan for every sport', 'A goalkeeper and a midfielder load a hamstring differently.', 'Use step 2 for the sport and position (DeLee ch. 13).']
  ],
  from: 'DeLee & Drez 4e ch. 13 (McCormack RG, Lopez CA), summarising Creighton DW, Shrier I, Shultz R et al. Clin J Sport Med 2010.',
  refs: ['delee-4e-ch13'],
  verify: [
    'The original Creighton paper was not opened; the model is as described and drawn in DeLee ch. 13.',
    'The 70% to 100% targets are expert opinion. Joint-wise criteria and tests are added later from opened sources.'
  ],
  parts: [
    { id: 'model', title: 'The model', blocks: [
      quickFig('sp-rtp-decision-model', 'Decision-based return-to-play model: evaluate health status, evaluate participation risk, then modify for decision pressures.', D13('13-11', '168')),
      table('Which one, and when', ['Step', 'Question', 'Examples'], [
        ['1 Health status', 'Has healing gone far enough?', 'Symptoms, swelling, range, strength, endurance, proprioception, mood, tests'],
        ['2 Participation risk', 'What does this sport add?', 'Collision or not, position, dominance, level, protection'],
        ['3 Decision modifiers', 'What is pushing the decision?', 'Timing, athlete, coach, masking pain, conflict of interest, litigation']
      ], 'Source: DeLee & Drez ch. 13, after Creighton and colleagues.')
    ], more: [
      facts(
        ['A scaphoid fracture in a soccer player can be protected in a thumb spica; a lacrosse player may need longer than a bowler with the same fracture.', 'DeLee ch. 13.'],
        ['A first dislocation usually costs more time than a third recurrence. A torn meniscus in an ACL-deficient knee is at risk if the athlete returns to pivoting.', 'DeLee ch. 13.'],
        ['In children fractures heal fast but a minor cannot weigh the risk of return, and parents and coaches may push.', 'DeLee ch. 13.']
      )
    ] },
    { id: 'steps', title: 'Doing it in practice', blocks: [
      facts(
        ['Absence of pain, strength and motion each alone is not enough to clear.', 'DeLee ch. 13.'],
        ['The programme is graded and sport specific. Pass good form and control at one level before the next.', 'DeLee ch. 13.'],
        ['Change one part of load at a time: the same load can come from more sessions, higher intensity, longer time or a new type.', 'DeLee ch. 13, FITT.']
      ),
      warn('Time-based guidelines are less safe than progression by performance.')
      ,link('/tools/limb-symmetry', 'Limb symmetry index calculator', 'Strength and hop tests as a percentage of the other leg'),
      link('/checklists/sports-rtp-general', 'Return to play checklist', 'The three steps, tick as you go'),
      link('/checklists/sports-rts-knee', 'Knee return-to-sport checklist', 'Criteria printed in DeLee & Drez')
    ] }
  ]
});
