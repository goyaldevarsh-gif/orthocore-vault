import type { Topic } from '../types';
import { DRAFT } from '../review';

export const primarySurvey: Topic = {
  id: 'primary-survey',
  dept: 'casualty',
  title: 'Initial Assessment & Primary Survey (ATLS)',
  summary: 'Systematic first-hour approach: catastrophic bleeding, airway, breathing, circulation, disability, exposure.',
  aliases: ['ATLS', 'xABCDE', 'ABCDE', 'primary survey', 'trauma assessment', 'triage', 'initial assessment', 'trauma call'],
  tags: ['trauma', 'resuscitation', 'emergency', 'polytrauma'],
  levels: ['JR1', 'JR2', 'JR3', 'SR'],
  order: 1,
  startHere: true,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: [
      'Confirm sequence and wording against the ATLS 11th edition manual (2025).',
      'Confirm local trauma-team activation criteria and massive haemorrhage protocol.'
    ]
  },
  references: ['atls11', 'atls10', 'nice-ng39', 'crash2', 'mutschler2013'],
  related: ['secondary-survey', 'polytrauma', 'pelvic-trauma', 'spinal-injury', 'open-fractures', 'emergency-immobilisation', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Educational reference only. In a real trauma call, follow the trauma team leader, your institution\'s trauma protocol and the current ATLS course manual.' }
      ],
      quick: [
        { t: 'p', text: 'Treat the greatest threat to life first. Find and treat each life threat as you meet it, then move on. Reassess after every intervention and whenever the patient changes.' },
        { t: 'list', items: [
          'x — eXsanguinating external haemorrhage',
          'A — Airway with restriction of cervical spine motion',
          'B — Breathing and ventilation',
          'C — Circulation and haemorrhage control',
          'D — Disability (neurological status)',
          'E — Exposure and environment (prevent hypothermia)'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'The primary survey is a prioritised sequence, not a checklist to finish before acting. It is ordered by how quickly each problem kills: catastrophic bleeding and airway obstruction kill in minutes, hypoxia shortly after, then haemorrhagic shock, then expanding intracranial lesions.' },
        { t: 'p', text: 'The ATLS 11th edition (2025) places control of catastrophic external haemorrhage ("x") before the airway, because uncontrolled haemorrhage is the leading cause of preventable trauma death. In a team, these steps run in parallel; alone, you work through them in order.' },
        { t: 'p', text: 'The orthopaedic resident\'s role in the primary survey is usually in C: controlling limb haemorrhage, applying a pelvic binder, and realigning and splinting long-bone fractures to reduce blood loss and pain. Limb injuries must not distract the team from airway, breathing and circulation.' }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Trauma deaths cluster around predictable, time-critical mechanisms: obstruction of the airway, failure of ventilation, and loss of circulating volume. The primary survey looks for these in the order in which they kill.',
          why: 'A resident who jumps to the obvious deformed limb can miss a tension pneumothorax or an unstable pelvis. The sequence protects you from distraction.',
          principles: [
            'Treat first what kills first.',
            'A definitive diagnosis is not needed to start treatment (for example, a binder for suspected pelvic bleeding).',
            'A detailed history is not needed to begin the assessment.',
            'Reassess: every intervention and every change in the patient sends you back to x/A.'
          ],
          application: 'On arrival, speak to the patient. A patient who answers clearly in full sentences has, for now, a patent airway, enough breath to speak, and enough cerebral perfusion to answer. That single question screens A, B, C and D in seconds.',
          correlation: 'Haemorrhagic shock from pelvic or long-bone injuries is where orthopaedics enters the primary survey. Mechanical stabilisation (binder, traction splint, realignment) reduces bleeding from bone ends and venous plexuses.'
        } }
      ]
    },
    {
      id: 'pathway',
      kind: 'pathway',
      title: 'Decision Pathway',
      quick: [
        { t: 'flow', flow: {
          id: 'flow-primary',
          title: 'Primary survey (x→A→B→C→D→E)',
          start: 's',
          refs: ['atls11', 'nice-ng39'],
          nodes: [
            { id: 's', kind: 'start', text: 'Trauma patient arrives. Team leader allocates roles. Handover (e.g. ATMIST) while the patient is assessed.', next: 'x' },
            { id: 'x', kind: 'decision', text: 'Catastrophic external bleeding?', yes: 'x1', no: 'a' },
            { id: 'x1', kind: 'action', warn: true, text: 'Direct pressure. If it fails on a limb: tourniquet. Consider haemostatic dressing / packing for junctional wounds.', detail: 'NICE NG39 recommends a tourniquet in major limb trauma if direct pressure has failed to control life-threatening haemorrhage. Note the time of application.', next: 'a' },
            { id: 'a', kind: 'decision', text: 'Airway patent and protected? (Talking normally = yes for now)', yes: 'b', no: 'a1' },
            { id: 'a1', kind: 'action', warn: true, text: 'Call anaesthesia. Suction, jaw thrust, adjuncts; definitive airway if needed. Restrict cervical spine motion.', next: 'b' },
            { id: 'b', kind: 'decision', text: 'Breathing adequate? (RR, SpO₂, chest movement, air entry, percussion)', yes: 'c', no: 'b1' },
            { id: 'b1', kind: 'action', warn: true, text: 'Oxygen. Look for and treat tension pneumothorax, open pneumothorax, massive haemothorax, flail segment.', next: 'c' },
            { id: 'c', kind: 'decision', text: 'Signs of shock? (HR, BP, CRT, skin, consciousness, lactate)', yes: 'c1', no: 'd' },
            { id: 'c1', kind: 'action', warn: true, text: 'Find the source: floor (external), chest, abdomen, pelvis, long bones. Two large-bore IV/IO lines, bloods and crossmatch, activate major haemorrhage protocol per local policy.', detail: 'Pelvis: apply a binder if pelvic bleeding is suspected. Long bones: realign and splint. NICE NG39: restrictive volume resuscitation until haemorrhage control; IV tranexamic acid as soon as possible in active or suspected bleeding, not beyond 3 hours after injury.', next: 'd' },
            { id: 'd', kind: 'action', text: 'D: GCS (record E, V, M separately), pupils, glucose, limb movement / lateralising signs.', next: 'e' },
            { id: 'e', kind: 'action', text: 'E: Fully expose, log-roll with spinal precautions, look at the back. Then cover and warm.', next: 'r' },
            { id: 'r', kind: 'decision', text: 'Patient stable after primary survey and adjuncts?', yes: 'end1', no: 'end2' },
            { id: 'end1', kind: 'end', text: 'Proceed to secondary survey and definitive imaging (e.g. trauma CT per protocol).' },
            { id: 'end2', kind: 'end', warn: true, text: 'Re-start at x. Escalate to senior / theatre / interventional radiology for haemorrhage control. Do not send an unstable patient to CT without the team leader\'s decision.' }
          ]
        } }
      ]
    },
    {
      id: 'steps',
      kind: 'assessment',
      title: 'Primary Survey — Step by Step',
      quick: [
        { t: 'steps', items: [
          { title: 'x — Catastrophic haemorrhage', text: 'Direct pressure → tourniquet (limbs) → packing/haemostatic dressing (junctional). Write the tourniquet time.' },
          { title: 'A — Airway + cervical spine', text: 'Speak to the patient. Look for obstruction, foreign body, facial/neck injury, noisy breathing. Jaw thrust (not head tilt), suction, adjuncts. Manual in-line stabilisation if the collar must come off.' },
          { title: 'B — Breathing', text: 'Expose chest. RR, SpO₂, trachea, chest expansion, percussion, air entry. Treat life-threatening chest injuries immediately.' },
          { title: 'C — Circulation', text: 'HR, BP, CRT, skin, mental state. Two large-bore IV/IO. Bloods: FBC, crossmatch, coagulation, VBG/lactate, pregnancy test where relevant. Sources: floor, chest, abdomen, pelvis, long bones.' },
          { title: 'D — Disability', text: 'GCS (E, V, M), pupils, blood glucose, gross motor in all four limbs.' },
          { title: 'E — Exposure', text: 'Remove all clothing, log-roll, inspect back and perineum. Prevent hypothermia: warm blankets, warmed fluids, warm room.' }
        ] }
      ],
      safety: [
        { t: 'redflag', title: 'Life-threatening — act immediately', items: [
          'Tension pneumothorax: distress, hypotension, absent breath sounds, hyper-resonance — decompress; do not wait for X-ray.',
          'Haemodynamic instability with a suspected pelvic fracture — binder now.',
          'Falling GCS or unequal pupils — senior + neurosurgical input.',
          'Uncontrolled limb haemorrhage — tourniquet if direct pressure fails.'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Airway. Patients with a GCS of 8 or less usually need a definitive airway (ATLS). Assume a cervical spine injury in any patient with significant blunt trauma until it is excluded, and restrict spinal motion while the airway is managed.' },
        { t: 'p', text: 'Breathing. ATLS 10th edition recommends needle decompression of a tension pneumothorax in adults at the 4th/5th intercostal space just anterior to the mid-axillary line, because the chest wall there is thinner than at the 2nd intercostal space in many adults. Follow the current manual and local practice.' },
        { t: 'p', text: 'Circulation. Hypotension is a late sign: young patients compensate with tachycardia and vasoconstriction until a large volume has been lost. Elderly patients, beta-blocked patients and athletes may not mount a tachycardia. The Shock Index (HR ÷ systolic BP) is a quick bedside guide to transfusion need.' },
        { t: 'tool', tool: 'shock-index', label: 'Open the Shock Index calculator' },
        { t: 'p', text: 'Volume. NICE NG39 recommends a restrictive approach to volume resuscitation until haemorrhage is controlled, and in adults with active bleeding a 1:1 ratio of plasma to red cells. Large volumes of crystalloid dilute clotting factors and worsen acidosis and hypothermia.' },
        { t: 'p', text: 'Tranexamic acid. CRASH-2 showed reduced all-cause mortality when tranexamic acid was given to bleeding trauma patients, with the benefit seen when started early. NICE NG39 advises IV tranexamic acid as soon as possible in major trauma with active or suspected bleeding, and not more than 3 hours after injury unless there is evidence of hyperfibrinolysis. Dose and route: follow your local major haemorrhage protocol.' },
        { t: 'p', text: 'Disability. Record the GCS as its three components (for example E3 V4 M5) rather than only a total; the motor score carries the most prognostic weight.' },
        { t: 'tool', tool: 'gcs', label: 'Open the GCS calculator' }
      ],
      refs: ['atls11', 'atls10', 'nice-ng39', 'crash2']
    },
    {
      id: 'adjuncts',
      kind: 'investigations',
      title: 'Adjuncts to the Primary Survey',
      quick: [
        { t: 'list', items: [
          'Continuous monitoring: ECG, SpO₂, BP, RR, temperature; end-tidal CO₂ if intubated.',
          'Arterial or venous blood gas with lactate and base deficit.',
          'Urinary catheter to monitor output — but not if urethral injury is suspected (blood at the meatus, perineal haematoma) until assessed.',
          'Gastric tube when indicated — avoid the nasal route if a base-of-skull fracture is suspected.',
          'Chest and pelvic X-ray in the resuscitation room when they will change immediate management.',
          'eFAST to look for free fluid and pneumothorax.'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'NICE NG39 recommends whole-body CT (a vertex-to-toes scanogram followed by CT from vertex to mid-thigh) for adults with blunt major trauma and suspected multiple injuries. It advises against routine whole-body CT in children under 16. The decision to move a patient to CT belongs to the team leader and depends on haemodynamic response.' }
      ],
      refs: ['nice-ng39', 'atls11']
    },
    {
      id: 'checklist',
      kind: 'checklist',
      title: 'Primary Survey Checklist',
      quick: [
        { t: 'checklist', id: 'cl-primary', title: 'Tick as you go (resets per patient)', items: [
          'Catastrophic external haemorrhage controlled (tourniquet time written)',
          'Airway patent / secured; cervical spine motion restricted',
          'Breathing assessed; oxygen given; chest life-threats excluded or treated',
          'Two large-bore IV/IO access; bloods and crossmatch sent',
          'Shock source considered: floor, chest, abdomen, pelvis, long bones',
          'Pelvic binder applied if pelvic bleeding suspected',
          'Long-bone fractures realigned and splinted; distal pulses rechecked',
          'GCS (E, V, M), pupils and glucose recorded',
          'Fully exposed and log-rolled; hypothermia prevented',
          'Adjuncts done: monitoring, gas, catheter (if no urethral injury), eFAST / X-rays',
          'Senior informed; plan for imaging / theatre agreed'
        ] }
      ]
    },
    {
      id: 'shock-classes',
      kind: 'detail',
      title: 'Haemorrhagic Shock — Physiology',
      detailed: [
        { t: 'concept', c: {
          understand: 'Losing circulating volume lowers venous return and stroke volume. Baroreceptors respond with tachycardia and vasoconstriction, so blood pressure is maintained until compensation fails.',
          why: 'A normal blood pressure does not mean a normal circulating volume. Pulse pressure narrowing, tachycardia, delayed capillary refill, anxiety and a rising lactate or base deficit appear earlier.',
          principles: [
            'Oxygen delivery = cardiac output × arterial oxygen content. Both fall in haemorrhage.',
            'Tissue hypoperfusion → anaerobic metabolism → lactate and base deficit.',
            'The lethal triad — hypothermia, acidosis and coagulopathy — each worsens the others.'
          ],
          application: 'Treat the cause (stop the bleeding) rather than the number (blood pressure). In orthopaedic terms: binder for the pelvis, realign and splint the femur, pressure or tourniquet for open wounds.'
        } },
        { t: 'table', caption: 'Classic ATLS classes of haemorrhage (ATLS 10th ed., estimated adult blood loss). A teaching guide: patients do not move neatly through classes.', head: ['Class', 'Blood loss', 'Typical findings'], rows: [
          ['I', 'Up to 15%', 'Minimal physiological change'],
          ['II', '15–30%', 'Tachycardia, narrowed pulse pressure; BP usually maintained'],
          ['III', '31–40%', 'Tachycardia, fall in systolic BP, reduced urine output, altered mental state'],
          ['IV', '>40%', 'Marked tachycardia, marked hypotension, negligible urine output, depressed consciousness']
        ] },
        { t: 'evidence', text: 'The ATLS class table is a teaching simplification; studies using trauma registries have shown that many patients do not fit one class. Base deficit and the Shock Index have been proposed as alternatives (see Shock Index calculator).' }
      ],
      refs: ['atls10', 'mutschler2013']
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Being distracted by an obvious limb deformity before the airway and circulation are secure.',
          'Reassured by a normal blood pressure in a young tachycardic patient.',
          'Forgetting the pelvis and the back — never log-rolled, never examined.',
          'Repeatedly "springing" the pelvis to test stability — this can dislodge clot.',
          'Leaving the patient exposed and cold after examination.',
          'Not reassessing after an intervention or a change in condition.'
        ] }
      ]
    },
    {
      id: 'quiz',
      kind: 'detail',
      title: 'Test Your Understanding',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'A 24-year-old motorcyclist has HR 128, BP 112/88, and a deformed thigh. What is the most appropriate interpretation?',
            options: ['Haemodynamically normal — BP is normal', 'Compensated shock — tachycardia and narrowed pulse pressure', 'Neurogenic shock', 'Pain response only; treat with analgesia and reassess tomorrow'],
            answer: 1,
            explain: 'Young patients maintain systolic BP until late. Tachycardia and a narrow pulse pressure (24 mmHg here) suggest significant volume loss. A femoral shaft fracture alone can lose more than a litre. Look for other sources and resuscitate.'
          },
          {
            q: 'Why does the ATLS 11th edition put "x" before "A"?',
            options: ['Airway is less important in trauma', 'Catastrophic external bleeding can kill in minutes and is the leading cause of preventable trauma death', 'To speed up CT', 'Because tourniquets are always required'],
            answer: 1,
            explain: 'Exsanguination from external haemorrhage can be fatal faster than most airway problems, and is quickly controllable with pressure or a tourniquet.'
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
          'x → A → B → C → D → E; treat as you find; reassess often.',
          'Hypotension is late. Tachycardia, narrowed pulse pressure and rising lactate are earlier.',
          'Orthopaedic contribution in C: binder, splint, realign, control bleeding.',
          'Tranexamic acid early in bleeding trauma, not beyond 3 hours (NICE NG39).'
        ] }
      ]
    }
  ]
};
