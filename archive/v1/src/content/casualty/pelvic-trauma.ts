import type { Topic } from '../types';
import { DRAFT } from '../review';

export const pelvicTrauma: Topic = {
  id: 'pelvic-trauma',
  dept: 'casualty',
  title: 'Pelvic Ring Injury — Emergency Management',
  summary: 'Suspect in high-energy blunt trauma; apply a binder centred on the greater trochanters; resuscitate; urgent haemorrhage control.',
  aliases: ['pelvic fracture', 'pelvic binder', 'open book', 'APC', 'lateral compression', 'vertical shear', 'Young-Burgess', 'pelvis'],
  tags: ['trauma', 'haemorrhage', 'shock', 'binder', 'pelvis'],
  region: 'Pelvis',
  order: 4,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: ['Confirm local definitive haemorrhage-control pathway (angioembolisation, pre-peritoneal packing, external fixation) and who to call.']
  },
  references: ['nice-ng39', 'atls11', 'bonner2011', 'burgess1990', 'rockwood10'],
  related: ['primary-survey', 'polytrauma', 'secondary-survey', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'redflag', title: 'Do not', items: [
          'Repeatedly "spring" or rock the pelvis to test stability — it can dislodge clot.',
          'Place the binder over the iliac crests — it is ineffective there.',
          'Catheterise before urethral injury is excluded if there is blood at the meatus or perineal haematoma.'
        ] }
      ],
      quick: [
        { t: 'list', items: [
          'Suspect after high-energy blunt trauma, especially with shock.',
          'If active bleeding from a pelvic fracture is suspected: apply a purpose-made pelvic binder (NICE NG39); improvise (sheet) only if a purpose-made binder does not fit.',
          'Centre the binder over the greater trochanters (Bonner et al., 2011).',
          'Resuscitate; activate major haemorrhage protocol per local policy; tranexamic acid within 3 hours of injury (NICE NG39).',
          'Look for associated injuries: urethra/bladder, rectum, vagina (open pelvic fracture), lumbosacral nerve roots.'
        ] }
      ],
      refs: ['nice-ng39', 'bonner2011']
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'The pelvic ring is a bony ring held together by strong posterior ligaments (sacroiliac, sacrospinous, sacrotuberous) and the anterior symphysis. A ring usually breaks in at least two places.',
          why: 'Most pelvic bleeding is venous (presacral plexus) and from fracture surfaces. An "open book" injury increases the pelvic volume, so blood can keep collecting without a tamponade effect.',
          principles: [
            'Closing the ring reduces pelvic volume, re-opposes fracture surfaces and helps tamponade venous bleeding.',
            'The binder must act at the level of the greater trochanters to close the ring effectively.',
            'Arterial bleeding (often from internal iliac branches) may need angioembolisation; venous bleeding may need pre-peritoneal packing.'
          ],
          application: 'Place the binder early — before CT — when pelvic bleeding is suspected. Internally rotating and strapping the knees/feet together can help reduction.',
          correlation: 'Lateral compression injuries already have a reduced pelvic volume; a binder is still commonly applied in the shocked patient but over-compression should be avoided — ask the orthopaedic consultant about binder tension once imaging shows the pattern.'
        } }
      ],
      refs: ['bonner2011', 'rockwood10']
    },
    {
      id: 'assessment',
      kind: 'assessment',
      title: 'Clinical Assessment',
      quick: [
        { t: 'list', items: [
          'Mechanism: high-energy blunt trauma, fall from height, pedestrian vs vehicle, crush.',
          'Pain in pelvis, groin, back; inability to bear weight.',
          'Leg length discrepancy or rotation without a limb fracture.',
          'Perineal, scrotal or labial haematoma; flank bruising.',
          'Blood at the urethral meatus, rectal or vaginal bleeding (possible open fracture).',
          'Lower limb neurology (lumbosacral plexus, L5/S1 roots).'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Clinical examination for stability is unreliable and potentially harmful. Imaging (pelvic X-ray in resuscitation or trauma CT) defines the injury. A binder can reduce an open-book injury so well that the X-ray in the binder looks near-normal: remember that the binder may hide the injury.' }
      ]
    },
    {
      id: 'binder',
      kind: 'management',
      title: 'Applying a Pelvic Binder',
      quick: [
        { t: 'steps', items: [
          { title: 'Remove objects from pockets', text: 'Prevent pressure areas under the binder.' },
          { title: 'Slide the binder under the knees', text: 'Then "saw" it up to the level of the greater trochanters with minimal patient movement.' },
          { title: 'Centre on the greater trochanters', text: 'Not on the iliac crests or the abdomen.' },
          { title: 'Tighten per manufacturer instructions', text: 'Bring the feet/knees together and internally rotate if appropriate.' },
          { title: 'Document time of application', text: 'Recheck skin, distal pulses and ongoing haemodynamics.' }
        ] },
        { t: 'figure', asset: 'fig-pelvic-binder' }
      ],
      detailed: [
        { t: 'p', text: 'Bonner et al. (2011) showed that binders placed higher than the greater trochanters reduced unstable pelvic ring injuries less well. Prolonged binder use risks pressure injury; plan definitive stabilisation and check the skin regularly. Removal of a binder is a consultant decision made after imaging, with blood available.' }
      ],
      refs: ['bonner2011', 'nice-ng39']
    },
    {
      id: 'classification',
      kind: 'classification',
      title: 'Classification — Young-Burgess (mechanism-based)',
      quick: [
        { t: 'table', head: ['Type', 'Mechanism / pattern'], rows: [
          ['LC (I–III)', 'Lateral compression: pubic rami fractures (often horizontal) with sacral / iliac compression injury'],
          ['APC (I–III)', 'Anteroposterior compression: symphysis widening; increasing posterior (SI) ligament disruption from I to III ("open book")'],
          ['VS', 'Vertical shear: vertical displacement of a hemipelvis — highly unstable'],
          ['CM', 'Combined mechanism']
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Burgess et al. (1990) linked the injury mechanism to resuscitation needs; higher grades of APC and LC injuries are associated with greater haemorrhage. The Tile classification (stability-based) is covered in the classifications toolkit (planned phase 7).' }
      ],
      refs: ['burgess1990']
    },
    {
      id: 'pathway',
      kind: 'pathway',
      title: 'Decision Pathway',
      quick: [
        { t: 'flow', flow: {
          id: 'flow-pelvis',
          title: 'Suspected pelvic bleeding',
          start: 's',
          refs: ['nice-ng39', 'atls11'],
          nodes: [
            { id: 's', kind: 'start', text: 'High-energy blunt trauma; pelvic injury suspected.', next: 'shock' },
            { id: 'shock', kind: 'decision', text: 'Active bleeding / shock suspected?', yes: 'binder', no: 'img' },
            { id: 'binder', kind: 'action', warn: true, text: 'Pelvic binder at greater trochanters now. Resuscitate; major haemorrhage protocol; TXA within 3 h.', next: 'resp' },
            { id: 'resp', kind: 'decision', text: 'Responds to resuscitation?', yes: 'img', no: 'hc' },
            { id: 'hc', kind: 'end', warn: true, text: 'Urgent haemorrhage control per local pathway: laparotomy if abdominal source, angioembolisation, pre-peritoneal packing ± external fixation. Led by the trauma team leader and orthopaedic consultant.' },
            { id: 'img', kind: 'end', text: 'Trauma CT per protocol; orthopaedic consultant plan for definitive stabilisation.' }
          ]
        } }
      ]
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A man has a high-energy pelvic injury, BP 80 systolic, pulse 120, poor urine output, still unstable after 2 to 4 litres of saline. Chest X-ray and FAST are negative. What next?', options: ['Wait for CT', 'Pelvic binder at the greater trochanters now, blood, and call the on-call orthopaedic consultant and trauma team', 'Log-roll and examine the pelvis repeatedly', 'Iliosacral screws'], answer: 1, explain: 'The pelvis is the likely source once chest and abdomen are cleared. Binder first, then haemorrhage control per pathway. The AAOS 2015 review reserves angiography for haemodynamic instability without major chest, abdominal or limb bleeding and without a mechanical instability that a binder or fixator can control first, and refractory to about 4 litres of transfusion.' },
          { q: 'An iliosacral screw placed too far forward of the S1 body risks injury to which structure?', options: ['Sciatic nerve', 'L5 nerve root', 'Femoral artery', 'Bladder'], answer: 1, explain: 'Screws anterior to S1 endanger the L5 root. Read the iliac cortical density and sacral alar slope on the inlet and outlet views. Source: AAOS 2015 trauma review (Osgood).' },
          { q: 'Which definitive plan matches the Young-Burgess pattern per the AAOS 2015 review?', options: ['AP I: ORIF anterior and posterior', 'LC I: non-operative, partial or as-tolerated weight bearing', 'AP III: non-operative', 'LC III: nonoperative'], answer: 1, explain: 'LC I non-operative; LC II posterior ORIF or non-operative; LC III anterior and bilateral posterior ORIF; AP I non-operative; AP II anterior ORIF; AP III and vertical shear anterior and posterior ORIF.' }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Shock + high-energy mechanism → binder early, at the greater trochanters.',
          'Don\'t spring the pelvis.',
          'Look for urethral, rectal and vaginal injury (open fracture).',
          'Non-responder → urgent haemorrhage control pathway.'
        ] }
      ]
    }
  ]
};
