import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const hipAvn: Topic = {
  id: 'hip-avn',
  title: 'Avascular Necrosis of the Femoral Head (Osteonecrosis)',
  area: 'cold',
  category: 'hip-arthroplasty',
  region: 'Hip',
  crumb: 'Cold Orthopaedics / Hip Arthroplasty / Hip',
  summary: 'Groin pain in a young adult with steroid or alcohol use: when to suspect it, MRI, ARCO stage, and joint-saving or replacement',
  aliases: ['AVN', 'avascular necrosis', 'osteonecrosis', 'ONFH', 'femoral head necrosis', 'AVN hip', 'ARCO staging', 'Ficat', 'crescent sign', 'core decompression', 'vascularised fibular graft', 'steroid induced AVN', 'alcohol induced AVN', 'ARCO AAOS guideline'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Recommendations, evidence quality, strength and agreement figures come from the ARCO guideline "Management of Nontraumatic Osteonecrosis of the Femoral Head" (ARCO adopted 20 January 2026, AAOS endorsed 4 June 2026). The PDF was read through a web summary tool, so wording may be paraphrased and the last part of the document (after recommendation 12) was not fully read. Check the PDF before relying on any exact wording.',
    'Whether this guideline is also the JBJS publication that appeared in a search (a 2026 JBJS supplement file) was not confirmed. The journal is not stated on the ARCO PDF.',
    'ARCO staging is from the 2019 revision (J Arthroplasty 2020;35:933–940). Only the PubMed abstract was read, so the table is a summary. The authors were not shown on the page that was read.',
    'Apley 10e chapter 6 (a textbook) gives the causes, X-ray signs and general treatment. Its older Ficat and ARCO table (stages 0–6) differs from the 2019 revised ARCO staging; only the revised one is used here. Apley chapter 19 on osteonecrosis of the hip (Shimizu classification, core decompression technique) was not read.',
    'No technique steps, rehabilitation or weight-bearing schedule, bisphosphonate dose or other drug dose is given because no source for them was opened.',
    'No IOA, ESSKA, EFORT or other European society guideline was opened for this topic.'
  ],
  updated: '2026-12-11',
  badges: ['ARCO/AAOS 2026', 'Apley 10e'],
  quickCard: {
    basis: 'ARCO guideline on nontraumatic osteonecrosis of the femoral head (adopted January 2026, AAOS endorsed June 2026), ARCO staging 2019, and Apley and Solomon 10e, chapter 6',
    look: [
      'Think of it with groin or hip pain and a risk factor: high-dose steroids, alcohol, sickle cell disease, SLE, Gaucher disease, past trauma.',
      'Early X-ray is normal. Order an MRI (ARCO: strong). A crescent sign under the head means a subchondral fracture.',
      'Joint space stays normal until late. That separates it from osteoarthritis.'
    ],
    act: [
      'Stage I–II (no collapse), symptomatic: core decompression with or without bone marrow concentrate, or a vascularised fibular graft, may be considered (weak, low or very low evidence).',
      'Do not use core decompression with a non-vascularised fibular graft (ARCO: recommends against).',
      'Stage III (collapse) and later: replacement is favoured over joint saving (weak, very low evidence). Discuss together if life expectancy is over 25 years.',
      'No symptoms: treatment may be considered by risk. Prefer low-morbidity options.'
    ],
    flags: [
      'Evidence behind every joint-saving option is low or very low. Say so when counselling.',
      'Ask about steroids and alcohol, and check the other hip.'
    ],
    numbers: [
      'Over 80% of non-traumatic cases link to high-dose steroids or alcohol (Apley).'
    ]
  },
  keyPoints: [
    'Suspect it in a young adult with groin pain and steroid or alcohol use.',
    'A normal X-ray does not rule it out. MRI is the test (ARCO, strong).',
    'Stage it with ARCO: I to II before collapse, III with subchondral fracture, IV with arthritis.',
    'Joint-saving surgery has weak, low-quality evidence. Collapsed heads are usually replaced.',
    'Always check the other hip.'
  ],
  refs: ['arco-aaos-onfh-2026', 'arco-staging-2019', 'apley10-ch6'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Bone cells in the femoral head die because the blood supply fails. The dead bone later cracks under the joint surface and the head collapses.',
          'Over 80% of non-traumatic cases are linked to high-dose steroids and/or alcohol (Apley). Other causes: sickle cell disease, SLE, Gaucher disease, decompression (caisson) disease, radiation, Perthes disease, and trauma such as a femoral neck fracture.',
          'No “safe” steroid dose is known. The risk depends on total dose, how fast it was given, and other risk factors. Several causes add together (Apley).',
          'The earliest stage has no symptoms. By the time of presentation the lesion is usually advanced. Pain is felt in or near the hip, sometimes only on some movements. Some patients feel a click.',
          'The size of the dead segment is set early and rarely grows. Small lesions that avoid the main weight-bearing zone tend not to collapse. Large lesions under the loaded surface usually collapse, in over 60% of cases and usually within 3 years (Apley).',
          'It often affects both hips. Look for the other side.'
        ], always: true }
      ],
      refs: ['apley10-ch6']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'avn-pathway', label: 'Hip pain with risk factors: step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Ask about the cause', text: 'Steroid use (any dose, any route, even short courses with other risks), alcohol, sickle cell disease, SLE, Gaucher disease, deep-sea diving or compressed-air work, past hip trauma, radiation.' },
          { title: 'Examine', text: 'Pain in or near the hip. In later stages the joint is stiff, movements are restricted and there may be a fixed deformity.' },
          { title: 'Alcohol history is often hidden', text: 'No single blood test shows high alcohol intake. A rise in three or four of AST, GGT, urate, triglycerides and mean cell volume is suggestive (Apley).' },
          { title: 'Image', text: 'AP pelvis and lateral hip X-rays first. If the X-ray is normal and AVN is suspected, order an MRI.' }
        ], always: true }
      ],
      refs: ['apley10-ch6']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'ARCO/AAOS 2026', strength: 'Strong', text: 'Use MRI to diagnose osteonecrosis of the femoral head. Evidence quality: very low. Strong recommendation. Panel agreement: 100%.', ref: 'arco-aaos-onfh-2026', always: true },
        { t: 'rec', org: 'ARCO/AAOS 2026', text: 'CT or MRI is preferred over plain X-ray to find a subchondral fracture. Evidence quality: very low. Weak recommendation. Agreement: 100%.', ref: 'arco-aaos-onfh-2026', always: true },
        { t: 'rec', org: 'ARCO/AAOS 2026', text: 'MRI may be used to monitor treatment. Evidence quality: very low. Weak recommendation. Agreement: 94%.', ref: 'arco-aaos-onfh-2026' },
        { t: 'rec', org: 'ARCO/AAOS 2026', strength: 'Strong', text: 'In a patient with a pre-collapse lesion, use MRI to judge whether the pain comes from the necrosis. Bone marrow oedema is a more accurate guide than a joint effusion. Evidence quality: moderate. Strong recommendation. Agreement: 83%.', ref: 'arco-aaos-onfh-2026' },
        { t: 'list', items: [
          'X-ray: changes seldom show before 3 months. First a denser area under the cartilage, then a thin line under the surface: the crescent sign. Later the head flattens.',
          'The joint space stays normal until late. This is the main way to tell AVN from osteoarthritis.',
          'MRI: a band of low signal on T1 around the dead segment, and a matching bright band on STIR. The size and site of the segment predict collapse.',
          'CT shows bone destruction well and helps surgical planning (Apley). Bone scan is less useful.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-6-5-avn-xrays.webp', caption: 'Femoral head X-rays: crescent sign (a), dense band with a spherical head and normal joint space (b), collapse (c).', credit: APLEY('6.5', '110'), always: true },
        { t: 'figure', src: 'figures/apley-6-6-avn-mri.webp', caption: 'T1 MRI: low-signal band outlining the dead segment under the joint surface (a); a much larger segment with higher risk of collapse (b).', credit: APLEY('6.6', '111'), always: true }
      ],
      refs: ['arco-aaos-onfh-2026', 'apley10-ch6']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['ARCO stage (2019 revision)', 'X-ray', 'MRI or bone scan'], rows: [
          ['I', 'Normal', 'Positive'],
          ['II', 'Abnormal: subtle sclerosis, focal osteoporosis or cysts. No subchondral fracture, no flattening', 'Positive'],
          ['IIIA', 'Subchondral fracture or collapse of the head, depression of 2 mm or less', 'Positive'],
          ['IIIB', 'Subchondral fracture or collapse of the head, depression over 2 mm', 'Positive'],
          ['IV', 'Osteoarthritis: joint space narrowing, acetabular changes, joint destruction', 'Positive']
        ], credit: 'ARCO revised staging, J Arthroplasty 2020;35(4):933–940 (4-round Delphi of 29 experts). Summarised from the abstract.', always: true },
        { t: 'list', items: [
          'The ARCO guideline treats stages I and II as pre-collapse. Stage III is subchondral fracture, with or without collapse.',
          'Apley also describes the older ARCO/Ficat system (stages 0–6, with A, B, C for under 15%, 15–30%, over 30% of the surface). Use the 2019 revision above for new decisions.'
        ], always: true }
      ],
      refs: ['arco-staging-2019', 'arco-aaos-onfh-2026', 'apley10-ch6']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'ARCO/AAOS 2026 recommendation', 'Evidence / strength / agreement'], rows: [
          ['Pre-collapse, symptomatic', 'Core decompression with or without bone marrow concentrate may be considered', 'Low / weak / 100%'],
          ['Pre-collapse, symptomatic', 'Vascularised fibular graft may be considered', 'Very low / weak / 100%'],
          ['Pre-collapse, symptomatic', 'Osteotomy may occasionally be considered', 'Very low / weak / 100%'],
          ['Core decompression with a non-vascularised fibular graft', 'Recommends against', 'Very low / weak / 100%'],
          ['Other joint-saving treatments', 'No recommendation', 'Insufficient evidence / none / 94%'],
          ['No symptoms', 'Treatment may be considered according to risk. Low-morbidity options preferred', 'Consensus, very low / weak / 94%'],
          ['Pre-collapse, symptomatic', 'Consider alternatives to total hip replacement', 'Insufficient evidence / strong, consensus-based / 94%'],
          ['Stage III (subchondral fracture or collapse)', 'Arthroplasty (total or hemi) is favoured over joint saving. Use shared decision-making if the expected lifespan is over 25 years', 'Very low / weak / 100%']
        ], credit: 'ARCO. Management of Nontraumatic Osteonecrosis of the Femoral Head: Evidence-Based Clinical Practice Guideline (adopted 20 January 2026; AAOS endorsed 4 June 2026). Wording summarised.', always: true },
        { t: 'table', head: ['Apley (textbook)', 'Detail'], rows: [
          ['Early, small lesion outside the loaded zone', 'Watchful waiting is reasonable. Some lesions heal'],
          ['Early, in a heavily loaded joint', 'Poor outlook if untreated. Drugs (bisphosphonates, statins, low molecular weight heparin) have low-level evidence only. Reduced loading may help but is unproven'],
          ['Contour still intact', 'Unloading osteotomy; medullary decompression and bone grafting have a place in ARCO stage 1 and 2'],
          ['Collapse but joint salvageable', 'Realignment osteotomy, with or without curettage and grafting'],
          ['Late, joint destroyed', 'Pain control and activity change, or joint replacement (the preferred option for the hip)']
        ], credit: 'Apley 10e, chapter 6, pp. 112–113. Summarised.', always: true },
        { t: 'warn', text: 'ARCO’s evidence for every joint-saving procedure is low or very low quality. A collapsed head is usually better treated by replacement.', always: true }
      ],
      refs: ['arco-aaos-onfh-2026', 'apley10-ch6']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Procedures named by the guideline: core decompression (drilling the femoral neck, with or without bone marrow concentrate), vascularised fibular graft, osteotomy, and arthroplasty (total or hemi).',
          'Procedures named by the guideline: core decompression (drilling the femoral neck into the necrotic area, with or without bone marrow concentrate), vascularised fibular graft, osteotomy, and arthroplasty (total or hemi).',
          'Apley shows a hip treated by drilling of the femoral neck (medullary decompression) that was still in place 8 years later, with the other hip replaced.',
          'Operative technique steps were not found in the sources opened and are not given here.'
        ], always: true }
      ],
      refs: ['arco-aaos-onfh-2026', 'apley10-ch6']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'No post-operative protocol was found in the sources opened. Follow your unit’s protocol. For hip replacement see the hip osteoarthritis topic.' },
        { t: 'link', to: '/topic/hip-osteoarthritis-tha', label: 'Hip osteoarthritis and total hip replacement', sub: 'Replacement steps and choices', always: true }
      ],
      refs: ['apley10-ch6']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'No rehabilitation or weight-bearing schedule was found in the sources opened. Apley says simple measures to reduce loading may help but their value is not proven.' }
      ],
      refs: ['apley10-ch6']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Collapse of the femoral head and secondary osteoarthritis. Large lesions under the loaded surface break down in over 60% of cases, usually within 3 years (Apley).',
          'Other joints can be involved: shoulder, knee, talus.',
          'Prevention: use steroids only when essential, at the lowest effective dose. Watch the added effect of steroids with alcohol. Prevent low oxygen in sickle cell disease. Follow decompression rules for divers and compressed-air workers (Apley).'
        ] }
      ],
      refs: ['apley10-ch6']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'Main sources: ARCO guideline on nontraumatic osteonecrosis of the femoral head (2026, endorsed by AAOS), ARCO revised staging (2019), and Apley 10e chapter 6. No IOA or European society guideline was opened.' },
        { t: 'link', to: '/topic/limping-child', label: 'Limping child', sub: 'Perthes disease and other causes in children', always: true }
      ],
      refs: ['arco-aaos-onfh-2026', 'arco-staging-2019', 'apley10-ch6']
    },
    { kind: 'references', quick: [] }
  ]
};
