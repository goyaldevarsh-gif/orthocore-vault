import type { Topic } from '../types';

export const openFractures: Topic = {
  id: 'open-fracture-management',
  title: 'Open Fracture Management',
  area: 'trauma',
  category: 'open-fractures',
  region: 'Open fractures',
  crumb: 'Trauma / Open Fractures',
  summary: 'Antibiotics, wound care, debridement timing, stabilisation and cover',
  aliases: ['compound fracture', 'open fracture', 'Gustilo', 'Gustilo-Anderson', 'debridement', 'orthoplastic', 'wound cover', 'flap', 'antibiotics open fracture', 'BOAST 4'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The AAOS 2022 table (prevention of surgical site infection after major extremity trauma) was read through a web summary tool. AAOS says debridement ideally within 24 hours, while BOAST 2017 says within 12 hours for high-energy solitary injuries and immediately for gross contamination. The app keeps the BOAST timings for action and shows AAOS beside them. The AAOS 2019 limb salvage and early amputation guideline was not opened.',
    'Antibiotic table is the 2009 BOA/BAPRAS regimen quoted in Apley; BOAST 2017 asks each network to publish its own. No doses given.',
    'Pearl that any segmental, farmyard or high-energy injury is type III regardless of wound size: standard teaching.',
    'Tetanus advice is from Apley; align with the local immunisation schedule.'
  ],
  updated: '2026-12-10',
  badges: ['BOAST 2017', 'AAOS 2022'],
  quickCard: {
    basis: "BOAST Open Fractures standard (2017) · AAOS prevention of SSI after major extremity trauma (2022)",
    act: [
      { text: "IV antibiotics as soon as possible, ideally within 1 hour of injury.", ev: "BOAST 2017" },
      { text: "Remove gross contamination only, photograph the wound once, saline gauze under occlusive film, realign and splint. Tetanus cover.", ev: "BOAST 2017" },
      { text: "Debride at once if heavily contaminated or devascularised; within 12 h for other high-energy; within 24 h for low-energy.", ev: "BOAST 2017 (AAOS: within 24 h)" },
      { text: "Long bone, hindfoot or midfoot: combined orthopaedic and plastic surgery centre.", ev: "BOAST 2017" },
      { text: "Definitive cover within 72 h. Internal fixation only if cover can follow at once.", ev: "BOAST 2017" }
    ],
    flags: [
      "Grade after debridement. High-energy, segmental, farmyard or gunshot injuries are type III whatever the wound size.",
      "Cold limb or unequal pulses: manage arterial injury to its own BOAST standard. If delayed primary amputation is needed, do it within 72 h."
    ],
    numbers: [
      "Gustilo I under 1 cm; II over 1 cm; IIIA coverable; IIIB needs a flap; IIIC arterial repair.",
      "Infection under 2% in type I, over 20% in type III. Antibiotic duration: follow your network guideline."
    ],
    look: [
      "ATLS first. Record pulses, capillary refill, motor and sensory function; repeat after every reduction or splint. Watch for compartment syndrome.",
      "X-ray the bone with the joint above and below. Angiography if the limb is ischaemic or pulses differ after realignment."
    ]
  },
  keyPoints: [
    'IV antibiotics as soon as possible, ideally within 1 hour of injury.',
    'In the emergency department: remove gross contamination, photograph, cover with saline gauze and a film. No mini-washouts.',
    'Debride at once if heavily contaminated (farm, water, sewage) or ischaemic; within 12 h if high energy; within 24 h if low energy.',
    'Definitive soft tissue cover within 72 hours. Internal fixation only if cover follows at once.',
    'Gustilo grade is finalised in theatre, after debridement.'
  ],
  refs: ['boast-open-2017', 'aaos-ssi-trauma-2022', 'apley10-ch23-open', 'gustilo-1976', 'gustilo-1984'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'Every open fracture is contaminated. The aim is to stop contamination becoming infection, and that depends on four things: early antibiotics, early thorough debridement, early soft tissue cover and a stable fracture.', always: true },
        { t: 'list', items: [
          'Antibiotic prophylaxis',
          'Urgent wound and fracture debridement',
          'Early definitive wound cover',
          'Stabilisation of the fracture'
        ], ordered: true, always: true }
      ],
      detailed: [
        { t: 'p', text: 'Infection rises with soft tissue damage: under 2% in type I and over 20% in type III. Most late infections are caused by hospital-acquired organisms rather than those introduced at injury, which is why delays to cover matter.' }
      ],
      refs: ['apley10-ch23-open']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'ATLS first: the open fracture can distract from life-threatening injuries.',
          'Record pulses, capillary refill, motor and sensory function. Repeat after every reduction or splint.',
          'Watch for compartment syndrome: an open wound does not decompress the compartments.',
          'Tetanus: toxoid if previously immunised, human immunoglobulin if not.'
        ], always: true },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Give IV antibiotics as soon as possible, ideally within 1 hour of injury, following the published network guideline.', ref: 'boast-open-2017', always: true },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Before formal debridement, only remove gross contamination and photograph the wound. Dress with saline-soaked gauze under an occlusive film. Do not do mini-washouts outside theatre.', ref: 'boast-open-2017', always: true },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Realign and splint the limb. Manage arterial injury and compartment syndrome per their own BOAST standards.', ref: 'boast-open-2017' }
      ],
      refs: ['boast-open-2017', 'apley10-ch23-open']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Plain films of the injured bone including the joint above and below.',
          'In major trauma, CT with a head-to-toe scanogram guides which limbs need dedicated imaging (BOAST).',
          'Angiography if the limb is ischaemic or pulses are asymmetric after realignment; local policy decides whether CT angiography is part of the trauma CT.'
        ] },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Photograph the wound when it is first exposed, before debridement and at key stages, and keep the images in the patient record.', ref: 'boast-open-2017', always: true }
      ],
      refs: ['boast-open-2017']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Gustilo', 'Wound', 'Soft tissue and bone'], rows: [
          ['I', 'Under 1 cm, clean', 'Minimal soft tissue damage, simple fracture (low energy)'],
          ['II', 'Over 1 cm, no flap', 'Moderate damage; no more than moderate crushing or comminution'],
          ['IIIA', 'Usually large', 'High energy, but bone can still be covered by local soft tissue'],
          ['IIIB', 'Large', 'Periosteal stripping; cover needs a local or free flap'],
          ['IIIC', 'Any', 'Arterial injury that needs repair']
        ], credit: 'Gustilo & Anderson 1976; Gustilo, Mendoza & Williams 1984.', always: true },
        { t: 'pearl', text: 'Grade after debridement, not in the emergency department. Any high-energy injury, segmental fracture, farmyard or gunshot wound counts as type III regardless of wound size. Use the Gustilo calculator in Clinical Tools.', always: true }
      ],
      refs: ['gustilo-1976', 'gustilo-1984', 'apley10-ch23-open']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['AAOS 2022 (open fractures)', 'Evidence / strength'], rows: [
          ['Give antibiotics early to lower deep infection risk', 'Moderate / Moderate'],
          ['Debridement and irrigation as soon as reasonable, ideally within 24 hours', 'Moderate / Moderate'],
          ['Cefazolin or clindamycin; add Gram-negative cover for type III (and possibly type II)', 'High / Strong'],
          ['Saline irrigation without additives', 'High / Strong'],
          ['Local antibiotics (vancomycin powder, tobramycin beads, gentamicin-coated nails) may help', 'Moderate / Moderate'],
          ['Definitive fixation and primary closure may be considered in selected patients; temporary external fixation remains valid', 'High / Moderate (downgraded)'],
          ['Soft-tissue cover within 7 days is suggested', 'Moderate / Moderate'],
          ['Close the wound when feasible without gross contamination', 'High / Strong'],
          ['Orthoplastic team may reduce stay, deep infection and further bone operations', 'Low / Limited'],
          ['Hyperbaric oxygen may not help', 'Low / Limited']
        ], credit: 'AAOS. Prevention of Surgical Site Infection After Major Extremity Trauma: Clinical Practice Guideline (2022). Selected statements, summarised. Where AAOS differs from BOAST below (for example the 12-hour debridement rule), both are shown.', always: true },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Open fractures of long bones, hindfoot or midfoot go directly, or are transferred, to a centre with combined orthopaedic and plastic surgery care. Hand, wrist, forefoot and digit injuries may be managed locally on the same principles.', ref: 'boast-open-2017', always: true },
        { t: 'table', head: ['Situation', 'Debridement'], rows: [
          ['Heavy contamination (agricultural, aquatic, sewage) or a devascularised limb', 'Immediately'],
          ['Other high-energy open fractures (solitary)', 'Within 12 hours of injury'],
          ['Other low-energy open fractures', 'Within 24 hours of injury']
        ], credit: 'BOAST Open Fractures, 2017.', always: true },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Orthopaedic and plastic surgery consultants plan debridement, fixation and cover together.', ref: 'boast-open-2017' },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Decide salvage or amputation with orthopaedic and plastic surgeons, a rehabilitation specialist, the patient and family. If delayed primary amputation is needed, do it within 72 hours of injury.', ref: 'boast-open-2017' },
        { t: 'pearl', text: 'Mangled limb? The MESS calculator in Clinical Tools helps the discussion but does not decide it alone.' }
      ],
      refs: ['boast-open-2017']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Prepare', text: 'Remove the dressing, clean the surrounding skin. Apply a tourniquet but avoid inflating it unless needed: ischaemia hides devitalised tissue.' },
          { title: 'Extend the wound', text: 'Along fasciotomy lines, to protect perforators needed for later flaps.' },
          { title: 'Deliver the bone ends', text: 'Reproduce the deformity of injury gently; no large levers.' },
          { title: 'Excise dead tissue', text: 'Skin edges back to healthy margins. Muscle that is dusky, mushy, does not contract or bleed goes. Remove loose avascular bone; curette ends until they bleed.' },
          { title: 'Irrigate', text: 'Copious saline at low pressure; up to 12 L for a long bone. Additives give no benefit. Do not squirt through a small hole with a syringe.' },
          { title: 'Change to clean', text: 'Further procedures at the same sitting are clean surgery: fresh instruments, re-prep and re-drape (BOAST).' },
          { title: 'Stabilise and cover', text: 'If cover can be done now: fix as for a closed fracture and close or flap. If not: spanning external fixator with pins away from flap territory, and a sealed dressing (negative pressure or antibiotic beads).' }
        ], always: true },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Achieve definitive soft tissue closure or cover within 72 hours of injury if not done at the first debridement. Use definitive internal fixation only when cover can follow immediately.', ref: 'boast-open-2017', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Converting a temporary external fixator to internal fixation at the time of cover is reasonable if cover is within 7 days, there is no visible contamination, and the internal fixation controls the fracture as well as the frame.' },
        { t: 'p', text: 'Cut nerves and tendons are usually tagged and left unless the wound is clean and the expertise is available.' }
      ],
      refs: ['boast-open-2017', 'apley10-ch23-open']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'table', head: ['When', 'Antibiotic (BOA/BAPRAS 2009, as in Apley)'], rows: [
          ['On arrival', 'Co-amoxiclav or cefuroxime (clindamycin if penicillin allergic), continued until debridement'],
          ['At debridement', 'Add gentamicin to the above'],
          ['At delayed definitive cover', 'Gentamicin and vancomycin (or teicoplanin)'],
          ['Stop', 'Type I: by 24 hours. Type II–III: 72 hours or definitive closure, whichever comes first']
        ], credit: 'Apley & Solomon 10e, Table 23.1, after BOA/BAPRAS Standards for the Management of Open Fractures of the Lower Limb, 2009.', always: true },
        { t: 'warn', text: 'The current BOAST asks each network to publish its own antibiotic guideline. Follow your hospital’s regimen and doses where it differs.', always: true },
        { t: 'list', items: [
          'Second look, if planned, within 48–72 hours and with definitive fixation and cover as the aim.',
          'Neurovascular and compartment checks continue after surgery.'
        ] }
      ],
      refs: ['apley10-ch23-open', 'boast-open-2017']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Weight bearing depends on the fixation and the flap; agree it with the plastic surgeons.',
          'Flap care: limb elevation, monitoring and a dangling protocol per the plastic surgery team.',
          'Early joint movement where fixation and soft tissues allow.'
        ] },
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Tell patients what recovery to expect, including rehabilitation and returning to work and driving.', ref: 'boast-open-2017', always: true }
      ],
      refs: ['boast-open-2017']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Deep infection, osteomyelitis', 'Under 2% in type I to over 20% in type III; delay to cover raises it'],
          ['Compartment syndrome', 'Still occurs in open fractures'],
          ['Non-union, delayed union', 'Bone loss, stripping and infection'],
          ['Flap failure', 'Plan pin sites and incisions with the plastic surgeon'],
          ['Tetanus, gas gangrene', 'Prevented by immunisation and thorough debridement']
        ], credit: 'Apley & Solomon 10e, ch. 23.', always: true }
      ],
      refs: ['apley10-ch23-open']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'BOAST: Open Fractures (BOA and BAPRAS, December 2017).',
          'Gustilo & Anderson (JBJS 1976) and Gustilo, Mendoza & Williams (J Trauma 1984): classification.'
        ] }
      ],
      refs: ['boast-open-2017', 'gustilo-1976', 'gustilo-1984']
    },
    { kind: 'references', quick: [] }
  ]
};
