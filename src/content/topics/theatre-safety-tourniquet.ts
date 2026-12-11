import type { Topic } from '../types';

export const theatreSafetyTourniquet: Topic = {
  id: 'theatre-safety-tourniquet',
  title: 'Safe Surgery Checklist, Tourniquet and Theatre Safety',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'The three team pauses of the WHO checklist, how to use a tourniquet safely, skin preparation and radiation protection',
  aliases: ['WHO surgical safety checklist', 'sign in', 'time out', 'sign out', 'site marking', 'wrong site surgery', 'tourniquet', 'tourniquet pressure', 'tourniquet time', 'Esmarch', 'bloodless field', 'WALANT', 'skin preparation', 'lead apron', 'radiation protection', 'draping', 'OT checklist'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): WHO checklist and Apley only. No AAOS or BOA graded tourniquet guideline was read.',
    'The WHO checklist items were read from a hospital-hosted copy (version 6, 2017, which adapts the WHO 2009 original). The WHO PDF itself was not opened for the item list. Use your hospital’s own checklist form.',
    'Tourniquet pressures and times come from one textbook (Apley 10e, ch. 12). No tourniquet guideline was opened. Many units use limb-occlusion pressure: check local policy.',
    'Patient positioning on the table is not covered: no source was opened. Positioning belongs in each operation’s topic.',
    'No consent source was opened. Consent is only listed here as a checklist item.'
  ],
  updated: '2026-12-11',
  badges: ['WHO checklist', 'Apley ch. 12'],
  quickCard: {
    basis: 'WHO Surgical Safety Checklist (2009; version 6 copy, 2017) · Apley & Solomon 10e, ch. 12 (2018)',
    look: [
      'Three pauses: Sign In (before anaesthesia), Time Out (before incision), Sign Out (before the patient leaves theatre).',
      'Before cuff inflation: check circulation, skin, cuff width and padding. Record the inflation time.'
    ],
    act: [
      'Time Out: everyone states the patient, the side and site, and the procedure. Check antibiotic given and imaging on display.',
      'Tourniquet pressure: 150 mmHg above systolic for the leg. 80 to 100 mmHg above systolic for the arm.',
      'Call out the tourniquet time. Aim for under 2 hours. Never more than 2.5 hours.',
      'Wear a lead apron and thyroid shield. Stand back from the beam.'
    ],
    flags: [
      'Do not use a tourniquet with poor limb circulation, or an arterial stent or graft in that limb.',
      'Do not let skin-prep fluid run under the cuff: it burns the skin.',
      'No “breathing periods”: deflating and re-inflating adds to the damage.'
    ],
    numbers: [
      'Limb raised to 60° for 30 seconds drains about 45% of the blood.',
      'Lead apron cuts the dose 16 times for a front-to-back hip view. Thyroid shield cuts it a further 2.5 times.'
    ]
  },
  keyPoints: [
    'The WHO checklist has three pauses. Each pause is a conversation with the whole team, not a form filled in silence.',
    'Confirm the right patient, the right side and the right procedure before anaesthesia, and again before the cut.',
    'A tourniquet needs a wide cuff, padding, the right pressure and a clock.',
    'Skin preparation fluid must not pool under the cuff.',
    'Lead apron and thyroid shield are compulsory when X-ray is used.'
  ],
  refs: ['who-ssc-2009', 'apley10-ch12'],
  sections: [
    {
      kind: 'guide', id: 'checklist', title: 'The WHO Surgical Safety Checklist',
      quick: [
        { t: 'p', text: 'The checklist has three pauses. At each pause the whole team stops and speaks. One named person leads it. The surgery does not move on until every item is confirmed.', always: true },
        { t: 'table', head: ['Pause', 'When', 'The team confirms'], rows: [
          ['Sign In', 'Before anaesthesia', 'Patient identity, the procedure, the site and the consent. Site is marked, including the side. Allergies known. Fasting status. Difficult airway or aspiration risk. Risk of large blood loss. Any implant that affects diathermy. Equipment and implants are in the room and sterile.'],
          ['Time Out', 'Before the first cut', 'Everyone introduces themselves by name and role. Patient, site and procedure are said aloud again. Antibiotic given. Patient kept warm. Blood sugar controlled. Clot prevention considered. Essential images are on display. Anticipated problems from the surgeon, anaesthetist and nurse.'],
          ['Sign Out', 'Before the patient leaves theatre', 'The procedure is stated. Instrument, swab and sharps counts are correct. Specimens are labelled. Equipment problems are reported. Plan for clot prevention and antibiotics after surgery. Handover to recovery covers positioning, pressure areas and key concerns.']
        ], credit: 'WHO Surgical Safety Checklist (first edition 2009), summarised from the version 6 hospital copy (2017). Use your hospital’s own form for the exact wording.', always: true },
        { t: 'warn', text: 'Site marking is done with the awake patient, by the operating surgeon, before the patient reaches theatre. If the mark is missing or the side is unclear, stop. Do not start until it is settled.', always: true },
        { t: 'pearl', text: 'In orthopaedics the imaging check at Time Out matters most. Confirm the X-ray is the right patient, the right side, and the right way round (left and right markers).', always: true },
        { t: 'link', to: '/topic/antibiotic-prophylaxis-txa', label: 'Antibiotic prophylaxis and tranexamic acid', sub: 'The antibiotic check at Time Out', always: true },
        { t: 'link', to: '/topic/vte-prophylaxis', label: 'VTE prophylaxis', sub: 'Clot prevention at Time Out and Sign Out', always: true }
      ],
      refs: ['who-ssc-2009']
    },
    {
      kind: 'guide', id: 'tourniquet', title: 'Using a tourniquet safely',
      quick: [
        { t: 'pathway', id: 'tourniquet-pathway', label: 'Can I use a tourniquet? Step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Choose the cuff', text: 'Choose a pneumatic cuff at least as wide as the diameter of the limb. A wider cuff needs less pressure.' },
          { title: 'Pad the skin', text: 'Put a layer of wool bandage or a protective sleeve under the cuff.' },
          { title: 'Drain the limb', text: 'Raise the limb to 60° for 30 seconds. This drains about 45% of the blood. If a drier field is needed, add a rubber exsanguinator or a sterile Esmarch bandage from distal to proximal: about 20% more.' },
          { title: 'Seal the cuff', text: 'Seal the cuff edges with a plastic drape. Skin preparation fluid under the cuff causes a chemical burn.' },
          { title: 'Set the pressure', text: 'Set the pressure. Leg: 150 mmHg above systolic. Arm: 80 to 100 mmHg above systolic. Raise it a little in hypertensive, obese or very muscular patients.' },
          { title: 'Prepare first', text: 'Prepare, drape and mark the limb before you inflate. This saves ischaemia time.' },
          { title: 'Start the clock', text: 'Write down the time of inflation. Call out the elapsed time at intervals, and especially as 2 hours approaches.' },
          { title: 'Deflate and check', text: 'Deflate at the end. Check the colour and pulse returning. Remove finger tourniquets and rubber exsanguinators at once.' }
        ], always: true },
        { t: 'table', head: ['Item', 'Value', 'Note'], rows: [
          ['Leg pressure', '150 mmHg above systolic', 'Higher pressure harms muscle and nerve without helping'],
          ['Arm pressure', '80 to 100 mmHg above systolic', 'Same'],
          ['Time', 'Under 2 hours is safer. 2.5 hours is the absolute maximum', 'Nerve symptoms can appear at 3 hours and usually clear by day 5'],
          ['Breathing periods', 'Not recommended', 'Reperfusion injury is cumulative even though the limb recovers each time'],
          ['Before a long case', 'Warn the patient and take consent to use the maximum', 'Consider WALANT where suitable']
        ], credit: 'Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapter 12, pp. 319–320.', always: true },
        { t: 'warn', text: 'Do not use a tourniquet when the limb has poor circulation, or an arterial stent, graft or prosthesis that may not reopen fully after deflation. Also avoid it when it is not needed for safe surgery, or when the limb is already swollen.', always: true },
        { t: 'why', text: 'Nerve injury is mostly from compression, not from how long the limb is without blood. This is why a wide cuff, padding and correct pressure matter. After release the limb swells and bleeds. Expect this in the first minutes: the surge halves in about 5, 12 and 25 minutes after 1, 2 and 3 hours of ischaemia.', always: true },
        { t: 'table', head: ['Problem', 'How to prevent it'], rows: [
          ['Nerve injury', 'Wide cuff, padding, no excess pressure, time under 2 hours'],
          ['Skin burn', 'Seal the cuff with a drape so alcohol-based prep cannot run under it'],
          ['Missed arterial disease', 'Feel the pulses before surgery. Avoid the tourniquet if the circulation is poor'],
          ['Forgotten finger tourniquet', 'Use a bright, long-tagged device. Never use a stretched rubber catheter. Check it is off at the end']
        ], credit: 'Apley & Solomon 10e, chapter 12, p. 320.', always: true },
        { t: 'p', text: 'WALANT (wide awake local anaesthesia, no tourniquet) uses a large volume of very dilute lidocaine with adrenaline. It gives a bloodless field with no tourniquet paralysis, so the patient can move the part during the operation. It is an option for hand surgery such as tendon work and finger fractures.', always: true }
      ],
      refs: ['apley10-ch12']
    },
    {
      kind: 'guide', id: 'skin', title: 'Skin preparation and draping',
      quick: [
        { t: 'list', items: [
          'Do not shave the limb. Shaving damages the skin and lets bacteria grow. Use clippers or a depilatory cream (cream is applied the day before).',
          'Give a soap wash first when the limb is dirty, an open fracture, or has been in a cast or splint for a long time.',
          'Use an alcohol-based skin preparation where it is safe. Never apply alcohol over an open wound, an exposed joint or nerve tissue.',
          'Chlorhexidine works better than iodine after a single application. It lasts longer and still works in blood and serum.',
          'Avoid a red stain with a tourniquet: it hides whether the blood has returned after release.',
          'Use disposable drapes. They block bacteria and fluid better than reusable ones.'
        ], always: true },
        { t: 'link', to: '/topic/antibiotic-prophylaxis-txa', label: 'Other steps that lower infection risk', sub: 'NICE NG125 skin and wound care', always: true }
      ],
      refs: ['apley10-ch12']
    },
    {
      kind: 'guide', id: 'radiation', title: 'Radiation protection in theatre',
      quick: [
        { t: 'list', items: [
          'Lead aprons are compulsory for everyone in the room when X-ray is used.',
          'A thyroid shield cuts the dose a further 2.5 times. Wear eye protection if practical.',
          'For a hip operation, a lead apron reduces the dose 16 times for front-to-back views and 4 to 10 times for side views.',
          'Surgeons receive the most exposure because they use X-ray repeatedly. Hip, midline and spine operations expose the most. Limb extremity operations expose the least.',
          'Use pulsed fluoroscopy rather than continuous. It lowers the total dose.'
        ], always: true },
        { t: 'table', head: ['For comparison', 'Value'], rows: [
          ['Dose limit for the general public', '1 mSv per year, equal to about 1000 chest X-rays'],
          ['One chest X-ray', 'About the dose of a 4-hour flight']
        ], credit: 'Apley & Solomon 10e, chapter 12, p. 318.', always: true }
      ],
      refs: ['apley10-ch12']
    },
    {
      kind: 'guide', id: 'before', title: 'Before the first patient: be ready',
      quick: [
        { t: 'list', items: [
          'The surgeon is responsible for checking that all instruments and implants, in all the sizes that might be needed, are in theatre before the anaesthetic starts.',
          'Plan the operation on the X-rays before the day: template the implant and have a second option ready.',
          'Hold the Sign In pause before anaesthesia so a missing implant or image is found while the patient is still awake.'
        ], always: true }
      ],
      refs: ['apley10-ch12']
    },
    { kind: 'references', quick: [] }
  ]
};
