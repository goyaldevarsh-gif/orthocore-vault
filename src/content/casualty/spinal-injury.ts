import type { Topic } from '../types';
import { DRAFT } from '../review';

export const spinalInjury: Topic = {
  id: 'spinal-injury',
  dept: 'casualty',
  title: 'Spinal Injury — Initial Assessment',
  summary: 'Restrict spinal motion, log-roll, full neurological examination (ISNCSCI), decide imaging with validated rules, recognise neurogenic shock.',
  aliases: ['c-spine', 'cervical spine', 'spine trauma', 'cord injury', 'SCI', 'NEXUS', 'Canadian C-spine rule', 'log roll', 'neurogenic shock', 'ASIA'],
  tags: ['spine', 'emergency', 'neurology', 'imaging'],
  region: 'Spine',
  levels: ['JR1', 'JR2', 'JR3', 'SR'],
  order: 9,
  emergency: true,
  review: { ...DRAFT, checkpoints: ['Confirm local spinal referral pathway and imaging protocol.'] },
  references: ['nice-ng41', 'atls11', 'hoffman2000', 'stiell2001', 'isncsci2019'],
  related: ['primary-survey', 'secondary-survey', 'neurovascular-assessment', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'redflag', title: 'Escalate immediately', items: [
          'New or progressing neurological deficit.',
          'Hypotension with bradycardia and warm peripheries (possible neurogenic shock) — exclude haemorrhage first.',
          'Priapism, loss of anal tone or saddle anaesthesia.'
        ] }
      ],
      quick: [
        { t: 'list', items: [
          'Assume spinal injury in significant blunt trauma until excluded; restrict spinal motion (manual in-line stabilisation; collar per local protocol).',
          'Log-roll with a team to examine the whole spine; palpate for step and tenderness.',
          'Full neurological examination: motor (key muscles), sensation (dermatomes), reflexes, perianal sensation and anal tone; record on an ISNCSCI chart.',
          'Decide imaging with a validated rule (Canadian C-spine rule / NEXUS) in alert, stable patients; follow NICE NG41 / local protocol.',
          'Haemorrhage remains the commonest cause of shock in trauma even when a cord injury is present.'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'The primary injury to the cord happens at impact. Secondary injury follows from hypoxia, hypotension, oedema and further movement of an unstable spine.',
          why: 'Most of what we do in the ED — oxygen, maintaining blood pressure, restricting motion — aims to prevent secondary injury.',
          principles: [
            'Neurogenic shock: loss of sympathetic tone (injury above roughly T6) → vasodilatation and unopposed vagal bradycardia.',
            'Spinal shock is different: temporary loss of reflexes below the injury; prognosis cannot be finalised until it resolves.',
            'Complete vs incomplete injury (sacral sparing) has major prognostic significance — hence perianal examination.'
          ],
          application: 'Document the exact level and time of each finding. A deficit that ascends over hours is a neurosurgical emergency.'
        } }
      ]
    },
    {
      id: 'imaging',
      kind: 'investigations',
      title: 'Clinical Decision Rules for C-spine Imaging',
      quick: [
        { t: 'table', caption: 'NEXUS — imaging not needed if ALL five are present (Hoffman et al., 2000)', head: ['Criterion'], rows: [
          ['No posterior midline cervical tenderness'],
          ['No focal neurological deficit'],
          ['Normal level of alertness'],
          ['No evidence of intoxication'],
          ['No painful distracting injury']
        ] },
        { t: 'table', caption: 'Canadian C-spine rule (Stiell et al., 2001) — for alert (GCS 15), stable patients', head: ['Step', 'Question'], rows: [
          ['1', 'Any high-risk factor (age ≥ 65, dangerous mechanism, paraesthesia in extremities)? → Image.'],
          ['2', 'Any low-risk factor that allows safe assessment of range of motion? If none → Image.'],
          ['3', 'Able to actively rotate the neck 45° left and right? If not → Image.']
        ] }
      ],
      detailed: [
        { t: 'p', text: 'The Canadian C-spine rule lists specific "dangerous mechanisms" and "low-risk factors" — check the original publication or your local protocol for the exact definitions before applying it. NICE NG41 sets out imaging choices (including CT for adults at high risk) — follow your institution\'s version.' }
      ],
      refs: ['hoffman2000', 'stiell2001', 'nice-ng41']
    },
    {
      id: 'management',
      kind: 'management',
      title: 'Initial Management',
      quick: [
        { t: 'steps', items: [
          { title: 'xABCDE', text: 'Airway with manual in-line stabilisation; oxygenation; treat hypotension.' },
          { title: 'Spinal motion restriction', text: 'Collar / blocks per protocol; log-roll; minimise time on a hard board (pressure areas).' },
          { title: 'Neurology', text: 'ISNCSCI chart; repeat and compare.' },
          { title: 'Imaging', text: 'Per decision rules and protocol; image the whole spine if one fracture is found (non-contiguous injuries occur).' },
          { title: 'Refer', text: 'Spinal surgery / neurosurgery per local pathway; catheterise if retention.' }
        ] }
      ],
      refs: ['nice-ng41', 'atls11', 'isncsci2019']
    },
    {
      id: 'figure',
      kind: 'detail',
      title: 'Dermatome Reference',
      detailed: [
        { t: 'figure', asset: 'fig-dermatomes' }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Attributing hypotension to neurogenic shock before excluding haemorrhage.',
          'Skipping perianal examination — missing sacral sparing.',
          'Imaging only the obviously painful level.',
          'Leaving patients on a hard board for hours.'
        ] }
      ]
    }
  ]
};
