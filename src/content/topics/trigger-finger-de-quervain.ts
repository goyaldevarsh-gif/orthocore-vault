import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const triggerFingerDeQuervain: Topic = {
  id: 'trigger-finger-de-quervain',
  title: 'Trigger Finger and De Quervain Tenosynovitis',
  area: 'cold',
  category: 'hand-wrist',
  region: 'Hand & Wrist',
  crumb: 'Cold Orthopaedics / Hand & Wrist / Hand & Wrist',
  summary: 'Snapping finger and radial wrist pain: the tests, steroid injection first, and when to release the pulley or the first compartment',
  aliases: ['trigger finger', 'trigger thumb', 'stenosing tenosynovitis', 'digital tenovaginitis', 'A1 pulley', 'de Quervain', 'de Quervain disease', 'first dorsal compartment', 'Finkelstein test', 'intersection syndrome', 'mummy thumb', 'BSSH BEST trigger finger', 'infantile trigger thumb', 'Notta nodule'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Trigger finger recommendations and their evidence grades come from the BSSH BEST guideline "Evidence-based management of adult trigger digits" (published October 2016, review date October 2021). The PDF was read through a web summary tool. The guideline is past its review date and a newer version was not looked for. Its appendix flow chart and quick reference guide are images and were not read.',
    'BSSH grades the first recommendation "moderate evidence" in its appendix, but the main text grades the percutaneous release part "high evidence". Both are shown as read. Check the PDF.',
    'Steroid agent and volume differ between the trials in the guideline and the summary gave inconsistent volumes for two trials. No dose is given here for that reason. Follow your unit’s injection protocol.',
    'De Quervain management comes from a 2023 systematic review and network meta-analysis (JAMA Network Open) and the 2014 European HANDGUIDE Delphi consensus (abstract only). Neither was read in full. No BSSH, AAOS, ASSH or FESSH de Quervain guideline was found.',
    'Finkelstein test, causes, intersection syndrome and surgery cautions are from Apley 10e (a textbook). Splint design and injection technique steps are not given because no source for them was opened.',
    'No IOA, JBJS or ISAKOS source was opened. Paediatric trigger thumb is not covered by the BSSH guideline; the statements here are from Apley only.'
  ],
  updated: '2026-12-11',
  badges: ['BSSH BEST 2016', 'Apley 10e'],
  quickCard: {
    basis: 'BSSH BEST guideline on adult trigger digits (2016), JAMA Network Open network meta-analysis on de Quervain (2023), and Apley and Solomon 10e, chapters 15 and 16',
    look: [
      'Trigger finger: click as the finger bends, finger stuck bent then snaps straight, tender nodule in the palm in front of the MCP joint. Common in diabetes.',
      'De Quervain: pain at the tip of the radial styloid. Finkelstein test: thumb held in the palm, then wrist turned sharply towards the little finger. Acute pain means a positive test.'
    ],
    act: [
      'Trigger finger: first line is one steroid and local anaesthetic injection (BSSH, moderate evidence). If it fails or comes back, release the A1 pulley (BSSH, high evidence).',
      'De Quervain: steroid injection, then 3 to 4 weeks in a thumb spica splint, is a first-line option (network meta-analysis, low to moderate certainty).',
      'Splint alone is among the least effective options for de Quervain pain.',
      'Resistant de Quervain: release the first extensor compartment. Protect the radial nerve branches.'
    ],
    flags: [
      'Diabetes and young age: more recurrence after injection (Apley).',
      'Release risks: digital nerves (thumb and index) and radial sensory nerve branches.'
    ],
    numbers: [
      'One trial: cure 57% after one injection, 86% after two (BSSH review).'
    ]
  },
  keyPoints: [
    'Trigger finger: inject first, then release the A1 pulley if it fails or recurs.',
    'Release is more reliable than injection but is surgery. Percutaneous or open release gives similar results.',
    'De Quervain: Finkelstein test, then injection with a short spica splint. Splint alone works poorly.',
    'Both are common in diabetes and rheumatoid disease. Check for them.'
  ],
  refs: ['bssh-trigger-2016', 'challoumas-dq-2023', 'handguide-dq-2014', 'apley10-ch15-16'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Trigger finger (digital tenovaginitis): the flexor tendon catches at the entrance to its sheath, at the A1 pulley. It passes the narrowing with a snap. A nodule can form on the tendon.',
          'The cause is unknown. It is more common in diabetes. Rheumatoid disease can cause it through synovial thickening or tendon nodules. Work is unlikely to be the cause (Apley).',
          'Any digit can be affected. The thumb, ring and middle fingers are most common.',
          'De Quervain disease: thickening of the sheath around abductor pollicis longus and extensor pollicis brevis in the first dorsal compartment. It follows overuse or comes without cause, mostly in women aged 40 to 50 and sometimes in pregnancy (Apley).',
          'Intersection syndrome is a different problem: pain, swelling and crepitus 4 to 6 cm above the wrist over the same two tendons, in weightlifters, canoeists and rowers.'
        ], always: true }
      ],
      refs: ['apley10-ch15-16']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'trigger-dq-pathway', label: 'Snapping finger or radial wrist pain: step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Trigger finger: history', text: 'The patient notices a click as the finger bends. After a fist, the finger stays bent at the PIP joint, then straightens with a snap.' },
          { title: 'Trigger finger: examine', text: 'Feel a tender nodule in front of the MCP joint. Bend and straighten the finger and the click can be felt at this site.' },
          { title: 'De Quervain: examine', text: 'Tenderness is greatest at the very tip of the radial styloid. Sometimes there is a visible swelling and the sheath feels thick and hard.' },
          { title: 'Finkelstein test', text: 'Put the patient’s thumb across the palm in full flexion. Hold the hand firmly and turn the wrist sharply towards the little finger. Acute pain is a positive test. With the thumb left free the same movement is relatively painless. Resisted thumb extension (hitch-hiker sign) is also painful.' },
          { title: 'Rule out other causes', text: 'Arthritis at the base of the thumb, scaphoid non-union, and intersection syndrome.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-15-34-dequervain.webp', caption: 'De Quervain disease: tender radial styloid tip (a), Finkelstein test (b, c) and injection of the tendon sheath (d).', credit: APLEY('15.34', '423'), always: true }
      ],
      refs: ['apley10-ch15-16']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'p', text: 'Both are clinical diagnoses. No imaging recommendation was found in the sources opened. Use an X-ray of the wrist if thumb base arthritis or scaphoid non-union is suspected.' }
      ],
      refs: ['apley10-ch15-16']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'p', text: 'No classification was found in the sources opened. The BSSH guideline does not grade severity.' }
      ],
      refs: ['bssh-trigger-2016']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'rec', org: 'BSSH BEST 2016', text: 'Trigger finger: if there is no contraindication and the patient agrees, give one steroid and local anaesthetic injection first. An outpatient percutaneous release may be offered if the practitioner is trained and experienced. Evidence: moderate (appendix); the main text grades the percutaneous release part high.', ref: 'bssh-trigger-2016', always: true },
        { t: 'rec', org: 'BSSH BEST 2016', text: 'Trigger finger: if the patient prefers percutaneous or open release, refer to secondary care. Evidence: high.', ref: 'bssh-trigger-2016', always: true },
        { t: 'rec', org: 'BSSH BEST 2016', text: 'Trigger finger: if symptoms do not resolve or they come back, refer for percutaneous or open release. Evidence: high.', ref: 'bssh-trigger-2016', always: true },
        { t: 'table', head: ['Option', 'What the evidence says (source)'], rows: [
          ['Steroid injection (trigger finger)', 'Two small trials (63 patients) favoured steroid plus lidocaine over lidocaine alone within 4 weeks. Long-term benefit is unclear. Moderate evidence (BSSH)'],
          ['Number of injections', 'Recommended as a single injection. In one trial cure was 57% after one and 86% after two (BSSH review)'],
          ['Splint (trigger finger)', 'MCP joint at 0° to 15° flexion for 3 to 9 weeks. Poor evidence, and 57% did not comply in one trial (BSSH)'],
          ['Hand therapy (trigger finger)', 'Minimal evidence from one study with unclear methods (BSSH)'],
          ['Release versus injection', 'Failure or recurrence with injection was higher at 6 months or more. High evidence (BSSH). One trial: recurrence 0% after percutaneous release and 12% after injection'],
          ['Percutaneous versus open release', 'No difference in recurrence. Percutaneous release was quicker, less painful and gave earlier return of movement and work (BSSH)'],
          ['Recurrence after injection (Apley)', 'Over 30% in 6 months, especially in younger patients and diabetes. They may need a second injection'],
          ['De Quervain: injection plus 3 to 4 weeks thumb spica', 'Consider as first line. Certainty low for pain, moderate for function (network meta-analysis, 30 studies, 1,663 patients)'],
          ['De Quervain: splint or cast alone', 'Ranked among the least effective for pain (same review)'],
          ['De Quervain: NSAIDs', 'A consensus statement suggests them first line, but the review says the literature does not support their use. One trial found no extra benefit with injection'],
          ['De Quervain: HANDGUIDE consensus (35 experts)', 'Always give instructions, combined with another treatment: NSAIDs, splint, injection, injection plus splint, or surgery. Severity, duration and past treatment guide the choice']
        ], credit: 'BSSH BEST adult trigger digits (2016); Challoumas et al., JAMA Netw Open 2023;6(10):e2337001; Huisstede et al., Phys Ther 2014;94:1095–1110 (abstract); Apley 10e. Summarised.', always: true },
        { t: 'warn', text: 'Steroid injection risks named by BSSH: fat necrosis, skin depigmentation and flexor tendon rupture. None were reported in the included trials.', always: true }
      ],
      refs: ['bssh-trigger-2016', 'challoumas-dq-2023', 'handguide-dq-2014', 'apley10-ch15-16']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Trigger finger release', text: 'Cut the A1 section of the fibrous sheath until the tendon moves freely. Use an incision over the distal palmar crease, or in the MCP crease of the thumb (Apley). BSSH accepts percutaneous or open release depending on expertise.' },
          { title: 'Protect the nerves', text: 'The risk to the digital nerves and vessels is greatest in the thumb, where nerves lie near the midline, and in the index finger, where the radial digital nerve crosses the tendon (Apley).' },
          { title: 'Rheumatoid hand', text: 'Keep the fibrous pulley, because damage to it favours ulnar deviation of the fingers. Flexor synovectomy with removal of one slip of flexor digitorum superficialis is preferred (Apley).' },
          { title: 'De Quervain release', text: 'Slit the thickened tendon sheath. Tendons and sheaths may be duplicated, and then both sheaths must be divided. Protect the dorsal sensory branches of the radial nerve, because injury can cause lasting painful dysaesthesia (Apley).' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-16-15-trigger-finger.webp', caption: 'Trigger finger: steroid injection (a) and A1 pulley release (b, c).', credit: APLEY('16.15', '440'), always: true },
        { t: 'list', items: [
          'In one randomised trial, endoscopic and open release of de Quervain were compared and open release had better short-term outcomes (network meta-analysis).'
        ] }
      ],
      refs: ['bssh-trigger-2016', 'challoumas-dq-2023', 'apley10-ch15-16']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'No post-operative protocol was found in the sources opened. BSSH lists follow-up times used in trials (for example 10 days, 6 weeks and 3 months in one study) but gives no standard.' }
      ],
      refs: ['bssh-trigger-2016']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'BSSH found little evidence for hand therapy for trigger finger. Apley mentions hand therapy (ultrasound, frictions, splintage) with injection in early de Quervain. No rehabilitation protocol was found.' }
      ],
      refs: ['bssh-trigger-2016', 'apley10-ch15-16']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Injection: fat necrosis, skin depigmentation, flexor tendon rupture (named by BSSH, none seen in the trials). Recurrence is common.',
          'Trigger release: very few problems in the trials. One trial recorded a single case of reduced flexion after percutaneous release. Digital nerve injury is a risk in the thumb and index finger (Apley).',
          'De Quervain release: superficial radial nerve injury. The review cites up to 95% effectiveness of surgery in a systematic review (network meta-analysis).',
          'Infantile trigger thumb: often settles alone. In babies wait until about 3 years, then release the pulley if it persists (Apley). The BSSH guideline did not cover children.'
        ] }
      ],
      refs: ['bssh-trigger-2016', 'challoumas-dq-2023', 'apley10-ch15-16']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'Main sources: BSSH BEST adult trigger digits (2016), JAMA Network Open meta-analysis on de Quervain (2023), European HANDGUIDE Delphi consensus on de Quervain (2014), Apley 10e. No AAOS, ASSH, IOA or JBJS guideline was opened.' },
        { t: 'link', to: '/topic/carpal-tunnel', label: 'Carpal tunnel syndrome', sub: 'Another common hand problem with injection first', always: true }
      ],
      refs: ['bssh-trigger-2016', 'challoumas-dq-2023', 'handguide-dq-2014']
    },
    { kind: 'references', quick: [] }
  ]
};
