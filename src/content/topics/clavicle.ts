import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const clavicle: Topic = {
  id: 'clavicle-fracture',
  title: 'Clavicle Fracture',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Shoulder & Arm',
  crumb: 'Trauma / Upper Limb / Shoulder & Arm',
  summary: 'Sling for most; consider fixation for shortening over 2 cm or displaced lateral fractures',
  aliases: ['collar bone', 'collarbone', 'clavicle', 'midshaft clavicle', 'lateral clavicle', 'distal clavicle', 'Neer', 'figure of eight', 'hook plate'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'All content is from Apley 10e ch. 24. NICE NG38 does not cover clavicle fractures and no BOAST standard was found.',
    'The trend to fix displaced midshaft fractures is described in Apley as a trend, not a firm rule; indications vary between surgeons.'
  ],
  updated: '2026-12-10',
  badges: ['Textbook based', 'Neer'],
  keyPoints: [
    'Midshaft 69–82%, lateral 21–28%, medial 2–3% of clavicle fractures (Apley).',
    'X-ray: AP plus 30° cephalic tilt.',
    'Undisplaced midshaft: sling for comfort 1–3 weeks, then move as pain allows. No figure-of-eight bandage.',
    'Shortening over 2 cm, severe displacement or fragmentation: consider fixation.',
    'Displaced lateral fractures (coracoclavicular ligaments torn) are unstable with higher non-union.'
  ],
  refs: ['apley10-ch24-shaft'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Fall on the shoulder or outstretched hand.',
          'Midshaft: arm weight pulls the lateral fragment down; sternomastoid holds the medial fragment up.',
          'Children: unites quickly and almost always without complications. Adults: can be troublesome.',
          'A common site for pathological fracture.'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Arm held to the chest; subcutaneous lump; check the skin over any sharp fragment.',
          'Feel the pulse and gently palpate the root of the neck. Pneumothorax, subclavian vessel and brachial plexus injuries are very rare.',
          'Outer-third fractures can be confused with ACJ injury.'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'figure', src: 'figures/apley-24-1-clavicle.webp', caption: '(a) Displaced middle-third fracture, the commonest type. (b) It usually unites in this position with a small bump.', credit: APLEY('24.1', '755'), always: true },
        { t: 'list', items: [
          'AP plus 30° cephalic tilt view.',
          'Lateral third: extra shoulder views, or displacement is underestimated.',
          'Medial third: X-ray the sternoclavicular joint. CT for shortening, SC fracture-dislocation or union.',
          'Clinical union comes several weeks before radiological union.'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Group', 'Site'], rows: [
          ['I', 'Middle third'],
          ['II', 'Lateral third'],
          ['III', 'Medial third']
        ], credit: 'Apley & Solomon 10e, p. 755.', always: true },
        { t: 'table', head: ['Neer (lateral third)', 'Description'], rows: [
          ['Type I', 'Coracoclavicular ligaments intact'],
          ['Type II', 'CC ligaments torn from the medial fragment; trapezoid still attached to the distal fragment'],
          ['Type III', 'Intra-articular']
        ], credit: 'Apley & Solomon 10e, p. 755.', always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Fracture', 'Plan (Apley)'], rows: [
          ['Midshaft, undisplaced', 'Sling 1–3 weeks, then mobilise; non-union under 5%'],
          ['Midshaft, shortened over 2 cm, severely displaced or fragmented', 'Consider plate or intramedullary fixation'],
          ['Lateral, minimally displaced (CC intact)', 'Sling 2–3 weeks, then mobilise'],
          ['Lateral, displaced (CC torn)', 'Fixation often advised; or treat only symptomatic non-union'],
          ['Medial', 'Non-operative unless displacement threatens mediastinal structures']
        ], always: true },
        { t: 'warn', text: 'Do not use a figure-of-eight bandage: no benefit, and it can cause pressure sores, nerve harm and possibly non-union (Apley).', always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Midshaft: contoured locking plates or intramedullary fixation.',
          'Lateral: coracoclavicular screw, hook plate, suture or graft sling, lateral locking plate. No method is proven best; complication rates are higher.',
          'Medial: avoid K-wires (migration into the mediastinum).'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'Sling for comfort, then movement as pain allows.', always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Shoulder stiffness is common but usually temporary. Encourage early movement within the limits of pain (Apley).', always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes (Apley)'], rows: [
          ['Non-union, midshaft', '1–15% of displaced fractures; risk with age, displacement, comminution, female sex. Plate ± graft'],
          ['Non-union, lateral', '11.5–40%; excise small fragment or fix and graft'],
          ['Malunion', 'Usually silent; periscapular pain more likely with shortening over 1.5 cm'],
          ['Shoulder stiffness', 'Common, usually temporary']
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'NICE NG38 does not cover clavicle fractures and no BOAST standard was found. Content follows Apley 10e.' }
      ],
      refs: ['apley10-ch24-shaft']
    },
    { kind: 'references', quick: [] }
  ]
};
