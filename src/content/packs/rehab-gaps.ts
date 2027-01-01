import type { Pack } from './kit';
import { ifthen } from './kit';
import { mk } from './rehab-pathology';

const L = (to: string, label: string, sub: string): [string, string, string] => [to, label, sub];
const SCH = (rule: string) => `Courtesy: schematic drawn for this app, because no sourced figure could be used. Rule from ${rule}`;
const OVER = 'The surgeon\u2019s or therapist\u2019s plan overrides this page.';

export const REHAB_GAP_PACKS: Pack[] = [
  /* ------------------------------------------------------------ stairs and crutch technique */
  mk({
    id: 'rehab-crutch-stairs-guide', title: 'Crutch Walking and Stairs: How to Teach It', place: 'rehabAidsWalk', badge: 'NHS and hospital leaflets',
    basis: 'West Suffolk NHS leaflet 5300-3 (stairs, non-weight-bearing), Nationwide Children\u2019s crutch page, and the fit rules already on the fitting page',
    from: 'West Suffolk NHS Foundation Trust physiotherapy leaflet 5300-3 (2021); Alder Hey leaflet PIAG 385 (partial weight-bearing, 2025); Nationwide Children\u2019s Hospital Helping Hands crutch walking page; Bradley and Hernandez, Am Fam Physician 2011 (fit).', refs: ['wsh-stairs-nwb', 'nch-crutch', 'alderhey-pwb', 'bradley-2011-aafp-devices', 'cintean-2020-pwb'],
    summary: 'The crutch gait for each weight-bearing order, stairs up and down non-weight-bearing (good leg up, bad leg down), with and without a rail, and the teach-and-test check before discharge',
    aliases: ['how to use crutches', 'crutch stairs', 'stairs with crutches', 'up with the good down with the bad', 'three point gait', 'non weight bearing crutch walking', 'partial weight bearing crutch gait', 'swing to gait', 'crutch training', 'stairs after fracture', 'stairs after surgery', 'sitting on stairs bumping', 'carrying crutch on stairs', 'baisakhi se seedhi kaise chadhein', 'crutch se chalna kaise sikhayein', 'seedhi par crutch'],
    tagline: 'Up with the good leg, down with the bad. The aid always goes first going down and last going up. Teach it, watch the patient do one flight, and only then discharge.',
    stats: [
      ['Up: good', 'Going up, the GOOD leg leads', 'ok', 'West Suffolk leaflet 5300-3: hop onto the step with the good leg, then bring the aid up.'],
      ['Down: bad', 'Going down, the aid and the BAD (operated) leg lead', 'op', 'West Suffolk leaflet 5300-3: aid on the step first, operated leg in front, then lower the good leg.'],
      ['2 fingers', 'Gap between armpit and crutch pad', 'info', 'Nationwide Children\u2019s: weight goes through the hands, not the armpit.'],
      ['37.5%', 'Could not keep to a partial weight limit', 'warn', 'Cintean 2020 (already on the aid-choosing page): teach and test, do not rely on the order alone.']
    ],
    look: [
      ['Which order did you write: non-weight-bearing, touch-down, partial or as tolerated? The gait follows the order.', 'Nationwide Children\u2019s: the four terms.'],
      ['Is there a rail, one side or both? Are there stairs at home, and how many?', 'West Suffolk leaflet: with a rail use it and one crutch; without, two crutches.']
    ],
    act: [
      ['Teach the flat-ground gait first, then stairs. Partial weight-bearing: crutches forward, step the affected leg to them, then push through the arms and step the unaffected leg to meet it.', 'Alder Hey leaflet PIAG 385.'],
      ['Stairs up: weight on the aid or rail, good leg up first, then the aid and the bad leg. Stairs down: aid down first, bad leg, then the good leg.', 'West Suffolk leaflet 5300-3.'],
      ['Ask someone to carry the second crutch, or hold both crutches in one hand like a T when using the rail. Never throw a crutch up or down the stairs.', 'West Suffolk leaflet 5300-3.']
    ],
    flags: [
      ['Leaning on the armpit pad causes tingling, numbness and nerve injury. Weight goes through the hands.', 'Nationwide Children\u2019s; Bradley 2011.'],
      ['A patient who cannot do a full step-up with supervision should not go home to stairs alone.', 'Our reading, source to confirm.']
    ],
    numbers: ['Up: good leg first', 'Down: aid and bad leg first', 'Two fingers under the armpit', 'Check rubber tips every few days'],
    key: [
      ['Going up, the strong (good) leg does the lifting, so it goes first. Going down, the strong leg lowers the body, so the aid and the bad leg go first.', 'West Suffolk leaflet 5300-3.'],
      ['Write the weight-bearing term in full (non-weight-bearing, touch-down, partial, as tolerated). Touch-down means the foot may rest very lightly on the floor and no weight goes through the leg.', 'Nationwide Children\u2019s.'],
      ['Use the fit rules on the height page. Keep rubber tips on and replace them when worn.', 'Nationwide Children\u2019s; Bradley 2011.'],
      ['Partial weight-bearing is hard to obey. Insole studies show many patients exceed the limit, so watch a demonstration.', 'Cintean 2020.']
    ],
    allow: ['Crutch training before discharge', 'One rail plus one crutch if a rail exists', 'Bed and toilet on the ground floor if stairs are unsafe'], avoid: ['Armpit leaning', 'Throwing a crutch up the stairs', 'Rugs, wet floors and loose shoes', 'Going home untested'],
    mistakes: [
      ['Up with the bad leg, down with the good leg', 'The weak leg ends up taking the body weight on the step.', 'Up with the good, down with the bad: say it aloud during teaching.'],
      ['Discharging on the order alone', 'Teaching on paper is not the same as doing one flight safely.', 'Watch the patient do one flight with a therapist or nurse.'],
      ['Crutches too long', 'Pressure in the armpit and nerve injury.', 'Two finger-widths under the armpit and the handle at the wrist crease.']
    ],
    phases: [
      ['Non-weight-bearing', 'Crutches and the bad leg forward together, held off the floor, then the good leg steps through (our reading of the three-point gait, source to confirm). Stairs: hop up on the good leg with the aid; going down aid first, then the good leg lowers onto the same step.', 'West Suffolk leaflet 5300-3; Nationwide Children\u2019s.'],
      ['Partial weight-bearing', 'Crutches forward, affected leg to them, then the unaffected leg to meet the affected leg. Stairs up: one hand on the rail and the crutch in the other, good leg up first, then the crutch. Stairs down: crutch down first, affected leg kept out in front, then the good leg down to the same step.', 'Alder Hey leaflet PIAG 385.'],
      ['As tolerated', 'Not given in the leaflets read: follow the physiotherapist\u2019s instruction for dropping one aid and then both. Source to confirm.', 'Source to confirm.']
    ],
    fig: ['rh-crutch-stairs', 'Stairs on crutches: good leg up first, aid and bad leg down first.', SCH('West Suffolk NHS leaflet 5300-3.')],
    facts: [['Non-weight-bearing means no weight at all on the leg; touch-down means the foot rests on the floor with no weight through the leg.', 'Nationwide Children\u2019s.']],
    extra: [
      ifthen('Which one, and when', [
        ['Non-weight-bearing, rail on one side', 'Rail in one hand, one crutch in the other, hop with the good leg.', 'West Suffolk leaflet 5300-3.'],
        ['Non-weight-bearing, no rail', 'Two crutches, aid and good leg as taught by the therapist.', 'West Suffolk leaflet 5300-3.'],
        ['Cannot balance or push up on the good leg', 'Do not send home to stairs: walker or wheelchair, ground-floor bed, or therapist review.', 'Our reading, source to confirm.'],
        ['Partial weight-bearing with a measured limit', 'Teach with scales or a demonstration, then test.', 'Cintean 2020; Alder Hey leaflet PIAG 385.']
      ], 'West Suffolk NHS leaflet 5300-3; Nationwide Children\u2019s; Cintean 2020.')
    ],
    verify: ['The stairs rule and carrying advice are from one NHS leaflet; the weight-bearing terms and armpit advice are from one children\u2019s hospital page. The partial weight-bearing gait and stairs are from the Alder Hey leaflet PIAG 385 (2025). The non-weight-bearing swing pattern and the as-tolerated progression are not given in the leaflets read and stay source to confirm.', 'No sitting-and-bumping technique and no numbers for step height were found in the leaflets read.', OVER],
    links: [L('/topic/rehab-aids-size-guide', 'Setting the height of a cane, walker or crutch', 'Fit before you teach'), L('/topic/rehab-aids-choose-guide', 'Choosing a walking aid', 'Crutch, walker, cane or chair'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write weight-bearing')]
  }),

  /* ------------------------------------------------------------ CRPS */
  mk({
    id: 'rehab-crps-guide', title: 'CRPS After Fracture or Surgery: Spot It and Act Early', place: 'rehabPathUpper', badge: 'Two open-access reviews, source to confirm',
    basis: 'Pess\u00f4a 2024 (Cureus) and Abd-Elsayed 2024 (Ann Med), both CC BY 4.0: Budapest criteria, early treatment, vitamin C',
    from: 'Pess\u00f4a BL et al. Cureus 2024;16(12):e76324 (PMC11756781); Abd-Elsayed A et al. Ann Med 2024;56(1):2334398 (PMC10993759).', refs: ['pessoa-2024-crps', 'abdelsayed-2024-crps', 'zollinger-2007-vitc', 'aim-2017-vitc'],
    summary: 'Complex regional pain syndrome after a fracture or operation: Budapest criteria, what to look for at each visit, early physio, mirror therapy and graded motor imagery, vitamin C, and when to refer',
    aliases: ['CRPS', 'complex regional pain syndrome', 'reflex sympathetic dystrophy', 'RSD', 'Sudeck atrophy', 'algodystrophy', 'causalgia', 'Budapest criteria', 'pain out of proportion after fracture', 'stiff swollen hand after fracture', 'vitamin C after wrist fracture', 'mirror therapy', 'graded motor imagery', 'allodynia after cast', 'hyperalgesia', 'plaster ke baad dard aur sujan'],
    tagline: 'Pain out of proportion, a swollen, shiny, stiff, colour-changed limb after a fracture or operation: think CRPS, start movement early, and do not wait for the bone scan.',
    stats: [
      ['3 of 4', 'Symptom groups needed (at least one symptom in each)', 'op', 'Pess\u00f4a 2024, Table 1 (Budapest clinical criteria): sensory, vasomotor, sudomotor/oedema, motor/trophic.'],
      ['2 of 4', 'Sign groups needed at the visit', 'op', 'Pess\u00f4a 2024, Table 1: at least one sign in two or more groups.'],
      ['99% / 68%', 'Sensitivity and specificity of the Budapest criteria', 'info', 'Pess\u00f4a 2024: against other neuropathic pain.'],
      ['500 mg, 50 days', 'Vitamin C after wrist fracture (trial dose and duration)', 'info', 'Zollinger 2007: 200, 500 and 1500 mg a day for 50 days; only 500 and 1500 mg cut CRPS (2% against 10% with placebo). Aim 2017 meta-analysis: 500 mg for 50 days. Evidence moderate, not conclusive.']
    ],
    look: [
      ['Is the pain out of proportion to the injury, and is it getting worse rather than better after week 2 to 4?', 'Pess\u00f4a 2024: criterion 1, continuing pain disproportionate to the inciting event.'],
      ['Ask the four symptom groups (touch pain, colour or temperature change, swelling or sweating, stiffness or trophic change) and check the matching signs at the visit, comparing with the other limb.', 'Pess\u00f4a 2024, Table 1.'],
      ['Rule out a better explanation: infection, a tight cast, a nerve injury, compartment syndrome, thrombosis, loosening or malunion.', 'Pess\u00f4a 2024: criterion 4, no other diagnosis explains it better.']
    ],
    act: [
      ['Diagnose on the clinical Budapest criteria. Do not wait for an X-ray or bone scan to start treatment.', 'Pess\u00f4a 2024; Abd-Elsayed 2024 (bone scan only guides bisphosphonates).'],
      ['Start physical or occupational therapy early to keep movement and prevent contracture. Mirror therapy and graded motor imagery are described as first-line.', 'Pess\u00f4a 2024.'],
      ['If it does not settle on early therapy: one drug at a time (a bisphosphonate if the bone scan is abnormal), then pain team. Invasive options only in expert centres.', 'Pess\u00f4a 2024; Abd-Elsayed 2024.']
    ],
    flags: [
      ['Burning pain, swelling and colour change within weeks of a cast or operation, in a limb that should be improving.', 'Pess\u00f4a 2024, Budapest criteria.'],
      ['A patient who stops moving the limb because it hurts. Immobility feeds CRPS, so keep all free joints moving.', 'Pess\u00f4a 2024: therapy should start promptly to preserve range and prevent contractures.']
    ],
    numbers: ['Symptoms: 3 of 4 groups', 'Signs: 2 of 4 groups', 'Start movement early'],
    key: [
      ['The Budapest clinical criteria need four things: continuing pain out of proportion to the injury; at least one symptom in three of four groups; at least one sign in two or more groups; and no better alternative diagnosis.', 'Pess\u00f4a 2024, Table 1.'],
      ['The four groups are sensory (hyperalgesia, allodynia), vasomotor (temperature or colour change), sudomotor and oedema (swelling, sweating), and motor and trophic (stiffness, weakness, tremor, hair, nail and skin change).', 'Pess\u00f4a 2024, Table 1.'],
      ['Research criteria ask for a symptom in all four groups; the clinical criteria ask for three.', 'Abd-Elsayed 2024 (tabulated as all four); Pess\u00f4a 2024 (three of four).'],
      ['Tell the patient early: this is a real nerve and pain-system condition, movement and desensitising help, and the limb must be used.', 'Our reading; Pess\u00f4a 2024 on early therapy.']
    ],
    allow: ['Movement of every joint the cast allows', 'Gentle touch and desensitising exercises', 'Mirror therapy and graded motor imagery with a therapist', 'Elevation against swelling'], avoid: ['Total immobilisation', 'Waiting for a bone scan to treat', 'Stacking several drugs at once', 'Telling the patient it is in the mind'],
    mistakes: [
      ['Calling it a slow recovery and waiting', 'Early therapy preserves movement and prevents contracture. Delay makes the stiff limb harder to rescue.', 'Apply the Budapest criteria at the first visit that pain is out of proportion.'],
      ['Waiting for the bone scan', 'The diagnosis is clinical. A bone scan only helps decide on a bisphosphonate.', 'Diagnose clinically and start movement therapy.'],
      ['Missing another cause', 'Infection, a tight cast or compartment syndrome can mimic it and need urgent action.', 'Exclude them first (criterion 4).']
    ],
    phases: [
      ['At the first doubtful visit', 'Ask the four symptom groups, examine the four sign groups, compare with the other limb, exclude infection, a tight cast and compartment syndrome.', 'Pess\u00f4a 2024, Table 1.'],
      ['Early', 'Refer for hand or physical therapy now. Mirror therapy, graded motor imagery, desensitisation, general exercise, gait retraining as suits the limb. Elevate for swelling.', 'Pess\u00f4a 2024.'],
      ['If not settling', 'Single-drug trials (for example a bisphosphonate if the bone scan is abnormal; gabapentin or a short tapered steroid course are described), psychology review, pain team.', 'Pess\u00f4a 2024; Abd-Elsayed 2024.'],
      ['Refractory', 'Sympathetic blocks, spinal cord or dorsal root ganglion stimulation, only in expert centres.', 'Pess\u00f4a 2024; Abd-Elsayed 2024.'],
      ['Prevention after wrist fracture', 'Vitamin C 500 mg a day for 50 days from the day of injury. Zollinger 2007 (416 patients): CRPS at 1 year 2% with 500 mg against 10% with placebo; 200 mg did not work. The Aim 2017 meta-analysis pooled 500 mg at RR 0.54, but one later trial (Ekrol 2014) found no benefit (8.2% against 8.3%), so the evidence is moderate and not conclusive.', 'Zollinger 2007; Aim 2017.'],
      ['Prevention after surgery', 'Vitamin C 500 mg to 1 g a day was studied after knee replacement, foot and ankle and shoulder surgery; no duration is given in that review. Not established: source to confirm.', 'Abd-Elsayed 2024.']
    ],
    fig: ['rh-crps-budapest', 'The Budapest clinical criteria in four boxes. All four must be met.', SCH('Pess\u00f4a 2024, Table 1 (CC BY 4.0).')],
    facts: [['CRPS affects women two to four times as often as men, and the upper and lower limbs about equally.', 'Pess\u00f4a 2024.']],
    extra: [
      ifthen('Which one, and when', [
        ['Pain out of proportion, 3 of 4 symptom groups and 2 of 4 signs, nothing else fits', 'Treat as CRPS now: early therapy, mirror therapy and graded motor imagery, then a single drug if needed.', 'Pess\u00f4a 2024.'],
        ['Same picture but fever, red wound, tight cast or a cold limb', 'Treat that first: infection, cast or vascular problem.', 'Pess\u00f4a 2024, criterion 4.'],
        ['Abnormal bone scan, not improving on therapy', 'Consider a bisphosphonate with the pain team.', 'Pess\u00f4a 2024.'],
        ['No improvement after months, disability growing', 'Refer to a pain centre; interventional options only there.', 'Abd-Elsayed 2024.']
      ], 'Pess\u00f4a 2024; Abd-Elsayed 2024.')
    ],
    verify: ['Two narrative reviews read online. They give the criteria and the treatment menu but no dosing for most drugs and no timeline. Vitamin C for wrist fracture: 500 mg for 50 days from Zollinger 2007 and the Aim 2017 meta-analysis (read as summaries, not the full trials); the benefit is not settled and nothing is established after other surgery.', 'The Budapest criteria are given as tabulated in Pess\u00f4a 2024 (symptoms in three of four groups). Abd-Elsayed 2024 lists all four groups, which is the research version.', OVER],
    links: [L('/topic/rehab-hand-wrist-guide', 'Hand and wrist rehabilitation', 'Position of safety, movement, splints'), L('/topic/rehab-fx-distal-radius-guide', 'Distal radius aftercare', 'Where CRPS is most often seen'), L('/topic/rehab-modalities-guide', 'Modalities', 'Heat, cold, TENS')]
  }),

  /* ------------------------------------------------------------ carpal tunnel */
  mk({
    id: 'rehab-carpal-tunnel-guide', title: 'Carpal Tunnel: Advice Before and After Release', place: 'rehabPathUpper', badge: 'AAOS 2010 and UK Delphi 2022',
    basis: 'AAOS carpal tunnel guideline 2010 (no wrist splint) and the UK Delphi consensus 2022 (dressing, wound, driving, return to work by job)',
    from: 'Keith MW et al. Treatment of carpal tunnel syndrome. J Bone Joint Surg Am 2010;92(1):218\u2013219 (AAOS guideline summary); Newington L, Madan I, Sandford F. Driving, work, wound care and rehabilitation after carpal tunnel release: consensus recommendations from a UK Delphi study. Hand Ther 2022;27(3):71\u201382 (CC BY-NC 4.0).', refs: ['keith-2010-cts', 'newington-2022-cts'],
    summary: 'Carpal tunnel: what to tell the patient before surgery, and after release: no wrist splint, early finger movement, wound care, scar, return to work, and when to call',
    aliases: ['carpal tunnel release aftercare', 'CTR rehab', 'carpal tunnel surgery recovery', 'after carpal tunnel surgery', 'carpal tunnel splint', 'night splint', 'pillar pain', 'scar tenderness after carpal tunnel', 'return to work carpal tunnel', 'median nerve decompression advice', 'carpal tunnel operation ke baad kya karein', 'hath sunn hona'],
    tagline: 'After a routine release, do not immobilise the wrist. Raise the hand, move the fingers from day one, keep the wound dry, and build up use over the first weeks.',
    stats: [
      ['Grade B', 'Do not immobilise the wrist after routine release', 'ok', 'AAOS 2010, recommendation 8: we suggest the wrist not be immobilised postoperatively after routine carpal tunnel surgery.'],
      ['Inconclusive', 'Postoperative rehabilitation: no recommendation for or against', 'info', 'AAOS 2010.'],
      ['1 to 2 days', 'Start using the hand as soon as possible', 'op', 'Newington 2022 Delphi: ideally within 1 to 2 days (93% agreement).'],
      ['5 to 14 days', 'Driving is expected again (median 14 days)', 'info', 'Newington 2022: not with a bulky dressing (90% agreed unsafe); the patient decides when safe.']
    ],
    look: [
      ['Before or after surgery? After: how many days, is the wound dry, are the fingers pink and moving, and is thumb opposition and sensation as before or better?', 'Our reading.'],
      ['What is the job? Return to work depends on it (see the table).', 'Newington 2022.']
    ],
    act: [
      ['Do not put a wrist splint on after routine carpal tunnel release.', 'AAOS 2010, recommendation 8.'],
      ['Take off any bulky dressing after 2 to 3 days. Keep the wound dry for 10 to 14 days. Use the hand as soon as possible and move the fingers, thumb and wrist regularly.', 'Newington 2022 (97%, 90% and 93% agreement).'],
      ['Scar massage once the wound has closed and the sutures are out.', 'Newington 2022 (93%).']
    ],
    flags: [
      ['Fever, spreading redness, discharge, or an increasingly painful swollen hand.', 'Our reading: infection.'],
      ['New weakness of the thumb or new numbness after surgery, or symptoms unchanged at the first review.', 'Our reading: incomplete release or nerve injury; call the surgeon.']
    ],
    numbers: ['No wrist splint (AAOS)', 'Bulky dressing off day 2 to 3', 'Dry 10 to 14 days', 'Desk work 4 to 14 days'],
    key: [
      ['A night wrist splint is a treatment for mild carpal tunnel before surgery, not after a release.', 'AAOS 2010 (no splint after surgery); our reading for the night splint.'],
      ['Move the fingers, thumb and wrist regularly after surgery. This was the one rehabilitation item with consensus; there was no consensus on nerve glides, sensory retraining or the timing of home exercises.', 'Newington 2022.'],
      ['Driving with a small dressing over the wound is safe (80% agreed). With sutures in place there was no consensus (surgeons 75% safe, therapists 50%).', 'Newington 2022.'],
      ['The AAOS summary makes no recommendation for or against formal postoperative rehabilitation.', 'AAOS 2010.']
    ],
    allow: ['Finger and thumb movement from day 0', 'Elevation', 'Light daily use', 'Scar massage once healed'], avoid: ['A wrist splint after routine release', 'A wet dressing', 'Heavy gripping until the wound and scar are comfortable', 'Ignoring a hot swollen hand'],
    mistakes: [
      ['Splinting the wrist after release because the patient wore a night splint before', 'The guideline suggests no wrist immobilisation after routine surgery. A splint risks stiffness.', 'Stop the night splint after release unless the surgeon asks for it.'],
      ['Telling the patient to rest the hand', 'Rest makes the fingers stiff and swollen.', 'Raise the hand and move the fingers from day 0.'],
      ['Not seeing the patient with persisting numbness', 'It may be an incomplete release, a second site of compression or the wrong diagnosis.', 'Review at 2 to 6 weeks; tell the surgeon.']
    ],
    phases: [
      ['Day 0 to 3', 'Bulky dressing, hand raised, fingers moving. Remove the bulky dressing after 2 to 3 days. Use the hand as soon as possible, ideally within 1 to 2 days.', 'Newington 2022.'],
      ['Day 3 to 14', 'Small dressing, wound dry for 10 to 14 days, no wrist splint. Driving expected at 5 to 14 days (median 14). Stitch removal day is not given in the consensus: follow the surgeon.', 'AAOS 2010 (no splint); Newington 2022.'],
      ['Return to work by job (days)', 'Desk work 4 to 14. Dirt, dust, chemicals or fluids 14 to 21. Repetitive gripping 14 to 28. Unpredictable hand contact or repeated loading 14 to 35. Vibrating hand tools 21 to 42. Lifting or stabilising over 10 kg 21 to 42.', 'Newington 2022.'],
      ['Still numb or weak', 'Review and tell the surgeon.', 'Our reading.']
    ],
    fig: ['rh-cts-after', 'After carpal tunnel release: dressing, wound, driving and return to work by job.', SCH('AAOS carpal tunnel guideline 2010 (no splint) and Newington 2022 (CC BY-NC 4.0), as listed on this page.')],
    extra: [
      ifthen('Which one, and when', [
        ['Mild or intermittent symptoms, no wasting', 'Night wrist splint in neutral before considering surgery.', 'Our reading, source to confirm.'],
        ['Routine release done', 'No wrist splint; move the fingers; dry 10 to 14 days; return to work by job.', 'AAOS 2010; Newington 2022.'],
        ['Desk job / manual job / vibrating tools or lifting over 10 kg', '4 to 14 days / 14 to 35 days / 21 to 42 days', 'Newington 2022.'],
        ['Hot, swollen, very painful hand after release', 'Exclude infection and CRPS; call the surgeon.', 'Our reading.']
      ], 'AAOS 2010; our reading where marked.')
    ],
    verify: ['Sourced: no wrist splint after routine release (AAOS 2010, Grade B); dressing, wound, driving, return to work by job and scar massage from the UK Delphi consensus 2022 (a Delphi is expert consensus, not a trial). Still source to confirm: the day for stitch removal (not given) and the night splint before surgery.', 'Pre-operative non-operative care (splint, steroid injection) is not covered in detail here.', OVER],
    links: [L('/topic/rehab-crps-guide', 'CRPS', 'The complication to recognise early'), L('/topic/rehab-hand-wrist-guide', 'Hand and wrist rehabilitation', 'Position of safety and movement'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write the advice')]
  }),

  /* ------------------------------------------------------------ extensor tendon */
  mk({
    id: 'rehab-extensor-tendon-guide', title: 'Extensor Tendon Repair: Splint and Motion Plan', place: 'rehabPathUpper', badge: 'Collocott 2017 (CC BY-NC), source to confirm',
    basis: 'Collocott 2017, systematic review of early active mobilisation after extensor tendon repair in zones V and VI',
    from: 'Collocott SJF, Kelly E, Ellis RF. Hand Ther 2017;23(1):3\u201318 (PMC5846744), CC BY-NC 4.0.', refs: ['collocott-2017-extensor', 'eo-ch111-tendon'],
    summary: 'After extensor tendon repair in zones V and VI: static, early active motion and relative motion splint plans, weeks of splinting, when to start strengthening, return to work and rupture risk',
    aliases: ['extensor tendon repair rehab', 'extensor tendon splint', 'relative motion splint', 'RMES', 'early active motion extensor', 'zone V extensor', 'zone VI extensor', 'finger extensor tendon cut', 'mallet finger', 'boutonniere', 'extensor tendon laceration hand', 'ungli seedhi nahi hoti', 'extensor tendon ke baad splint'],
    tagline: 'Extensor tendons can be moved early. Choose one of three plans by who is reliable and who will supervise: a static splint, early active motion, or a relative motion splint.',
    stats: [
      ['4 to 6 wk', 'Usual full-time splint time', 'op', 'Collocott 2017.'],
      ['3 wk', 'Return to light duty with a relative motion splint (Svens)', 'ok', 'Collocott 2017: RMES light duties within 3 weeks.'],
      ['6 to 10 wk', 'Return to work after controlled active motion; full heavy duty from 12 weeks', 'info', 'Collocott 2017 (Chester, Khandwala).'],
      ['No ruptures', 'In the RMES groups reviewed', 'ok', 'Collocott 2017: ruptures were in the active motion and early passive motion groups, and after early splint removal before 3 weeks.']
    ],
    look: [
      ['Which zone? This page covers zones V and VI (over the back of the hand, knuckle level). Fingertip and finger zones (mallet, boutonniere) need their own plan.', 'Collocott 2017 (scope).'],
      ['Is the patient reliable, and is there a hand therapist to make and adjust the splint?', 'Our reading, source to confirm.']
    ],
    act: [
      ['Static splint: wrist 30\u00b0 extension, fingers straight, full time 4 to 6 weeks.', 'Collocott 2017 (Bulstrode, Hirth).'],
      ['Early active motion: splint with wrist 45\u00b0 extension, MCP 50\u00b0 flexion, IP straight; active movement inside the splint, as set by the therapist.', 'Collocott 2017 (Bulstrode; Saini and Sylaidis).'],
      ['Relative motion splint: wrist 20\u00b0 to 25\u00b0 extension or free, the repaired finger held 15\u00b0 to 20\u00b0 more extended than its neighbours at the MCP; move at once.', 'Collocott 2017 (Svens, Howell, Altobelli).']
    ],
    flags: [
      ['Sudden loss of finger extension, or a dropped finger at the knuckle: rupture. Call the surgeon the same day.', 'Collocott 2017: ruptures reported; all three in one study followed early splint removal before 3 weeks.'],
      ['Infection: redness, discharge, fever. Infection ranged 3 to 11.5% in controlled active motion studies.', 'Collocott 2017.']
    ],
    numbers: ['Static: wrist 30\u00b0, fingers straight', 'Active motion: wrist 45\u00b0, MCP 50\u00b0', 'Relative motion: 15\u201320\u00b0 more extension', 'Splint 4 to 6 weeks, never stop before 3'],
    key: [
      ['Three plans were compared: immobilisation, early passive motion, controlled active motion and relative motion extension splinting. Dynamic splints appear only as part of early passive motion.', 'Collocott 2017.'],
      ['Relative motion splints returned patients to work faster (light duties within 3 weeks; one study 3.3 weeks against 9.4 weeks for immobilisation) with no ruptures in the groups reviewed.', 'Collocott 2017.'],
      ['Strengthening started from week 4 to 6 in some relative motion protocols, week 6 to 8 or week 8 in others.', 'Collocott 2017.'],
      ['These numbers come from a review of several small studies. Follow the operating surgeon\u2019s protocol.', 'Collocott 2017; source to confirm.']
    ],
    allow: ['The splint plan the surgeon wrote', 'Active movement as the therapist taught it', 'Elevation against swelling'], avoid: ['Stopping the splint before 3 weeks', 'Passive stretching of the repair', 'Heavy gripping before the planned date', 'Sudden forceful finger flexion'],
    mistakes: [
      ['Removing the splint early because the finger feels fine', 'The repair is weak in the first weeks; ruptures followed early removal.', 'Explain the weeks on the first visit and write them down.'],
      ['Using one protocol for every zone', 'These numbers are from zones V and VI only.', 'Ask for a zone-specific plan for finger and thumb injuries.'],
      ['Not telling the patient what a rupture feels like', 'A dropped finger needs a same-day call.', 'Teach the sign before discharge.']
    ],
    phases: [
      ['Static splint plan', 'Weeks 0 to 4 or 6: splint full time, wrist 30\u00b0 extension, fingers straight. Then reduce and start active motion.', 'Collocott 2017.'],
      ['Early active motion plan', 'From the start: controlled active MCP and IP movement inside the splint (wrist 45\u00b0, MCP 50\u00b0, IP straight). Full-time splint 4 to 6 weeks. Return to work 6 to 10 weeks, heavy duty from 12 weeks.', 'Collocott 2017.'],
      ['Relative motion plan', 'Splint from the start, with movement at once. Strengthening from week 4 to 8 depending on the protocol. Light duty within 3 weeks.', 'Collocott 2017.'],
      ['Whichever plan', 'Never remove the splint before 3 weeks. Review at each visit for extensor lag and infection.', 'Collocott 2017.']
    ],
    fig: ['rh-extensor-zonev', 'The three splint plans after zone V or VI extensor tendon repair.', SCH('Collocott 2017 (CC BY-NC 4.0).')],
    extra: [
      ifthen('Which one, and when', [
        ['Reliable patient, a hand therapist available, a strong repair', 'Relative motion splint or early active motion.', 'Collocott 2017.'],
        ['Unreliable patient, a child, or a weak repair', 'Static splint 4 to 6 weeks.', 'Collocott 2017; our reading.'],
        ['Need to return to work soon', 'Relative motion splint: light duty in 3 weeks.', 'Collocott 2017.'],
        ['Finger-level or thumb injury', 'Not covered here: ask for the surgeon\u2019s zone-specific plan.', 'Collocott 2017 (scope).']
      ], 'Collocott 2017.')
    ],
    verify: ['One systematic review of small studies, read online (CC BY-NC 4.0). It covers zones V and VI only; no protocol for zones I to IV or the thumb was read. The surgeon\u2019s protocol overrides every number.', 'Flexor tendon protocol (Indiana) is on the hand and wrist page, not repeated here.', OVER],
    links: [L('/topic/rehab-hand-wrist-guide', 'Hand and wrist rehabilitation', 'Position of safety, flexor tendon protocol'), L('/topic/rehab-crps-guide', 'CRPS', 'If the hand stays stiff and swollen'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write the plan')]
  }),

  /* ------------------------------------------------------------ neck */
  mk({
    id: 'rehab-ex-neck-guide', title: 'Neck Exercise Menu: What to Prescribe', place: 'rehabExSpine', badge: 'Guideline abstract and meta-analysis, source to confirm',
    basis: 'Neck pain and whiplash guideline (JMPT 2016, abstract) and Dirito 2024 meta-analysis (PLOS ONE, CC BY)',
    from: 'The treatment of neck pain-associated disorders and whiplash-associated disorders: a clinical practice guideline. J Manipulative Physiol Ther 2016;39(8):523\u2013564 (abstract read); Dirito AM et al. PLoS One 2024;19(12):e0315817.', refs: ['cpg-neck-2016', 'dirito-2024-neck'],
    summary: 'Neck exercises by stage: range-of-motion exercises early, craniocervical flexion (chin tuck) and graded strengthening, scapular work, doses from the trials, and what to avoid',
    aliases: ['neck exercises', 'cervical exercises', 'chin tuck', 'craniocervical flexion', 'deep neck flexor training', 'neck strengthening', 'whiplash exercises', 'neck pain rehab', 'cervical spondylosis exercises', 'scapular exercises neck', 'neck ROM exercises', 'gardan ki exercise', 'cervical ki exercise', 'neck pain exercise prescription'],
    tagline: 'Early: gentle range-of-motion at home. Then the chin tuck (deep neck flexors), graded strengthening and shoulder-blade work. Match the exercise to the stage.',
    stats: [
      ['0 to 3 mo', 'Recent onset: home range-of-motion exercise; graded strengthening for grade III', 'op', 'Guideline 2016 abstract.'],
      ['Over 3 mo', 'Persistent: supervised group exercise, strengthening or home exercise', 'op', 'Guideline 2016 abstract.'],
      ['6 wk, 2 a day', 'Craniocervical flexion trial dose (10 s holds, 10 to 20 min)', 'info', 'Dirito 2024, Table 2 (Jull, Falla).'],
      ['Moderate', 'Certainty for craniocervical flexion training', 'info', 'Dirito 2024: moderate certainty of evidence of neural adaptation.']
    ],
    look: [
      ['How long has the pain been there: under 3 months (recent) or over 3 months (persistent)? Was there whiplash or arm symptoms?', 'Guideline 2016 abstract.'],
      ['Red flags first: fever, weight loss, trauma, progressive weakness, myelopathy signs, cancer history.', 'Our reading: standard practice.']
    ],
    act: [
      ['Recent-onset, mild: teach home range-of-motion exercises and keep the neck moving.', 'Guideline 2016 abstract.'],
      ['Recent-onset grade III: supervised graded strengthening.', 'Guideline 2016 abstract.'],
      ['Persistent: supervised strengthening, group exercise (yoga is listed) or a home programme; for workers with neck and shoulder pain, strength training or advice alone.', 'Guideline 2016 abstract.']
    ],
    flags: [
      ['New arm weakness, gait disturbance, bladder or bowel change, or a fall with neck pain: stop exercises and examine.', 'Our reading: myelopathy or instability; standard practice.'],
      ['Whiplash grade III: the guideline suggests multimodal care rather than exercise alone.', 'Guideline 2016 abstract.']
    ],
    numbers: ['ROM home exercise first', 'Chin tuck: 10 s hold, 10 reps', 'Strengthening: 12 to 15 reps, 1 to 3 sets', '6 to 12 weeks'],
    key: [
      ['Three levels of exercise appear in the trials: craniocervical flexion (the chin tuck with low load and pressure biofeedback), progressive resistance for the neck flexors, and scapular strengthening with stretching.', 'Dirito 2024, Table 2.'],
      ['Craniocervical flexion dose in the trials: 6 weeks, twice a day, 10 to 20 minutes, 10 repetitions with 10 second holds; or once a day for 12 weeks, 15 repetitions.', 'Dirito 2024, Table 2.'],
      ['Strengthening dose: phase 1 for 2 weeks at 12 to 15 repetitions, 1 set; phase 2 for 4 weeks at 15 repetitions, 3 sets.', 'Dirito 2024, Table 2.'],
      ['The chin tuck trains the deep neck flexors. The goal is to nod the head without lifting the chin and without the big neck muscles taking over.', 'Our reading of craniocervical flexion; source to confirm.']
    ],
    allow: ['Gentle range-of-motion at home', 'Chin tuck in supine, then sitting', 'Scapular strengthening', 'Walking and general activity'], avoid: ['Forceful stretching or manipulation', 'Heavy overhead lifting early', 'Long rest in a collar for simple neck pain', 'Exercises that reproduce arm symptoms'],
    mistakes: [
      ['Giving stretches only', 'Guidelines for persistent pain favour strengthening and general exercise.', 'Add chin tucks, scapular work and graded strengthening.'],
      ['Starting strengthening in the first days of a whiplash', 'Grade III whiplash is treated with multimodal care; early load can flare pain.', 'Start with gentle motion and advice.'],
      ['Missing a myelopathy or red flag', 'Exercises will not fix it.', 'Examine first; refer if signs are present.']
    ],
    phases: [
      ['Recent-onset (0 to 3 months)', 'Home range-of-motion exercises; grade III: supervised graded strengthening. Keep active.', 'Guideline 2016 abstract.'],
      ['Persistent (over 3 months)', 'Supervised group exercise, yoga, strengthening or a home programme. Workers: strength training or advice.', 'Guideline 2016 abstract.'],
      ['Craniocervical flexion block', 'Low-load chin tuck, 10 reps with 10 s holds, twice a day, 6 weeks.', 'Dirito 2024, Table 2.'],
      ['Strengthening block', 'Weeks 1 to 2: 12 to 15 reps, 1 set. Weeks 3 to 6: 15 reps, 3 sets, at a load the patient can lift 12 times.', 'Dirito 2024, Table 2.'],
      ['Scapular block', '10 to 15 reps, 3 sets, 3 days a week for 6 weeks, with stretches for levator scapulae and pectoralis minor.', 'Dirito 2024, Table 2 (one trial).']
    ],
    fig: ['rh-neck-menu', 'Neck exercise menu by stage: move, chin tuck, strengthen, shoulder blades.', SCH('Guideline 2016 abstract and Dirito 2024, Table 2.')],
    extra: [
      ifthen('Which one, and when', [
        ['Recent-onset neck pain, mild', 'Home range-of-motion exercise and advice to stay active.', 'Guideline 2016 abstract.'],
        ['Recent-onset, grade III neck disorder', 'Supervised graded strengthening.', 'Guideline 2016 abstract.'],
        ['Persistent neck pain, office worker', 'Chin tuck plus scapular work and general exercise.', 'Guideline 2016; Dirito 2024.'],
        ['Whiplash grade III', 'Multimodal care, not exercise alone.', 'Guideline 2016 abstract.'],
        ['Arm weakness or myelopathy signs', 'Do not prescribe exercises; investigate.', 'Our reading.']
      ], 'Guideline 2016 abstract; Dirito 2024.')
    ],
    verify: ['The guideline was read as its abstract only, so the grade of each recommendation is not shown. The doses are from trials in a meta-analysis of chronic neck pain and are trial doses, not a standard. Source to confirm.', 'Cervical radiculopathy and post-operative neck rehab are not covered here; fusion advice is on the spine rehab page.', OVER],
    links: [L('/topic/rehab-ex-back-guide', 'Back exercise menu', 'Stabilisation exercises'), L('/topic/rehab-ex-shoulder-guide', 'Shoulder exercise menu', 'Scapular work'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write the plan')]
  })
];
