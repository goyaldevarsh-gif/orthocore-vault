import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const RMJ = (fig: string, ch: string, page: string) => `Courtesy: Rodríguez-Merchán EC (ed). Revision Total Joint Arthroplasty (Springer), ${ch}, Figure ${fig}, p. ${page}.`;

export const revisionBoneLoss = pack({
  id: 'revision-bone-loss-fillers-guide', title: 'Revision Bone Loss: Cement, Graft, Augment, Cone, Sleeve', place: 'complications', updated: '2026-12-27',
  summary: 'One page to choose what fills the defect: AORI type in the knee, Paprosky type in the femur, and where fixation comes from',
  aliases: ['bone loss revision', 'augment', 'metal augment', 'cone', 'tantalum cone', 'trabecular metal', 'metaphyseal sleeve', 'sleeve', 'structural allograft', 'impaction grafting', 'AORI', 'Paprosky femur', 'megaprosthesis', 'fixation zones', 'bone defect revision TKA', 'which filler for bone loss'],
  badges: ['Revision Total Joint Arthroplasty ch. 2 and 5'],
  basis: 'Rodríguez-Merchán (ed.) Revision Total Joint Arthroplasty, ch. 2 (knee) and ch. 5 (hip). The acetabulum is on its own page; no source in our set described acetabular graft versus augment choice in this form',
  tagline: 'Grade the defect after the components are out, restore the joint line, and get fixation in at least two zones.',
  stats: [
    ['Under 5 mm', 'Defect that cement alone, or with screws, can fill (AORI type 1)', 'info', 'Revision Total Joint Arthroplasty ch. 2.'],
    ['10 to 15 mm', 'Tibial polyethylene thickness range; over 15 mm is linked to joint line elevation', 'warn', 'Same chapter.'],
    ['4 cm', 'Intact diaphysis that decides Paprosky IIIA against IIIB', 'info', 'Same book, ch. 5.']
  ],
  look: [
    ['Bone loss is always greater than the X-ray shows. CT is the most accurate; grade at surgery after the components are out.', 'Revision Total Joint Arthroplasty ch. 2.'],
    ['Knee: AORI F1 to F3 and T1 to T3, A one condyle or one side, B both.', 'Ch. 2.'],
    'Femur: Paprosky I to IV'
  ],
  act: [
    ['Match the filler to the defect size and containment (table below).', 'Ch. 2.'],
    ['Restore the joint line. Use thicker femoral augments rather than thick polyethylene.', 'Ch. 2.'],
    ['Plan fixation in at least two of three zones: epiphysis, metaphysis, diaphysis.', 'Ch. 2, Morgan-Jones.']
  ],
  flags: [
    ['Grafts can fail by nonunion, resorption, infection, disease transmission, fracture or size mismatch; allograft results in revision TKA are unpredictable.', 'Ch. 2.'],
    ['Metal augments carry a risk of fretting, radiolucent lines and corrosion.', 'Ch. 2.']
  ],
  numbers: ['Cement alone: under 5 mm', 'Augment: up to 10 mm, uncontained', 'Poly 10 to 15 mm', 'Zone fixation: 2 or more'],
  key: [
    ['Bone loss is always greater than the preoperative radiographs indicate.', 'Ch. 2.'],
    ['Cement alone is for small defects. Larger defects risk thermal necrosis and loosening.', 'Ch. 2.'],
    ['A cone or sleeve fixes in the metaphysis, so a long stem is not needed for stability.', 'Ch. 2.']
  ],
  glance: [
    sequence('Revision bone loss, in order', 'CT before surgery', 'Remove components, grade the defect', 'Choose the filler by size and containment', 'Restore joint line and rotation', 'Fix in two or more zones'),
    cards('Fillers', ['Cement and screws', 'Small, contained', 'AORI 1', 'info'], ['Metal augment', 'Up to about 10 mm, uncontained', 'AORI 2 or 3', 'op'], ['Cone or sleeve', 'Major metaphyseal loss', 'AORI 2B and 3', 'op'], ['Megaprosthesis', 'Extra-articular loss', 'Exceptional', 'warn']),
    dodont(['Grade after removal, not before', 'Fix in two zones', 'Use augments to restore the joint line'], ['Fill a large defect with cement alone', 'Use thick polyethylene to fill a gap', 'Assume the X-ray shows the full loss'])
  ],
  mistakes: [
    ['Planning from the X-ray alone', 'Bone loss is always greater than it shows.', 'Get a CT and grade at surgery (Revision Total Joint Arthroplasty ch. 2).'],
    ['Cement alone in a big defect', 'Thermal necrosis and loosening.', 'Use an augment, cone or sleeve (ch. 2).'],
    ['Thick polyethylene to fill the gap', 'Over 15 mm is linked to joint line elevation and a worse outcome.', 'Thicker femoral augments instead (ch. 2).']
  ],
  from: 'Revision Total Joint Arthroplasty, ch. 2 (Encinas-Ullán et al.) and ch. 5 (Cruz-Pardos et al.).',
  refs: ['rodriguez-merchan-revision'],
  verify: [
    'The knee table is one book’s management table; long-term survival data for cones and sleeves are said by the book to be needed.',
    'Acetabular choices (cup-cage, triflange, augment) are on the severe acetabular bone loss page, which has its own source. This page does not repeat them.',
    'The femur row gives the stem types the book names for each Paprosky type. It does not give outcomes.',
    'The book’s knee figures with sleeves and cones were not used because the printed labels could not be matched to the images with certainty.'
  ],
  parts: [
    { id: 'knee', title: 'Knee: by AORI type', refs: ['rodriguez-merchan-revision'], blocks: [
      quickFig('rev-aori-defects', 'AORI classification of femoral (F1, F2A, F2B, F3) and tibial (T1, T2A, T2B, T3) bone defects.', RMJ('2.7', 'chapter 2', '21')),
      table('Which filler', ['AORI type', 'What it is', 'Management in the book'], [
        ['Type 1 (F1, T1)', 'Intact cortex, minor metaphyseal defect, small cavitary or contained, under 5 mm; does not compromise stability', 'Cement, cement and screws, or morselized allo- or autograft'],
        ['Type 2 (F2, T2)', 'Cortical bone loss with damaged metaphysis that needs filling to restore the joint line; A one condyle or side, B both', 'Modular metal augments (small ≤5 mm to medium ≤10 mm uncontained); sleeves or cones; structural allograft'],
        ['Type 3 (F3, T3)', 'Deficient metaphysis, major part of a condyle or tuberosity, with ligament and stability problems', 'Cones or sleeves; structural allograft; megaprosthesis or custom implant if uncontained extra-articular loss']
      ], 'Courtesy: Revision Total Joint Arthroplasty ch. 2, Table 2.2 and text.'),
      ifthen('Which one, and when', [
        ['Defect under 5 mm', 'Cement alone', 'Debride fibrous tissue, roughen sclerotic bone, make step cuts. Ch. 2.'],
        ['Larger contained defect, AORI 1', 'Cement with titanium screws, no contact between screw head and prosthesis', 'Not for larger defects: thermal necrosis. Ch. 2.'],
        ['Small to medium uncontained defect (AORI 2, 3)', 'Modular metal augments, fixed to the component with screws or cement', 'Quick, modular, minimal resection. Fretting, radiolucent lines, corrosion are risks. Ch. 2.'],
        ['Major metaphyseal damage (AORI 2B and 3)', 'Porous sleeve (press-fit, sequential broaching) or porous tantalum cone, with stem', 'Alternative to megaprosthesis or structural allograft. Longer follow-up needed. Ch. 2.'],
        ['Uncontained extra-articular bone loss', 'Megaprosthesis or custom implant', 'Expensive, not versatile, weeks to make, risk of early mechanical complication and infection. Ch. 2.'],
        ['Structural bone graft', 'An option but', 'Nonunion, delayed union, resorption, infection, disease transmission, graft fracture, size mismatch, extra time. Ch. 2.']
      ]),
      facts(
        ['Cone fixation is independent of component rotation: the component is cemented to the cone and a stem engages intact diaphysis, cemented or not.', 'Ch. 2.'],
        ['Fixation zones: 1 epiphysis (reliable only with cement), 2 metaphysis (sleeves or cones), 3 diaphysis (stem). Fixation is needed in two or more zones. With metaphyseal fixation a long stem is not needed.', 'Ch. 2.'],
        ['Cemented stems for poor diaphyseal bone with a wide canal, or sclerotic metaphysis. Offset stems help alignment, especially in the tibia.', 'Ch. 2.']
      ),
      link('/topic/revision-tkr-guide', 'Revision TKR'),
      link('/topic/adv-hinge-mega-guide', 'Hinge and mega-prosthesis')
    ] },
    { id: 'femur', title: 'Hip: femur by Paprosky type', refs: ['rodriguez-merchan-revision'], blocks: [
      fig('rev-paprosky-femur', 'Paprosky classification of femoral bone defects: types I, II, IIIA, IIIB and IV (the 4 cm mark is the intact diaphysis available).', RMJ('5.4', 'chapter 5', '65')),
      table('Stem choice by defect', ['Type', 'Defect', 'Reconstruction named'], [
        ['I', 'Minimal metaphyseal loss; geometry kept', 'Cylindrical extensively porous stem, or tapered proximally porous stem'],
        ['II', 'Extensive metaphyseal loss, diaphysis intact', 'Stem that engages the diaphysis (ongrowth or porous ingrowth)'],
        ['IIIA', 'Proximal metaphysis unsupportive; over 4 cm intact diaphysis', 'Extensively porous coated stem possible'],
        ['IIIB', 'As IIIA but under 4 cm diaphysis', 'Tapered stem preferred'],
        ['IV', 'Severe metaphyseal and diaphyseal loss, ectasia', 'Proximal femoral replacement, impaction grafting with cemented stem, or allograft prosthetic composite']
      ], 'Courtesy: Revision Total Joint Arthroplasty ch. 5 (Paprosky classification).'),
      p('Modern modular stems give independent diaphyseal and metaphyseal fixation and flexibility for version, length and offset.'),
      link('/topic/revision-thr-guide', 'Revision THR'),
      link('/topic/adv-cup-bone-loss-guide', 'Severe acetabular bone loss'),
      link('/topic/revision-classifications-guide', 'AORI, Paprosky and Vancouver')
    ] },
    { id: 'rules', title: 'Rules that apply to every filler', refs: ['rodriguez-merchan-revision'], blocks: [
      pearl('Reconstruct the joint line first. If the polyethylene must be thicker than 15 mm, move to thicker femoral augments instead.'),
      warn('Where long-term survival data are thin (cones, sleeves) the book says longer studies are needed. Say so in consent.'),
      facts(
        ['Equal and symmetric flexion and extension gaps; release tight structures in the concavity.', 'Revision Total Joint Arthroplasty ch. 2.'],
        ['Patella: severe bone loss has its own options (resurfacing over 10 to 12 mm; patelloplasty; trabecular metal augment under 6 mm; bone graft under 10 mm).', 'Same chapter, Fig. 2.15.']
      )
    ] }
  ]
});
