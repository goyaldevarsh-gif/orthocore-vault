/**
 * Flexion-extension gap grid. Rows: extension gap. Columns: flexion gap.
 * -1 = tight, 0 = good, 1 = loose.
 *
 * `fix` says what each step does to the drawing: tibia (bone removed), distal and posterior femur
 * (bone removed, or built up when negative) and insert (thicker). A test checks that every fix really
 * closes both gaps, so the drawing cannot disagree with the text.
 *
 * Sources: Campbell ch. 7 Techniques 7.2, 7.5, 7.7 to 7.9 (pp. 442 to 449); Insall & Scott 6th ed. ch. 150,
 * Figures 150.58, 150.107, 150.108 and pp. 1717 to 1719; Scott ch. 2.
 */
export type GapState = -1 | 0 | 1;
export type GapWhere = 'tibia' | 'femur' | 'both' | 'done';

export interface GapCell {
  ext: GapState;
  flex: GapState;
  /** Short text inside the cell. */
  act: string;
  where: GapWhere;
  see: string;
  steps: string[];
  trap?: string;
  fix: { tibia: number; distal: number; posterior: number; insert: number };
}

export const GAP_WORD: Record<GapState, string> = { [-1]: 'Tight', 0: 'Good', 1: 'Loose' } as Record<GapState, string>;

export const GAP_GRID: GapCell[] = [
  {
    ext: -1, flex: -1, act: 'Cut more tibia', where: 'tibia',
    see: 'The knee will not straighten fully and will not bend fully. Even the thinnest insert is tight.',
    steps: ['Clear all osteophytes and test again.', 'Remove more tibia. One cut opens both gaps.'],
    trap: 'Measure the tibial piece first. If 7 to 8 mm is already off the normal side, suspect an oversized femur (Insall).',
    fix: { tibia: 1, distal: 0, posterior: 0, insert: 0 }
  },
  {
    ext: -1, flex: 0, act: 'Cut distal femur', where: 'femur',
    see: 'It bends well but will not straighten fully.',
    steps: ['Remove posterior osteophytes and strip the posterior capsule off the femur.', 'Still tight? Remove 2 mm more distal femur and test again. The limit is 4 mm in total.'],
    trap: 'Do not choose a thinner insert. The knee will straighten, but it becomes loose when bent.',
    fix: { tibia: 0, distal: 1, posterior: 0, insert: 0 }
  },
  {
    ext: -1, flex: 1, act: 'Distal femur, then thicker insert', where: 'both',
    see: 'It will not straighten fully, and it is unstable when bent.',
    steps: ['Clear the back of the knee, then remove distal femur until the two gaps match.', 'Now both are loose. Fill them with a thicker insert.', 'Large mismatch: rebuild the back of the femur with a larger component and posterior augments.'],
    trap: 'A thicker insert first makes the tight extension gap worse.',
    fix: { tibia: 0, distal: 2, posterior: 0, insert: 1 }
  },
  {
    ext: 0, flex: -1, act: 'Smaller femur', where: 'femur',
    see: 'It straightens well but is tight when bent. In a PCL-retaining knee the trial insert may lift off at the front.',
    steps: ['PCL kept? Test it and release it step by step.', 'Check that the tibial slope is right for your implant.', 'Still tight? Use a smaller femoral component with anterior referencing. This removes more posterior femur.'],
    trap: 'Do not choose a thinner insert. The knee will bend, but it becomes loose when straight.',
    fix: { tibia: 0, distal: 0, posterior: 1, insert: 0 }
  },
  {
    ext: 0, flex: 0, act: 'Cement', where: 'done',
    see: 'The knee straightens fully, and each side opens by 1 to 2 mm in both positions.',
    steps: ['Check patellar tracking with no thumb on the patella.', 'Then cement.'],
    fix: { tibia: 0, distal: 0, posterior: 0, insert: 0 }
  },
  {
    ext: 0, flex: 1, act: 'Bigger femur', where: 'femur',
    see: 'It is stable when straight and unstable when bent.',
    steps: ['Insall’s first choice: a larger femoral component with posterior augments. It fills the flexion gap only.', 'Second choice: remove more distal femur, then use a thicker insert. This raises the joint line.'],
    trap: 'A thicker insert alone will stop the knee from straightening.',
    fix: { tibia: 0, distal: 0, posterior: -1, insert: 0 }
  },
  {
    ext: 1, flex: -1, act: 'Smaller femur, then thicker insert', where: 'both',
    see: 'It is loose or hyperextends when straight, and is tight when bent.',
    steps: ['Use a smaller femoral component with anterior referencing. This opens the flexion gap.', 'Now both are loose. Fill them with a thicker insert.'],
    trap: 'A thicker insert first makes the tight flexion gap worse.',
    fix: { tibia: 0, distal: 0, posterior: 2, insert: 1 }
  },
  {
    ext: 1, flex: 0, act: 'Build up distal femur', where: 'femur',
    see: 'It is stable when bent, and loose or hyperextending when straight.',
    steps: ['Add distal femoral augments. They usually need a stemmed femoral component (Insall).', 'If you see it coming (recurvatum), take 2 to 3 mm less distal femur at the first cut (Campbell).'],
    trap: 'No further bone cut can fix this. A thicker insert will not go in, because the flexion gap has no room for it.',
    fix: { tibia: 0, distal: -1, posterior: 0, insert: 0 }
  },
  {
    ext: 1, flex: 1, act: 'Thicker insert', where: 'tibia',
    see: 'It is loose when straight and loose when bent, by the same amount.',
    steps: ['Use a thicker insert. It fills both gaps.', 'Test again in both positions.'],
    trap: 'Loose on one side only? That is a ligament problem. Go to the releases.',
    fix: { tibia: 0, distal: 0, posterior: 0, insert: 1 }
  }
];

export const GAP_CREDIT = 'Adapted from Campbell ch. 7, pp. 442 and 447–449, and Insall & Scott 6th ed. ch. 150, pp. 1717–1719. The two-step corners combine Campbell’s single rules.';

/** Extension and flexion mismatch left after a fix. Both must be zero. */
export const gapAfter = (c: GapCell) => ({
  ext: c.ext + c.fix.distal + c.fix.tibia - c.fix.insert,
  flex: c.flex + c.fix.posterior + c.fix.tibia - c.fix.insert
});
