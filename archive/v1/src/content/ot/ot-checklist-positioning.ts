import type { Topic } from '../types';
import { DRAFT } from '../review';

export const otChecklist: Topic = {
  id: 'ot-checklist-positioning',
  dept: 'ot',
  title: 'OT Safety Checklist and Patient Positioning',
  summary: 'The three pauses of the WHO surgical safety checklist as an orthopaedic resident uses them, then positioning and padding so no nerve or skin is harmed.',
  aliases: ['WHO checklist', 'sign in', 'time out', 'sign out', 'site marking', 'wrong site surgery', 'laterality', 'positioning', 'supine', 'lateral position', 'beach chair', 'fracture table', 'tourniquet', 'pressure areas', 'peroneal nerve', 'brachial plexus', 'pre-op checklist', 'swab count'],
  tags: ['OT', 'safety', 'checklist', 'positioning', 'pre-operative'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: [
      'Checklist structure follows the WHO Surgical Safety Checklist (2009, 19 items, three pauses). Confirm the wording against the form used in your theatre.',
      'Orthopaedic additions (laterality, implants, image intensifier, tourniquet) and the positioning section are standard teaching, not from one cited text; consultant to confirm the unit routine.',
      'No tourniquet pressures, times or antibiotic doses are given on purpose: use the unit protocol.'
    ]
  },
  references: ['who-ssc2009', 'who-ssi2018', 'campbell14'],
  related: ['dressing-trolley', 'external-fixation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'The WHO checklist is a 19-item tool used at three pauses: before anaesthesia (Sign In), before the first cut (Time Out) and before the patient leaves theatre (Sign Out). Each pause is spoken aloud by the whole team, not ticked silently.' },
        { t: 'redflag', title: 'Stop and fix before going on if', items: [
          'The patient, side or procedure does not match the consent and the list',
          'The site is not marked on a limb or spine level that needs marking',
          'The implant, set or image intensifier you need is not in the room',
          'Antibiotic prophylaxis was not given when it is indicated',
          'Anyone in the team is unsure and says so'
        ] },
        { t: 'pearl', text: 'Wrong-side surgery is stopped at the Time Out by someone who looks at the X-ray and the mark, not by someone who remembers the side. Look at the film and the limb together, then say the side aloud.' }
      ]
    },
    {
      id: 'checklist',
      kind: 'checklist',
      title: 'The Three Pauses',
      quick: [
        { t: 'table', caption: 'WHO Surgical Safety Checklist with orthopaedic additions', head: ['Pause', 'Team confirms (WHO)', 'Add for orthopaedics'], rows: [
          ['Sign In, before anaesthesia', 'Identity, site, procedure and consent; site marked where applicable; anaesthesia safety check complete; pulse oximeter on and working; known allergy; difficult airway or aspiration risk; risk of major blood loss and IV access and fluids planned.', 'Side marked on the limb; consent names the same side; fasting; anticoagulants stopped as planned; skin over the site intact; implant and set availability; blood grouped and crossmatched when major loss is expected.'],
          ['Time Out, before incision', 'Everyone introduced by name and role; surgeon, anaesthetist and nurse confirm patient, site and procedure aloud; anticipated critical events from each of the three; antibiotic prophylaxis given within the last 60 minutes; essential imaging displayed; sterility and equipment concerns.', 'Say the side while looking at the mark and the film. Position and padding checked. Tourniquet, image intensifier, traction table, cement and power tools ready. Antibiotic timing follows your unit protocol (WHO SSI 2018 advises prophylaxis before incision).'],
          ['Sign Out, before leaving theatre', 'Procedure recorded; instrument, swab and needle counts correct; specimens labelled aloud; equipment problems noted; key concerns for recovery and care reviewed.', 'Implants used and their batch details recorded; tourniquet off and time noted; limb neurovascular status and the post-op X-ray plan; DVT prophylaxis and weight-bearing instructions written.']
        ] },
        { t: 'checklist', id: 'cl-ot-preop', title: 'Resident pre-op check before the patient is called', items: [
          'Right patient: name, age and hospital number match the wristband, consent and list',
          'Right side and level: marked, consent matches, X-ray on screen',
          'Consent signed with the procedure and risks explained',
          'Fasting, allergies, anticoagulants and comorbidities in the notes',
          'Blood available when expected loss is high',
          'Implants, instruments and image intensifier confirmed with the scrub nurse',
          'Antibiotic ordered and timing agreed with the anaesthetist'
        ] }
      ],
      refs: ['who-ssc2009', 'who-ssi2018']
    },
    {
      id: 'positioning',
      kind: 'surgical',
      title: 'Positioning and Padding',
      quick: [
        { t: 'table', head: ['Position', 'Used for', 'Protect'], rows: [
          ['Supine', 'Most lower limb, anterior hip, pelvis and trauma cases.', 'Heels, sacrum and occiput padded; arms on boards below 90° abduction so the brachial plexus is not stretched; no pressure on the lateral knee (peroneal nerve at the fibular head).'],
          ['Supine on fracture (traction) table', 'Hip fractures, femoral and tibial nailing.', 'Well-padded perineal post to avoid pudendal nerve and soft tissue injury; the opposite leg placed so it does not pull or compress; check rotation against the other side before draping.'],
          ['Lateral', 'Posterior hip approach, some pelvic and shoulder cases.', 'Axillary roll for the down arm; pad the down-side greater trochanter, fibular head and ankle; keep the neck neutral; secure the pelvis firmly with supports so landmarks do not shift.'],
          ['Beach chair', 'Shoulder surgery.', 'Head and neck neutral and fixed; arm supported; watch blood pressure with the head up.'],
          ['Prone', 'Posterior spine and posterior approaches.', 'Free abdomen, padded chest and iliac supports; eyes and face free of pressure; neck neutral; arms not hyperabducted.']
        ] },
        { t: 'steps', title: 'Before draping, every case', items: [
          { title: 'Walk the body', text: 'Run your hand along every bony prominence the patient lies on and confirm it is padded.' },
          { title: 'Check the nerves', text: 'Arms off the edge, no tight strap on the elbow (ulnar nerve), knee or fibular head; neck neutral.' },
          { title: 'Check the limb', text: 'Operative limb free to move as needed; limb length and rotation compared with the other side where fixation depends on them.' },
          { title: 'Check the lines', text: 'Cannulas, urinary catheter and monitoring leads not lying under the patient.' },
          { title: 'Check the image', text: 'Bring in the image intensifier before draping and confirm you can get the views you need.' }
        ] },
        { t: 'warning', text: 'A tourniquet needs the unit protocol for cuff placement, padding, pressure and time. Do not use remembered numbers; the anaesthetist and scrub nurse should state the time at start and when it is released.' }
      ]
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'At which pause is the surgical side finally confirmed aloud by the whole team?',
            options: ['Sign In only', 'Time Out', 'Sign Out', 'During draping'],
            answer: 1,
            explain: 'Time Out, just before incision, confirms patient, site and procedure with the mark and imaging in view.'
          },
          {
            q: 'Which nerve is at risk from pressure on the lateral side of the knee in a supine or lateral patient?',
            options: ['Femoral', 'Common peroneal', 'Sciatic', 'Obturator'],
            answer: 1,
            explain: 'The common peroneal nerve runs around the fibular head and is easily compressed.'
          },
          {
            q: 'What should be written at Sign Out after using an implant?',
            options: ['Nothing, the company keeps records', 'Implant details and batch information', 'Only the surgeon name', 'The size of the incision'],
            answer: 1,
            explain: 'Implant details support traceability if there is a later problem or recall.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Ticking the checklist without the team stopping and speaking.',
          'Marking the site after the patient is asleep or on the wrong limb.',
          'Starting before the implant or image intensifier is confirmed in the room.',
          'Pad forgotten under the fibular head, elbow or heel.',
          'Not rechecking the side after turning or moving the patient.',
          'Not recording the tourniquet time.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Three pauses: Sign In, Time Out, Sign Out. Everyone speaks.',
          'Say the side while looking at the mark and the X-ray.',
          'Confirm implants, set and image intensifier before the patient is asleep.',
          'Pad and check nerves before you drape.'
        ] }
      ]
    }
  ]
};
