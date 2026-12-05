import type { Topic } from '../types';
import { DRAFT } from '../review';

export const fractureHealing: Topic = {
  id: 'fracture-healing-stability',
  dept: 'biomechanics',
  title: 'Fracture Healing and Stability',
  summary: 'Primary versus secondary healing, how much motion a fracture tolerates, why fixation choice follows from it, and what delays union.',
  aliases: ['callus', 'primary bone healing', 'secondary bone healing', 'absolute stability', 'relative stability', 'interfragmentary strain', 'delayed union', 'nonunion', 'smoking and fracture healing', 'bone healing', 'AO principles', 'mechanical environment'],
  tags: ['biomechanics', 'healing', 'fixation', 'nonunion'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: ['Standard AO fracture-healing teaching (AO Surgery Reference is the named source) written in our own words; not tied to a specific page. Consultant to confirm and add a textbook reference before sign-off.']
  },
  references: ['aosr'],
  related: ['plate-fixation', 'screw-fixation', 'interlocking-nailing', 'external-fixation', 'open-fractures'],
  sections: [
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Two ways a bone heals',
      quick: [
        { t: 'table', head: ['', 'Primary (direct)', 'Secondary (indirect)'], rows: [
          ['When', 'Absolute stability: anatomical reduction with compression', 'Relative stability: some motion at the fracture'],
          ['Callus', 'None visible', 'Visible callus is the sign of healing'],
          ['Typical fixation', 'Lag screw with a neutralisation or compression plate', 'Cast, brace, nail, bridge plate, external fixator'],
          ['Speed', 'Slower, depends on the quality of the reduction', 'Faster in the shaft, callus gives early strength']
        ] },
        { t: 'pearl', text: 'A fixation choice is a choice of stability. Rigid fixation without callus is right for joints; flexible fixation with callus is right for shafts.' }
      ],
      refs: ['aosr']
    },
    {
      id: 'strain',
      kind: 'concepts',
      title: 'How much motion is too much',
      quick: [
        { t: 'list', items: [
          'Strain is the movement at the fracture divided by the gap width. A tiny gap with tiny movement can still be a high strain.',
          'Too little strain (anatomical, compressed): primary healing. Moderate strain (a few millimetres in a shaft): callus. Too much strain: hypertrophic nonunion with abundant callus but no bridging.',
          'A wide gap, a bridging plate with a long working length or an excessively stiff plate are the common ways surgeons get it wrong.'
        ] },
        { t: 'warning', text: 'A simple fracture fixed with a long bridge plate has too much strain at a tiny gap, and a comminuted fracture fixed with absolute compression has too little. Match the construct to the pattern.' }
      ],
      refs: ['aosr']
    },
    {
      id: 'delay',
      kind: 'concepts',
      title: 'What delays union',
      quick: [
        { t: 'table', head: ['Group', 'Examples'], rows: [
          ['Patient', 'Smoking, diabetes, malnutrition, vitamin D deficiency, NSAIDs, steroids, age'],
          ['Injury', 'Open fracture, bone loss, high-energy soft tissue stripping, infection'],
          ['Treatment', 'Instability, a gap, excessive stripping at surgery, too stiff or too flexible a construct'],
          ['Site', 'Poor blood supply: scaphoid proximal pole, femoral neck, distal third tibia, talus']
        ] },
        { t: 'redflag', title: 'Think nonunion when', items: [
          'Pain and motion at the fracture months later',
          'No progress on serial X-rays and a persisting fracture line',
          'Implant failure: loosening or broken screws and plates',
          'Always exclude infection before planning revision'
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
            q: 'A simple transverse femoral shaft fracture is nailed and shows abundant callus at 6 weeks. How is this healing described?',
            options: ['Primary healing', 'Secondary healing with relative stability', 'Nonunion', 'Malunion'],
            answer: 1,
            explain: 'Callus formation is the sign of secondary healing after flexible fixation such as a nail.'
          },
          {
            q: 'An intra-articular distal femur fracture needs which kind of reduction and stability?',
            options: ['Any reduction and a cast', 'Anatomical reduction with absolute stability', 'Bridge plate only', 'Skin traction only'],
            answer: 1,
            explain: 'Joint surfaces are reduced anatomically and fixed with compression.'
          },
          {
            q: 'A tibial shaft fracture treated with an overly rigid plate shows an unbridged gap and no callus. What is the likely problem?',
            options: ['Too much motion', 'Too little strain', 'Normal healing', 'Infection only'],
            answer: 1,
            explain: 'Excessive rigidity with a gap gives atrophic conditions; add stimulus or revise.'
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
          'Joint surfaces: anatomical reduction, absolute stability, primary healing.',
          'Shafts: relative stability, callus, secondary healing.',
          'No union at 6 months: look for instability, infection and host factors.'
        ] }
      ]
    }
  ]
};
