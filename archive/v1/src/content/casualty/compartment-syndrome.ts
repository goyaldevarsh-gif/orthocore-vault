import type { Topic } from '../types';
import { DRAFT } from '../review';

export const compartmentSyndrome: Topic = {
  id: 'compartment-syndrome',
  dept: 'casualty',
  title: 'Acute Compartment Syndrome',
  summary: 'Recognise early (pain out of proportion, passive stretch pain), release dressings, assess hourly, decompress without delay.',
  aliases: ['ACS', 'compartment syndrome', 'fasciotomy', 'compartment pressure', 'delta pressure', 'BOAST 10'],
  tags: ['emergency', 'tibia', 'forearm', 'crush', 'fasciotomy', 'limb threat'],
  order: 6,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: [
      'Confirm local policy for compartment pressure monitoring equipment and who may perform it.',
      'Confirm local regional-anaesthesia policy for at-risk injuries.'
    ]
  },
  references: ['boast-acs', 'mcqueen1996', 'rockwood10', 'aaos-qr2015'],
  related: ['neurovascular-assessment', 'open-fractures', 'crush-injury', 'emergency-immobilisation', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'redflag', title: 'Surgical emergency', items: [
          'Pain out of proportion to the injury, pain on passive stretch, and rising analgesic need are early signs — act on them.',
          'Palpable pulses do NOT exclude compartment syndrome.',
          'Once diagnosed: immediate surgical decompression (BOAST).'
        ] }
      ],
      quick: [
        { t: 'p', text: 'Acute compartment syndrome is raised pressure within a closed osseofascial compartment that reduces tissue perfusion. Untreated, muscle and nerve die within hours, leaving contracture, sensory loss, infection or amputation.' },
        { t: 'list', items: [
          'Highest risk: tibial shaft fractures, forearm fractures, crush injuries, reperfusion after vascular repair, tight casts or dressings.',
          'At-risk patients: hourly assessment, documented even when normal (BOAST).',
          'Signs present: release circumferential dressings to skin, elevate the limb, re-evaluate within 30 minutes (BOAST).',
          'Inconclusive: hourly repeated examination, consider pressure measurement, orthopaedic consultant review.'
        ] }
      ],
      refs: ['boast-acs']
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Fascia does not stretch. When swelling or bleeding raises the pressure inside a compartment, the thin-walled veins collapse first. Venous pressure rises, the arteriovenous pressure gradient falls, and capillary perfusion drops even though the main artery is still open.',
          why: 'This is why pulses are usually present: the large artery carries blood through the compartment, but the muscle capillaries are not being perfused. Waiting for pulselessness means waiting for dead muscle.',
          principles: [
            'Perfusion depends on the difference between blood pressure and tissue pressure, not on tissue pressure alone.',
            'Hence ΔP = diastolic BP − compartment pressure. A ΔP under 30 mmHg indicates a raised risk (McQueen & Court-Brown, 1996; BOAST).',
            'Ischaemic muscle swells further → a vicious cycle.',
            'Nerves are sensitive to ischaemia — paraesthesia appears early; motor loss is late.'
          ],
          application: 'In a hypotensive patient, the "safe" compartment pressure is lower, because ΔP falls with diastolic pressure. Always interpret a pressure reading against a simultaneous blood pressure.',
          correlation: 'Fasciotomy works by opening the fascial envelope so the compartment can expand and the pressure falls below perfusion pressure.'
        } }
      ]
    },
    {
      id: 'assessment',
      kind: 'assessment',
      title: 'Clinical Assessment',
      quick: [
        { t: 'table', head: ['Feature', 'Comment'], rows: [
          ['Pain out of proportion', 'Earliest and most useful in an alert patient'],
          ['Pain on passive stretch', 'Stretch the muscles of the compartment (e.g. passive toe flexion/extension for leg compartments)'],
          ['Increasing analgesic requirement', 'Record each dose and rate, especially opioids (BOAST)'],
          ['Paraesthesia / sensory change', 'In the distribution of nerves running through the compartment'],
          ['Tense, swollen compartment', 'Unreliable on its own'],
          ['Weakness / paralysis', 'Late'],
          ['Pulselessness', 'Very late or indicates arterial injury — do not wait for it']
        ] },
        { t: 'checklist', id: 'cl-acs-hourly', title: 'Hourly ACS observation (at-risk patient)', items: [
          'Time of examination',
          'Pain score and response to analgesia',
          'Analgesia given (drug, dose, rate)',
          'Pain on passive stretch',
          'Sensation in each nerve territory',
          'Motor function',
          'Capillary refill and pulses',
          'Dressings/cast not circumferentially tight'
        ] }
      ],
      safety: [
        { t: 'warning', text: 'Unassessable patients (sedated, ventilated, head-injured, under a dense regional block, young children) cannot report pain. Use a low threshold for pressure measurement and orthopaedic consultant review.' }
      ],
      detailed: [
        { t: 'p', text: 'Clinical signs have high negative predictive value but poor positive predictive value: their absence is reassuring, their presence is not diagnostic. That is why serial documented examination matters more than a single assessment.' },
        { t: 'p', text: 'In children, anxiety, agitation and an increasing analgesic requirement are commonly emphasised because classic symptoms are hard to elicit.' },
        { t: 'p', text: 'Regional anaesthesia in at-risk extremity trauma should be a joint decision between the patient (where able), anaesthetist and surgeon, with documented consent and an agreed policy for post-operative monitoring (BOAST).' }
      ],
      refs: ['boast-acs', 'rockwood10']
    },
    {
      id: 'pathway',
      kind: 'pathway',
      title: 'Decision Pathway',
      quick: [
        { t: 'flow', flow: {
          id: 'flow-acs',
          title: 'Suspected compartment syndrome (BOAST 2025)',
          start: 's',
          refs: ['boast-acs'],
          nodes: [
            { id: 's', kind: 'start', text: 'At-risk limb (fracture, crush, reperfusion, cast).', next: 'signs' },
            { id: 'signs', kind: 'decision', text: 'Symptoms or signs of ACS present?', yes: 'release', no: 'hourly' },
            { id: 'hourly', kind: 'end', text: 'Hourly documented assessment while at risk.' },
            { id: 'release', kind: 'action', warn: true, text: 'Release all circumferential dressings / split cast and padding down to skin. Elevate the limb. Call the on-call orthopaedic consultant now for the fasciotomy decision.', next: 're' },
            { id: 're', kind: 'decision', text: 'Re-evaluate within 30 minutes. Still concerning?', yes: 'clear', no: 'hourly2' },
            { id: 'hourly2', kind: 'end', text: 'Improved: continue hourly documented assessment.' },
            { id: 'clear', kind: 'decision', text: 'Clinical diagnosis clear?', yes: 'op', no: 'icp' },
            { id: 'icp', kind: 'action', text: 'Inconclusive: hourly repeated examination, consider compartment pressure measurement with simultaneous BP, orthopaedic consultant review.', detail: 'BOAST: ΔP (diastolic − compartment) < 30 mmHg = increased risk — consultant decides on decompression vs monitoring. Absolute pressure > 40 mmHg: consider urgent decompression.', next: 'dp' },
            { id: 'dp', kind: 'decision', text: 'Pressure / clinical picture supports ACS?', yes: 'op', no: 'hourly3' },
            { id: 'hourly3', kind: 'end', text: 'Continue hourly assessment; re-measure if the picture changes.' },
            { id: 'op', kind: 'end', warn: true, text: 'Immediate surgical decompression of all involved compartments. Lower leg: two-incision, four-compartment fasciotomy.' }
          ]
        } }
      ]
    },
    {
      id: 'management',
      kind: 'management',
      title: 'Management',
      quick: [
        { t: 'steps', items: [
          { title: 'Release', text: 'Split the cast and all padding to skin; release circumferential dressings.' },
          { title: 'Position', text: 'Elevate the limb (BOAST wording) and re-evaluate within 30 minutes.' },
          { title: 'Support perfusion', text: 'Correct hypotension; avoid tight bandaging.' },
          { title: 'Escalate', text: 'Orthopaedic consultant review. Book theatre early.' },
          { title: 'Decompress', text: 'Diagnosis made → immediate fasciotomy of all involved compartments with debridement of non-viable muscle.' },
          { title: 'After fasciotomy', text: 'Plastic surgery discussion within 24 h; re-exploration within 72 h or earlier if indicated (BOAST).' }
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Delayed presentation (established, late compartment syndrome) carries a high surgical complication rate, including infection of dead muscle. BOAST recommends that two consultants decide the management; non-operative management with renal assessment and protection is an option.' },
        { t: 'p', text: 'Foot compartment syndrome has no consensus on management; BOAST asks that the justification for the chosen plan is documented.' },
        { t: 'figure', asset: 'fig-leg-compartments' }
      ],
      refs: ['boast-acs']
    },
    {
      id: 'fasciotomy-technique',
      kind: 'surgical',
      title: 'Leg Fasciotomy: What the Surgeon Does',
      quick: [
        { t: 'p', text: 'Source: AAOS QuickRef Orthopaedic Procedures Atlas, Ch. 58 (pp. 429 to 432). The aim is for you to know what the operation involves, so you can prepare the theatre and the patient and understand what you see afterwards.' },
        { t: 'steps', title: 'Two-incision release of all four leg compartments', items: [
          { title: 'Anterolateral incision', text: 'Find the intermuscular septum with a short transverse incision. Make a small cut in the fascia in front of the septum and open the anterior compartment with curved Mayo scissors, upwards and downwards. Do the lateral compartment the same way on the other side of the septum.' },
          { title: 'Check the muscle', text: 'Look at colour, consistency, contractility and capillary refill.' },
          { title: 'Anteromedial incision', text: 'About 2 cm medial to the posteromedial tibial border. Release the superficial posterior compartment with a small fascial cut and scissors up and down, then the deep posterior compartment through a second small cut just off the tibial border. You should be able to feel the back of the tibia afterwards.' },
          { title: 'Skin', text: 'Lengthen the skin incisions if the skin itself is tethering the compartments.' }
        ] },
        { t: 'list', items: [
          'Superficial peroneal nerve injury is a known risk on the anterolateral side, because it pierces the crural fascia at a variable point.',
          'Skin scarring follows from delayed closure and grafting.',
          'The book prefers a negative-pressure dressing; return to theatre every 48 to 96 hours for staged debridement, delayed primary closure or skin grafting.',
          'The earliest sign the book names is pain on passive stretch. In a patient who cannot report pain (comatose, neuropathic), compartment pressures within 30 mmHg of diastolic pressure support the diagnosis. It says to operate emergently once the diagnosis is made.'
        ] }
      ],
      refs: ['aaos-qr2015']
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Reassured by palpable pulses.',
          'Splitting the plaster but not the padding underneath.',
          'Increasing opioids without asking why the pain is rising.',
          'Single pressure reading interpreted without a simultaneous blood pressure.',
          'Not documenting normal hourly findings — absence of a record looks like absence of assessment.'
        ] }
      ]
    },
    {
      id: 'quiz',
      kind: 'detail',
      title: 'Test Your Understanding',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A conscious child has a tibial fracture, increasing pain not relieved by morphine and pain on passive toe stretch. Distal pulses are normal. What should you do?', options: ['Reassure, pulses are fine', 'Suspect compartment syndrome now: loosen dressings and cast, call the on-call orthopaedic consultant, measure pressure if unsure', 'Elevate the leg above the heart and wait', 'Order a duplex scan'], answer: 1, explain: 'Pain out of proportion and pain on passive stretch are the earliest signs. Loss of pulses is a late sign. Source: AAOS 2015 review; see the signs section here.' },
          { q: 'Diastolic BP is 70 mmHg and the compartment pressure is 45 mmHg. What is the delta P and what does it mean?', options: ['25 mmHg: inadequate perfusion, high risk, consultant decision for fasciotomy', '25 mmHg: safe', '115 mmHg: normal', 'Cannot be calculated'], answer: 0, explain: 'Delta P is diastolic pressure minus compartment pressure. Below 30 mmHg means perfusion is inadequate and compartment syndrome is likely. Source: AAOS 2015 review (Court-Brown and McQueen threshold).' },
          {
            q: 'Anterior compartment pressure is 38 mmHg; simultaneous BP is 110/62. What is ΔP and what does it suggest?',
            options: ['ΔP = 72; safe', 'ΔP = 24; increased risk of compartment syndrome — consultant decision', 'ΔP = 38; normal', 'Cannot be calculated without systolic pressure'],
            answer: 1,
            explain: 'ΔP = diastolic (62) − compartment pressure (38) = 24 mmHg, which is under the 30 mmHg threshold (McQueen & Court-Brown; BOAST).'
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
          'Pain out of proportion + passive stretch pain = act now.',
          'Pulses present does not exclude it.',
          'Release to skin, elevate, re-evaluate in 30 min.',
          'ΔP < 30 mmHg = increased risk; diagnosis = immediate fasciotomy.'
        ] }
      ]
    }
  ]
};
