import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const infAho = pack({
  id: 'inf-aho-guide', title: 'Acute Osteomyelitis in Children and Adults', place: 'infOm', updated: '2026-12-26',
  summary: 'Acute haematogenous osteomyelitis: why it starts in the metaphysis, the infant, child and adult pictures, X-ray timeline and other imaging, differential diagnosis, antibiotic choice by group, when to drain, and complications',
  aliases: ['acute osteomyelitis', 'AHO', 'acute haematogenous osteomyelitis', 'haematogenous osteomyelitis', 'metaphyseal infection', 'subperiosteal abscess', 'pseudoparalysis', 'child will not bear weight', 'fever and limp', 'pyomyositis', 'bone abscess', 'bone infection in children', 'osteomyelitis in infants', 'neonatal osteomyelitis', 'vertebral osteomyelitis adult', 'periosteal new bone', 'cloacae', 'drill the bone', 'cortical window', 'physeal arrest after infection', 'bukhar aur langda', 'bacche ki haddi ka infection'],
  badges: ['Apley ch. 2', 'SOT ch. 18'],
  basis: 'Apley & Solomon 10e ch. 2 (acute haematogenous osteomyelitis); Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18',
  tagline: 'Fever, pain and refusal to use a limb mean bone or joint infection until proved otherwise. Sample, start antibiotics, and drain pus. The first film is always normal.',
  stats: [
    ['> 70%', 'Cases caused by Staphylococcus aureus', 'info', 'Apley ch. 2.'],
    ['36 hours', 'No clear improvement on antibiotics: drain', 'danger', 'Apley ch. 2, surgical drainage. SOT ch. 18 gives 24 to 36 hours.'],
    ['1 in 3', 'Confirmed cases that need an operation, or fewer', 'op', 'Apley ch. 2: not more than one third, and falling.']
  ],
  look: [
    ['A child with severe pain, fever, malaise, and refusal to use the limb. Acute tenderness near a large joint, and movement is painful (pseudoparalysis).', 'Apley ch. 2, clinical features.'],
    ['In infants the illness can be mild: failure to thrive, drowsy, irritable. Look for other sites, especially in a hospital baby.', 'Apley ch. 2.']
  ],
  act: [
    ['Take bloods, cultures and an aspirate, then start intravenous antibiotics without waiting for the result.', 'Apley ch. 2, treatment.'],
    ['Drain if there is no clear improvement in 36 hours, if there are signs of deep pus, or if pus is aspirated.', 'Apley ch. 2, surgical drainage.']
  ],
  flags: [
    ['Injury often comes first. If it is an injury the area gets better each day; in infection it gets worse.', 'SOT ch. 18.'],
    ['Irregular fever, board-like swelling and severe pain in a toxic patient: think necrotising myositis or fasciitis, a surgical emergency.', 'Apley ch. 2, differential diagnosis; SOT ch. 18.']
  ],
  numbers: ['Typical sites: proximal tibia, ends of the femur', 'First film normal for about a week; periosteal reaction by the second week', 'Antibiotics until CRP settles (2 to 4 weeks IV in Apley), then oral for 3 to 6 weeks'],
  key: [
    ['Haematogenous osteomyelitis in children starts in the metaphysis. Slow, looping blood flow there lets bacteria settle. By the second or third day pus forms and can form a subperiosteal abscess.', 'Apley ch. 2, pathology.'],
    ['In infants (under about 6 to 9 months) metaphyseal vessels cross the physis, so infection reaches the epiphysis and joint. Osteomyelitis and septic arthritis often go together, and growth can be damaged.', 'Apley ch. 2, osteomyelitis in infants.'],
    ['In adults the commonest cause is an open injury, an operation or a next-door focus (such as a diabetic foot). True blood-borne infection is uncommon and usually affects a vertebra.', 'Apley ch. 2, osteomyelitis in adults.']
  ],
  glance: [
    cards('Where it goes wrong', ['Baby', 'Infant', 'Epiphysis and joint can be reached; growth arrest; mild illness', 'danger'], ['Activity', 'Child', 'Metaphysis, subperiosteal abscess, sequestrum if neglected', 'warn'], ['User', 'Adult', 'Mostly after trauma or surgery; haematogenous mainly in the spine', 'info']),
    sequence('Suspected acute osteomyelitis', 'Examine, bloods, blood cultures', 'Aspirate the tender metaphysis', 'Start IV antibiotics', 'Image: X-ray, then MRI if doubt', 'Drain if no better in 36 hours or pus'),
    dodont(['Treat on suspicion, sample first', 'Ask for MRI if the diagnosis or extent is in doubt', 'Look all over for a second site'], ['Wait for the X-ray to change', 'Drill widely into the bone', 'Forget that an apparent injury can be infection'])
  ],
  mistakes: [
    ['Waiting for the X-ray to show changes', 'The first week film is normal. Periosteal new bone appears in the second week.', 'Treat on clinical grounds and do not delay (Apley ch. 2).'],
    ['Drilling the bone widely', 'There is no evidence that widespread drilling helps and it may do harm. If pus is found there is little to gain by drilling.', 'Drain pus; use a small cortical window for a large intramedullary abscess (Apley ch. 2).'],
    ['Treating a cellulitis-like limb as soft tissue only', 'MRI may be needed to separate bone infection from soft tissue; necrotising myositis is rare but deadly.', 'Mark the margin, repeat the exam, and image (Apley ch. 2; SOT ch. 18).']
  ],
  from: 'Apley & Solomon 10e ch. 2; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18.',
  refs: ['apley10-ch2', 'sot2-ch18', 'swiss-ims-2016'],
  verify: [
    'The Swiss guideline (ch. 14, Hefti) is a second source for children. It favours short antibiotic courses when treated early (about 5 to 14 days, until CRP, fever and pain normalise), with surgery if no clear improvement by day 5. Apley gives longer IV and oral courses. Both are shown in the last part; which one to follow is local policy.',
    'Antibiotic choices are the “classical recommendations” in Apley, from UK practice, as classes with no doses. Use your local antibiogram and infectious disease team.',
    'Apley says IV antibiotics until the child improves and CRP is normal, usually 2 to 4 weeks, then oral for 3 to 6 weeks. The paediatric book says most centres now find oral antibiotics equally effective and use less IV. Both are shown. No doses are given.',
    'Apley says drain if no improvement in 36 hours; the paediatric book quotes 24 to 36 hours as a common rule. Both are shown.'
  ],
  parts: [
    { id: 'why', title: 'Why the metaphysis, and why infants differ', blocks: [
      quickFig('inf-blood-supply', 'Epiphyseal and metaphyseal blood supply. (a) In newborn infants some metaphyseal arterioles from the nutrient artery penetrate the physis and may carry infection directly from the metaphysis to the epiphysis. (b) In older children the physis acts as a barrier and the developing epiphysis receives a separate blood supply.', APLEY_FIG('2.1', '33')),
      facts(
        ['In children the infection usually starts in the vascular metaphysis of a long bone: most often the proximal tibia and the ends of the femur.', 'Apley ch. 2, aetiology.'],
        ['Blood flow is slow where terminal vessels loop back before entering the large venous sinusoids, so bacteria settle.', 'Apley ch. 2.'],
        ['Pus forces its way along the Volkmann canals to form a subperiosteal abscess, which is more evident in children because the periosteum is loosely attached.', 'Apley ch. 2, pathology.']
      )
    ], more: [
      facts(
        ['Where the metaphysis lies inside the capsule (hip, shoulder, elbow) pus can reach the joint through the periosteum.', 'Apley ch. 2. SOT ch. 18 lists the hip, proximal humerus, proximal radius and distal lateral tibia.'],
        ['By the end of a week there is usually microscopic evidence of bone death. Dead pieces become sequestra; new bone around them is the involucrum; holes in it are cloacae that drain by sinus.', 'Apley ch. 2, pathology.'],
        ['If infection is controlled early the bone can return to normal. If healing fails, a nidus stays in the bone and chronic osteomyelitis follows.', 'Apley ch. 2.']
      )
    ] },
    { id: 'diagnose', title: 'Recognise and confirm', blocks: [
      table('The picture by age', ['Age', 'What you find', 'Source'], [
        ['Infant (under 1 year)', 'Often mild: failure to thrive, drowsy, irritable. Metaphyseal tenderness and resistance to joint movement can mean osteomyelitis or septic arthritis, and both may be present. Look for other sites. Premature neonates: 70% or more have several sites, and markers may be absent.', 'Apley ch. 2; SOT ch. 18'],
        ['Child', 'Severe pain, malaise, fever, refusal to use the limb, pulse over 100, tenderness near a large joint, “pseudoparalysis”. Local redness and swelling are late and mean pus has escaped the bone.', 'Apley ch. 2'],
        ['Adult', 'Often a vertebral focus after a urological procedure or catheter, with mild fever and backache. Systemic features are mild in the very old and the immunosuppressed.', 'Apley ch. 2']
      ]),
      table('Imaging', ['Test', 'What it shows'], [
        ['X-ray', 'Normal in the first week. Soft-tissue swelling, then periosteal new bone by week 2, patchy loss in the metaphysis, then destruction. A later sign is local density in an osteoporotic limb (dead bone).'],
        ['Ultrasound', 'May show a subperiosteal fluid collection early. It cannot tell haematoma from pus.'],
        ['MRI', 'Very sensitive, shows marrow inflammation, abscess and extent. It helps separate bone from soft-tissue infection. Specificity is too low to exclude other inflammatory lesions.'],
        ['Bone scan, SPECT/CT', 'Sensitive even early but not specific. SPECT/CT gives better localisation, including spine and complex sites. MRI has largely replaced bone scan in children.'],
        ['CT', 'Shows bone destruction and abscess, at a high radiation dose. Useful for planning.']
      ], 'Source: Apley ch. 2, diagnostic imaging; SOT ch. 18 (imaging).')
    ], more: [
      facts(
        ['Box 2.2, the cardinal features in a child: pain, fever, refusal to bear weight, raised white cells, raised ESR and raised CRP.', 'Apley ch. 2, Box 2.2.'],
        ['Take a soft-tissue technique film with both limbs symmetric to look for early swelling.', 'SOT ch. 18.'],
        ['Pyomyositis is now the commonest musculoskeletal infection in children, often together with osteomyelitis or septic arthritis. MRI is often needed.', 'SOT ch. 18.']
      ),
      link('/topic/inf-sampling-guide', 'Before the first antibiotic', 'What to send and what the markers mean'),
      link('/topic/rad-osteomyelitis-guide', 'Imaging osteomyelitis', 'What each test shows and when')
    ] },
    { id: 'mimics', title: 'What else it can be', blocks: [
      table('Differential diagnosis', ['Condition', 'How it differs'], [
        ['Cellulitis', 'Wide superficial redness with a clear edge and lymphangitis, often a skin source. MRI separates bone from soft tissue.'],
        ['Acute septic arthritis', 'Diffuse tenderness and movement abolished by spasm. In infants it is theoretical to separate the two; both are often present.'],
        ['Acute rheumatism', 'Milder pain that moves from joint to joint; carditis, nodules.'],
        ['Sickle-cell crisis', 'Indistinguishable at first. Where Salmonella is common, treat until infection is excluded.'],
        ['Gaucher disease', 'Pseudo-osteitis; look for a large spleen and liver.'],
        ['Necrotising streptococcal myositis', 'Intense pain and board-like swelling with fever; a surgical emergency.'],
        ['Leukaemia, neuroblastoma, Langerhans cell histiocytosis, Ewing sarcoma', 'Need a manual blood smear and a biopsy; leukaemia can present with skeletal pain.'],
        ['Trauma', 'Trauma and infection coexist. Look at the trend: better each day means injury.']
      ], 'Source: Apley ch. 2, differential diagnosis; SOT ch. 18.')
    ] },
    { id: 'treat', title: 'Treat: antibiotics, drainage, splint', blocks: [
      ifthen('Which one, and when', [
        ['Neonates and infants up to 6 months', 'Cover penicillin-resistant S. aureus, group B streptococcus and Gram-negatives: an anti-staphylococcal penicillin with a third-generation cephalosporin (Apley), or a penicillin plus aminoglycoside combination.', 'Apley ch. 2.'],
        ['Child 6 months to 6 years', 'As above, plus cover for H. influenzae if not vaccinated; Kingella is now the likelier problem.', 'Apley ch. 2; SOT ch. 18.'],
        ['Older child and previously fit adult', 'An anti-staphylococcal penicillin with a bone-penetrating agent such as fusidic acid (Apley); a streptococcus is better treated with benzylpenicillin.', 'Apley ch. 2.'],
        ['Elderly or unfit', 'Add Gram-negative cover: an anti-staphylococcal penicillin with a second- or third-generation cephalosporin.', 'Apley ch. 2.'],
        ['Sickle-cell disease', 'A third-generation cephalosporin or a fluoroquinolone covers Salmonella and Gram-negatives; staphylococcal cover too.', 'Apley ch. 2; SOT ch. 18.'],
        ['Injecting drug use, immune deficiency', 'A broad agent such as a third-generation cephalosporin or fluoroquinolone, adjusted to sensitivity.', 'Apley ch. 2.'],
        ['MRSA risk', 'A glycopeptide (vancomycin or teicoplanin) with a third-generation cephalosporin; check drug levels and kidney function.', 'Apley ch. 2.']
      ], 'Source: Apley ch. 2, classical recommendations (UK). Classes only, no doses. Use your local antibiogram.'),
      ifthen('Drain when', [
        ['Antibiotics started within 48 hours of onset and the child improves', 'Surgery is often not needed.', 'Apley ch. 2.'],
        ['No clear improvement within 36 hours (or earlier with signs of pus)', 'Open drainage under general anaesthesia.', 'Apley ch. 2.'],
        ['Pus is aspirated, a large subperiosteal abscess, joint involved, rising CRP, systemic inflammation or thrombosis', 'Operate, urgently if systemic inflammation or thrombosis.', 'SOT ch. 18.'],
        ['Extensive intramedullary abscess', 'A small cortical window drains better than multiple holes.', 'Apley ch. 2.']
      ])
    ], more: [
      facts(
        ['After surgery the wound is closed without a drain and the splint or traction is reapplied. Movement and crutch walking follow once signs settle; full weight-bearing is usually possible at 3 to 4 weeks.', 'Apley ch. 2.'],
        ['Follow young children for 6 to 12 months after symptoms settle with radiographs, as the infection is next to the physis and growth can stop.', 'SOT ch. 18.'],
        ['Complications: suppurative arthritis, metastatic infection (re-examine all over), pathological fracture, chronic osteomyelitis, growth disturbance.', 'Apley ch. 2, complications.'],
        ['Hip involvement: skin traction helps to prevent dislocation.', 'Apley ch. 2, splintage.']
      ),
      warn('No antibiotic doses are given in this app unless an opened guideline table gives them. Doses are for the infectious disease team and the local protocol.'),
      link('/topic/inf-paeds-sa-guide', 'Septic arthritis in children', 'Often coexists in infants; the hip is an emergency'),
      link('/topic/inf-chronic-om-guide', 'Chronic osteomyelitis', 'When acute infection does not resolve')
    ] },
    { id: 'swiss', title: 'Second source: Swiss guideline (children)', blocks: [
      table('Swiss guideline against Apley', ['Point', 'Swiss guideline ch. 14 (Hefti)', 'Apley ch. 2'], [
        ['Definition', 'Acute: under 2 weeks with signs of infection', 'Acute haematogenous osteomyelitis'],
        ['Blood cultures', 'Three sets, 30 minutes apart, before antibiotics: diagnosis in more than 50%', 'Cultures before antibiotics'],
        ['Aspiration', 'Mandatory from a subperiosteal abscess or hip effusion, aerobic and anaerobic', 'Aspirate pus from the subperiosteal space or joint'],
        ['Antibiotics alone', 'Only before abscess forms; more than 90% recover without surgery if started early', 'Early cases may settle on antibiotics'],
        ['Surgery', 'No clear improvement in fever, pain and CRP by day 5, or abscess, or septic arthritis', 'Drain pus; early surgery when pus is found'],
        ['Duration', 'If early, stop when fever, pain and CRP normalise, about 5 to 14 days, with no oral follow-on; if operated, IV until CRP normal; chronic stage 6 weeks IV', 'IV until CRP normal, usually 2 to 4 weeks, then oral 3 to 6 weeks'],
        ['Washout', 'Extensive lavage; no closed irrigation, no gentamicin beads', 'Closed suction-irrigation used in some settings']
      ], 'Sources: Swiss guideline ch. 14; Apley ch. 2.'),
      table('Typical organisms by age (Swiss)', ['Age', 'Organisms'], [
        ['Under 2 months', 'S. aureus, Streptococcus agalactiae, Gram-negative enterobacteria, Candida albicans'],
        ['Under 3 years', 'S. aureus, S. pyogenes, S. pneumoniae; recently Kingella kingae and Haemophilus influenzae'],
        ['Older children', 'S. aureus and S. pyogenes mainly; more MRSA recently']
      ], 'Source: Swiss guideline ch. 14.2.3.'),
      table('Empirical antibiotics by age (Swiss)', ['Age', 'Class'], [
        ['Under 2 months', 'Cefuroxime-group cephalosporin or a penicillinase-resistant penicillin, with clindamycin'],
        ['Up to 5 years', 'Penicillinase-resistant penicillin and a cefuroxime-group cephalosporin'],
        ['Older children', 'Penicillinase-resistant penicillin; vancomycin if MRSA']
      ], 'Source: Swiss guideline ch. 14.2.4. Dose as high as possible; no doses printed.'),
      facts(
        ['Infants under 1 year are treated as sepsis from the start. Check CRP on day 2.', 'Swiss guideline ch. 14.2.4.'],
        ['In neonates fever and a raised ESR are often absent. Look for pseudoparalysis, pain on touch and a poor general state; swelling and redness mean pus is already in the joint.', 'Swiss guideline ch. 14.3.2.'],
        ['After treatment: review at 3 months, then 6-monthly for up to 2 years. The bone hole should fill after 6 months. Overgrowth of the limb is the commonest growth change.', 'Swiss guideline ch. 14.2.5.'],
        ['Do not immobilise for long. Mobilise early without weight-bearing on the leg until pain settles.', 'Swiss guideline ch. 14.2.4.']
      )
    ] }
  ]
});

export const infSubacute = pack({
  id: 'inf-subacute-guide', title: 'Subacute Osteomyelitis and Brodie Abscess', place: 'infOm', updated: '2026-12-26',
  summary: 'The quiet bone infection of children and adolescents: a cavity in the metaphysis with little fever, how it mimics tumour, when to biopsy, and the course of antibiotics',
  aliases: ['Brodie abscess', 'Brodie’s abscess', 'subacute osteomyelitis', 'Roberts classification', 'bone cavity', 'tibial metaphysis lesion', 'chondroblastoma versus infection', 'osteoid osteoma versus infection', 'eosinophilic granuloma', 'Ewing sarcoma mimic', 'cystic TB', 'culture every biopsy', 'biopsy every infection', 'lytic lesion in child'],
  badges: ['Apley ch. 2', 'SOT ch. 18'],
  basis: 'Apley & Solomon 10e ch. 2 (subacute haematogenous osteomyelitis); Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18',
  tagline: 'Weeks of pain near a big joint, no fever, normal white cells, a round lucent cavity with a sclerotic rim. Think Brodie abscess, and culture every biopsy.',
  stats: [
    ['1 to 2 cm', 'Typical size of the radiolucent cavity', 'info', 'Apley ch. 2, imaging.'],
    ['About half', 'Aspirate or fluid cultures positive', 'info', 'Apley ch. 2: positive in about half; the organism is almost always S. aureus.'],
    ['Up to 12 months', 'Healing can take this long on treatment', 'warn', 'Apley ch. 2, treatment.']
  ],
  look: [
    ['A child or adolescent with pain near a large joint for weeks or months, limp, slight swelling, wasting and local tenderness. The temperature is usually normal.', 'Apley ch. 2, clinical features.'],
    ['The white cell count and blood cultures are usually normal. The ESR is sometimes raised.', 'Apley ch. 2.']
  ],
  act: [
    ['Obtain an X-ray, and MRI if the lesion is unclear. A bone scan shows markedly increased uptake.', 'Apley ch. 2, imaging.'],
    ['If the diagnosis is in doubt, take an open biopsy and send it for culture as well as histology.', 'Apley ch. 2; SOT ch. 18.']
  ],
  flags: [
    ['If the cortex is eroded the lesion may be mistaken for a malignant tumour.', 'Apley ch. 2.'],
    ['An epiphyseal lesion is easily mistaken for chondroblastoma.', 'Apley ch. 2.']
  ],
  numbers: ['Sites: distal femur, proximal and distal tibia', 'Antibiotics: IV 4 to 5 days then oral about 6 weeks (Apley)', 'Culture positive in about half'],
  key: [
    ['A well-defined cavity in cancellous bone, usually the tibial metaphysis, contains glairy seropurulent fluid, rarely pus. The lining is granulation tissue.', 'Apley ch. 2, pathology.'],
    ['The classic Brodie abscess is a round or oval lucent cavity with a halo of sclerosis. Metaphyseal lesions cause little periosteal reaction, diaphyseal ones may cause new bone and thick cortex.', 'Apley ch. 2, imaging.'],
    ['Culture every biopsy, and biopsy every infection. A 13-year-old thought to have osteosarcoma grew MRSA.', 'SOT ch. 18.']
  ],
  glance: [
    cards('What it can look like', ['Circle', 'Classic Brodie', 'Round cavity with a sclerotic halo, little periosteal reaction', 'info'], ['Waves', 'Diffuse', 'Poorly defined, may reach the diaphysis, cortical erosion', 'warn'], ['Bone', 'Epiphyseal', 'Looks like chondroblastoma', 'warn']),
    sequence('Suspected subacute osteomyelitis', 'X-ray, MRI', 'Think of tumour and of other lesions', 'Biopsy if doubt, with culture', 'Curette if no healing', 'Antibiotic course'),
    dodont(['Send tissue for culture and histology', 'Consider osteoid osteoma, eosinophilic granuloma, Ewing sarcoma', 'Expect slow healing'], ['Plan limb-sparing surgery from a picture alone', 'Expect a fever or a raised white count', 'Stop treatment early'])
  ],
  mistakes: [
    ['Treating a cortical Brodie lesion as a bone tumour on films alone', 'Cortical erosion and periosteal reaction mimic Ewing sarcoma and osteosarcoma.', 'Biopsy with culture (Apley ch. 2; SOT ch. 18).'],
    ['Calling an epiphyseal lucent lesion chondroblastoma without thought', 'Infection is also a well-defined epiphyseal lytic lesion. Chondroblastoma tends to have a sharp sclerotic margin, internal calcification and marrow oedema; infection has little oedema.', 'Use MRI and tissue (SOT ch. 18).'],
    ['Expecting fever and raised markers', 'The temperature is usually normal and the white count normal.', 'Do not exclude infection on normal markers (Apley ch. 2).']
  ],
  from: 'Apley & Solomon 10e ch. 2, subacute haematogenous osteomyelitis; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18.',
  refs: ['apley10-ch2', 'sot2-ch18'],
  verify: [
    'Apley names the Roberts anatomical classification (metaphyseal with or without cortical erosion, diaphyseal cortical or periosteal, epiphyseal, vertebral) but gives no further detail; the original was not opened.',
    'The antibiotic course is Apley’s (flucloxacillin and fusidic acid IV for 4 or 5 days, then orally for about 6 weeks). No doses are given. The paediatric book recommends asking infectious disease for the antibiotic and the course.'
  ],
  parts: [
    { id: 'look', title: 'What it looks like', blocks: [
      quickFig('inf-brodie', 'Subacute osteomyelitis. (a, b) The classic Brodie abscess looks like a small walled-off cavity in the bone with little or no periosteal reaction. (c) Sometimes rarefaction is more diffuse and there may be cortical erosion and periosteal reaction.', APLEY_FIG('2.4', '40')),
      facts(
        ['This condition is no longer rare. In some countries it is as common as acute osteomyelitis. It is probably a less virulent organism or a more resistant child.', 'Apley ch. 2.'],
        ['The distal femur and the proximal and distal tibia are common sites. Roberts’ anatomical classification (metaphyseal, diaphyseal, epiphyseal, vertebral) is still helpful.', 'Apley ch. 2.']
      )
    ], more: [
      facts(
        ['Epiphyseal lesions occur and in adults a vertebral body may be involved.', 'Apley ch. 2, pathology.'],
        ['Fluid from the cavity should be cultured; it is positive in about half and the organism is almost always S. aureus.', 'Apley ch. 2, diagnosis.']
      )
    ] },
    { id: 'mimics', title: 'What else it can be', blocks: [
      ifthen('Which one, and when', [
        ['Round cavity with a sclerotic halo, metaphysis, normal markers', 'Brodie abscess is likely; confirm with biopsy and culture if there is doubt.', 'Apley ch. 2.'],
        ['Small sclerotic lesion, eosinophilic granuloma pattern or cystic lesion', 'Osteoid osteoma, eosinophilic granuloma and cystic tuberculosis can look the same on film and clinically. Tissue decides.', 'Apley ch. 2, diagnosis.'],
        ['Cortex eroded, periosteal reaction', 'May look malignant. Biopsy with culture before any definitive plan.', 'Apley ch. 2.'],
        ['Epiphyseal lytic lesion next to an open growth plate', 'Chondroblastoma or infection. MRI and tissue decide.', 'SOT ch. 18.'],
        ['Cortex eroded, periosteal reaction on a long-bone shaft in a child', 'Ewing sarcoma is the dangerous mimic.', 'Apley ch. 2.']
      ])
    ], more: [
      link('/topic/rad-bone-lesion-guide', 'Reading a bone lesion', 'Age, margin, periosteal reaction and matrix'),
      link('/topic/rad-osteomyelitis-guide', 'Imaging osteomyelitis', 'What each test shows')
    ] },
    { id: 'treat', title: 'Treatment', blocks: [
      facts(
        ['If the diagnosis is not in doubt, treatment may be conservative: immobilisation and intravenous antibiotics for 4 or 5 days, then oral for about 6 weeks. Healing may take up to 12 months.', 'Apley ch. 2, treatment.'],
        ['If the diagnosis is in doubt, an open biopsy is needed and the lesion can be curetted at the same time.', 'Apley ch. 2.'],
        ['Curettage is also indicated if the X-ray shows no healing after conservative treatment, followed by a further course of antibiotics.', 'Apley ch. 2.']
      )
    ], more: [
      pearl('SOT: “Culture every biopsy, and biopsy every infection.” A lesion read as osteosarcoma on X-ray and MRI grew MRSA at biopsy.')
    ] }
  ]
});

export const infChronicOm = pack({
  id: 'inf-chronic-om-guide', title: 'Chronic Osteomyelitis: Dead Bone, Staging and Surgery', place: 'infOm', updated: '2026-12-26',
  summary: 'Why chronic osteomyelitis persists, the post-traumatic and implant-related forms, flares and sinuses, imaging, Cierny staging by anatomy and host, debridement, dead space, soft-tissue cover, antibiotics and the aim of treatment',
  aliases: ['chronic osteomyelitis', 'post-traumatic osteomyelitis', 'infected nonunion', 'sequestrum', 'involucrum', 'cloaca', 'draining sinus', 'Cierny-Mader', 'Cierny Mader', 'Cierny', 'host type A B C', 'sinogram', 'dead space', 'antibiotic beads', 'Papineau', 'Lautenbach', 'muscle flap', 'free vascularised bone graft', 'Ilizarov bone transport', 'suppression treatment', 'amputation infection', 'implant infection', 'fracture infection', 'flare up', 'nasoor', 'pus aa raha hai'],
  badges: ['Apley ch. 2'],
  basis: 'Apley & Solomon 10e ch. 2: post-traumatic and chronic osteomyelitis; staging by Cierny and colleagues',
  tagline: 'Chronic osteomyelitis is a surgical disease. Remove dead bone and infected implants, fill the dead space, cover with healthy tissue, and use antibiotics to support, not replace, surgery.',
  stats: [
    ['4 to 6 weeks', 'Antibiotics before considering surgery; at least 4 weeks after the last debridement', 'info', 'Apley ch. 2, antibiotics and debridement.'],
    ['3 or 4 days', 'Reinspect the wound after debridement; repeat if dead tissue is seen', 'warn', 'Apley ch. 2, debridement.'],
    ['About 20%', 'Overt infection still culture-negative', 'warn', 'Apley ch. 2, investigations.']
  ],
  look: [
    ['A flare of pain, fever, redness and tenderness, or a discharging sinus. The skin may be thickened and tethered to bone. In post-traumatic cases the bone may be ununited or deformed.', 'Apley ch. 2, clinical features.'],
    ['The X-ray may show patchy loss, sclerosis, a dense sequestrum, or crude thickening that mimics a tumour.', 'Apley ch. 2, imaging.']
  ],
  act: [
    ['Take deep tissue samples. Sinus and superficial swabs may mislead. Repeat sensitivities because organisms change.', 'Apley ch. 2.'],
    ['Stage the infection (Cierny) and the host. Use CT and MRI to plan: they show the extent of bone destruction, hidden abscess and sequestra.', 'Apley ch. 2.']
  ],
  flags: [
    ['A stable implant in an infected fracture may stay until union. An infected unstable fracture is worse than an infected stable one.', 'Apley ch. 2, post-traumatic osteomyelitis.'],
    ['Antibiotics alone seldom eradicate chronic infection. They suppress it and control flares.', 'Apley ch. 2, antibiotics.']
  ],
  numbers: ['Cierny: 4 anatomical stages × 3 host types', 'Debridement then a dead-space plan then cover', 'Prognosis: “cautious optimism”'],
  key: [
    ['Chronic infection persists because dead bone (sequestrum) and implants carry biofilm, scar poorly supplied with blood protects bacteria, and cavities do not collapse.', 'Apley ch. 2, chronic osteomyelitis, predisposing factors.'],
    ['The commonest cause now is an open fracture or an operation, especially with an implant. Coagulase-negative staphylococcus is the commonest organism with implants; mixed flora develop with time.', 'Apley ch. 2.'],
    ['The aim is a “probable cure”. A tiny focus can flare many years later: take any recurrence of symptoms seriously.', 'Apley ch. 2, aftercare.']
  ],
  glance: [
    sequence('Treating chronic osteomyelitis', 'Deep cultures; stage the host and the bone', 'Antibiotics 4 to 6 weeks if surgery is planned', 'Debride: dead bone, infected soft tissue, infected implant', 'Dead-space plan: beads, graft, flap, transport', 'Soft-tissue cover; stabilise the bone', 'Antibiotics at least 4 more weeks, then follow up for years'),
    cards('Dead space options', ['Circle', 'Beads, then graft', 'Antibiotic beads for 2 to 3 weeks, then cancellous graft', 'info'], ['Activity', 'Muscle flap', 'Local or free flap into the cavity, skin graft', 'op'], ['Move', 'Transport', 'Excise the segment, Ilizarov transport', 'op']),
    dodont(['Stage the infection and the host first', 'Plan cover with a plastic surgeon', 'Keep a stable implant until union if the bone is unstable'], ['Expect antibiotics alone to cure', 'Leave dead bone or an infected nail', 'Use NPWT before the deep infection is solved'])
  ],
  mistakes: [
    ['Treating with antibiotics alone', 'Sequestra and implants protect bacteria; antibiotics suppress but seldom cure.', 'Debride and plan cover (Apley ch. 2).'],
    ['Removing a stable implant from an infected fracture before union', 'An infected unstable fracture is worse than an infected stable one.', 'Keep it until union, or convert to external fixation (Apley ch. 2).'],
    ['Swabbing the sinus and treating what grows', 'A superficial swab may not reflect the deep infection.', 'Send deep tissue and repeat sensitivity (Apley ch. 2).']
  ],
  from: 'Apley & Solomon 10e ch. 2, post-traumatic osteomyelitis and chronic osteomyelitis; Table 2.1; Figure 2.5.',
  refs: ['apley10-ch2', 'swiss-ims-2016'],
  verify: [
    'The Swiss guideline (ch. 8) adds timing categories, proof-of-infection criteria and defect-reconstruction options for infected nonunion. It is a second source, not a conflict. It notes that Cierny-Mader is used mainly in Anglo-American literature. No grafting or flap technique is described step by step; the fracture-related infection page in the trauma track is the home for fracture infection.',
    'Apley’s Table 2.1 names the anatomical stages (medullary, superficial, localised, diffuse) and host types (A, B, C) but does not define them further. The original Cierny–Mader paper was not opened, so the definitions of each stage are not added.',
    'Antibiotic names and treatment timing are as in Apley (UK practice, classes with no doses). Apley’s advice on antibiotics for open fractures is not repeated here; use the Trauma pages for open fractures.',
    'Vacuum-assisted closure (VAC) is described by Apley as helpful when the deep infection is solved, not before.'
  ],
  parts: [
    { id: 'what', title: 'What it is', blocks: [
      quickFig('inf-chronic-om', 'Chronic osteomyelitis. (a) A young boy with draining sinuses at the site of a previous acute infection; the X-ray shows densely sclerotic bone. (b) In adults, chronic osteomyelitis is usually a sequel to open trauma or operation.', APLEY_FIG('2.5', '42')),
      facts(
        ['Bone is destroyed or devitalised around the focus or along the surface of an implant. Cavities with pus and dead bone are surrounded by vascular tissue, then sclerosis. A bony sheath, the involucrum, may form.', 'Apley ch. 2, pathology.'],
        ['Sequestra act like implants: bacteria stick to them, so infection persists until they are removed or discharged through the involucrum and sinuses.', 'Apley ch. 2.'],
        ['A sinus may seal for weeks or months and then reopen, or appear elsewhere, when the tissue tension rises.', 'Apley ch. 2.']
      )
    ], more: [
      facts(
        ['At risk: the very old or debilitated, substance abuse, diabetes, peripheral vascular disease, skin infections, malnutrition, lupus erythematosus and any immune deficiency.', 'Apley ch. 2.'],
        ['Bone destruction and brittle sclerosis may cause a pathological fracture.', 'Apley ch. 2.'],
        ['Imaging: radioisotope scans are sensitive, not specific; gallium or labelled leucocyte scans may show hidden foci; CT and MRI are invaluable for planning; a sinogram may help to localise.', 'Apley ch. 2.']
      ),
      link('/topic/trauma-fracture-infection-guide', 'Fracture-related infection', 'Definition, diagnosis and treatment of infection after fracture fixation'),
      link('/topic/rad-osteomyelitis-guide', 'Imaging chronic osteomyelitis', 'Imaging pitfalls')
    ] },
    { id: 'stage', title: 'Stage it: anatomy and host', blocks: [
      table('Table 2.1: Staging for adult chronic osteomyelitis (Cierny and colleagues)', ['Lesion type', 'Host category'], [
        ['Stage 1: medullary', 'Type A: normal host'],
        ['Stage 2: superficial', 'Type B: compromised by local or systemic conditions'],
        ['Stage 3: localised', 'Type C: severely compromised by local and systemic conditions'],
        ['Stage 4: diffuse', '']
      ], 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Table 2.1, p. 42.'),
      ifthen('What the stage means', [
        ['Stage 1 or 2, Type A (localised infection, normal host)', 'Least serious and most likely to benefit from surgery.', 'Apley ch. 2.'],
        ['Type B with stage 1 to 3 (localised, bone in continuity and stable)', 'Reasonable chance of recovery.', 'Apley ch. 2.'],
        ['Type C', 'Prognosis is considered poor.', 'Apley ch. 2.'],
        ['Stage 4 with Type C (for example diffuse infection in a non-union)', 'Operation may be contraindicated; long-term suppression, and occasionally amputation.', 'Apley ch. 2.']
      ]),
      link('/classifications/cierny-mader', 'Cierny staging tool', 'Both parts on one screen')
    ] },
    { id: 'surgery', title: 'Treatment: debride, fill, cover', blocks: [
      how(
        ['Antibiotics 4 to 6 weeks first', 'From the start of treatment or the last debridement, before considering operative treatment. Choose by culture; the drug must penetrate sclerotic bone and be safe long term (Apley names fusidic acid, clindamycin and cephalosporins; vancomycin or teicoplanin for MRSA).', 'Apley ch. 2, antibiotics.'],
        ['Debride', 'Excise all infected soft tissue, dead or devitalised bone and any infected implant. Look at the wound after 3 or 4 days and repeat if there is renewed tissue death. Antibiotic cover for at least 4 weeks after the last debridement.', 'Apley ch. 2, debridement.'],
        ['Dead space', 'Antibiotic beads for 2 to 3 weeks then cancellous graft; Papineau grafting; muscle or myocutaneous flap; free vascularised bone graft; Lautenbach closed irrigation; or excise the segment and transport bone (Ilizarov) when infection goes with non-union.', 'Apley ch. 2, dead space.'],
        ['Cover', 'Split skin graft for small defects, local musculocutaneous or free flaps for larger ones. VAC only when the deep infection is solved. Work with a plastic surgeon.', 'Apley ch. 2, soft-tissue cover.'],
        ['Aftercare', 'Prognosis is guarded. Avoid local trauma, take any recurrence seriously.', 'Apley ch. 2, aftercare.']
      ),
      ifthen('Which one, and when', [
        ['Stable fracture implant, fracture not yet united', 'Leave it, suppress, until union. Convert to external fixation if loose or if the wound needs access.', 'Apley ch. 2.'],
        ['Chronic haematogenous infection with sequestrum, failing antibiotics or intrusive symptoms', 'Radical surgery.', 'Apley ch. 2, operation.'],
        ['Intractable wound or infected non-union after trauma', 'Radical surgery, with plan for stability and cover.', 'Apley ch. 2.'],
        ['Cavity needs filling and local muscle is available', 'Muscle flap into the cavity, then skin graft.', 'Apley ch. 2.'],
        ['Distal leg with too little muscle', 'Myocutaneous island flap on a long pedicle, or a free vascularised bone graft where microsurgery is available.', 'Apley ch. 2.'],
        ['Infected non-union with a segment to excise', 'Ilizarov transport.', 'Apley ch. 2.'],
        ['Type C host with diffuse disease', 'Suppression; amputation occasionally.', 'Apley ch. 2.']
      ])
    ], more: [
      facts(
        ['A sinus may be painless. Dress it to protect clothing. Colostomy paste can protect the skin. An acute abscess may need incision and drainage, only as a temporary measure.', 'Apley ch. 2, local treatment.'],
        ['PCR can find unusual organisms but is not widely available for routine testing.', 'Apley ch. 2.'],
        ['If surgical clearance fails, continue antibiotics for another 4 weeks before another attempt at full debridement.', 'Apley ch. 2.']
      ),
      link('/topic/pji-treatment-guide', 'Prosthetic joint infection', 'DAIR, one-stage and two-stage exchange in arthroplasty'),
      warn('Serum antibiotic levels should be measured at regular intervals to keep them several times above the minimal bactericidal concentration, with microbiology collaboration (Apley).')
    ] },
    { id: 'swiss', title: 'Second source: Swiss guideline (after fracture surgery)', blocks: [
      table('When it shows up decides the plan', ['Presentation', 'Time after surgery', 'What the Swiss guideline says'], [
        ['Early: infected osteosynthesis', 'Up to 2 weeks', 'With stable fixation, debridement and targeted antibiotics usually cure it. Examine the joint after an articular fracture.'],
        ['Delayed: infected nonunion', '3 to 10 weeks', 'Impairs healing; treatment is demanding and long.'],
        ['Late: chronic post-traumatic osteomyelitis', 'More than 10 weeks', 'Bridging is usually well advanced; treatment can be standardised and is often successful.']
      ], 'Source: Swiss guideline ch. 8.1.3.'),
      facts(
        ['An acute infection or infected nonunion is expected in 2 to 4% of osteosyntheses and can exceed 30% in Gustilo 3B open fractures.', 'Swiss guideline ch. 8.1.2.'],
        ['Proof of infection needs one of: pus on incision, a fistula, the same organism in at least two samples (tissue or sonication fluid), or more than 20 to 25 granulocytes in 10 high-power fields. Fistula swabs often grow contaminants and must not guide treatment.', 'Swiss guideline ch. 8.3.'],
        ['Antibiotics: curative therapy after debridement with stable implants if the organism is sensitive to a drug that works on biofilm (rifampicin for staphylococci, a quinolone for Gram-negatives); suppressive therapy until union if infection lasts more than 3 weeks with stable implants, then remove metal, debride again and treat for several weeks. Curative courses usually last 6 weeks. With implants the first 2 weeks are intravenous. Never start empirical therapy before taking tissue.', 'Swiss guideline ch. 8.5.'],
        ['Inflammatory markers in nonunion and chronic osteomyelitis are often normal or only mildly raised. Plain films in four views are the key test; CT is the most sensitive for sequestra; MRI shows oedema but not sequestra; fistulography with methylene blue and contrast is useful in theatre.', 'Swiss guideline ch. 8.7 and 8.8.']
      ),
      ifthen('Which one, and when', [
        ['Infected nonunion', 'Resect fistulas after staining, remove all metal and sequestra, resect bone that does not bleed, release the tourniquet to check.', 'Swiss guideline ch. 8.7.3.'],
        ['Stabilise', 'External fixator at once, or a two-stage plan with a temporary orthosis, then a locked nail at stage two.', 'Swiss guideline ch. 8.7.3.'],
        ['Defect with little shortening', 'Autologous cancellous graft, preferably posterior iliac crest, or bone milled from the reamed femur.', 'Swiss guideline ch. 8.7.3.'],
        ['Defect of about 4 to over 15 cm', 'Segment transport with an Ilizarov fixator: wait 10 days, then 1 mm a day; consolidation about 5 months after distraction.', 'Swiss guideline ch. 8.7.3.'],
        ['Large defect needing bone and soft tissue', 'Free vascularised bone graft, with a flap and cancellous graft.', 'Swiss guideline ch. 8.7.3.'],
        ['Localised chronic osteomyelitis', 'Window the bone using CT; drill round holes of 10 to 12 mm at each end to prevent fatigue fracture.', 'Swiss guideline ch. 8.8.3.']
      ]),
      facts(
        ['Bone allografts are not suitable for defects in infection. BMP use gave disappointing results for its cost.', 'Swiss guideline ch. 8.7.3.'],
        ['Favouring limb preservation: sensate sole, no uncorrectable equinus, a pain-free ankle, a mobile knee without severe arthritis. A fistula that has run for decades rarely gives a locally aggressive carcinoma.', 'Swiss guideline ch. 8.7.1 and 8.8.1.']
      ),
      link('/topic/trauma-fracture-infection-guide', 'Fracture-related infection', 'Where fracture-related infection lives in the app'),
      link('/classifications/cierny-mader', 'Cierny-Mader', 'The anatomic types; the Swiss book notes it is little used in German-speaking countries')
    ] }
  ]
});
