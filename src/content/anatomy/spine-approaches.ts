import type { Topic } from '../types';
import { DRAFT } from '../review';

export const spineApproaches: Topic = {
  id: 'spine-approaches',
  dept: 'anatomy',
  title: 'Approaches to the Spine',
  summary: 'Anterior cervical, posterior cervical, posterior lumbar and anterior lumbar exposures: position, plane and the structure that bites.',
  aliases: ['anterior cervical approach', 'Smith-Robinson', 'posterior cervical', 'posterior lumbar', 'anterior retroperitoneal', 'ALIF', 'recurrent laryngeal nerve', 'vertebral artery', 'wrong level surgery', 'spine positioning', 'prone positioning'],
  tags: ['approaches', 'spine', 'anatomy', 'OT'],
  order: 6,
  review: {
    ...DRAFT,
    checkpoints: ['Planes follow Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics 4e, spine chapters, paraphrased from the contents only and general teaching; no page-level check. Spine surgery is specialist work: this card is orientation, consultant to confirm every point.']
  },
  references: ['hoppenfeld4'],
  related: ['thoracolumbar-spine-fracture', 'cervical-spine-fracture', 'spine-examination', 'ot-checklist-positioning'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Which approach',
      quick: [
        { t: 'table', head: ['Region', 'Approach', 'Plane', 'Key danger'], rows: [
          ['Cervical, anterior', 'Smith-Robinson (left or right)', 'Between sternocleidomastoid with carotid sheath laterally and trachea, oesophagus medially', 'Recurrent laryngeal nerve, oesophagus, carotid sheath, vertebral artery'],
          ['Cervical, posterior', 'Midline', 'Through the nuchal ligament, subperiosteal over the laminae', 'Vertebral artery and venous plexus, cord'],
          ['Lumbar, posterior', 'Midline', 'Subperiosteal elevation of paraspinal muscle off the spinous process and laminae', 'Dural tear, nerve roots, epidural bleeding'],
          ['Lumbar, anterior', 'Retroperitoneal or transperitoneal', 'Abdominal wall to the retroperitoneum with the ureter and great vessels retracted', 'Great vessels, ureter, sympathetic chain']
        ] },
        { t: 'warning', text: 'Confirm the level with an X-ray before and after the exposure. Wrong-level surgery is a reportable event and is avoidable.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'positioning',
      kind: 'surgical',
      title: 'Position and set-up',
      quick: [
        { t: 'checklist', id: 'spine-setup', title: 'Before incision', items: [
          'Prone: bolsters free the abdomen to lower epidural venous pressure; padded eyes and face; arms not hyperabducted',
          'Supine cervical: neck extended on a roll, shoulders gently taped down to clear the lower levels on image',
          'Neutral head position and a clean image of the target level before you scrub',
          'Neuromonitoring and anaesthetic plan agreed for any unstable spine',
          'Blood available for anterior lumbar and long posterior cases'
        ] },
        { t: 'pearl', text: 'In trauma, keep the spine in line when moving the patient: log-roll with the team and the collar on until the position is secured.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'During an anterior cervical approach, which nerve is at risk from retractor pressure on the tracheo-oesophageal groove?',
            options: ['Recurrent laryngeal nerve', 'Phrenic nerve', 'Spinal accessory nerve', 'Long thoracic nerve'],
            answer: 0,
            explain: 'The recurrent laryngeal nerve runs in the tracheo-oesophageal groove; hoarseness after surgery suggests injury or retractor palsy.'
          },
          {
            q: 'Why are bolsters placed under the chest and pelvis in prone lumbar surgery?',
            options: ['To raise the spine for the surgeon', 'To keep the abdomen free and reduce epidural venous bleeding', 'To flex the lumbar spine', 'To avoid skin marks only'],
            answer: 1,
            explain: 'A free abdomen lowers venous pressure in the epidural plexus, reducing intraoperative bleeding.'
          },
          {
            q: 'A dural tear is noticed during posterior lumbar exposure. What is the first step?',
            options: ['Ignore if it is small', 'Control the bleed, identify the tear and repair or patch it', 'Close the wound immediately', 'Pack with gauze and leave'],
            answer: 1,
            explain: 'Identify the leak, protect the nerve roots and repair or patch; record it and plan postoperative flat positioning per the consultant.'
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
          'Anterior neck: recurrent laryngeal nerve, oesophagus, carotid sheath.',
          'Posterior spine: subperiosteal exposure, image the level, protect the cord and dura.',
          'Prone: free abdomen, padded eyes, arms safe.'
        ] }
      ]
    }
  ]
};
