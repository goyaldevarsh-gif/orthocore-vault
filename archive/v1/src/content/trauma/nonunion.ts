import type { Topic } from '../types';
import { DRAFT } from '../review';

export const nonunionMalunion: Topic = {
  id: 'nonunion-malunion',
  dept: 'fracture',
  title: 'Nonunion and Malunion',
  summary: 'When a fracture has not healed or healed in a bad position: how to suspect it, the workup (always exclude infection), and the usual options by type.',
  aliases: ['nonunion', 'delayed union', 'hypertrophic nonunion', 'atrophic nonunion', 'malunion', 'infected nonunion', 'pseudarthrosis', 'bone graft', 'revision fixation', 'Weber-Cech', 'fracture not healing', 'rotational malunion'],
  tags: ['fracture', 'nonunion', 'malunion', 'complications'],
  region: 'General principles',
  order: 60,
  review: {
    ...DRAFT,
    checkpoints: ['Standard teaching (AO Surgery Reference named as the source) in our own words; not tied to a page. Consultant to confirm the workup and timing, and to add a textbook reference.']
  },
  references: ['aosr'],
  related: ['fracture-healing-stability', 'open-fractures', 'tibial-shaft-fracture', 'scaphoid-fracture'],
  sections: [
    {
      id: 'glance',
      kind: 'overview',
      title: 'At a Glance',
      quick: [
        { t: 'pearl', text: 'A fracture that has not healed is unstable, infected, or biologically dead until shown otherwise. Look for all three before choosing a fix.' },
        { t: 'list', items: [
          'Delayed union: slow, but still progressing on serial X-rays.',
          'Nonunion: no progress over serial films and a persisting fracture line; usually pain or motion at the site.',
          'Malunion: healed in a bad position (angulation, rotation, shortening).',
          'The type of nonunion (hypertrophic or atrophic) tells you if the problem is stability or biology.',
          'Exclude infection in every nonunion, especially after open fracture or previous surgery.'
        ] }
      ],
      refs: ['aosr']
    },
    {
      id: 'classify',
      kind: 'classification',
      title: 'Classify: biology tells you the fix',
      quick: [
        { t: 'table', head: ['Type', 'X-ray', 'Cause', 'Usual plan'], rows: [
          ['Hypertrophic', 'Abundant callus, line persists (elephant foot)', 'Too much motion, good biology', 'Make it stable: revise to a stiffer construct'],
          ['Oligotrophic', 'Little callus, ends in contact', 'Poor biology with poor reduction', 'Stability plus stimulation (graft)'],
          ['Atrophic', 'No callus, ends tapered or resorbed', 'Poor blood supply or large gap', 'Debride, graft or bone transport, stable fixation'],
          ['Infected', 'Any of the above with sinus, lysis or sequestrum', 'Infection', 'Staged: eradicate infection first']
        ] }
      ],
      refs: ['aosr']
    },
    {
      id: 'workup',
      kind: 'assessment',
      title: 'Work-up checklist',
      quick: [
        { t: 'checklist', id: 'cl-nonunion', title: 'Before deciding', items: [
          'History: open or closed, previous surgery, smoking, steroids, diabetes, NSAIDs',
          'Examination: pain, motion, deformity, skin, sinus, limb length, rotation',
          'X-rays in two planes and serial films; CT to show bridging and bone loss',
          'Bloods: CRP, ESR, white count; consider vitamin D and endocrine causes',
          'Deep tissue samples at surgery for culture, not a swab from a sinus',
          'Implant check: loosening, breakage, wrong size or length',
          'Plan with the on-call orthopaedic consultant: staged versus single stage'
        ] }
      ],
      refs: ['aosr']
    },
    {
      id: 'malunion',
      kind: 'management',
      title: 'Malunion: what matters',
      quick: [
        { t: 'table', head: ['Problem', 'Why it matters', 'Usual action'], rows: [
          ['Rotation (femur, tibia, forearm)', 'Gait and function, often missed', 'Compare with the other side; corrective osteotomy if symptomatic'],
          ['Angulation near a joint', 'Overload and arthritis', 'Corrective osteotomy'],
          ['Shortening', 'Limb length difference', 'Shoe raise or lengthening'],
          ['Intra-articular step', 'Early arthritis', 'Osteotomy or later fusion or replacement']
        ] }
      ],
      refs: ['aosr']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Six months after nailing a tibial fracture the patient has pain, a persisting line and large callus on both sides. What is the likely type and cause?',
            options: ['Atrophic, no blood supply', 'Hypertrophic, too much motion', 'Infected only', 'Malunion'],
            answer: 1,
            explain: 'Abundant callus with a line suggests good biology but instability; stabilise.'
          },
          {
            q: 'A smoker has a nonunion of a plated forearm fracture with no callus and a draining sinus. What do you do first?',
            options: ['Bone graft immediately', 'Culture deep tissue and treat infection, staged with the consultant', 'Cast only', 'Remove nothing'],
            answer: 1,
            explain: 'Infection must be excluded and treated first; swab from a sinus is unreliable, deep samples are needed.'
          },
          {
            q: 'A patient walks with the foot pointing outward two years after a femoral nail. What do you suspect?',
            options: ['Nonunion', 'Rotational malunion', 'Leg length only', 'Peroneal palsy'],
            answer: 1,
            explain: 'Rotational malunion is a known problem of nailing; compare rotation with the other limb.'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Hypertrophic: stabilise. Atrophic: stabilise and stimulate. Infected: clear infection first.',
          'Always check infection, implant, host factors.',
          'Rotation is the malunion most often missed.'
        ] }
      ]
    }
  ]
};
