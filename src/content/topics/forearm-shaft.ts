import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const forearmShaft: Topic = {
  id: 'forearm-shaft-fracture',
  title: 'Forearm Shaft Fractures',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Forearm',
  crumb: 'Trauma / Upper Limb / Forearm',
  summary: 'Both-bone, single-bone, Monteggia and Galeazzi: the forearm is a joint',
  aliases: ['both bone forearm', 'radius ulna fracture', 'Monteggia', 'Galeazzi', 'nightstick fracture', 'DRUJ', 'radial head dislocation', 'greenstick forearm', 'plastic deformation', 'elastic nail forearm'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'All content is from Apley 10e ch. 25 (no NICE or BOAST guideline found for adult forearm shaft fractures).',
    'Children’s acceptable angulation (20°/15°/10° distal/middle/proximal third with 2 or more years of growth, 100% translation with under 1 cm shortening) is Apley’s guide; local paediatric protocols may differ.'
  ],
  updated: '2026-12-10',
  badges: ['Textbook based'],
  keyPoints: [
    'Treat the forearm as a ring joint: one broken bone with displacement means a dislocated radioulnar joint. Always X-ray elbow and wrist (Apley).',
    'Adults: open reduction and compression plating; union in 8–12 weeks.',
    'Children: closed reduction and above-elbow cast; fix if 100% displaced or unstable.',
    'Monteggia: restore ulnar length and plate it; the radial head usually reduces.',
    'Galeazzi: plate the radius, then test the DRUJ.'
  ],
  refs: ['apley10-ch25-forearm'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Twisting fall: spiral fractures at different levels. Angulation: transverse at the same level. Direct blow: usually ulna alone (nightstick).',
          'Rotation deformity from muscle pull: biceps and supinator (upper third), pronator teres (middle), pronator quadratus (lower).',
          'Malalignment limits pronation and supination, especially in adults.'
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Feel the pulse; examine the hand for circulation and nerves.',
          'Repeat examinations for compartment syndrome: pain out of proportion is the cardinal sign. A distal pulse does not exclude it.',
          'Monteggia: lateral elbow pain and tenderness; check the radial nerve.',
          'Galeazzi: prominent, tender distal ulna; piano-key sign; check the ulnar nerve.'
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Include the elbow and wrist on every forearm X-ray.',
          'The radial head should point to the capitellum in every view. If not, think Monteggia.',
          'Children: radial head and capitellum are not fully ossified; compare with the other side if unsure.',
          'Ulnar fractures can be missed: if tender, repeat the X-ray in 1–2 weeks.'
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-25-23-galeazzi.webp', caption: 'Monteggia (a): ulnar fracture with radial head dislocation. Galeazzi (b): lower-third radial fracture with DRUJ dislocation. (c, d) Galeazzi before and after plating.', credit: APLEY('25.23', '795'), always: true },
        { t: 'table', head: ['Injury', 'Bone broken', 'Joint dislocated'], rows: [
          ['Monteggia', 'Ulna (usually upper third, apex anterior)', 'Radial head (radiocapitellar, usually anterior)'],
          ['Galeazzi', 'Radius (lower third)', 'Distal radioulnar joint'],
          ['Both-bone', 'Radius and ulna', '—'],
          ['Nightstick', 'Ulna alone, undisplaced', '—']
        ], credit: 'Apley & Solomon 10e, ch. 25.', always: true },
        { t: 'p', text: 'Galeazzi is much more common than Monteggia (Apley).' }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Patient / injury', 'Plan (Apley)'], rows: [
          ['Child, both-bone', 'Above-elbow cast, elbow 90°; supinated if above pronator teres, neutral if below. X-ray at 1 week; 6–8 weeks'],
          ['Child, 100% displaced or unstable', 'Flexible intramedullary nails (protect physes) or K-wires/plate'],
          ['Adult, both-bone', 'ORIF with compression plates; graft if comminuted'],
          ['Isolated ulna, undisplaced', 'Forearm cast, elbow free, or rigid fixation for earlier activity'],
          ['Isolated radius, adult', 'Compression plate'],
          ['Monteggia, child, incomplete ulnar fracture', 'Closed reduction; cast in flexion and supination for 3 weeks'],
          ['Monteggia, adult or complete fracture', 'Plate ulna to full length; open reduction of radial head if it stays out']
        ], always: true },
        { t: 'pearl', text: 'Children with 2 or more years of growth left: accept up to 20° angulation in the distal third, 15° in the middle and 10° in the proximal third, and 100% translation if shortening is under 1 cm (Apley).' },
        { t: 'table', head: ['DRUJ after plating radius (Galeazzi)', 'Action'], rows: [
          ['Reduced and stable', 'Rest a few days, then active movement; check DRUJ over 6 weeks'],
          ['Reduced but unstable', 'Above-elbow cast in position of stability (usually supination) ± transverse K-wire, 6 weeks; fix large ulnar styloid fragment'],
          ['Irreducible', 'Open reduction, remove interposed tissue, repair TFCC and capsule, immobilise 6 weeks']
        ], credit: 'Apley & Solomon 10e, p. 795.' }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Proximal-third radius: the posterior interosseous nerve is at risk under the supinator. The anterior (Henry) approach is safest.',
          'Leave the deep fascia open; close skin only.',
          'Open fractures: antibiotics and tetanus early, debride, plate if clean; external fixator for major soft-tissue loss; defer bone graft until wounds heal.'
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Elevate until swelling settles; active hand exercises.',
          'Reliable patient, non-comminuted fracture: early range of motion, no lifting or sport.',
          'Comminuted fracture or unreliable patient: plaster is safer.',
          'Monteggia: if elbow fully stable, move early; if in doubt, plaster with elbow flexed for 6 weeks.'
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Adults unite in 8–12 weeks. A single broken bone takes as long as two. Children should avoid contact sport for a few weeks after the cast to prevent refracture.', always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes (Apley)'], rows: [
          ['Compartment syndrome', 'Higher risk and harder to diagnose under plaster'],
          ['Nerve injury', 'Usually from surgery (PIN) or manipulation; usually neurapraxia'],
          ['Delayed or non-union', 'Usually the ulna; graft and fix'],
          ['Malunion, cross-union', 'Restricts rotation; osteotomy if no cross-union'],
          ['Missed radial head dislocation', 'Persisting dislocation limits flexion'],
          ['Plate removal', 'Not trivial: nerve and vessel injury, infection, fracture through a screw hole']
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No NICE or BOAST guideline specific to forearm shaft fractures was found. Content follows Apley 10e.' }
      ],
      refs: ['apley10-ch25-forearm']
    },
    { kind: 'references', quick: [] }
  ]
};
