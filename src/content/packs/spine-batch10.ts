import { APLEY_FIG, EO_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A = (fig: string, page: string) => APLEY_FIG(fig, page);

/* ------------------------------------------------------------------ cauda equina */
export const opdCaudaEquina = pack({
  id: 'opd-cauda-equina-guide', title: 'Cauda Equina Syndrome: Recognise, Scan Now, Decompress', place: 'opdSpine', updated: '2026-12-31',
  summary: 'The five features of cauda equina syndrome, how to examine the saddle area and anal tone, emergency MRI, and when a large central disc means urgent surgery',
  aliases: ['cauda equina', 'CES', 'cauda equina syndrome', 'saddle anaesthesia', 'saddle numbness', 'urinary retention back pain', 'bilateral sciatica', 'bladder bowel back pain', 'perianal numbness', 'rectal tone', 'large central disc', 'emergency MRI spine', 'conus medullaris', 'lumbar disc emergency'],
  badges: ['Apley 10e ch. 18', 'Essential Orthopedics ch. 88'],
  basis: 'Apley & Solomon 10e ch. 18 (Box 18.1, lumbar disc) · Varshney, Essential Orthopedics ch. 88 (lumbar disc herniation, cauda equina syndrome)',
  tagline: 'A big central disc can crush the nerve roots to the bladder, bowel and saddle. Think of it every time. Scan the same day and operate urgently.',
  stats: [
    ['2%', 'Of patients with a lumbar disc herniation have cauda equina syndrome', 'info', 'Essential Orthopedics ch. 88.'],
    ['5 features', 'Bladder and bowel, perineal numbness, bilateral sciatica, leg weakness, crossed straight-leg raise', 'warn', 'Apley Box 18.1.'],
    ['Emergency', 'Apley calls cauda equina compression an absolute indication for removing the disc, and an emergency', 'op', 'Apley ch. 18, treatment.']
  ],
  look: [
    ['Ask about passing urine (hesitancy, retention, no sensation of a full bladder, then leaking) and about the bowel.', 'Apley Box 18.1 and Essential Orthopedics ch. 88: retention comes early, incontinence later as it advances.'],
    ['Ask about numbness in the saddle: the buttocks, the genitals, the perineum.', 'Essential Orthopedics ch. 88: saddle anaesthesia.'],
    ['Pain or numbness in both legs, not one.', 'Apley Box 18.1: bilateral sciatica.']
  ],
  act: [
    ['Examine the perianal skin for touch and pin, and test anal tone and voluntary contraction.', 'Essential Orthopedics ch. 88: perineal sensory deficit, reduced rectal tone. Apley ch. 18 (sacral sparing test).'],
    ['Suspected: MRI now. If MRI is not possible, a CT myelogram.', 'Apley ch. 18: MRI is the default; CT myelogram where it is contraindicated.'],
    ['Large central disc with the syndrome: operate urgently.', 'Apley Box 18.1.']
  ],
  flags: [
    ['Early signs can be mild. Do not wait for incontinence.', 'Essential Orthopedics ch. 88: retention first, incontinence later.'],
    ['Not every cauda equina syndrome is a disc. Tumour, abscess, haematoma and stenosis can do the same.', 'Apley ch. 18, differential diagnosis.']
  ],
  numbers: ['MRI the same day', 'Decompression: as early as possible (emergency)'],
  key: [
    ['It is a lower motor neuron lesion: legs weak and floppy, reflexes lost, bladder muscle paralysed, anus lax.', 'Essential Orthopedics ch. 88, Fig. 7: flaccid paralysis, areflexia, detrusor and sphincter changes.'],
    ['The roots below L1 form the cauda equina, so it is a root compression, not a cord injury.', 'Essential Orthopedics ch. 95: injuries below L1 compress the cauda equina.'],
    ['A normal-looking leg does not exclude it. The bladder and saddle give it away.', 'Apley Box 18.1.']
  ],
  glance: [
    cards('Five features (Apley Box 18.1)', ['Activity', 'Bladder and bowel', 'Retention, then incontinence', 'warn'], ['Hand', 'Perineal numbness', 'Saddle area', 'warn'], ['Users', 'Bilateral sciatica', 'Both legs', 'info'], ['Activity', 'Leg weakness', 'Floppy, reflexes lost', 'info'], ['Route', 'Crossed SLR', 'Raising the good leg hurts the bad', 'info']),
    sequence('The same day', 'Suspect it', 'Examine saddle and anal tone', 'MRI now', 'Large central disc: urgent surgery', 'Other cause: treat that cause'),
    dodont(['Ask about bladder, bowel and saddle at every back-pain visit', 'Examine the perianal area, do not skip it', 'Send for MRI the same day'], ['Wait for incontinence before acting', 'Send a back-pain patient with these signs home with painkillers', 'Delay surgery for a routine list'])
  ],
  mistakes: [
    ['Waiting for the bladder to leak', 'Early cauda equina can show only retention, mild saddle change or a lax anus.', 'Ask the questions and examine the perineum early (Essential Orthopedics ch. 88).'],
    ['Looking only at the legs', 'Power can be nearly normal while the sacral roots are failing.', 'Test perianal sensation and anal tone (Apley ch. 18).'],
    ['Booking a routine MRI', 'Apley calls it an emergency and says scan urgently and operate urgently if a large central disc is shown.', 'Scan the same day (Apley Box 18.1).']
  ],
  from: 'Apley & Solomon 10e ch. 18, Box 18.1 and treatment; Varshney, Essential Orthopedics ch. 88.',
  refs: ['apley10-ch18', 'eo-ch88-ldh'],
  verify: [
    'No hour target is given by Apley. Essential Orthopedics ch. 88 says emergent decompression is traditionally advocated, notes a meta-analysis that found equal results at under 24 hours and 24 to 48 hours, and says that study was later found to have serious flaws. So this page says "as early as possible" and gives no number.',
    'Neither book separates cauda equina syndrome with retention from the incomplete form. NICE NG59 and the UK pathway documents were not opened for this page.',
    'The two books do not give how to scan the bladder or how to grade the anal exam. The saddle and anal tone steps are from Essential Orthopedics ch. 88 and the sacral sparing test in Essential Orthopedics ch. 95.'
  ],
  parts: [
    { id: 'what', title: 'What it is and why it fails', blocks: [
      quickFig('sp-ces-eo-flow', 'Compression of the lumbar and sacral roots: motor roots give flaccid paralysis, areflexia and a paralysed bladder and anus; sensory roots give saddle numbness and burning pain in both legs.', EO_FIG(88, '7', '1389')),
      facts(
        ['Cauda equina syndrome is severe compression of the lumbar and sacral nerve roots. It occurs in about 2% of patients with a lumbar disc herniation.', 'Essential Orthopedics ch. 88.'],
        ['The roots below L1 form the cauda equina. A large central disc or a bony fragment compresses them.', 'Essential Orthopedics ch. 95; Apley ch. 18.'],
        ['The injury is a lower motor neuron lesion and may be incomplete or complete.', 'Essential Orthopedics ch. 95.']
      )
    ] },
    { id: 'ask', title: 'Ask and examine, step by step', blocks: [
      how(
        ['Ask about the bladder', 'Hesitancy, a poor stream, no feeling of fullness, retention, then overflow or incontinence.', 'Essential Orthopedics ch. 88: urinary retention early, then incontinence.'],
        ['Ask about the bowel and sex', 'Loss of control, no sense of passing stool, impotence.', 'Essential Orthopedics ch. 88.'],
        ['Ask about the saddle', 'Numbness over the buttocks, genitals and perineum, as if sitting on a saddle.', 'Essential Orthopedics ch. 88; Apley Box 18.1.']
      ),
      quickFig('sp-ces-list-tilt', 'A lumbar disc patient with a list (sciatic scoliosis). The diagram shows why the tilt is towards or away from the painful side.', A('18.33', '515')),
      how(
        ['Look and test the legs', 'List, straight-leg raise on both sides, the crossed straight-leg raise, power of knee flexion, big toe extension and plantarflexion, knee and ankle reflexes.', 'Apley ch. 18: the crossed test is highly specific for a disc prolapse.'],
        ['Test the perineum', 'Light touch and pin over the perianal skin, anal tone, voluntary anal contraction.', 'Essential Orthopedics ch. 88; ch. 95 (absent voluntary contraction and S4/S5 sensation mark a complete lesion).'],
        ['Write it down', 'Record what you found and the time. Compare at each review.', 'Essential Orthopedics ch. 95: serial examinations show deterioration.']
      )
    ] },
    { id: 'scan', title: 'Scan and decide', blocks: [
      quickFig('sp-ces-mri', 'Disc prolapse imaging: (a) radiculogram with a gap in the contrast, (b) CT showing the disc blocking the foramen, (c) sagittal MRI, (d) axial MRI of an L5/S1 disc.', A('18.34', '516')),
      facts(
        ['MRI is the default test for spine disease. A CT myelogram is for those who cannot have MRI (for example some pacemakers).', 'Apley ch. 18; Essential Orthopedics ch. 88.'],
        ['Plain films do not help to diagnose it. They show alignment and bone causes.', 'Essential Orthopedics ch. 88.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', blocks: [
      ifthen('Back pain with a suspected cauda equina', [
        ['Any one of: new retention, loss of bladder or bowel control, saddle numbness, bilateral sciatica with weakness', 'Treat as cauda equina. MRI the same day', 'Apley Box 18.1.'],
        ['MRI shows a large central disc', 'Operate urgently (decompression and discectomy)', 'Apley Box 18.1 and ch. 18: an absolute indication, an emergency.'],
        ['MRI cannot be done', 'CT myelogram', 'Apley ch. 18.'],
        ['MRI shows tumour, abscess or haematoma', 'Treat that cause. Epidural abscess is a surgical emergency', 'Apley ch. 18, differential diagnosis; chapter on spinal infection.'],
        ['MRI shows no compression', 'Look for another cause. Stay alert to a conus or cord lesion higher up', 'Essential Orthopedics ch. 95.']
      ]),
      warn('If you suspect it and cannot scan or operate where you are, send the patient on now with a note of the time of onset and your findings.'),
      link('/topic/opd-back-leg-pain-guide', 'Low back pain, sciatica and walking leg pain', 'Red flags and the whole OPD back pain approach'),
      link('/topic/trauma-spine-first-guide', 'Spine injury: first care and cord injury')
    ] }
  ]
});

/* ------------------------------------------------------------------ spondylolisthesis */
export const opdSpondylolisthesis = pack({
  id: 'opd-spondylolisthesis-guide', title: 'Spondylolysis and Spondylolisthesis: Type, Grade, Rest or Fuse', place: 'opdSpine', updated: '2026-12-31',
  summary: 'Pars defect and forward slip of one vertebra on the next: the Wiltse type, the Meyerding grade and slip angle, which children and adults slip further, treatment in the clinic, and when to fuse',
  aliases: ['spondylolisthesis', 'spondylolysis', 'pars defect', 'pars fracture', 'isthmic spondylolisthesis', 'degenerative spondylolisthesis', 'dysplastic spondylolisthesis', 'Wiltse Newman', 'Meyerding', 'slip angle', 'scotty dog', 'Scottie dog collar', 'forward slip', 'L5 S1 slip', 'L4 L5 slip', 'gymnast back pain', 'Phalen Dickson', 'spondyloptosis', 'Gill laminectomy', 'in situ fusion'],
  badges: ['Apley 10e ch. 18', 'Essential Orthopedics ch. 91'],
  basis: 'Apley & Solomon 10e ch. 18 (spondylolisthesis) · Varshney, Essential Orthopedics ch. 91 (lumbar spondylolysis and spondylolisthesis)',
  tagline: 'Spondylolysis is a crack in the pars. Spondylolisthesis is the forward slip. Most are quiet. Watch the child who is still growing, and the slip that is high or angled.',
  stats: [
    ['6%', 'Of people have a pars defect (spondylolysis), and 4% of those slip over 20% over several years', 'info', 'Apley ch. 18.'],
    ['L4/5 and L5/S1', 'Slip is nearly always here: 11% at L4/5 and 82% at L5/S1', 'info', 'Apley ch. 18.'],
    ['Over 50%', 'A slip over 50% and progressing, or disabling pain, or nerve compression: operate', 'op', 'Apley ch. 18, operative indications.'],
    ['Over 35 to 40°', 'Slip angle that carries a higher risk of slipping further', 'warn', 'Essential Orthopedics ch. 91.']
  ],
  look: [
    ['Child or teenager with low back pain on extension and sport: think of a pars stress fracture.', 'Apley ch. 18; Essential Orthopedics ch. 91.'],
    ['Middle-aged woman, L4/5, back pain with walking-leg pain eased by bending forward: degenerative slip with stenosis.', 'Apley ch. 18.'],
    ['Tight hamstrings, flat buttocks, step in the lumbosacral area: dysplastic slip.', 'Apley ch. 18; Essential Orthopedics ch. 91.']
  ],
  act: [
    ['Standing lateral film. Measure the slip as a percentage. Add flexion and extension films if you worry about instability.', 'Essential Orthopedics ch. 91; Apley ch. 18.'],
    ['Pars defect in a young athlete: stop the sport for 4 to 12 weeks, NSAIDs for pain.', 'Apley ch. 18, spondylolysis.'],
    ['Slip in a child: repeat films every 4 to 6 months until the skeleton is mature.', 'Essential Orthopedics ch. 91.']
  ],
  flags: [
    ['Bladder or bowel change, saddle numbness: cauda equina.', 'Apley ch. 18; Essential Orthopedics ch. 91.'],
    ['Pain that appears after age 40 is unlikely to come from the pars defect.', 'Essential Orthopedics ch. 91: disc degeneration is the main cause.']
  ],
  numbers: ['Grade 1: 0 to 25%, 2: 26 to 50%, 3: 51 to 75%, 4: 76 to 99%, 5: 100% (Meyerding)', 'Degenerative slip seldom exceeds 30%'],
  key: [
    ['Two diagnoses, not one: spondylolysis is the crack. Spondylolisthesis is the slip. A crack may never slip.', 'Essential Orthopedics ch. 91: nearly half of lysis patients have no slip.'],
    ['Type decides the story: dysplastic (child, high risk of progression), isthmic (the pars), degenerative (L4/5, adults, slow).', 'Apley ch. 18: dysplastic slips progress in 32%; degenerative seldom exceed 30%.'],
    ['Pain does not follow the size of the slip.', 'Essential Orthopedics ch. 91: no relation of pain to degree of slip.']
  ],
  glance: [
    cards('Wiltse–Newman types', ['Baby', 'I Dysplastic', 'Child, congenital L5/S1 abnormality, can slip a lot', 'warn'], ['ScanLine', 'II Isthmic', 'Defect in the pars: stress fracture, elongated, or acute', 'op'], ['Clock', 'III Degenerative', 'Adult, L4/5, disc and facet failure', 'info'], ['Zap', 'IV Traumatic, V Pathological, VI Iatrogenic', 'Arch fracture, bone disease, after surgery', 'info']),
    sequence('Clinic path', 'Lateral standing film', 'Type and grade', 'Slip angle and age', 'Rest, strengthen, review', 'Fuse if it fails or slips'),
    dodont(['Name the type and measure the grade', 'Follow a growing child with films every 4 to 6 months', 'Rule out infection and tumour in a young patient'], ['Blame the slip for every back pain', 'Remove loose posterior elements alone in a high-risk slip (Gill)', 'Allow contact sport on a fresh pars crack'])
  ],
  mistakes: [
    ['Calling every back pain "spondylolisthesis"', 'Many pars defects are asymptomatic. Pain may be from disc, infection or tumour.', 'Look for other causes before blaming the slip (Essential Orthopedics ch. 91).'],
    ['Missing the pars on the lateral film', 'A unilateral defect may be missed on a lateral. About 20% are seen only on obliques.', 'Add oblique views or CT with sagittal and coronal cuts (Apley ch. 18; Essential Orthopedics ch. 91).'],
    ['Decompressing only', 'The Gill procedure (removing loose posterior elements) has slip progression rates reported up to 27%.', 'Fuse in children and in high-risk slips (Essential Orthopedics ch. 91).']
  ],
  from: 'Apley & Solomon 10e ch. 18, spondylolisthesis; Varshney, Essential Orthopedics ch. 91.',
  refs: ['apley10-ch18', 'eo-ch91-listhesis'],
  verify: [
    'The two books give different trigger points for surgery. Apley: disabling symptoms, slip over 50% and progressing, or significant nerve compression. Essential Orthopedics: persisting symptoms after proper non-operative care, progression over 30%, slip above grade 2, or cosmetic deformity. Both are listed in the Which one, and when part.',
    'Apley says 6% of people have a defect and 4% of defects progress to slips above 20%. Essential Orthopedics says spondylolysis is present in 5% and 15% of pars lesions progress to a slip. Numbers differ because the studies differ.',
    'Brace treatment is called controversial by Apley, and an option for a positive bone scan in a child by Essential Orthopedics.',
    'The AO Spine and NASS guidelines were not opened.'
  ],
  parts: [
    { id: 'types', title: 'What is a slip, and which type', blocks: [
      quickFig('sp-spondy-xrays', '(a) L5 pars defect on the lateral film (arrow), (b) the same defect on the oblique view (the Scottie dog collar), (c) degenerative slip: no pars defect, the disc and facets let the vertebra slide.', A('18.38', '523')),
      table('Wiltse–Newman types', ['Type', 'What it is', 'Usual level'], [
        ['I Dysplastic', 'Congenital abnormality of the L5/S1 facets or sacrum; slow relentless slip; spina bifida occulta common', 'L5/S1'],
        ['II Isthmic', 'IIA stress fracture of the pars, IIB elongated pars from healed microfractures, IIC acute fracture', 'L5/S1'],
        ['III Degenerative', 'Disc and facet failure. Usually women over 50. Seldom more than 30%', 'L4/5 (90%)'],
        ['IV Traumatic', 'Fracture of the arch other than the pars', 'L5/S1'],
        ['V Pathological', 'Bone destroyed by tumour, infection or metabolic bone disease', 'Any'],
        ['VI Iatrogenic', 'After facetectomy or pars fracture at decompression', 'Any']
      ], 'Wiltse–Newman, as given in Apley ch. 18 (VI added) and Essential Orthopedics ch. 91, Table 2.'),
      quickFig('sp-spondy-eo-isthmic', 'The three types of isthmic slip: elongated pars (minor fracture), fibrous tissue in a pars defect, and an acute pars fracture.', EO_FIG(91, '6', '1472'))
    ], more: [
      facts(
        ['Isthmic slips are found only in people who walk. Pars defects appear from age 7 to 8.', 'Essential Orthopedics ch. 91.'],
        ['The defect is more common in boys (2 to 3 times). The slip is 2 to 3 times more common in girls.', 'Essential Orthopedics ch. 91.'],
        ['Rates of 11% in female gymnasts and 21% in college football players are given for pars stress fractures.', 'Apley ch. 18.']
      )
    ] },
    { id: 'see', title: 'See it, step by step', blocks: [
      quickFig('sp-spondy-clinical', 'The back and side of a patient with spondylolisthesis: transverse loin creases, the pelvis tilted forward and the lumbar spine flattened.', A('18.37', '523')),
      how(
        ['Look from behind and the side', 'Transverse loin creases, forward tilting of the pelvis, flat lumbar curve, short trunk in a high slip.', 'Apley Fig. 18.37; Essential Orthopedics ch. 91.'],
        ['Feel the spinous processes', 'A step. At L5, the loose arch stays with the sacrum so the step is palpated at L4/5.', 'Essential Orthopedics ch. 91.'],
        ['Walk and bend', 'Tight hamstrings limit forward bend and straight-leg raise. Flexed hips and knees (Phalen–Dickson sign) in a high slip.', 'Essential Orthopedics ch. 91.'],
        ['Check the roots', 'L5 is the commonest root. Bladder, bowel, saddle: cauda equina.', 'Apley ch. 18; Essential Orthopedics ch. 91.']
      ),
      quickFig('sp-spondy-ct', 'CT of spondylolysis: a corticalised, fibrous non-union of the pars.', A('18.39', '524'))
    ] },
    { id: 'measure', title: 'Measure the slip', blocks: [
      quickFig('sp-spondy-eo-meyerding', 'The Meyerding method: the sacral plateau is divided into four. Grade I to III shown.', EO_FIG(91, '5', '1470')),
      quickFig('sp-spondy-eo-slip', 'Percentage slip (a divided by A); lumbar index; slip angle; sacral inclination.', EO_FIG(91, '8 to 11', '1474')),
      table('Meyerding grade', ['Grade', 'Slip', 'Class'], [['I', '0 to 25%', 'Low grade'], ['II', '26 to 50%', 'Low grade'], ['III', '51 to 75%', 'High grade'], ['IV', '76 to 99%', 'High grade'], ['V', '100% (spondyloptosis)', 'High grade']], 'Essential Orthopedics ch. 91, Meyerding with the Taillard method.'),
      facts(
        ['Slip angle is the angle between the upper end plate of L5 and a line at right angles to the back of the sacrum. It is the most sensitive sign of instability.', 'Essential Orthopedics ch. 91.'],
        ['Risks of further slip: slip angle over 40°, slip over 50%, a kyphotic slip angle, female, dysplastic type, increasing back pain, an abnormal gait with a protuberant abdomen.', 'Essential Orthopedics ch. 91.'],
        ['Adults with a slip: 40% do not progress, 40% progress under 5 mm, 15% progress over 1 cm.', 'Essential Orthopedics ch. 91.']
      ),
      link('/tools/rad-meyerding', 'Slip percentage and Meyerding grade', 'Calculator')
    ] },
    { id: 'choose', title: 'Which one, and when', blocks: [
      ifthen('Treatment by situation', [
        ['Pars defect, no slip, young athlete with pain', 'Stop the pain-causing sport for 4 to 12 weeks. NSAIDs as needed. Brace is controversial', 'Apley ch. 18.'],
        ['Positive bone scan or SPECT in a child', 'Healing is possible. Immobilise or brace', 'Essential Orthopedics ch. 91.'],
        ['Low-grade slip, mild symptoms, growing child', 'Activity change, strengthening, films every 4 to 6 months', 'Essential Orthopedics ch. 91.'],
        ['Failed rest for 9 to 12 months, no disc degeneration, patient under 20', 'Pars repair is possible. Confirm the pain source with a local anaesthetic injection', 'Apley ch. 18.'],
        ['Dysplastic slip progressing, or high grade', 'Fusion of the slipping segment. In situ fusion has a high pseudarthrosis rate in high-grade slips. Instrumented reduction and circumferential fusion fuse better but have more complications', 'Apley ch. 18.'],
        ['Degenerative slip, symptoms mild', 'Treat as any back pain: advice, NSAIDs, physiotherapy, injections', 'Apley ch. 18.'],
        ['Degenerative slip, mainly leg claudication', 'Decompression alone can work', 'Apley ch. 18.'],
        ['Degenerative slip with dynamic instability or large facet effusions', 'Decompression with fusion. Pedicle screw fusion fuses best', 'Apley ch. 18.'],
        ['Cauda equina, or progressive weakness', 'Urgent decompression', 'Apley ch. 18.']
      ]),
      facts(
        ['Operative signs listed: disabling pain, slip over 50% and progressing, significant nerve compression (Apley). Persisting pain after proper care, progression over 30%, slip above grade 2, cosmetic deformity (Essential Orthopedics).', 'Apley ch. 18; Essential Orthopedics ch. 91.'],
        ['Slip progresses in about a third despite a solid in situ fusion, mostly in high-grade slips and after a Gill laminectomy.', 'Essential Orthopedics ch. 91.']
      ),
      quickFig('sp-spondy-surgery', 'Surgical options: (a) anterior lumbar interbody fusion, (b) posterior instrumented fusion, (c) transforaminal interbody fusion, (d,e) direct lateral interbody fusion, (f) total disc replacement.', A('18.36', '521')),
      link('/topic/rad-lumbar-spine-guide', 'Lumbar films: Cobb angle and slip grade'),
      link('/topic/opd-cauda-equina-guide', 'Cauda equina syndrome')
    ] }
  ]
});

/* ------------------------------------------------------------------ scoliosis */
export const opdScoliosis = pack({
  id: 'opd-scoliosis-guide', title: 'Scoliosis: Postural or Structural, Adams Test, Cobb, Brace or Fuse', place: 'opdSpine', updated: '2026-12-31',
  summary: 'How to examine a child with a curve (Adams forward bend, plumb line, leg length, nerves), measure Cobb and Risser, tell postural from structural scoliosis, and decide observe, brace or operate',
  aliases: ['scoliosis', 'adolescent idiopathic scoliosis', 'AIS', 'idiopathic scoliosis', 'Adams forward bend test', 'rib hump', 'Cobb angle', 'Risser sign', 'Boston brace', 'Milwaukee brace', 'brace for scoliosis', 'spinal fusion scoliosis', 'curve progression', 'postural scoliosis', 'sciatic scoliosis', 'structural scoliosis', 'neuromuscular scoliosis', 'congenital scoliosis', 'back hump', 'skew back'],
  badges: ['Apley 10e ch. 18', 'Essential Orthopedics ch. 90'],
  basis: 'Apley & Solomon 10e ch. 18 (scoliosis). Essential Orthopedics ch. 90 was consulted for the classification names only',
  tagline: 'First: is the curve structural (fixed, rotated) or postural (goes when she sits or bends)? Then: how big, and how much growing is left?',
  stats: [
    ['80%', 'Of all scoliosis is idiopathic', 'info', 'Apley ch. 18.'],
    ['3 per 1000', 'People have a curve over 30° that needs treatment', 'info', 'Apley ch. 18.'],
    ['20 to 30°', 'Progressive curve in a growing child: the range where bracing is used', 'op', 'Apley ch. 18.'],
    ['Over 50°', 'Predicted at maturity: surgery', 'warn', 'Apley ch. 18.']
  ],
  look: [
    ['Rib hump or flank asymmetry on bending forward: structural scoliosis.', 'Apley ch. 18.'],
    ['Pain, a left thoracic curve, or any neurological sign: look for a cause with MRI.', 'Apley ch. 18.'],
    ['Skin patches, a hairy tuft or a sacral dimple: look for a spinal defect.', 'Apley ch. 18.']
  ],
  act: [
    ['Strip to underclothes. Examine from front, back and side. Do the Adams forward bend test.', 'Apley ch. 18.'],
    ['Standing full-length PA and lateral films including the iliac crests. Measure the Cobb angle and note the Risser stage.', 'Apley ch. 18.'],
    ['Review a curve every 4 to 9 months with a film and photos.', 'Apley ch. 18.']
  ],
  flags: [
    ['Pain is rare in idiopathic scoliosis. It means "look again".', 'Apley ch. 18.'],
    ['Wake-up test or cord monitoring in surgery: cord injury can occur during correction.', 'Apley ch. 18, warning.']
  ],
  numbers: ['Surgery: over 50° predicted at maturity', 'Brace: 20 to 30°, more than 20 hours a day', 'Neurological injury in surgery: under 1% (modern technique)'],
  key: [
    ['Postural scoliosis disappears when she sits (short leg) or bends (muscle spasm, sciatic list). Structural scoliosis does not: the vertebrae rotate.', 'Apley ch. 18, Figs 18.7 and 18.8.'],
    ['Prognosis rules the decision: the younger the child and the bigger the curve, the worse.', 'Apley ch. 18.'],
    ['Curves that will progress: very young age, marked curvature, Risser sign not yet complete.', 'Apley ch. 18.']
  ],
  glance: [
    cards('Idiopathic patterns', ['Clock', 'Infantile thoracic', '60% boys, 90% left, may resolve', 'info'], ['User', 'Adolescent thoracic', '90% girls, 90% right, half can pass 70°', 'warn'], ['Activity', 'Thoracolumbar', 'Between thoracic and lumbar', 'info'], ['Sun', 'Lumbar', '80% left, no rib hump, back pain in adult life', 'info']),
    sequence('Clinic path', 'Postural or structural?', 'Standing PA and lateral films', 'Cobb and Risser', 'Brace, watch or operate', 'Review every 4 to 9 months'),
    dodont(['Do the Adams test in every adolescent with a curve', 'Check leg length with blocks', 'Look for neurological signs and the abdominal reflexes'], ['Treat pain as part of idiopathic scoliosis', 'Prescribe exercises to straighten the curve', 'Brace without a plan to wear it more than 20 hours'])
  ],
  mistakes: [
    ['Operating on a postural curve', 'A short leg or a disc spasm gives a skew back that is not fixed.', 'Look when she sits, bends, or stands on blocks (Apley Fig. 18.7).'],
    ['Missing a cause', 'A left thoracic curve, pain or abnormal reflexes can mean syringomyelia or a tumour.', 'Examine the abdominal reflexes. Any neurological finding calls for MRI (Apley ch. 18).'],
    ['Promising that exercises or a brace will straighten the curve', 'Exercises do not change the curve. A successful brace holds the angle it started at.', 'Say so before starting (Apley ch. 18).']
  ],
  from: 'Apley & Solomon 10e ch. 18, scoliosis.',
  refs: ['apley10-ch18', 'eo-ch90-deform'],
  verify: [
    'This page follows Apley ch. 18 only. Essential Orthopedics ch. 90 has the King and Lenke classifications for choosing which levels to fuse. They are not described here because the chapter text was not read in detail.',
    'Apley itself says doubts about brace effectiveness mean bracing is used far less than before. Recent trial evidence (BrAIST) was not in the books opened and is not stated here.',
    'Neuromuscular, congenital and syndromic scoliosis are named but not covered.',
    'Apley says school screening is not justified on recent evidence. That is the book’s statement, not a national policy.'
  ],
  parts: [
    { id: 'tell', title: 'Postural or structural, and why it matters', blocks: [
      quickFig('sp-scol-adams', 'Structural scoliosis: (a) slight curves are missed standing, (b) bending forward shows the rib hump, (c) a more obvious curve with hip asymmetry, (d) the rib hump on bending.', A('18.8', '495')),
      facts(
        ['Postural scoliosis is a secondary curve: short leg, tilted pelvis from a hip contracture, or muscle spasm from a lumbar disc. It disappears when she sits or the cause settles.', 'Apley ch. 18.'],
        ['Structural scoliosis has fixed vertebral rotation. The spinous processes turn towards the concavity and the ribs on the convex side form the hump.', 'Apley ch. 18.'],
        ['Idiopathic is the biggest group. Others: congenital vertebral failure of formation or segmentation, neuromuscular (cerebral palsy, spinal muscular atrophy, muscular dystrophy) and connective tissue disorders.', 'Apley ch. 18.']
      )
    ] },
    { id: 'examine', title: 'Examine, step by step', blocks: [
      how(
        ['Expose the trunk', 'Underclothes only. Look at the skin for pigmentation, sacral dimples and hair tufts.', 'Apley ch. 18.'],
        ['Look from front, back and side', 'Shoulder and scapula level, a hip or flank crease prominent, breasts asymmetrical. In the side view look for too much kyphosis or lordosis.', 'Apley ch. 18.'],
        ['Adams forward bend', 'She bends forward with palms together. Look along the back from behind for a rib hump or loin prominence.', 'Apley ch. 18.'],
        ['Plumb line', 'Drop a line from C7. Does it fall along the gluteal cleft? If not, the curve is unbalanced.', 'Apley ch. 18.'],
        ['Leg length and bending', 'Measure leg length. If short, level the pelvis on blocks and examine again. Ask her to bend to each side: is the curve flexible?', 'Apley ch. 18.'],
        ['Nerves and lungs', 'Power, reflexes, the abdominal reflexes (absent in syringomyelia). Look at breathing in a severe curve.', 'Apley ch. 18.']
      )
    ] },
    { id: 'measure', title: 'Measure it', blocks: [
      quickFig('sp-scol-cobb', 'Adolescent idiopathic scoliosis: (a) typical thoracic deformity, (b) a curve increasing over 4 years, (c) Cobb method: lines at the top of the upper end vertebra and the bottom of the lower end vertebra.', A('18.9', '496')),
      quickFig('sp-scol-risser', 'Risser sign: the iliac apophysis appears from lateral to medial (stages 1 to 4). Stage 5 is fused: the spine is mature.', A('18.10', '496')),
      facts(
        ['Standing full-length PA and lateral films of the spine and iliac crests. Lateral bending views show how correctable the curve is.', 'Apley ch. 18.'],
        ['Left thoracic curves in adolescents carry a higher chance of neurological disease: MRI.', 'Apley ch. 18.'],
        ['In severe chest deformity do lung function tests. A low vital capacity shortens life and increases surgical risk.', 'Apley ch. 18.']
      ),
      link('/topic/rad-lumbar-spine-guide', 'Cobb angle and slip grade on films')
    ] },
    { id: 'types', title: 'Patterns of idiopathic scoliosis', blocks: [
      quickFig('sp-scol-patterns', 'Patterns of idiopathic scoliosis: infantile thoracic, adolescent thoracic, thoracolumbar, lumbar and combined.', A('18.11', '497')),
      facts(
        ['Late onset (after puberty, aged 10 and over) is the commonest. 90% are girls with right thoracic or left lumbar curves.', 'Apley ch. 18.'],
        ['Most curves under 20° resolve or stay the same. Once a curve starts to progress it usually continues through growth.', 'Apley ch. 18.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', blocks: [
      ifthen('Observe, brace or operate', [
        ['Curve under 20°, growing', 'Observe. Review with film and photographs every 4 to 9 months', 'Apley ch. 18.'],
        ['Near maturity, under 30°, well balanced, no progression', 'Usually no treatment needed', 'Apley ch. 18.'],
        ['Progressive curve of 20 to 30°', 'Brace: worn more than 20 hours a day, only off for sport and bathing. The final curve will be the same as when bracing started', 'Apley ch. 18; doubts about effectiveness stated.'],
        ['Predicted over 50° at maturity, or a large unacceptable curve', 'Surgery: posterior instrumentation with pedicle screws and rods, and fusion of the primary curve', 'Apley ch. 18.'],
        ['Rigid curve', 'Add facet resection (Ponte osteotomies), concave rib resection or costoplasty for the hump', 'Apley ch. 18.'],
        ['Thoracolumbar curve', 'Anterior surgery is an option: disc removal gives rotational correction', 'Apley ch. 18.'],
        ['Pain, abnormal reflexes, left thoracic curve', 'MRI before any treatment', 'Apley ch. 18.']
      ]),
      quickFig('sp-scol-braces', 'Braces: (a,b) Milwaukee brace, (c) Boston brace for low curves, (d) a well-made brace allows activity.', A('18.12', '498')),
      quickFig('sp-scol-instr', 'Posterior instrumentation: pre-operative PA, post-operative PA and lateral.', A('18.13', '499')),
      warn('During correction the cord can be injured by traction. Use cord monitoring (sensory and motor evoked potentials) if available. Without it, or with an alert, use the wake-up test: lighten anaesthesia and ask the patient to move the feet.'),
      facts(
        ['With modern technique, permanent paralysis is under 1%.', 'Apley ch. 18, complications of surgery.'],
        ['Exercises have no effect on the curve but keep muscle tone.', 'Apley ch. 18.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ spinal cord injury on the ward */
export const traumaCordWard = pack({
  id: 'trauma-spine-ward-guide', title: 'Spinal Cord Injury: First 72 Hours and Ward Care', place: 'traumaSpineFirst', updated: '2026-12-31',
  summary: 'After the first survey: complete or incomplete, spinal shock or neurogenic shock, steroids, pressure care, bladder, bowel, chest, clots, autonomic dysreflexia and what level predicts walking',
  aliases: ['spinal cord injury', 'SCI', 'tetraplegia', 'paraplegia', 'quadriplegia', 'spinal shock', 'neurogenic shock', 'sacral sparing', 'autonomic dysreflexia', 'bulbocavernosus reflex', 'methylprednisolone spinal cord injury', 'NASCIS', 'central cord syndrome', 'Brown-Sequard', 'anterior cord syndrome', 'posterior cord syndrome', 'pressure sore spinal injury', 'catheter spinal injury', 'ward care paraplegia', 'level of lesion', 'prognosis walking'],
  badges: ['Essential Orthopedics ch. 95'],
  basis: 'Varshney, Essential Orthopedics ch. 95 (spinal cord injury, 2016). Sits beside McRae ch. 14 and Rockwood ch. 47 on the first-care page',
  tagline: 'Is there sacral sparing? Is it spinal shock or neurogenic shock? Then nurse the skin, bladder, bowel, chest and legs from day one.',
  stats: [
    ['Sacral sparing', 'Any of it means incomplete: voluntary anal contraction, anal sensation, S4/S5 sensation', 'info', 'Essential Orthopedics ch. 95.'],
    ['Above T6', 'Level where neurogenic shock and autonomic dysreflexia occur', 'warn', 'Essential Orthopedics ch. 95.'],
    ['Every 2 hours', 'Turn, with the spine protected. Relief every 30 minutes on a board over 2 hours', 'op', 'Essential Orthopedics ch. 95.'],
    ['48 hours', 'After this, no succinylcholine', 'warn', 'Essential Orthopedics ch. 95.']
  ],
  look: [
    ['Complete means no sensory or motor function below the level. Incomplete means some. Check sacral sparing.', 'Essential Orthopedics ch. 95.'],
    ['Level: the lowest root with at least 3 of 5 power.', 'Essential Orthopedics ch. 95.'],
    ['Pulse, blood pressure, temperature. Low pressure with a slow pulse and warm skin: neurogenic.', 'Essential Orthopedics ch. 95.']
  ],
  act: [
    ['Keep collar, blocks and board with straps. Log roll. Air or water mattress for long stays.', 'Essential Orthopedics ch. 95.'],
    ['Correct low pressure: find the cause first. Vasopressors and atropine for neurogenic shock. Fluids alone will not restore it.', 'Essential Orthopedics ch. 95.'],
    ['Catheter, stomach protection, clot prevention, feeding in 24 to 48 hours.', 'Essential Orthopedics ch. 95.']
  ],
  flags: [
    ['A patient above T6 with headache, high pressure, sweating and flushing: autonomic dysreflexia. Sit up and remove the cause (bladder, bowel, pressure sore).', 'Essential Orthopedics ch. 95.'],
    ['Deterioration on serial examination: urgent imaging and decompression.', 'Essential Orthopedics ch. 95.']
  ],
  numbers: ['Reflexes return in about 3 to 6 weeks in adults', 'Methylprednisolone: not after 8 hours; no firm recommendation'],
  key: [
    ['Prognosis is only given after spinal shock ends and you know if it is complete or incomplete.', 'Essential Orthopedics ch. 95.'],
    ['The best prognostic sign is the neurological grade at presentation.', 'Essential Orthopedics ch. 95.'],
    ['Secondary injury (swelling, low pressure, low oxygen) is what we can prevent.', 'Essential Orthopedics ch. 95: the first mechanism is persistent compression.']
  ],
  glance: [
    cards('Which shock', ['Activity', 'Neurogenic shock', 'Low BP, slow pulse, warm; mostly above T6', 'warn'], ['Clock', 'Spinal shock', 'Flaccid, reflexes lost, bladder and bowel paralysed; days to weeks', 'info'], ['Siren', 'Autonomic dysreflexia', 'High BP, headache, sweating, above T6', 'op']),
    sequence('First 72 hours', 'Immobilise and resuscitate', 'Chart level and sacral sparing', 'Image the whole spine', 'Decompress or stabilise', 'Nurse skin, bladder, bowel, chest, clots'),
    dodont(['Chart the neurology serially', 'Turn every 2 hours', 'Prevent clots and stomach ulcers'], ['Give fluid after fluid for neurogenic shock', 'Give succinylcholine after 48 hours', 'Promise steroids will help'])
  ],
  mistakes: [
    ['Giving large amounts of fluid for low pressure', 'Neurogenic shock does not respond to fluids alone and the lungs fill.', 'Look for bleeding, then vasopressor and atropine (Essential Orthopedics ch. 95).'],
    ['Predicting the outcome on day 1', 'Spinal shock hides the true level and completeness.', 'Re-examine until reflexes return (Essential Orthopedics ch. 95).'],
    ['Missing autonomic dysreflexia', 'It can cause fits, bleeding in the brain and death.', 'Sit up, find and remove the trigger (Essential Orthopedics ch. 95).']
  ],
  from: 'Varshney, Essential Orthopedics ch. 95, Spinal Cord Injury (2016).',
  refs: ['eo-ch95-sci', 'mcrae4-c14'],
  verify: [
    'This page follows one book, Essential Orthopedics ch. 95. Rockwood ch. 47 to 49 and McRae ch. 14 are on the first-care page and were not compared line by line here.',
    'The steroid section gives the book’s view: no definitive recommendation, avoid after 8 hours, not in children, penetrating injury or cauda equina. Guidelines (AANS, AO Spine) were not opened.',
    'Doses of vasopressors and atropine are not given in the chapter, so none are given here.',
    'Bladder programme, bowel programme and long-term rehabilitation are not covered in the chapter beyond a few lines.'
  ],
  parts: [
    { id: 'chart', title: 'Complete or incomplete, and the syndrome', blocks: [
      facts(
        ['Complete lesion: no sensory or motor function below the level. Check absence of voluntary anal contraction, anal sensation and S4/S5 sensation.', 'Essential Orthopedics ch. 95.'],
        ['Incomplete: some function below the level. Look for sacral sparing.', 'Essential Orthopedics ch. 95.'],
        ['Level is the lowest root with power at least 3 of 5. Ten key muscles C5 to S1 are tested.', 'Essential Orthopedics ch. 95.']
      ),
      link('/tools/asia', 'ASIA Impairment Scale', 'Grade A to E'),
      quickFig('sp-sci-anterior', 'Anterior cord syndrome: motor, pain and temperature lost below the level, dorsal columns spared.', EO_FIG(95, '2', '1529')),
      quickFig('sp-sci-brown', 'Brown-Séquard syndrome: half the cord.', EO_FIG(95, '3', '1530')),
      quickFig('sp-sci-central', 'Central cord syndrome: (A) cord region involved, (B) hyperextension with the ligamentum flavum bulging in.', EO_FIG(95, '4A and B', '1531')),
      table('Syndromes', ['Syndrome', 'Cause', 'What you find'], [
        ['Anterior cord', 'Flexion, anterior compression, or anterior spinal artery', 'Motor and pain and temperature lost on both sides; touch, position and vibration kept'],
        ['Brown-Séquard', 'Hemisection: stab or gunshot, lateral mass fracture', 'Same side: weak, lost position and vibration. Opposite side: lost pain and temperature. Good motor recovery'],
        ['Central cord', 'Hyperextension in an older stiff neck', 'Arms weaker than legs, hands worst; sacral sensation may be kept. Many walk and regain bladder and bowel control'],
        ['Posterior cord', 'Rare: tumour or posterior artery infarct', 'Position sense lost, ataxia; motor kept'],
        ['Cauda equina', 'Injury below L1', 'Lower motor neuron lesion: bladder and bowel loss, saddle numbness, floppy legs']
      ], 'Essential Orthopedics ch. 95.'),
      link('/topic/opd-cauda-equina-guide', 'Cauda equina syndrome')
    ] },
    { id: 'shock', title: 'Which shock, and why it matters', blocks: [
      quickFig('sp-sci-toothpaste', 'The toothpaste theory: impact squeezes the central grey matter; a central bleed forms and axons are cut. The edges are saved.', EO_FIG(95, '7', '1533')),
      ifthen('Which shock, and what to do', [
        ['Low pressure, slow pulse, warm skin, injury above T6', 'Neurogenic shock. Find and treat bleeding first. Then vasopressor and atropine for the slow heart. Fluid alone will not fix it and can flood the lungs', 'Essential Orthopedics ch. 95.'],
        ['Legs flaccid, reflexes lost, bladder paralysed', 'Spinal shock. It is a temporary loss of function below the injury. Do not give a final prognosis yet', 'Essential Orthopedics ch. 95.'],
        ['Anal and bulbocavernosus reflexes return', 'Spinal shock is ending. Further reflexes return upward. Re-chart the neurology', 'Essential Orthopedics ch. 95.'],
        ['High blood pressure, pounding headache, sweating, goose bumps below, flushing above, level above T6', 'Autonomic dysreflexia. Sit up. Remove the stimulus: blocked catheter, full bladder, bowel, pressure sore, tight clothes, ingrown nail', 'Essential Orthopedics ch. 95.']
      ]),
      facts(
        ['Neurogenic shock is hypotension, bradycardia and hypothermia, from loss of sympathetic outflow T1 to L2.', 'Essential Orthopedics ch. 95.'],
        ['Spinal shock: reflexes may return in 3 to 4 days in children, after 3 to 6 weeks in adults.', 'Essential Orthopedics ch. 95.']
      )
    ] },
    { id: 'steroid', title: 'Steroids: what the book says', blocks: [
      facts(
        ['There is no definitive recommendation for any neuroprotective drug, steroids included.', 'Essential Orthopedics ch. 95.'],
        ['If methylprednisolone is started, stop it early in a neurologically normal patient.', 'Essential Orthopedics ch. 95.'],
        ['The three NASCIS trials showed no benefit overall. Small gains appeared only in a later subgroup analysis (given within 8 hours). Infection, sepsis, breathing and stomach bleeding were more frequent, especially with the 48-hour course.', 'Essential Orthopedics ch. 95.'],
        ['Avoid after 8 hours. Not studied in children, penetrating injury or cauda equina injury.', 'Essential Orthopedics ch. 95.']
      ),
      warn('Do not promise benefit. The book warns that false hope for the patient or relatives is not justified.')
    ] },
    { id: 'ward', title: 'On the ward, step by step', blocks: [
      how(
        ['Immobilise', 'Rigid collar with blocks on a backboard with straps. Log roll. Specialised bed (air or water mattress) for long stays.', 'Essential Orthopedics ch. 95.'],
        ['Skin', 'Keep it dry, crease-free bedding, turn every 2 hours with the spine protected. If on the board over 2 hours, relieve pressure every 30 minutes.', 'Essential Orthopedics ch. 95.'],
        ['Chest', 'High tetraplegia needs airway and ventilation support. Check vital capacity, FEV1 and gases. Tracheostomy if long ventilation is needed. Assisted coughing and chest physiotherapy.', 'Essential Orthopedics ch. 95.'],
        ['Bladder', 'Indwelling or suprapubic catheter at first. Priapism usually settles and needs no treatment.', 'Essential Orthopedics ch. 95.'],
        ['Bowel and stomach', 'Stress ulcer prophylaxis. Check swallowing to prevent aspiration.', 'Essential Orthopedics ch. 95.'],
        ['Feeding', 'Enteral feeding sitting up, started in 24 to 48 hours.', 'Essential Orthopedics ch. 95.'],
        ['Clots', 'Drug prophylaxis for deep vein thrombosis. A vena cava filter only if active bleeding is expected to last 72 hours or more.', 'Essential Orthopedics ch. 95.'],
        ['Anaesthesia', 'No succinylcholine after the first 48 hours. Expect bradycardia and low pressure at intubation in tetraplegia. Keep mean pressure up.', 'Essential Orthopedics ch. 95.'],
        ['Early rehabilitation', 'From 48 to 72 hours: range of motion, active movement in available muscles, limited strengthening until the orthopaedic team clears it.', 'Essential Orthopedics ch. 95.']
      ),
      link('/topic/pressure-ulcers', 'Pressure ulcers'),
      link('/topic/vte-prophylaxis', 'VTE prophylaxis'),
      link('/topic/trauma-spine-first-guide', 'Spine injury: first care, clearing the neck, cord injury')
    ] },
    { id: 'later', title: 'What goes wrong later, and what level predicts', blocks: [
      facts(
        ['Pressure ulcers, autonomic dysreflexia, orthostatic hypotension, contractures (hip flexion, internal rotation and adduction; shoulder), deep vein thrombosis, bone loss and kidney stones.', 'Essential Orthopedics ch. 95, complications.'],
        ['Watch for depression, post-traumatic stress and suicidal thoughts.', 'Essential Orthopedics ch. 95, psychosocial rehabilitation.']
      ),
      table('Level and walking (after spinal shock)', ['Level', 'Walking'], [
        ['C8 and higher', 'Not functional'],
        ['T1 to T9', 'May walk but not functionally; crutches or walker and knee-ankle-foot orthoses'],
        ['T10 to L2', 'Household walking with crutches or walker and knee-ankle-foot orthoses'],
        ['L3 to L4', 'Community walking with crutches or walker and ankle-foot or knee-ankle-foot orthoses'],
        ['L5 and below', 'Community walking, with or without a cane and ankle-foot orthoses']
      ], 'Essential Orthopedics ch. 95, prognosis.'),
      pearl('Early stable decompression matters when the neurology is incomplete or worsening. For bilateral facet dislocation with an incomplete injury, Essential Orthopedics says reduce as soon as permissible, though evidence it improves recovery is not compelling.')
    ] }
  ]
});
