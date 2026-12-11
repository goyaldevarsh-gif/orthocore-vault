import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const halluxValgus: Topic = {
  id: 'hallux-valgus',
  title: 'Hallux Valgus (Bunion)',
  area: 'cold',
  category: 'foot-ankle',
  region: 'Foot & Ankle',
  crumb: 'Cold Orthopaedics / Foot & Ankle',
  summary: 'The bunion: how to measure the angles, who needs surgery, and which operation fits which deformity',
  aliases: ['bunion', 'hallux valgus', 'HVA', 'intermetatarsal angle', 'IMA', 'metatarsus primus varus', 'chevron osteotomy', 'scarf osteotomy', 'Lapidus', 'Akin osteotomy', 'Keller', 'Piggott', 'hallux rigidus', 'transfer metatarsalgia', 'big toe deformity'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Two textbooks only: Apley 10e ch. 21 (pp. 626–629, main text) and Essential Orthopedics (Varshney 2016) ch. 77 (second source, added 2026-12-11). No foot and ankle society guideline (AOFAS, NICE, BOFAS) was opened.',
    'Angle limits differ between the two books (normal intermetatarsal angle under 9° in Apley, up to 10° or under 8° in Essential Orthopedics; hallux valgus angle under 15° in both, but up to 20° elsewhere in Essential). A consultant should say which cut-offs the unit uses.',
    'Choice of osteotomy is a surgical decision. Fixation details, rehabilitation and weight-bearing times are not given in the source and are not covered.',
    'Hallux rigidus is only named at the end. It is not covered here.'
  ],
  updated: '2026-12-11',
  badges: ['Apley 10e'],
  quickCard: {
    basis: 'Apley & Solomon 10e ch. 21 · Essential Orthopedics (Varshney 2016) ch. 77 (two textbooks; no guideline)',
    look: [
      'Painful bunion, trouble with shoes, or worry about the shape. Often the lesser toes and forefoot hurt too. Check pulses and sensation.',
      'Standing X-ray: intermetatarsal angle over 9° or hallux valgus angle over 15° means hallux valgus.'
    ],
    act: [
      'Start with shoes: wide, deep toe box, soft upper, low heel, lace-up or Velcro. Bunion pads to offload.',
      'Surgery when self-care is not enough and the bunion causes pain or shoe trouble, or if there is recurrent infection or ulcer.',
      'Match the operation to the angles and joint congruence (see the pathway).',
      'Elderly: shoe change first. Excision (Keller) only for low-demand patients.'
    ],
    flags: [
      'Adolescent surgery has a 20 to 40% recurrence rate. Try shoes first.',
      'Up to 25% are dissatisfied at 5 years or more.',
      'Plan the first ray length against the lesser toes, or transfer metatarsalgia follows.'
    ],
    numbers: [
      'Normal: intermetatarsal angle under 9°, hallux valgus angle under 15°.',
      'Over 30° to 40°, the big toe rotates into pronation and the sesamoids move laterally.'
    ]
  },
  keyPoints: [
    'Hallux valgus is the commonest foot deformity. It runs in families (over 60% have a positive family history).',
    'Measure on a standing X-ray: hallux valgus angle and intermetatarsal angle.',
    'Is the joint congruent or not? That decides between a bone cut and a soft-tissue release.',
    'Shoes help the pain but do not correct the deformity. Strapping and night splints are not supported.',
    'Results are good for most, but not all: expect some recurrence and dissatisfaction.'
  ],
  refs: ['apley10-ch21', 'essential-ortho-2016'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'figure', src: 'figures/apley-21-22-hallux-valgus.webp', caption: 'Hallux valgus runs in families. (a, b) A daughter’s feet well on the way to becoming as deformed as her mother’s (c, d), with X-rays. X-rays should be taken standing.', credit: APLEY('21.22', '626'), always: true },
        { t: 'list', items: [
          'In people who have never worn shoes the big toe lies in line with the first metatarsal. Shoes, especially high heels and a narrow toe box, push it into valgus.',
          'A splayed forefoot with the first metatarsal angled inwards (metatarsus primus varus) makes it worse. It is congenital or follows loss of forefoot muscle tone in the elderly.',
          'Rheumatoid arthritis increases the risk.',
          'The elements: the big toe turns outwards and rotates, and the head of the first metatarsal sticks out. A bursa and thick soft tissue form over it. This is the bunion.',
          'Over 30° to 40° of valgus, the toe turns into pronation and the sesamoid bones move to the outer side.'
        ], always: true }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'hallux-valgus-pathway', label: 'Bunion: what next? Step-by-step', always: true },
        { t: 'list', items: [
          'Complaints: pain over the bunion, cosmesis, and trouble fitting shoes. Often with lesser-toe deformity and forefoot pain.',
          'Stand the patient: look for planovalgus hindfoot collapse.',
          'The bunion ranges from a slight prominence to a red, tender bulge. The big-toe joint often keeps good movement. Long-standing cases may have arthritis.',
          'Always check the circulation and sensation.'
        ], always: true }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'steps', items: [
          { title: 'Take a standing X-ray', text: 'Weight-bearing views show the true angles.' },
          { title: 'Intermetatarsal angle (IMA)', text: 'Draw a line along the middle of the first metatarsal and one along the middle of the second metatarsal. The angle between them is the IMA. Normal is under 9°.' },
          { title: 'Hallux valgus angle (HVA)', text: 'Draw a line along the middle of the proximal phalanx of the big toe and compare it with the first metatarsal line. Normal is under 15°.' },
          { title: 'Check congruence', text: 'Draw a line across each articular surface of the first metatarsophalangeal (MTP) joint. Parallel and centred means congruent. Tilted or off-centre means incongruent or subluxed.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-21-23-hallux-valgus-xray.webp', caption: 'Hallux valgus on X-ray. (a) The intermetatarsal angle and the hallux valgus angle. (b) Normal joint surfaces. (c) Congruent hallux valgus. (d) Deviated type. (e) Subluxed type.', credit: APLEY('21.23', '627'), always: true }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Piggott type', 'Joint', 'Behaviour'], rows: [
          ['1 (congruent)', 'Normally centred. Surfaces congruent but tilted into valgus', 'Stable. Progresses very slowly or not at all'],
          ['2 (deviated)', 'Surfaces not congruent. Phalangeal surface tilted into valgus', 'Somewhat unstable. Likely to progress'],
          ['3 (subluxed)', 'Incongruent and slightly subluxated', 'Even more unstable. Almost certain to progress']
        ], credit: 'Apley & Solomon 10e, chapter 21, pp. 627–628 (Piggott).', always: true },
        { t: 'table', head: ['Severity guide used in the text', 'Angles'], rows: [
          ['Mild (adolescent)', 'Hallux valgus angle under 25°'],
          ['Moderate to severe', 'Hallux valgus angle over 30° and intermetatarsal angle over 15°']
        ], credit: 'Apley & Solomon 10e, chapter 21, p. 628.', always: true }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Patient', 'Treatment'], rows: [
          ['Adolescent', 'Shoes first, because surgery has a 20 to 40% recurrence rate. A congruent (type 1) joint will progress slowly: reassure. An incongruent joint will sooner or later need surgery.'],
          ['Adult, self-care is enough', 'Footwear and pads. Care of callosities by a podiatrist.'],
          ['Adult, pain and shoe trouble despite self-care, or recurrent infection or ulcer', 'Surgery: usually an osteotomy to realign the first metatarsal plus soft-tissue rebalancing. Diabetics with infection or ulcer: this is an indication for surgery, not against it.'],
          ['Elderly', 'Shoe modification. If it fails and demands are low, excision arthroplasty (Keller) usually works.']
        ], credit: 'Apley & Solomon 10e, chapter 21, pp. 628–629.', always: true },
        { t: 'list', items: [
          'Lace-up or Velcro shoes are better than slip-ons. Flat shoes are probably better than raised heels.',
          'Bunion pads (doughnut shape) offload the tender bunion.',
          'Strapping and overnight splints are probably a waste of money. There is no good research for them.',
          'No good evidence that antipronation orthoses help the bunion in the longer term.'
        ], always: true }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'figure', src: 'figures/apley-21-24-hallux-valgus-surgery.webp', caption: 'Operations: (a) distal metatarsal osteotomy (chevron); (b) double metatarsal osteotomy (scarf); (c) basal realignment and fusion (Lapidus). Many modifications exist.', credit: APLEY('21.24', '628'), always: true },
        { t: 'table', head: ['Deformity', 'Operation in the text'], rows: [
          ['Mild (adolescent text), hallux valgus angle under 25°, congruent joint', 'Distal metatarsal osteotomy. The deformity is largely bony'],
          ['Mild (adolescent text), joint incongruent', 'Soft-tissue realignment: release the adductor hallucis, transverse metatarsal ligament and lateral capsule, shave the medial bump, tighten the medial capsule'],
          ['Moderate to severe (hallux valgus angle over 30°, intermetatarsal angle over 15°), congruent joint', 'Distal osteotomy plus an Akin osteotomy of the base of the proximal phalanx'],
          ['Greater deformity, subluxed joint', 'Soft-tissue release plus a proximal metatarsal osteotomy. Do not damage an open growth plate']
        ], credit: 'Apley & Solomon 10e, chapter 21, pp. 628–629.', always: true },
        { t: 'list', items: [
          'Distal osteotomy: less deformity. Proximal or basal osteotomy: more deformity.',
          'Evidence: distal osteotomy is linked to less pain and a better ability to work in the medium to long term. Complication rate under 10%. Many are day cases without plaster. About 75% are satisfied.',
          'Keller’s operation (removing the proximal third of the proximal phalanx and the bunion) was once common. It has fallen into disuse because of recurrence and problems: loss of control of the big toe, overload of the other metatarsals, metatarsalgia.'
        ], always: true }
      ],
      detailed: [
        { t: 'table', caption: 'Second source: Essential Orthopedics (Varshney 2016), chapter 77', head: ['Deformity', 'Operation suggested'], rows: [
          ['Congruent joint', 'Chevron (distal metatarsal) osteotomy. If the distal metatarsal articular angle (DMAA) is increased, add a medial closing wedge to the chevron. Other options: distal soft-tissue procedure or Akin osteotomy of the proximal phalanx with removal of the medial bump'],
          ['Incongruent joint, mild (hallux valgus angle under 30°, intermetatarsal angle under 13°)', 'Chevron osteotomy or distal soft-tissue procedure'],
          ['Incongruent joint, moderate (hallux valgus angle up to 40°, intermetatarsal angle up to 20°)', 'Distal soft-tissue procedure plus a proximal metatarsal osteotomy (for example scarf). A chevron cannot correct this size of deformity'],
          ['Incongruent joint, severe (over 40° and over 20°)', 'Distal soft-tissue procedure plus a proximal osteotomy, if there is little arthritis'],
          ['Marked arthritis of the first MTP joint, or a deformity too severe for the above', 'Fusion of the joint (arthrodesis), with the toe set at about 15° of valgus and 10–15° of dorsiflexion to the ground']
        ], credit: 'Varshney MK, ed. Essential Orthopedics, Jaypee 2016, ch. 77, pp. 1278–1279.' },
        { t: 'p', text: 'The two books agree on the main idea: first decide whether the joint is congruent, then match the operation to the size of the deformity. They differ in numbers. Essential Orthopedics gives a normal intermetatarsal angle as up to 10° (and under 8° on its X-ray list) and a normal hallux valgus angle as under 15° (and up to 20° elsewhere in the chapter). Use the cut-offs your unit follows. For conservative care it also suggests broad, soft-soled, low-heel shoes and silicone toe spacers.' }
      ],
      refs: ['apley10-ch21', 'essential-ortho-2016']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Many distal osteotomies are done as day cases without plaster (Apley).',
          'No other post-operative protocol was in the source. Follow the surgeon’s plan.'
        ] }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Before surgery: footwear advice, pads, and podiatry for callosities.',
          'After surgery: no source for rehabilitation was opened.'
        ] }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Recurrent deformity or unmet expectations. Up to 25% are dissatisfied at 5 years or more.',
          'Transfer metatarsalgia: when realigning or shortening the first ray ignores the lesser metatarsal lengths. A metatarsal stress fracture can follow.',
          'Infection and ulceration are special problems in the diabetic foot.',
          'Complex regional pain syndrome can follow any foot operation.',
          'Aim for a balanced forefoot with weight shared properly.'
        ] }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'No formal guideline on hallux valgus was opened. The content is from Apley only.'
        ] },
        { t: 'link', to: '/topic/plantar-fasciitis', label: 'Plantar fasciitis', sub: 'Another common foot problem', always: true }
      ],
      refs: ['apley10-ch21']
    },
    { kind: 'references', quick: [] }
  ]
};
