import type { Topic } from '../types';
import { DRAFT } from '../review';

export const acetabulumPatterns: Topic = {
  id: 'acetabulum-patterns',
  dept: 'fracture',
  title: 'Acetabular Fractures: Reading the Pattern',
  summary: 'The six commonly tested Letournel patterns as a line-by-line X-ray table, the Judet views, signs to name (spur, secondary congruence, marginal impaction), approaches and outcome rules.',
  aliases: ['acetabulum', 'Letournel', 'Judet views', 'iliopectineal line', 'ilioischial line', 'posterior wall', 'transverse', 'both column', 'spur sign', 'secondary congruence', 'Kocher-Langenbeck', 'ilioinguinal'],
  tags: ['fracture', 'acetabulum', 'pelvis', 'classification', 'X-ray'],
  order: 5,
  review: {
    ...DRAFT,
    checkpoints: [
      'Built from one source: Osgood G, Trauma High Yield Content Review (Polytrauma, Pelvis, Acetabulum, Compartment Syndrome), AAOS Review 2015, slides 55 to 93. It is an exam-review slide deck, not a textbook; confirm against Letournel and Judet or Rockwood and Green before relying on a single line.',
      'Only the patterns the deck marks as commonly tested are covered (anterior column, posterior column, transverse, posterior wall, transverse plus posterior wall, both column).'
    ]
  },
  references: ['osgood2015'],
  related: ['pelvic-trauma', 'hip-approaches', 'radiograph-measurements'],
  sections: [
    {
      id: 'views',
      kind: 'investigations',
      title: 'Views and What They Show',
      quick: [
        { t: 'table', head: ['View', 'Best for'], rows: [
          ['AP pelvis', 'Six lines: iliopectineal (anterior column), ilioischial (posterior column), teardrop, roof, anterior and posterior wall rims'],
          ['Obturator oblique (Judet)', 'Anterior column and posterior wall'],
          ['Iliac oblique (Judet)', 'Posterior column and anterior wall'],
          ['CT', 'Column fractures run horizontally (left to right) on axial cuts; transverse fractures run front to back. Best for marginal impaction in posterior wall fractures']
        ] },
        { t: 'pearl', text: 'If both the iliopectineal and ilioischial lines are broken, the fracture is one of five: transverse, anterior column plus posterior hemitransverse, transverse plus posterior wall, T-shaped, or both column.' }
      ],
      refs: ['osgood2015']
    },
    {
      id: 'patterns',
      kind: 'classification',
      title: 'Pattern Table',
      quick: [
        { t: 'table', head: ['Pattern', 'AP', 'Obturator oblique', 'Iliac oblique', 'CT axial'], rows: [
          ['Posterior column', 'Ilioischial broken, iliopectineal intact; the column bone sits in the pelvis', 'Anterior column and posterior wall intact; inferior pubic ramus broken', 'Posterior column line broken (large spike at greater notch)', 'Left-to-right (horizontal) line'],
          ['Transverse', 'Both lines broken; head medialised; simple line', 'Anterior column broken; no big wall fragment', 'Posterior column broken', 'Front-to-back line, little comminution'],
          ['Posterior wall', 'Both lines intact; wall fragment lateral to the head', 'Big wall fragment; column line intact', 'Posterior column line intact', 'Fragment displaced backwards; look for marginal impaction'],
          ['Transverse plus posterior wall', 'Both lines broken; head may be medialised', 'Anterior column broken; displaced wall fragment', 'Posterior column broken', 'Front-to-back line; wall fragment easily seen'],
          ['Both column', 'Both lines broken; comminuted; head medialised', 'Spur sign', 'Posterior column broken', 'Significant comminution. No acetabular fragment stays attached to the intact ilium']
        ] }
      ],
      refs: ['osgood2015']
    },
    {
      id: 'signs',
      kind: 'concepts',
      title: 'Signs to Name',
      quick: [
        { t: 'list', items: [
          'Spur sign: on the obturator oblique view, an intact piece of iliac wing without any attached acetabulum. It means a both-column fracture.',
          'Secondary congruence: in a both-column fracture the displaced fragments still surround the femoral head so the head is congruent with them; may be treated non-operatively.',
          'Marginal impaction: posterior wall fractures; CT is the best view; it must be recognised, elevated and supported with bone graft.'
        ] }
      ],
      refs: ['osgood2015']
    },
    {
      id: 'approaches',
      kind: 'surgical',
      title: 'Approaches and Outcome Rules',
      quick: [
        { t: 'list', items: [
          'Kocher-Langenbeck (posterior): to reduce stretch on the sciatic nerve, keep the hip extended and externally rotated with the knee flexed.',
          'Ilioinguinal (anterior): three windows. First medial to the vessels (symphysis); second between the femoral vessels and iliopsoas (joint area); third lateral to the iliopsoas (SI joint).',
          'Outcome follows the accuracy of reduction, and the quality of reduction depends on timing: surgery within about 3 weeks.'
        ] },
        { t: 'quiz', items: [
          { q: 'On the obturator oblique view an intact piece of iliac wing is seen with no acetabulum attached. What is the sign and fracture?', options: ['Spur sign: both-column fracture', 'Gull sign: posterior wall', 'Teardrop sign: transverse', 'Roof arc sign: anterior column'], answer: 0, explain: 'The spur is the unattached iliac wing remnant that defines the both-column pattern.' },
          { q: 'On AP the iliopectineal and ilioischial lines are both intact, but a fragment lies lateral to the head. Pattern?', options: ['Posterior wall', 'Transverse', 'Both column', 'Posterior column'], answer: 0, explain: 'With both lines intact, a posterior wall fracture is likely. Look for marginal impaction on CT.' },
          { q: 'What position of the limb reduces stretch on the sciatic nerve during the Kocher-Langenbeck approach?', options: ['Hip flexion, knee extension', 'Hip extension, external rotation, knee flexion', 'Hip adduction, internal rotation', 'Hip flexion and abduction'], answer: 1, explain: 'Hip extended and externally rotated with the knee flexed slackens the sciatic nerve.' }
        ] }
      ],
      refs: ['osgood2015']
    }
  ]
};
