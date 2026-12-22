import type { Classification, ClsFigure } from './classifications';

/**
 * Pictures and one-line memory hooks for the classifications. Book figures carry a "Courtesy:" line.
 * Schematics are drawn for this app (no sourced figure was available) and say so.
 */
const HIP = (fig: string, page: string, note = '') => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (Harkess JW, Crockarell JR Jr), Figure ${fig}, p. ${page}.${note ? ` ${note}` : ''}`;
const KNEE = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 7, Arthroplasty of the Knee (Mihalko WM), Figure ${fig}, p. ${page}.`;
const REV = (fig: string, page: string) => `Courtesy: Rodríguez-Merchán EC, ed. Revision Total Joint Arthroplasty (Springer, 2015), Figure ${fig}, p. ${page}.`;
const DRAWN = 'Drawn for OrthoCore Vault as a schematic, not an X-ray. Not to scale.';
const draw = (src: string, caption: string, panels?: number): ClsFigure => ({ src: `figures/${src}.svg`, caption, credit: DRAWN, panels });

type Visual = Pick<Classification, 'hook' | 'figures' | 'panelMap'>;

export const VISUALS: Record<string, Visual> = {
  'kellgren-lawrence': { hook: 'Four signs build up: osteophytes, then narrowing, then sclerosis, then deformed bone ends.', figures: [draw('cls-kellgren-lawrence', 'Grades 0 to 4: the gap closes and the spurs grow.', 5)] },
  ahlback: { hook: 'I narrowed, II gone. After that, count the bone loss: under 5, 5 to 10, over 10 mm.', figures: [draw('cls-ahlback', 'Grades I to V: the gap disappears, then the tibia wears away.', 5)] },
  outerbridge: { hook: 'Soft, cracked, cracked wide (1.5 cm), bare bone.', figures: [draw('cls-outerbridge', 'Grades I to IV: the blue cartilage layer breaks down to bone.', 4)] },
  tonnis: { hook: '0 clean, 1 slight, 2 cysts, 3 big cysts and almost bone on bone.', figures: [draw('cls-tonnis', 'Grades 0 to 3 on an AP hip.', 4)] },
  'arco-2019': { hook: 'Collapse is the line: before it (I, II) think joint saving, after it (III, IV) think replacement.', figures: [draw('cls-arco', 'Orange is the necrotic segment. Red dashes mark the crescent sign.', 4)], panelMap: [0, 1, 2, 2, 3] },
  'ficat-arlet': { hook: 'Same story as ARCO: normal film, sclerosis, crescent and flattening, arthritis.', figures: [draw('cls-arco', 'Ficat–Arlet stages I to IV follow the same picture as ARCO.', 4)], panelMap: [-1, 0, 1, 2, 3] },
  crowe: { hook: 'How much of the head height has slid up: under half, up to three quarters, up to full, over full.', figures: [draw('cls-crowe', 'Crowe I to IV: the head climbs away from the true acetabulum.', 4)] },
  hartofilakidis: { hook: 'A sits in the socket, B in a false socket, C floats high.', figures: [{ src: 'figures/cls-hartofilakidis.webp', caption: 'A, dysplasia. B, low dislocation with a false acetabulum. C, high dislocation.', credit: HIP('3.84', '236') }] },
  dorr: { hook: 'A champagne flute (strong), B wider, C stovepipe (weak): bone quality falls from A to C.', figures: [{ src: 'figures/cls-dorr.webp', caption: 'Dorr type A, B and C proximal femurs.', credit: HIP('3.3', '181', '(From Dorr LD et al., Bone 14:231, 1993.)') }] },
  'paprosky-acetabular': { hook: 'Three questions: is the rim intact, how far has the cup gone up, is Köhler’s line intact. I rim, II distorted but supported, III columns gone.', figures: [{ src: 'figures/cls-paprosky-acetabular.webp', caption: 'A, type I. B, IIA. C, IIB. D, IIC. E, IIIA. F, IIIB.', credit: HIP('3.167', '304', '(Redrawn from Paprosky WG et al., J Arthroplasty 9:33, 1994.)') }] },
  'paprosky-femoral': { hook: 'How much clean diaphysis is left: I and II intact, IIIA over 4 cm, IIIB under 4 cm, IV none.', figures: [{ src: 'figures/cls-paprosky-femoral.webp', caption: 'Paprosky femoral defects, types I to IV.', credit: REV('5.4', '65') }] },
  aori: { hook: 'The number is how bad (1 minor, 2 must be filled, 3 major loss). A is one side, B is both.', figures: [{ src: 'figures/cls-aori.webp', caption: 'AORI femoral (F) and tibial (T) bone defects.', credit: REV('2.7', '21') }] },
  vancouver: { hook: 'Where, then is the stem loose: A trochanter, B around the stem (B1 stable, B2 loose, B3 loose with poor bone), C below the stem.', figures: [{ src: 'figures/cls-vancouver.webp', caption: 'Vancouver types A, B and C with subtypes. The figure shows the version altered to include intra-operative fractures.', credit: HIP('3.118', '265', '(Redrawn from Greidanus NV et al., Instr Course Lect 52:309, 2003.)') }] },
  rorabeck: { hook: 'Is the femoral component stable? Then displaced or not. An unstable component is always type III.', figures: [{ src: 'figures/cls-rorabeck.webp', caption: 'Treatment algorithm for supracondylar periprosthetic fractures. Types I, II and III are marked.', credit: KNEE('7.83', '470') }] },
  felix: { hook: 'Four places (plateau, beside the stem, below the stem, tubercle) and three states (well fixed, loose, found in theatre).', figures: [{ src: 'figures/cls-felix.webp', caption: 'Locations of tibial fractures below a knee replacement: types I to IV.', credit: KNEE('7.84', '470') }] },
  garden: { hook: 'I partial, II complete but in place, III complete with partial shift, IV complete with full shift.', figures: [draw('cls-garden', 'Garden I to IV. Red is the fracture line.', 4)] },
  pauwels: { hook: 'The steeper the fracture line, the more it shears: under 30°, 30° to 50°, over 50°.', figures: [draw('cls-pauwels', 'Pauwels I to III. The dashed line is the horizontal.', 3)] },
  gruen: { hook: 'Seven zones like a clock around the stem: lateral top to bottom (1 to 3), tip (4), medial bottom to top (5 to 7).', figures: [{ src: 'figures/cls-gruen-delee.webp', caption: 'A, the seven Gruen zones around the femoral stem. B, the three DeLee–Charnley zones of the cup.', credit: HIP('3.134', '278', '(Redrawn from Amstutz HC, Smith RK, J Bone Joint Surg 61A:1161, 1979.)') }] },
  'delee-charnley': { hook: 'Three zones across the cup, outside to inside: I, II, III.', figures: [{ src: 'figures/cls-gruen-delee.webp', caption: 'B, the three DeLee–Charnley zones of the cup. A shows the Gruen zones of the stem.', credit: HIP('3.134', '278', '(Redrawn from Amstutz HC, Smith RK, J Bone Joint Surg 61A:1161, 1979.)') }] },
  brooker: { hook: 'Islands, spurs with a gap of 1 cm or more, spurs with a gap under 1 cm, then a bridge.', figures: [draw('cls-brooker', 'Brooker I to IV between the pelvis (top) and the femur (bottom).', 4)] },
  tsukayama: { hook: 'Cultures at surgery (I), early (II), sudden and late (III), slow and late (IV).', figures: [draw('cls-tsukayama', 'The four types on a timeline from surgery.')] },
  'asa-ps': { hook: 'I healthy, II mild disease, III severe but stable, IV threat to life, V dying, VI donor.' }
};
