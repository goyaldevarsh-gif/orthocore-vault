import type { Topic } from '../types';

const TIPS = (where: string) => `Courtesy: Mamczak CN, Smith CS, Gardner MJ, eds. Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery. Wolters Kluwer; 2018. ${where}.`;

export const cArmFluoroscopy: Topic = {
  id: 'c-arm-fluoroscopy',
  title: 'C-arm Imaging in Theatre: Better Images, Less Radiation',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'How the C-arm works, why images go dark or bright, how to cut radiation dose, and how to talk to the radiographer',
  aliases: ['fluoroscopy', 'image intensifier', 'C-arm', 'intraoperative imaging', 'image too dark', 'automatic brightness control', 'ABC', 'collimation', 'radiation dose surgeon', 'lead glasses', 'roll over', 'wag', 'tilt', 'swivel', 'one view is no view'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Technique topic from a book (Tips and Tricks 2018). No body guideline applies; no grade exists.',
    'All content comes from one textbook (Tips and Tricks for Intraoperative Imaging in Fracture Surgery, 2018, chapter 1 and appendix 1). No radiation-protection guideline was opened.',
    'The surgeon dose figures come from studies of 1993 to 1998 quoted in the book. Newer machines give less dose. Use your hospital radiation-safety rules and dosimeter.',
    'The book’s view-by-view tips (for example for the hip, pelvis, ankle) are not covered here. They will be added to each fracture topic.',
    'Units are in the old unit, mrem, as in the book. 100 mrem is 1 mSv.'
  ],
  updated: '2026-12-11',
  badges: ['Tips & Tricks 2018'],
  quickCard: {
    basis: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (Mamczak, Smith, Gardner; 2018), chapter 1 and appendix 1',
    look: [
      'Centre the part you want to see in the middle of the round image. Air in the field makes the picture too dark.',
      'Metal in the field can make the picture too bright.'
    ],
    act: [
      'Shorten the beam time, stand further away, and wear a lead apron and thyroid shield. Leaded glasses protect the eyes.',
      'Narrow the beam (collimate) to the area you need. It lowers dose and sharpens the image.',
      'Tell the radiographer the view you want in agreed words. Poor communication means extra shots.',
      'Approach the table at 90° with the image intensifier parallel to the floor.'
    ],
    flags: [
      'Fluoroscopy can miss small step-offs. In a plateau study, accuracy fell to 37–83% at 2 mm or less.',
      'The round image is small. Use a plain X-ray to check the alignment of a long bone.'
    ],
    numbers: [
      'Closest 36 inches (about 90 cm) is the highest risk zone for scatter.',
      'Real-time dose feedback cut exposure by 60% in one study.'
    ]
  },
  keyPoints: [
    'A good fluoroscopy image starts with a well-centred part and a well-collimated beam.',
    'Dose falls with less time, more distance and shielding. Stay out of the beam. Keep your hands out of it.',
    'Fluoroscopy is good, but not perfect. Check important reductions on a plain X-ray if there is doubt.',
    'Use the same words as the radiographer for each view and movement.'
  ],
  refs: ['tips-imaging-2018'],
  sections: [
    {
      kind: 'guide', id: 'how', title: 'How the C-arm gives an image',
      quick: [
        { t: 'list', items: [
          'The machine has an X-ray tube, a collimator (shutters that shape the beam), an image intensifier and a video camera.',
          'Most C-arms run at 2 to 6 mA and 75 to 125 kVp. Higher voltage (kVp) gives more penetration.',
          'The round image is about 12 inches (30 cm) across. It has less contrast and less fine detail than a plain X-ray.',
          'The machine uses automatic brightness control (ABC). If the picture is too dark, it raises kVp first, then adjusts the rest.'
        ], always: true },
        { t: 'pathway', id: 'fluoro-image-pathway', label: 'Image too dark or too bright? Step-by-step', always: true },
        { t: 'figure', src: 'figures/tips-1-2.webp', caption: 'Same plate, two centring positions. A: much of the field is air, so the tissue is under-exposed. B: tissue fills the field and the image is correct.', credit: TIPS('Chapter 1, Figure 1-2'), always: true },
        { t: 'pearl', text: 'If the picture is poor, move the machine before you change the settings. Centre the bone, not the air beside it.', always: true }
      ],
      refs: ['tips-imaging-2018']
    },
    {
      kind: 'guide', id: 'move', title: 'C-arm movements and the words for them',
      quick: [
        { t: 'figure', src: 'figures/tips-a1-1.webp', caption: 'The main levers: push in/out (fine), tilt, roll over/back, swivel, steering, brake. Image intensifier at the top, X-ray tube below.', credit: TIPS('Appendix 1, Figure A1-1'), always: true },
        { t: 'table', head: ['Movement', 'What it does'], rows: [
          ['Push in / out', 'Moves the arm in or out. Fine adjustment is limited to the length of the boom'],
          ['Raise up / down', 'Moves the whole arm up or down, limited by table height'],
          ['Move right / left, wag', 'Moves the base on the floor. Bring the C-arm to the table at 90° with the image intensifier parallel to the floor'],
          ['Wag (fine)', 'Small swing, about 15° each way, base fixed'],
          ['Roll over / back', 'Rolls the C round the patient: about 35° over and 90° back. Used for AP, lateral and oblique views'],
          ['Tilt (cant)', 'Angles the machine towards the head or the feet. Limited by the patient’s build or the table'],
          ['Inverted C-arm', 'The image intensifier acts as the table. Used for the hand and for child supracondylar fractures'],
          ['Combined moves', 'Several moves together make views such as the obturator-outlet view for the pelvis']
        ], credit: TIPS('Appendix 1'), always: true },
        { t: 'p', text: 'Agree the terms for each move with your radiographer before the case. A survey of Canadian surgeons found the words they used were very different from one another. This causes extra shots, delay and extra dose. A shared list in the department is enough.', always: true }
      ],
      refs: ['tips-imaging-2018']
    },
    {
      kind: 'guide', id: 'dose', title: 'Radiation: keep your dose low',
      quick: [
        { t: 'steps', items: [
          { title: 'Time', text: 'Take as few shots as you need. Use short pulses, not continuous screening.' },
          { title: 'Distance', text: 'Stay back. The 36 inches closest to the patient carry the highest scatter. A first assistant at 2 feet received about 6 mrem per minute in one pelvic simulation. Nothing was measured at the scrub nurse (3 feet) or the anaesthetist (5 feet).' },
          { title: 'Shielding', text: 'Wear a lead apron and thyroid shield. Leaded glasses are recommended because the eyes can receive much more than the body core.' },
          { title: 'Beam', text: 'Collimate to the area of interest. It lowers dose to patient and team and improves contrast.' },
          { title: 'Hands', text: 'The hand in the beam gets the highest dose. Keep hands out of the beam when you can.' }
        ], always: true },
        { t: 'table', head: ['Yearly dose limit (book values)', 'Amount'], rows: [
          ['Whole body (torso)', '2 to 5 rem, depending on the governing body'],
          ['Eyes', '15 rem'],
          ['Thyroid', '30 rem'],
          ['Hands and extremities', '50 rem'],
          ['Fetus, whole pregnancy', '0.5 rem over 9 months']
        ], credit: TIPS('Chapter 1, Radiation Exposure'), always: true },
        { t: 'table', head: ['For perspective', 'Dose'], rows: [
          ['Chest X-ray (patient)', 'About 25 mrem'],
          ['Hip X-ray (patient)', 'About 500 mrem'],
          ['Regular C-arm (patient, direct beam)', '1,200 to 4,000 mrem per minute (lower for limbs, higher for pelvis)'],
          ['Surgeon, scatter, femoral or tibial nailing (1993 study)', 'About 100 mrem per operation, average screening time 6.3 minutes'],
          ['Time for femoral nailing in a later study', 'Average 153 seconds (piriformis entry) and 95 seconds (trochanteric entry)']
        ], credit: TIPS('Chapter 1, Radiation Exposure'), always: true },
        { t: 'pearl', text: 'A real-time dose monitor worn by the surgeon cut exposure by 60% in one study. Seeing your own dose changes habits.', always: true },
        { t: 'link', to: '/topic/theatre-safety-tourniquet', label: 'Theatre safety', sub: 'Lead apron and radiation basics from Apley', always: true }
      ],
      refs: ['tips-imaging-2018']
    },
    {
      kind: 'guide', id: 'accuracy', title: 'How far can you trust the picture?',
      quick: [
        { t: 'list', items: [
          'Fluoroscopy shows less detail than a plain X-ray.',
          'In one study, a plain X-ray taken after fixation showed something that would change the plan in 8.2% of cases.',
          'In a model of tibial plateau fractures, fluoroscopy detected the reduction in 90% of cases at 5 mm displacement. At 2 mm or 0 mm this fell to 37 to 83%.',
          'Other studies found fluoroscopy as good as or better than plain films. For example, it matched direct vision for thumb metacarpal fractures, and it checked acetabular screw position accurately.'
        ], always: true },
        { t: 'warn', text: 'For a joint surface or a long-bone alignment check, one blurry or small-field fluoroscopy image is not proof. Take another view, use direct vision, or confirm with a plain X-ray.', always: true },
        { t: 'pearl', text: '“One view is no view.” Take at least two planes before you accept a reduction or a screw position.', always: true }
      ],
      refs: ['tips-imaging-2018']
    },
    { kind: 'references', quick: [] }
  ]
};
