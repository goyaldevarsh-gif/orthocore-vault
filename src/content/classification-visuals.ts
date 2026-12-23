import type { Classification } from './classifications';

/**
 * Pictures and one-line memory hooks for the classifications. Book figures carry a "Courtesy:" line.
 * A classification with no sourced figure has none: nothing is drawn.
 */
const HIP = (fig: string, page: string, note = '') => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (Harkess JW, Crockarell JR Jr), Figure ${fig}, p. ${page}.${note ? ` ${note}` : ''}`;
const KNEE = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 7, Arthroplasty of the Knee (Mihalko WM), Figure ${fig}, p. ${page}.`;
const REV = (fig: string, page: string) => `Courtesy: Rodríguez-Merchán EC, ed. Revision Total Joint Arthroplasty (Springer, 2015), Figure ${fig}, p. ${page}.`;

type Visual = Pick<Classification, 'hook' | 'figures' | 'panelMap'>;

export const VISUALS: Record<string, Visual> = {
  'kellgren-lawrence': { hook: 'Four signs build up: osteophytes, then narrowing, then sclerosis, then deformed bone ends.', figures: [{ src: 'figures/cls-kellgren-lawrence.webp', caption: 'Real knee radiographs, grades 0 to 4 (AP views, cropped from the figure).', credit: 'Courtesy: Varshney MK, ed. Essential Orthopedics: Principles and Practice (Jaypee Brothers, 2016), chapter 11, Figs 5A to H, p. 376. Cropped to the AP view of each stage.', panels: 5 }] },
  ahlback: { hook: 'I narrowed, II gone. After that, count the bone loss: under 5, 5 to 10, over 10 mm.', figures: [{ src: 'figures/cls-ahlback.webp', caption: 'Real knee radiographs for Ahlbäck grades 2 to 5 (AP views). Grade 1 is not shown in the source.', credit: 'Courtesy: Varshney MK, ed. Essential Orthopedics: Principles and Practice (Jaypee Brothers, 2016), chapter 11, Figs 5A to H, p. 376. Panels E to H, cropped to the AP view of each stage.', panels: 4 }], panelMap: [-1, 0, 1, 2, 3] },
  outerbridge: { hook: 'Soft, cracked, cracked wide (1.5 cm), bare bone.' },
  tonnis: { hook: '0 clean, 1 slight, 2 cysts, 3 big cysts and almost bone on bone.' },
  'arco-2019': { hook: 'Collapse is the line: before it (I, II) think joint saving, after it (III, IV) think replacement.' },
  'ficat-arlet': { hook: 'Same story as ARCO: normal film, sclerosis, crescent and flattening, arthritis.' },
  crowe: { hook: 'How much of the head height has slid up: under half, up to three quarters, up to full, over full.', figures: [{ src: 'figures/cls-crowe.webp', caption: 'The dysplasia spectrum that Crowe measures: A subluxation, B false acetabulum above the true one, C high dislocation.', credit: 'Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (Harkess JW, Crockarell JR Jr), Figure 3.84, p. 236. Campbell draws three stages; the Crowe percentages are in the text above.' }] },
  hartofilakidis: { hook: 'A sits in the socket, B in a false socket, C floats high.', figures: [{ src: 'figures/cls-hartofilakidis.webp', caption: 'A, dysplasia. B, low dislocation with a false acetabulum. C, high dislocation.', credit: HIP('3.84', '236') }] },
  dorr: { hook: 'A champagne flute (strong), B wider, C stovepipe (weak): bone quality falls from A to C.', figures: [{ src: 'figures/cls-dorr.webp', caption: 'Dorr type A, B and C proximal femurs.', credit: HIP('3.3', '181', '(From Dorr LD et al., Bone 14:231, 1993.)') }] },
  'paprosky-acetabular': { hook: 'Three questions: is the rim intact, how far has the cup gone up, is Köhler’s line intact. I rim, II distorted but supported, III columns gone.', figures: [{ src: 'figures/cls-paprosky-acetabular.webp', caption: 'A, type I. B, IIA. C, IIB. D, IIC. E, IIIA. F, IIIB.', credit: HIP('3.167', '304', '(Redrawn from Paprosky WG et al., J Arthroplasty 9:33, 1994.)') }] },
  'paprosky-femoral': { hook: 'How much clean diaphysis is left: I and II intact, IIIA over 4 cm, IIIB under 4 cm, IV none.', figures: [{ src: 'figures/cls-paprosky-femoral.webp', caption: 'Paprosky femoral defects, types I to IV.', credit: REV('5.4', '65') }] },
  aori: { hook: 'The number is how bad (1 minor, 2 must be filled, 3 major loss). A is one side, B is both.', figures: [{ src: 'figures/cls-aori.webp', caption: 'AORI femoral (F) and tibial (T) bone defects.', credit: REV('2.7', '21') }] },
  vancouver: { hook: 'Where, then is the stem loose: A trochanter, B around the stem (B1 stable, B2 loose, B3 loose with poor bone), C below the stem.', figures: [{ src: 'figures/cls-vancouver.webp', caption: 'Vancouver types A, B and C with subtypes. The figure shows the version altered to include intra-operative fractures.', credit: HIP('3.118', '265', '(Redrawn from Greidanus NV et al., Instr Course Lect 52:309, 2003.)') }] },
  rorabeck: { hook: 'Is the femoral component stable? Then displaced or not. An unstable component is always type III.', figures: [{ src: 'figures/cls-rorabeck.webp', caption: 'Treatment algorithm for supracondylar periprosthetic fractures. Types I, II and III are marked.', credit: KNEE('7.83', '470') }] },
  felix: { hook: 'Four places (plateau, beside the stem, below the stem, tubercle) and three states (well fixed, loose, found in theatre).', figures: [{ src: 'figures/cls-felix.webp', caption: 'Locations of tibial fractures below a knee replacement: types I to IV.', credit: KNEE('7.84', '470') }] },
  garden: { hook: 'I partial, II complete but in place, III complete with partial shift, IV complete with full shift.', figures: [{ src: 'figures/cls-garden.webp', caption: 'Normal hip, then Garden 1 to 4: radiograph above, drawing of the trabeculae below.', credit: 'Courtesy: McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter 17, Fig. 17.6, p. 356.', panels: 5 }], panelMap: [1, 2, 3, 4] },
  pauwels: { hook: 'The steeper the fracture line, the more it shears: under 30°, 30° to 50°, over 50°.' },
  gruen: { hook: 'Seven zones like a clock around the stem: lateral top to bottom (1 to 3), tip (4), medial bottom to top (5 to 7).', figures: [{ src: 'figures/cls-gruen-delee.webp', caption: 'A, the seven Gruen zones around the femoral stem. B, the three DeLee–Charnley zones of the cup.', credit: HIP('3.134', '278', '(Redrawn from Amstutz HC, Smith RK, J Bone Joint Surg 61A:1161, 1979.)') }] },
  'delee-charnley': { hook: 'Three zones across the cup, outside to inside: I, II, III.', figures: [{ src: 'figures/cls-gruen-delee.webp', caption: 'B, the three DeLee–Charnley zones of the cup. A shows the Gruen zones of the stem.', credit: HIP('3.134', '278', '(Redrawn from Amstutz HC, Smith RK, J Bone Joint Surg 61A:1161, 1979.)') }] },
  brooker: { hook: 'Islands, spurs with a gap of 1 cm or more, spurs with a gap under 1 cm, then a bridge.', figures: [{ src: 'figures/cls-brooker.webp', caption: 'Brooker classes I to IV: the bone (blue) grows from islands to a bridge between pelvis and femur.', credit: 'Courtesy: Varshney MK, ed. Essential Orthopedics: Principles and Practice (Jaypee Brothers, 2016), chapter 66, Fig. 12, p. 1207.' }] },
  tsukayama: { hook: 'Cultures at surgery (I), early (II), sudden and late (III), slow and late (IV).' },
  'asa-ps': { hook: 'I healthy, II mild disease, III severe but stable, IV threat to life, V dying, VI donor.' },
  'ebjis-levels': { hook: 'Traffic light: quiet, two hints, one proof.' },
  'morgan-jones-zones': { hook: 'Surface, funnel, tube. Two of three must hold.', figures: [{ src: 'figures/rev-2-9.webp', caption: 'A, bone lost in zone 1. B and C, a sleeve holds in zone 2 and a stem in zone 3.', credit: REV('2.9', '23') }] },
  'rand-tibia': { hook: 'Small hole, big hole, rim gone.', figures: [{ src: 'figures/campbell-7-53.webp', caption: 'A, rim intact (types I and II). B, rim lost (type III).', credit: KNEE('7.53', '450') }] },
  'tibial-loss-patterns': { hook: 'Flat, step, slope, cone, tilted cone, hole.', figures: [{ src: 'figures/insall-171-20.webp', caption: 'The six patterns, A to F.', credit: 'Courtesy: Insall & Scott Surgery of the Knee, 6th ed. (Elsevier, 2018), chapter 171, Figure 171.20, p. 1908.' }] },
  'berry-discontinuity': { hook: 'a: some bone. b: little bone. c: burnt bone.', figures: [{ src: 'figures/camp-hip-3-175.webp', caption: 'Discontinuity after radiation (type IVc). A, crack through the posterior column. B, cage and graft.', credit: HIP('3.175', '309') }] },
  'cemented-stem-loosening': { hook: 'Moved is definite. All around is probable. More than half is possible.', figures: [{ src: 'figures/camp-hip-3-137.webp', caption: 'Definite: the stem has moved down.', credit: HIP('3.137', '279') }] },
  'vancouver-intraop': { hook: 'Letter: how far down. Number: hole, crack, shifted.', figures: [{ src: 'figures/cls-vancouver.webp', caption: 'Vancouver types A, B and C, each with subtypes 1 to 3 for fractures during surgery.', credit: HIP('3.118', '265', '(Redrawn from Greidanus NV et al., Instr Course Lect 52:309, 2003.)') }] },
  'wera-instability': { hook: 'Cup, stem, muscle, hit, wear, unknown.', figures: [{ src: 'figures/camp-hip-3-116.webp', caption: 'Type IV: a spur in front (arrow) pushes the head out behind. The cup also faced too little forward (type I).', credit: HIP('3.116', '262') }] },
  'khanuja-stems': { hook: '1 flat, 2 wedge, 3 cone, 4 full coat, 5 parts, 6 curved.', figures: [
    { src: 'figures/camp-hip-3-21-taperloc.webp', caption: 'Type 1, single wedge.', credit: HIP('3.21', '190') },
    { src: 'figures/camp-hip-3-22-synergy.webp', caption: 'Type 2, double wedge.', credit: HIP('3.22', '191') },
    { src: 'figures/camp-hip-3-23-restoration.webp', caption: 'Type 3B, round cone with flutes.', credit: HIP('3.23', '191') },
    { src: 'figures/camp-hip-3-24-alloclassic.webp', caption: 'Type 3C, square.', credit: HIP('3.24', '191') },
    { src: 'figures/camp-hip-3-25-aml.webp', caption: 'Type 4, extensively coated.', credit: HIP('3.25', '191') },
    { src: 'figures/camp-hip-3-26-srom.webp', caption: 'Type 5, modular.', credit: HIP('3.26', '192') },
    { src: 'figures/camp-hip-3-27-anato.webp', caption: 'Type 6, anatomic.', credit: HIP('3.27', '192') }
  ] }
};
