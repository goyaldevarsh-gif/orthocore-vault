import type { Topic } from '../types';
import { DRAFT } from '../review';

export const openFractures: Topic = {
  id: 'open-fractures',
  dept: 'casualty',
  title: 'Open Fractures — Emergency Management',
  summary: 'Antibiotics within the hour, photograph, cover, realign and splint, neurovascular check, plan debridement and soft-tissue cover.',
  aliases: ['compound fracture', 'Gustilo', 'Gustilo-Anderson', 'open tibia', 'open tibial fracture', 'BOAST 4', 'orthoplastic'],
  tags: ['trauma', 'infection', 'antibiotics', 'debridement', 'soft tissue', 'tibia'],
  order: 5,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: [
      'Insert the local/network open-fracture antibiotic guideline (agent, dose, duration, allergy alternative).',
      'Confirm tetanus guidance against the current national immunisation guidance used locally.',
      'Confirm referral pathway to the orthoplastic centre.'
    ]
  },
  references: ['boast-open', 'nice-ng37', 'gustilo1976', 'gustilo1984', 'brumback1994', 'rockwood10', 'aaos-qr2015'],
  related: ['primary-survey', 'neurovascular-assessment', 'compartment-syndrome', 'emergency-immobilisation', 'referral-escalation', 'closed-fracture-assessment'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Antibiotic agent and dose must come from your hospital or trauma network guideline. This app deliberately does not list a regimen.' }
      ],
      quick: [
        { t: 'p', text: 'An open fracture is a fracture that communicates with the outside through a break in the skin or mucosa. Any wound near a fracture is treated as open until proven otherwise.' },
        { t: 'list', items: [
          'IV antibiotics as soon as possible, ideally within 1 hour of injury (BOAST 2017).',
          'Check and record neurovascular status before and after any manipulation.',
          'Photograph the wound, remove only gross contamination, cover with saline-soaked gauze and an occlusive film.',
          'Realign and splint the limb.',
          'Tetanus status checked and prophylaxis given per national guidance.',
          'No "mini-washouts" in the emergency department.',
          'Plan: combined orthopaedic–plastic surgery decision; debridement timing by contamination and energy.'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'The two problems in an open fracture are contamination and soft-tissue damage. Bacteria reach the fracture haematoma and devitalised tissue, where antibiotics and immune cells cannot reach dead tissue. The goals are: prevent infection, achieve bone union, restore soft-tissue cover and preserve function.' },
        { t: 'p', text: 'BOAST (2017) recommends that open fractures of long bones, the hindfoot or the midfoot go directly to, or are transferred to, a centre that provides combined orthoplastic care. Hand, wrist, forefoot and digit injuries may be managed locally under the same principles.' }
      ],
      refs: ['boast-open']
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Infection risk in open fractures depends far more on the soft-tissue injury and contamination than on the size of the skin wound.',
          why: 'A 1 cm wound from a high-energy crush can hide extensive muscle death and periosteal stripping. Classifying by wound size alone in the ED underestimates severity.',
          principles: [
            'Time to antibiotics matters: bacteria multiply in the fracture haematoma from the moment of injury.',
            'Dead tissue is a culture medium. Debridement — excision of all non-viable tissue — is the key surgical step; irrigation alone does not remove dead tissue.',
            'Bone needs a blood supply and soft-tissue cover to heal; definitive fixation should not go ahead unless definitive cover can follow.',
            'Stability of the fracture protects the soft tissues and reduces pain and bleeding.'
          ],
          application: 'In the ED your job is: antibiotics early, protect the wound from further contamination, splint, check neurovascular status, document with photographs so the wound does not need repeated exposure, and get the right teams involved.',
          correlation: 'This is why Gustilo-Anderson grading is finalised after debridement in theatre, not in the ED.'
        } }
      ]
    },
    {
      id: 'pathway',
      kind: 'pathway',
      title: 'Decision Pathway',
      quick: [
        { t: 'flow', flow: {
          id: 'flow-open',
          title: 'Open fracture: ED to theatre',
          start: 's',
          refs: ['boast-open'],
          nodes: [
            { id: 's', kind: 'start', text: 'Wound near a fracture → treat as open.', next: 'atls' },
            { id: 'atls', kind: 'decision', text: 'Other life-threatening injuries / haemodynamic instability?', yes: 'atls1', no: 'abx' },
            { id: 'atls1', kind: 'action', warn: true, text: 'Primary survey first. Control haemorrhage. Limb care continues in parallel.', next: 'abx' },
            { id: 'abx', kind: 'action', warn: true, text: 'IV antibiotics now (ideally within 1 h of injury) per network guideline. Tetanus per national guidance.', next: 'nv' },
            { id: 'nv', kind: 'decision', text: 'Distal pulses absent / signs of vascular injury?', yes: 'vasc', no: 'photo' },
            { id: 'vasc', kind: 'action', warn: true, text: 'Realign the limb and recheck. If still abnormal: urgent vascular surgery involvement (BOAST arterial injuries). Time-critical.', next: 'photo' },
            { id: 'photo', kind: 'action', text: 'Photograph wound. Remove gross contamination only. Saline-soaked gauze + occlusive film. No ED washout.', next: 'splint' },
            { id: 'splint', kind: 'action', text: 'Realign and splint. Recheck and document neurovascular status.', next: 'cs' },
            { id: 'cs', kind: 'decision', text: 'Signs of compartment syndrome?', yes: 'cs1', no: 'contam' },
            { id: 'cs1', kind: 'action', warn: true, text: 'Follow compartment syndrome pathway — emergency decompression.', next: 'contam' },
            { id: 'contam', kind: 'decision', text: 'Highly contaminated (agricultural, aquatic, sewage)?', yes: 'imm', no: 'energy' },
            { id: 'imm', kind: 'end', warn: true, text: 'Debride immediately (BOAST).' },
            { id: 'energy', kind: 'decision', text: 'Solitary high-energy open fracture?', yes: 'h12', no: 'h24' },
            { id: 'h12', kind: 'end', text: 'Debride within 12 hours of injury. Joint ortho-plastic plan; cover within 72 hours.' },
            { id: 'h24', kind: 'end', text: 'Low-energy: debride within 24 hours of injury. Cover within 72 hours.' }
          ]
        } }
      ]
    },
    {
      id: 'classification',
      kind: 'classification',
      title: 'Classification — Gustilo-Anderson',
      safety: [
        { t: 'warning', text: 'Finalise the grade at debridement, not in the ED. Interobserver agreement is only moderate (Brumback & Jones, 1994).' }
      ],
      quick: [
        { t: 'table', head: ['Type', 'Description'], rows: [
          ['I', 'Wound under 1 cm, clean, minimal soft-tissue damage, simple fracture pattern'],
          ['II', 'Wound 1–10 cm without extensive soft-tissue damage, flaps or avulsion'],
          ['IIIA', 'Extensive soft-tissue injury or high-energy mechanism, but adequate soft-tissue cover of bone remains'],
          ['IIIB', 'Extensive soft-tissue loss with periosteal stripping and bone exposure; usually needs flap cover'],
          ['IIIC', 'Arterial injury that requires repair, regardless of soft-tissue status']
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Gustilo and Anderson described types I–III in 1976 in a series of 1,025 open long-bone fractures. In 1984 Gustilo, Mendoza and Williams subdivided type III into A, B and C because type III injuries had very different infection and amputation rates.' },
        { t: 'p', text: 'High-energy features place an injury in type III regardless of wound size in many descriptions — for example segmental fractures, farmyard contamination, gunshot or crush injuries. Check how your unit applies this.' },
        { t: 'evidence', text: 'Brumback and Jones (1994) surveyed 245 orthopaedic surgeons and found an average agreement of about 60% for tibial open fracture grading. Use the grade as a communication tool and decide management on the actual tissue findings.' }
      ],
      refs: ['gustilo1976', 'gustilo1984', 'brumback1994']
    },
    {
      id: 'management',
      kind: 'management',
      title: 'Emergency Management',
      quick: [
        { t: 'steps', items: [
          { title: 'ATLS first', text: 'Primary survey; open fracture care runs in parallel.' },
          { title: 'Antibiotics', text: 'IV, as soon as possible, ideally within 1 hour. Agent per network guideline.' },
          { title: 'Tetanus', text: 'Check immunisation status; vaccine ± immunoglobulin per national guidance.' },
          { title: 'Neurovascular status', text: 'Document before and after reduction/splinting; repeat systematically.' },
          { title: 'Wound', text: 'Photograph at first exposure. Remove gross contamination only. Saline-soaked gauze and occlusive film. Leave it covered.' },
          { title: 'Realign and splint', text: 'Gentle traction to restore length and alignment; above-and-below-joint splint.' },
          { title: 'Imaging', text: 'X-rays of the whole bone with joints above and below; trauma CT per protocol.' },
          { title: 'Plan and refer', text: 'Consultant orthopaedic and plastic surgeons agree a joint plan. Transfer to an orthoplastic centre where required.' }
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Why photograph? Every time a dressing is taken down in the ED, the wound is exposed to hospital bacteria. A photograph in the record lets each new team member see the wound without uncovering it. BOAST asks units to have information-governance arrangements for this.' },
        { t: 'p', text: 'Why no ED washout? Irrigating a wound in the ED does not debride dead tissue and can push contaminants deeper. Definitive cleaning is a theatre procedure.' },
        { t: 'p', text: 'Theatre principles (BOAST 2017): debridement timing depends on contamination and energy; fasciotomy incisions are used for wound extension where possible; procedures after debridement are clean surgery with fresh instruments and re-prep; definitive soft-tissue closure or cover within 72 hours if not done at debridement; definitive internal fixation only if definitive soft-tissue cover can follow immediately.' },
        { t: 'p', text: 'Limb salvage versus amputation is a shared decision involving orthopaedic and plastic surgeons, a rehabilitation specialist, and the patient and family. If delayed primary amputation is indicated, BOAST recommends it within 72 hours of injury.' }
      ],
      refs: ['boast-open', 'nice-ng37']
    },
    {
      id: 'checklist',
      kind: 'checklist',
      title: 'ED Checklist',
      quick: [
        { t: 'checklist', id: 'cl-open', title: 'Open fracture — ED actions', items: [
          'Time of injury recorded',
          'IV antibiotics given — time recorded',
          'Tetanus status checked and acted on',
          'Neurovascular status documented (pre-splint)',
          'Wound photographed before dressing',
          'Gross contamination removed; saline gauze + occlusive dressing',
          'Limb realigned and splinted',
          'Neurovascular status documented (post-splint)',
          'Compartment syndrome assessed',
          'X-rays include joint above and below',
          'Orthopaedic and plastic surgery consultants informed; plan documented',
          'Patient kept nil by mouth if theatre is planned'
        ] }
      ]
    },
    {
      id: 'debridement-principles',
      kind: 'surgical',
      title: 'Surgical Debridement: Principles and Staging',
      quick: [
        { t: 'p', text: 'Source: AAOS QuickRef Orthopaedic Procedures Atlas, Ch. 57 (pp. 427 to 428). Debridement removes contaminated and dead tissue so that healing can happen without infection. It often means extending the wound beyond the original injury to see and clear the nonviable tissue.' },
        { t: 'steps', title: 'Sequence in the book', items: [
          { title: 'Remove', text: 'Sharp debridement of gross contamination and devitalised tissue.' },
          { title: 'Wash', text: 'Lavage; the book says recent studies favour low-pressure pulsatile lavage because it works well with less tissue damage.' },
          { title: 'Dress', text: 'A negative-pressure dressing at minus 75 mmHg can collect oedema, protect the soft tissues and keep the wound covered.' },
          { title: 'Second look', text: 'Return to theatre at 48 to 72 hours to remove tissue that has since declared itself dead. Change the negative-pressure dressing about every 48 hours until closure.' },
          { title: 'Cover', text: 'Split-thickness skin graft, local muscle flap, or a dermal substitute followed by a graft at about day 5. Bolster the graft with negative pressure; it should take over about 7 days.' }
        ] },
        { t: 'pearl', text: 'A second look is especially needed for highly contaminated wounds, tissue that dries out, and high-energy injuries (Ch. 57, p. 428). Plan cover early and restart movement as soon as possible.' }
      ],
      refs: ['aaos-qr2015']
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Waiting for theatre or X-rays before giving antibiotics.',
          'Repeatedly undressing the wound for each new doctor instead of using photographs.',
          'Grading as "Type I" in the ED because the skin wound is small.',
          'Forgetting tetanus.',
          'Not rechecking pulses after splinting.',
          'Missing a small puncture wound over a "closed" fracture — always look all round the limb.'
        ] }
      ]
    },
    {
      id: 'quiz',
      kind: 'detail',
      title: 'Test Your Understanding',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A Gustilo type IIIA open tibia arrives at 02:00. What is the single most time-critical thing to do first in the first hour?', options: ['Wait for the consultant to review before anything', 'Give IV antibiotics as soon as the open fracture is recognised, then ATLS priorities, photo, cover and splint', 'Irrigate with antiseptic in casualty', 'Order a CT'], answer: 1, explain: 'Infection risk depends on how early the first antibiotic dose is given. Type I and II: first-generation cephalosporin. Type III: add gentamicin. Farm, faecal or soil contamination: add penicillin. Source: AAOS 2015 review; see the antibiotic section here for your unit protocol.' },
          { q: 'Which open fracture is IIIC?', options: ['Wound over 10 cm', 'Any open fracture needing a flap', 'An open fracture with a vascular injury that needs repair', 'Contaminated farm wound'], answer: 2, explain: 'IIIA: extensive soft-tissue damage but the bone can still be covered without a free flap. IIIB: needs soft-tissue transfer. IIIC: arterial injury needing repair, whatever the wound size.' },
          { q: 'A patient with an open fracture has completed tetanus vaccination 4 years ago. What tetanus prophylaxis is needed according to the review?', options: ['Toxoid and immunoglobulin', 'Toxoid only', 'Immunoglobulin only', 'Neither'], answer: 3, explain: 'Complete immunisation within 10 years needs neither. Complete but older than 10 years: toxoid only. Incomplete: toxoid only. Not known: toxoid plus immunoglobulin. Follow your hospital protocol.' },
          { q: 'After a high-velocity gunshot fracture, which combination is correct?', options: ['Primary closure and no debridement', 'Antibiotics, extensive debridement, fracture stabilisation and delayed wound closure', 'Cast only', 'Immediate flap cover'], answer: 1, explain: 'High-velocity wounds have a large zone of injury, so the debridement is extensive and closure is delayed. Source: AAOS 2015 review.' },
          {
            q: 'A tibial shaft fracture has a 1 cm wound after a farm machinery injury with soil in the wound. Which statement is correct?',
            options: ['It is Gustilo type I because the wound is under 1 cm', 'It should be debrided immediately because it is highly (agricultural) contaminated', 'A bedside washout in ED is the priority', 'Antibiotics can wait until debridement'],
            answer: 1,
            explain: 'BOAST recommends immediate debridement for highly contaminated wounds (agricultural, aquatic, sewage). Wound size does not determine the grade; antibiotics are given at once.'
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
          'Antibiotics within the hour; photograph; cover; splint; neurovascular check.',
          'Grade at debridement, not in ED.',
          'Debride: immediately if highly contaminated; within 12 h if high-energy; within 24 h otherwise.',
          'Definitive cover within 72 h; fix definitively only when cover can follow.'
        ] }
      ]
    }
  ]
};
