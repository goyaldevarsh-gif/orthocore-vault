import { SWISS_FIG, APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

export const infPaedsSa = pack({
  id: 'inf-paeds-sa-guide', title: 'Septic Arthritis in Children: The Hip Is an Emergency', place: 'infChildren', updated: '2026-12-26',
  summary: 'The child with a hot joint or a limp and fever: septic arthritis against transient synovitis and other mimics, aspiration, urgent washout, antibiotics by age, imaging, complications and follow-up',
  aliases: ['septic arthritis child', 'septic hip', 'irritable hip', 'transient synovitis', 'toxic synovitis', 'Kocher criteria', 'Kocher', 'Caird', 'limping child fever', 'hip aspiration', 'hip washout', 'anterior capsulotomy', 'Kingella kingae', 'pyomyositis', 'psoas abscess', 'sacroiliac infection', 'neonatal septic arthritis', 'chondrolysis', 'AVN after septic hip', 'pseudarthrosis of the hip', 'Lyme arthritis', 'gonococcal arthritis child', 'bacche ka hip infection', 'hip mein pus'],
  badges: ['Apley ch. 2', 'SOT ch. 13, 18'],
  basis: 'Apley & Solomon 10e ch. 2 (acute suppurative arthritis); Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13 and 18',
  tagline: 'A fever, a limp and a child who will not bear weight is a septic joint until proved otherwise. Aspirate, then wash out the hip at once. Timing matters as much as for compartment syndrome.',
  stats: [
    ['4 days', 'Delay beyond this: high risk of nearby osteomyelitis and complications', 'danger', 'Apley ch. 2, complications; SOT ch. 18 (over 4 days of pain: consider MRI).'],
    ['4 weeks', 'Antibiotics advised by infectious disease colleagues for hip septic arthritis', 'info', 'SOT ch. 18.'],
    ['48 hours', 'No better after repeated aspiration: open drainage', 'warn', 'Apley ch. 2, drainage.']
  ],
  look: [
    ['Pain in one large joint (hip or knee), reluctance to move the limb, rapid pulse, fever. Movement is restricted or abolished by spasm. In the hip, simple log roll is painful.', 'Apley ch. 2; SOT ch. 13.'],
    ['A newborn may show only irritability, poor feeding and sepsis. Look at every joint, the umbilical cord and drip sites.', 'Apley ch. 2.']
  ],
  act: [
    ['Aspirate the joint and send cell count, Gram stain and culture. Do not delay the OR for a child with a story and examination suggesting a septic hip.', 'Apley ch. 2; SOT ch. 13.'],
    ['Irrigate and debride any hip with bacteria or elevated white cells on Gram stain. A negative Gram stain does not exclude it.', 'SOT ch. 18.']
  ],
  flags: [
    ['Cases of pyomyositis around the hip can look like septic arthritis. A medial hip aspiration could contaminate the joint through the adductor compartment.', 'SOT ch. 18 (an expert’s comment).'],
    ['Do not hold antibiotics in a toxic child just to wait for a culture. Current thinking is that early antibiotics rarely change culture results.', 'SOT ch. 18.']
  ],
  numbers: ['Kocher tool: fever, no weight-bearing, ESR, white cells', 'Ultrasound capsule-to-bone gap more than 2 mm = effusion (Apley)', 'Follow for 1 year in infants and about 2 years after a septic hip'],
  key: [
    ['Septic arthritis of the hip in a child is a surgical emergency. Treat its timing as seriously as compartment syndrome, probably more than an open fracture washout.', 'SOT ch. 18.'],
    ['Transient synovitis is the commonest cause of hip pain in school-age children. In septic arthritis the child is sick, febrile and getting worse by the hour, usually will not bear weight, and CRP may be raised while ESR is not in the first 24 hours.', 'SOT ch. 18.'],
    ['In infants infection often reaches the joint from the metaphysis and the two together are common. The whole joint and nearby bone ends should be assumed involved in advanced cases.', 'Apley ch. 2.']
  ],
  glance: [
    sequence('Febrile limping child', 'Examine all joints, back, pelvis', 'CRP, ESR, white cells, blood cultures', 'Ultrasound; MRI if available and the child is not toxic', 'Aspirate the joint (Gram stain, cell count, culture)', 'Washout and drain; start antibiotics'),
    cards('Septic hip, or something else?', ['Activity', 'Septic hip', 'Fever, will not bear weight, log roll painful, CRP up', 'danger'], ['Waves', 'Transient synovitis', 'Less ill, CRP lower, settles with rest', 'ok'], ['Bug', 'Pyomyositis, psoas abscess, SI joint', 'Worse on extension, brim tenderness, FABER pain', 'warn']),
    dodont(['Aspirate and wash out a hip with a convincing story', 'Look for osteomyelitis if CRP does not fall in the first week', 'Follow for avascular necrosis and growth disturbance'], ['Trust hip joint space widening on a film', 'Hold antibiotics in a toxic child', 'Ignore a negative Gram stain when the picture fits'])
  ],
  mistakes: [
    ['Calling it transient synovitis in a febrile child who will not bear weight', 'This is the picture of septic arthritis; delay damages the hip.', 'Aspirate, wash out and follow CRP (SOT ch. 13, 18).'],
    ['Relying on a widened hip joint space on the film', 'It depends on position, is commoner in infants, and appears late. A true widening means substantial pressure.', 'Use ultrasound or MRI and an aspirate (SOT ch. 18).'],
    ['Draining the hip posteriorly in a young child', 'The posterior blood supply to the femoral epiphysis is at risk.', 'Drain anteriorly with a definitive capsulotomy (SOT ch. 18).']
  ],
  from: 'Apley & Solomon 10e ch. 2; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13 and 18.',
  refs: ['apley10-ch2', 'sot2-ch18', 'sot2-ch13', 'swiss-ims-2016'],
  verify: [
    'The Swiss guideline (ch. 14.6) adds that joint infection lasting more than 4 days damages cartilage permanently and sets out the emergency aspiration steps; it agrees with the paediatric book on lavage. No doses are given for children.',
    'Apley says older children with early septic arthritis (symptoms under 3 days) in a joint other than the hip can often be treated by repeated closed aspiration, with open drainage if there is no improvement in 48 hours. The paediatric book recommends irrigation and debridement for most joints, noting some literature supports repeat aspiration for joints other than the hip. Both are shown.',
    'Apley says ultrasound can tell an echo-free effusion (perhaps transient synovitis) from an echogenic one (more likely septic). The paediatric book says ultrasound cannot absolutely distinguish transient synovitis, pyomyositis and septic arthritis. Both are shown.',
    'The Kocher criteria are in the calculator (existing, checked earlier). The Caird predictors were not opened and are not given.',
    'Antibiotic classes follow Apley (UK). No doses are given.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it and tell it from the mimics', blocks: [
      quickFig('inf-septic-hip-xray', 'Suppurative arthritis, X-ray. (a) In this child the left hip is subluxated and the soft tissues are swollen. (b) If the infection persists untreated, the cartilaginous epiphysis may be entirely destroyed, leaving a permanent pseudarthrosis.', APLEY_FIG('2.9 (a, b)', '49')),
      table('Septic arthritis, transient synovitis and the mimics', ['Condition', 'Clue'], [
        ['Septic arthritis', 'Ill, febrile, worse by the hour, will not bear weight, painful log roll. CRP raised; ESR may lag in the first 24 hours.'],
        ['Transient synovitis', 'Less ill; settles in a few weeks with rest; lower CRP. Neonates do not raise markers, so do not trust them there.'],
        ['Acute osteomyelitis', 'Often coexists in infants; if septic arthritis has had more than 4 days of pain, consider contiguous osteomyelitis and MRI.'],
        ['Pyomyositis, psoas abscess', 'Hip not so painful with rotation at 90° but worse on extension; tenderness at the pelvic brim; ultrasound or MRI shows it.'],
        ['Sacroiliac joint or pelvic osteomyelitis', 'Older children and teens; FABER test and pressure over the SI joint are provocative; usually treated with antibiotics alone.'],
        ['Juvenile idiopathic arthritis, Lyme arthritis', 'Effusion out of proportion to symptoms; can range the knee to 90°; no short-arc tenderness. Synovial counts can exceed 100 000.'],
        ['Gonococcal arthritis', 'Think of it in sexually active teens and, sadly, in a younger child who has been abused. It is hard to culture.'],
        ['Haemophilic bleed, rheumatic fever, sickle-cell disease, Gaucher', 'See the adult and osteomyelitis pages.']
      ], 'Source: Apley ch. 2, differential diagnosis; SOT ch. 13 and 18.')
    ], more: [
      facts(
        ['Ultrasound: widening of the space between capsule and bone by more than 2 mm means an effusion. Echo-free may be transient synovitis; echogenic is more likely septic (Apley). Ultrasound cannot absolutely distinguish them (SOT).', 'Apley ch. 2; SOT ch. 18.'],
        ['The film is normal early. Look for soft-tissue swelling, loss of tissue planes, slight subluxation and late narrowing.', 'Apley ch. 2.'],
        ['Hip effusion with concern for septic arthritis: one expert strongly advocates MRI. It finds contiguous infection and directs the aspiration. FAST-sequence MRI is quick.', 'SOT ch. 18 (a single expert’s view).'],
        ['Synovial white count: no magic number. 50 000 to 80 000 per mL is where concern becomes high; Gram stain and clinical picture matter more.', 'SOT ch. 13.']
      ),
      link('/tools/kocher', 'Kocher criteria', 'Fever, non-weight-bearing, ESR and white cells'),
      link('/topic/inf-sampling-guide', 'What to send and which organism', 'Kingella: use a blood culture bottle'),
      link('/topic/rad-child-hip-guide', 'The child’s hip on film and ultrasound', 'Lines, Graf angle and migration')
    ] },
    { id: 'treat', title: 'Treat: aspirate, wash out, antibiotics', blocks: [
      ifthen('Which one, and when', [
        ['Septic hip in a child', 'Urgent surgical washout (open anterior capsulotomy and drain), one of the most important paediatric orthopaedic emergencies. Aspirate any suspicious hip.', 'SOT ch. 18.'],
        ['Neonate, infant, or the hip, or thick pus on aspiration', 'Open drainage (small incision, saline washout, catheter, closed suction-irrigation for 2 to 3 days).', 'Apley ch. 2, drainage.'],
        ['Early septic arthritis (under 3 days), older child, joint other than the hip', 'Repeated closed aspiration is often enough; if no improvement in 48 hours, open drainage. Arthroscopic debridement for the knee.', 'Apley ch. 2.'],
        ['CRP not normal in the first week after surgery', 'Look for another collection, reaccumulation, a missed femoral neck osteomyelitis, or a wrong diagnosis; get an MRI.', 'SOT ch. 18.']
      ]),
      how(
        ['Capsulotomy, not just aspiration', 'Drain the hip anteriorly in young children to protect the posterior blood supply to the epiphysis, and open the capsule definitively.', 'SOT ch. 18.'],
        ['Irrigate until clear', 'Irrigate aggressively so that no purulent collection is left behind.', 'SOT ch. 18.'],
        ['Drain and rest', 'Most surgeons place a drain around the femoral neck, secure it, and rest the child in bed for at least a day.', 'SOT ch. 18.'],
        ['Antibiotics', 'Intravenous first, then oral. Infectious disease colleagues advise 4 weeks for the hip; follow the clinical course and CRP.', 'SOT ch. 18; Apley ch. 2 (4 to 7 days IV then 3 weeks oral).'],
        ['Follow up', 'Keep seeing them for a couple of years for avascular necrosis and growth disturbance. Infants: at least a year.', 'SOT ch. 18.']
      )
    ], more: [
      table('Antibiotic classes by age (Apley, classical)', ['Age', 'Choice'], [
        ['Neonates and infants to 6 months', 'A penicillinase-resistant penicillin (such as flucloxacillin) plus a third-generation cephalosporin.'],
        ['6 months to puberty', 'Treated similarly; Haemophilus risk if not immunised.'],
        ['Older teenagers and adults', 'Flucloxacillin with fusidic acid; add a third-generation cephalosporin if Gram-negatives are seen.']
      ], 'Source: Apley ch. 2, acute suppurative arthritis. Classes only. No doses.'),
      facts(
        ['Hip: hold abducted and 30° flexed, on traction, to prevent dislocation.', 'Apley ch. 2, splintage.'],
        ['Concomitant osteomyelitis of the femoral neck: drilling the proximal femur is controversial. One expert no longer drills all proximal femoral osteomyelitis.', 'SOT ch. 18.'],
        ['Complications: dislocation or subluxation, physeal or epiphyseal damage, retarded growth, AVN, acetabular dysplasia, pseudarthrosis of the hip, chondrolysis. Infants under 6 months have the most, with delay over 4 days and femoral neck osteomyelitis the main risks.', 'Apley ch. 2, complications.']
      ),
      warn('Neonates: markers may be absent, several sites are common (70% or more in preterm infants), and you need a paediatrician or infectious disease specialist.'),
      link('/topic/scopy-septic-washout-guide', 'Arthroscopic washout of a septic joint', 'Knee and shoulder technique')
    ] },
    { id: 'swiss', title: 'Second source: Swiss guideline (children)', blocks: [
      facts(
        ['Almost always blood-borne, either into the joint or through the metaphysis. Up to about 3 years, vessels cross the growth plate, so metaphyseal infection reaches the joint more easily.', 'Swiss guideline ch. 14.6.1.'],
        ['S. aureus in nearly 50%; the hip in 50%, then knee and ankle.', 'Swiss guideline ch. 14.6.1.'],
        ['A joint infection lasting more than 4 days causes irreversible cartilage damage, mostly from leukocytes rather than bacteria.', 'Swiss guideline ch. 14.6.2.'],
        ['Fever in 85 to 90% of older children. Infants may have no fever: they stop moving the limb, resist movement and look septic.', 'Swiss guideline ch. 14.6.3.'],
        ['Emergency aspiration in every febrile child with an effusion. Before it take 3 blood cultures at 30-minute intervals, ESR, CRP, a differential count and an X-ray of nearby bone. Use ultrasound for the hip. Clear fluid: wait for culture. Cloudy or purulent fluid: arthroscopic lavage under the same anaesthetic and start antibiotics.', 'Swiss guideline ch. 14.6.4.'],
        ['Do not accept a stiff joint too soon: repeated manipulation under anaesthesia and long physiotherapy can restore function.', 'Swiss guideline ch. 14.6.5.']
      ),
      table('Swiss “don’ts” in children', ['Do not'], [
        ['Start antibiotics before the organism is sought (try repeatedly if needed)'],
        ['Immobilise for long periods'],
        ['Skip exploration when there is an abscess or sequestrum in acute osteomyelitis'],
        ['Treat primary chronic osteomyelitis with antibiotics without surgical debridement'],
        ['Skip joint lavage when septic arthritis is present']
      ], 'Source: Swiss guideline ch. 14.7.')
    ] }
  ]
});

export const infAdultSa = pack({
  id: 'inf-adult-sa-guide', title: 'Septic Arthritis in Adults and Gonococcal Arthritis', place: 'infAdult', updated: '2026-12-26',
  summary: 'The hot adult joint: who gets it, the silent infection in rheumatoid arthritis, aspiration and cell counts, crystals and other mimics, drainage options, antibiotic duration ideas, aftercare, and gonococcal arthritis',
  aliases: ['septic arthritis adult', 'pyogenic arthritis', 'suppurative arthritis', 'infected knee', 'gonococcal arthritis', 'gonorrhoea arthritis', 'disseminated gonococcal infection', 'tenosynovitis', 'arthroscopic washout', 'aspiration of a joint', 'synovial fluid count', 'crystal arthritis versus sepsis', 'RA silent infection', 'joint ankylosis after sepsis', 'chondrolysis', 'ghutne mein pus', 'jod mein infection'],
  badges: ['Apley ch. 2'],
  basis: 'Apley & Solomon 10e ch. 2: acute suppurative arthritis, gonococcal arthritis',
  tagline: 'Aspirate first. A cell count over 50 000 per mL is highly suggestive. Wash the joint out, treat with antibiotics, and remember that a rheumatoid joint can be infected without much pain.',
  stats: [
    ['> 50 000 per mL', 'Synovial white cells highly suggestive of sepsis', 'danger', 'Apley ch. 2. Over 10 000 can occur in non-infective inflammatory disorders.'],
    ['< 300 per mL', 'Normal synovial white cell count', 'ok', 'Apley ch. 2.'],
    ['4 to 7 days IV, then 3 weeks oral', 'Apley’s antibiotic course for older teenagers and adults', 'info', 'Apley ch. 2, antibiotics. Check local protocol.']
  ],
  look: [
    ['A hot, swollen, tender joint (knee, wrist, finger, ankle, toe) with restricted movement. Ask about injecting drugs and sexual contacts.', 'Apley ch. 2, clinical features.'],
    ['A patient with rheumatoid arthritis, especially on steroids, may have a silent infection. Unexplained general deterioration should lead to examination of every joint.', 'Apley ch. 2.']
  ],
  act: [
    ['Aspirate: white count and Gram stain at once. The fluid can look clear early on. Send for culture and sensitivity and polarised light.', 'Apley ch. 2, investigations.'],
    ['Wash out and treat with antibiotics without waiting for the final result once samples are taken.', 'Apley ch. 2, treatment.']
  ],
  flags: [
    ['Gout and pseudogout can look the same. Crystals do not exclude infection: send the fluid for Gram stain and culture too.', 'Apley ch. 2; mbd page.'],
    ['If the cartilage is destroyed the aim becomes a joint that ankyloses in a good position.', 'Apley ch. 2, aftercare.']
  ],
  numbers: ['Gram-positive cocci: probably S. aureus', 'Gram-negative cocci: gonococcus in adults', 'Healing: resolution, fibrosis, ankylosis or deformity'],
  key: [
    ['The joint may be infected by a penetrating wound, injection or arthroscopy, by spread from an adjacent bone abscess, or by the blood. The usual organism is S. aureus.', 'Apley ch. 2.'],
    ['Predisposing: rheumatoid arthritis, chronic debilitating disease, injecting drug use, immunosuppressive drugs and AIDS.', 'Apley ch. 2.'],
    ['Gonococcus is the commonest cause of septic arthritis in sexually active adults. It follows direct mucosal contact, with more than 50% risk after one contact.', 'Apley ch. 2, gonococcal arthritis.']
  ],
  glance: [
    sequence('The hot adult joint', 'History, exam, bloods, cultures', 'Aspirate before antibiotics where possible', 'Gram stain, cell count, polarised light, culture', 'Drain: arthroscopic or open', 'Antibiotics, then rehabilitation'),
    cards('How healing ends', ['Check', 'Resolution', 'Back to normal', 'ok'], ['Waves', 'Fibrosis', 'Partial cartilage loss, stiffness', 'warn'], ['Lock', 'Ankylosis', 'Cartilage lost; keep in best position', 'danger']),
    dodont(['Aspirate before antibiotics where possible', 'Examine every joint in a rheumatoid patient who is unwell', 'Ask about sexual contact'], ['Stop when you see crystals', 'Wait for blood cultures', 'Move a destroyed joint when the aim is sound ankylosis'])
  ],
  mistakes: [
    ['Assuming crystals mean no infection', 'Gout and sepsis can coexist, and crystal arthritis can mimic sepsis.', 'Send Gram stain and culture even when crystals are seen (Apley ch. 2, 4).'],
    ['Missing a silent septic joint in a rheumatoid patient on steroids', 'Pain and fever may be minimal.', 'Examine every joint if the patient deteriorates (Apley ch. 2).'],
    ['Treating gonococcal arthritis with a single agent', 'Chlamydia often coexists and is resistant to cephalosporins.', 'Treat both and test other mucosal sites (Apley ch. 2).']
  ],
  from: 'Apley & Solomon 10e ch. 2: acute suppurative arthritis, gonococcal arthritis; Figure 2.8.',
  refs: ['apley10-ch2', 'swiss-ims-2016'],
  verify: [
    'Two sources for adults: Apley and the Swiss guideline. The Swiss table gives doses; they are the book’s adult doses with normal kidney and liver function, not a local protocol. They differ from Apley on course length (Swiss 3 to 6 weeks in total by organism; Apley 4 to 7 days IV then about 3 weeks oral) and Swiss advises against synovectomy in stages 1 and 2.',
    'Antibiotic names and durations are Apley’s (UK practice). Prosthetic joint infection and infection after arthroplasty are on the PJI pages, not here. No doses are given.',
    'The thresholds of 300, 10 000 and 50 000 white cells per mL are Apley’s. The paediatric book argues there is no magic number; in adults they are a guide, not a rule.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it', blocks: [
      quickFig('inf-septic-pathology', 'Acute suppurative arthritis, pathology. (a) Early: acute synovitis with a purulent joint effusion. (b) Soon the articular cartilage is attacked by bacterial and cellular enzymes. (c) If not arrested, cartilage may be completely destroyed. (d) Healing then leads to bony ankylosis.', APLEY_FIG('2.8', '48')),
      facts(
        ['The usual trigger is blood-borne infection settling in the synovium. Pus erodes cartilage by bacterial enzymes and proteolytic enzymes from synovial cells and pus.', 'Apley ch. 2, pathology.'],
        ['In adults the effects are usually confined to the articular cartilage, but late cases show extensive erosion from synovial proliferation.', 'Apley ch. 2.'],
        ['Untreated, the infection spreads to the underlying bone or bursts out to form abscesses and sinuses.', 'Apley ch. 2.']
      )
    ], more: [
      table('Differential diagnosis', ['Condition', 'Clue'], [
        ['Acute osteomyelitis', 'May coexist; in a child assume both.'],
        ['Psoas abscess or pelvic infection', 'Keep in mind with a painful hip.'],
        ['Traumatic synovitis or haemarthrosis', 'History of injury does not exclude infection; aspirate.'],
        ['Haemophilic bleed', 'History is conclusive; aspiration settles doubt.'],
        ['Gout and pseudogout', 'Turbid fluid with a high white count; polarised light shows crystals.'],
        ['Rheumatic fever, juvenile or monoarticular rheumatoid arthritis', 'Flitting pain; slower onset and milder systemic upset.'],
        ['Sickle-cell disease, Gaucher disease', 'May mimic; bone nearby may be infected.']
      ], 'Source: Apley ch. 2, differential diagnosis.'),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint', 'Septic, crystal or inflammatory'),
      link('/checklists/mbd-hot-joint-aspirate', 'Hot joint checklist', 'What to send and when to treat as septic')
    ] },
    { id: 'treat', title: 'Drain, treat, rehabilitate', blocks: [
      ifthen('Which one, and when', [
        ['Aspirate looks purulent', 'Drain without waiting for the laboratory.', 'Apley ch. 2, treatment.'],
        ['Knee', 'Arthroscopic debridement and copious irrigation may be as effective as open drainage.', 'Apley ch. 2, drainage.'],
        ['Open drainage chosen', 'Small incision, saline washout, catheter, closed suction-irrigation for 2 to 3 days.', 'Apley ch. 2.'],
        ['Cartilage preserved after the infection settles', 'Gentle increasing active movement.', 'Apley ch. 2, aftercare.'],
        ['Cartilage destroyed', 'Keep the joint immobile in the best position until it ankyloses, usually in plaster.', 'Apley ch. 2, aftercare.']
      ]),
      facts(
        ['Antibiotics follow the guidelines for acute osteomyelitis. Older teenagers and adults start on flucloxacillin and fusidic acid; add a third-generation cephalosporin if Gram-negatives are seen. Give intravenously for 4 to 7 days, then orally for another 3 weeks.', 'Apley ch. 2, antibiotics.']
      )
    ], more: [
      facts(
        ['Rest the joint; analgesia and fluids as needed.', 'Apley ch. 2.']
      ),
      link('/topic/scopy-septic-washout-guide', 'Arthroscopic washout', 'Knee and shoulder'),
      link('/topic/pji-diagnosis-guide', 'Prosthetic joint infection', 'Septic arthritis after joint replacement is a different problem')
    ] },
    { id: 'gono', title: 'Gonococcal arthritis', blocks: [
      facts(
        ['Gonococcal infection is the commonest cause of septic arthritis in sexually active adults, especially in poorer communities.', 'Apley ch. 2.'],
        ['Two syndromes: a tenosynovitis with skin lesions, and a purulent arthritis. Both may occur. There may be slight fever and raised ESR and white cells.', 'Apley ch. 2.'],
        ['Ask about contacts. Look for urethral discharge or cervicitis. Samples from mucosal surfaces and tests for other sexually transmitted infections.', 'Apley ch. 2.']
      ),
      ifthen('Which one, and when', [
        ['Gonococcal arthritis suspected', 'A third-generation cephalosporin intravenously or intramuscularly usually works quickly.', 'Apley ch. 2.'],
        ['Chlamydia is also likely', 'Quinolones (ciprofloxacin, ofloxacin) cover both; chlamydia is resistant to cephalosporins.', 'Apley ch. 2.'],
        ['Organism sensitive to penicillin and no allergy', 'Ampicillin or amoxicillin-clavulanate is also effective.', 'Apley ch. 2.']
      ])
    ], more: [
      warn('A gonococcal joint is often a diagnosis of exclusion: bacteriological tests are often disappointing.')
    ] },
    { id: 'swiss', title: 'Second source: Swiss guideline (adults)', blocks: [
      quickFig('swiss-gachter-arthroscopy', 'Arthroscopic views of septic arthritis, stages 1 to 3, and an open view of stage 4 after synovectomy.', SWISS_FIG('9-1', '152')),
      table('Gächter staging and what to do', ['Stage', 'Findings', 'Surgery'], [
        ['1', 'Synovitis, cloudy fluid, perhaps petechiae; film normal', 'Aspiration or lavage; no synovectomy (it lowers antibiotic penetration)'],
        ['2', 'Marked synovitis, fibrin clumps, pus; film normal', 'Lavage; no synovectomy'],
        ['3', 'Thick synovium, adhesions and pouches; film normal', 'Arthroscopic shaving, or arthrotomy if the synovium is thick'],
        ['4', 'Pannus, aggressive synovitis, subchondral erosions; film changed', 'Open synovectomy']
      ], 'Source: Swiss guideline ch. 9, Tab. 9-1.'),
      table('Targeted antibiotics for native septic arthritis (Swiss Tab. 9-2)', ['Organism', 'Drug and daily dose', 'Route'], [
        ['Methicillin-sensitive staphylococci', 'Flucloxacillin 4 × 2 g, or ciprofloxacin 2 × 750 mg, or levofloxacin 1 × 750 mg; the oral drugs with rifampicin 2 × 300 mg', 'IV or oral'],
        ['Methicillin-resistant staphylococci', 'Vancomycin 2 × 1 g, or teicoplanin 1 × 400 mg, or co-trimoxazole 2 to 3 forte tablets, or fusidic acid 3 × 500 mg, or minocycline 2 × 100 mg; oral drugs with rifampicin 2 × 300 mg', 'IV or oral'],
        ['Streptococci', 'Penicillin G 4 × 5 million units, or ceftriaxone 1 × 2 g', 'IV'],
        ['Enterobacteria, gonococci, meningococci (quinolone-sensitive)', 'Ciprofloxacin 2 × 750 mg', 'Oral'],
        ['Pseudomonas and other non-fermenters', '2 weeks of ceftazidime or cefepime 3 × 2 g with an aminoglycoside, then 2 to 4 weeks of ciprofloxacin 2 × 750 mg', 'IV then oral']
      ], 'Source: Swiss guideline ch. 9, Tab. 9-2. Adult dose with normal kidney and liver function. Total course 3 to 6 weeks by organism, response and any osteomyelitis. For delayed penicillin reaction use cefazolin 3 × 2 g; for immediate reaction use vancomycin.'),
      facts(
        ['Before the organism is known: cefazolin 3 to 4 × 2 g or cefuroxime 3 to 4 × 1.5 g a day IV if no organism on Gram stain or Gram-positive cocci; amoxicillin with clavulanic acid 3 × 2.2 g if Gram-positive cocci in chains; ceftriaxone 2 g if Gram-negative cocci; cefepime 2 to 3 × 2 g if Gram-negative rods.', 'Swiss guideline ch. 9.3.5.'],
        ['Never inject antibiotics or antiseptics into the joint: it can cause chemical synovitis or kill cartilage cells. Parenteral and well-absorbed oral drugs reach the joint through the well-perfused synovium.', 'Swiss guideline ch. 9.3.5 and 9.4.'],
        ['Physiotherapy matters because cartilage is fed by diffusion: passive motion (a motion brace for hip and knee), no weight-bearing at first, the joint in a functional position, then isometrics.', 'Swiss guideline ch. 9.3.6.']
      ),
      table('Swiss “don’ts” in adults', ['Do not'], [
        ['Give antibiotics before arthrocentesis and blood cultures'],
        ['Use antibiotics without local treatment (aspiration, arthroscopy, arthrotomy)'],
        ['Inject antibiotic or antiseptic into the joint'],
        ['Use needle-aspiration drainage (superinfection risk)'],
        ['Immobilise in a fixator or plaster instead of gentle physiotherapy'],
        ['Switch to oral therapy after a few days with a drug of poor bioavailability'],
        ['Allow full weight-bearing in the acute phase']
      ], 'Source: Swiss guideline ch. 9.4.')
    ] }
  ]
});
