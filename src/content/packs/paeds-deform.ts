import { cards, dodont, facts, fig, how, ifthen, link, pack, quickFig, sequence, warn } from './kit';

/** Staying Out of Trouble in Pediatric Orthopaedics 2e: chapter and figure number as printed in the book. */
const S = (ch: number, f: string) => `Courtesy: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG (eds). Staying Out of Trouble in Pediatric Orthopaedics, 2nd ed. (Wolters Kluwer, 2021), Figure ${ch}-${f}.`;

/* ------------------------------------------------------------------ CEREBRAL PALSY */
export const paedsCp = pack({
  id: 'paeds-cp-guide', title: 'Cerebral Palsy for the Orthopaedic Surgeon: Tone, GMFCS, Hips, Contractures, Surgery', place: 'paedsDeform', updated: '2027-01-01',
  summary: 'What the orthopaedic surgeon needs in cerebral palsy: how to classify (type, distribution, GMFCS), the examination and its traps, hip surveillance and hip surgery, spine, knee (crouch, stiff knee), foot and ankle (equinus, varus, valgus), torsion, and when to do single-event multilevel surgery. With pictures',
  aliases: ['cerebral palsy', 'CP', 'spastic diplegia', 'hemiplegia', 'quadriplegia', 'GMFCS', 'gross motor function classification', 'spasticity', 'dystonia', 'hip surveillance', 'hip migration percentage', 'Reimers', 'windswept hips', 'VDRO', 'varus derotation osteotomy', 'SEMLS', 'single event multilevel surgery', 'crouch gait', 'jump gait', 'stiff knee gait', 'distal rectus transfer', 'Silfverskiold test', 'Duncan Ely', 'gastrocnemius recession', 'SPLATT', 'split anterior tibial transfer', 'equinus cerebral palsy', 'birthday syndrome', 'botulinum toxin', 'scoliosis cerebral palsy', 'hip dislocation cerebral palsy', 'castle procedure', 'McHale', 'gait analysis', 'spastic bachcha', 'CP bachcha'],
  badges: ['Staying Out of Trouble 2e ch. 16', 'Apley 10e ch. 10'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 16 (Kay, Flynn; guru Davids) · Apley and Solomon 10e ch. 10 (neuromuscular disorders) for background',
  tagline: 'The brain lesion does not progress; the muscles, joints and bones do. Classify by GMFCS, screen the hips from age 2 to 3, fix everything that matters in one operation (SEMLS) at 6 to 10 years, and never overlengthen.',
  stats: [
    ['1 in 300 to 400', 'Children affected in the United States; the commonest childhood motor disease', 'info', 'Staying Out of Trouble ch. 16.'],
    ['0% to 90%', 'Risk of hip subluxation from GMFCS I to GMFCS V', 'warn', 'Staying Out of Trouble ch. 16 (Soo et al.).'],
    ['Over 40%', 'Migration percentage where hip surgery is considered, if displacement is progressing', 'op', 'Staying Out of Trouble ch. 16.']
  ],
  look: [
    ['GMFCS level (I to V) and type: spastic, dystonic, hypotonic or mixed; distribution: hemiplegia, diplegia, quadriplegia. Ask the family what worries them most, and talk to the child.', 'Staying Out of Trouble ch. 16.'],
    ['Hips: Galeazzi, abduction in extension (under 20° is a warning), posterior femoral head prominence; X-ray screening from age 2 to 3.', 'Staying Out of Trouble ch. 16.'],
    ['Silfverskiold test with the hindfoot inverted, popliteal angle with the other hip extended, hip abduction in extension, and the sitting spine.', 'Staying Out of Trouble ch. 16.']
  ],
  act: [
    ['Screen every hip by X-ray. The interval depends on GMFCS: most often in levels IV and V.', 'Staying Out of Trouble ch. 16.'],
    ['Bracing, stretching and botulinum toxin buy time; they do not avoid surgery.', 'Staying Out of Trouble ch. 16.'],
    ['Operate at several levels at once (SEMLS) when the child is 6 to 10, plateaued for 6 months, and the family can commit to therapy.', 'Staying Out of Trouble ch. 16.']
  ],
  flags: [
    ['Hand dominance before 1 year means hemiplegia until shown otherwise.', 'Staying Out of Trouble ch. 16.'],
    ['Overlengthening (heel cord, hamstrings, adductors with obturator neurectomy) is the commonest cause of a bad result.', 'Staying Out of Trouble ch. 16.']
  ],
  numbers: ['GMFCS I and II walk without aids; III with aids; IV limited; V no head control', 'Hamstring lengthening considered above a popliteal angle of about 40° to 50°', 'Return to baseline after SEMLS: 4 to 6 months; improvement for 2 years'],
  key: [
    ['“The decision is more important than the incision” (Rang). Avoid the “birthday syndrome”: one muscle group released each year.', 'Staying Out of Trouble ch. 16.'],
    ['GMFCS level, not the geographic label, is the best guide to hip risk and to what surgery to expect.', 'Staying Out of Trouble ch. 16.'],
    ['Dystonia: avoid soft-tissue surgery; well-planned bone surgery can help.', 'Staying Out of Trouble ch. 16.']
  ],
  glance: [
    cards('Where the orthopaedic surgeon helps', ['Bone', 'Hips', 'Screen, stretch, VDRO, salvage if painful.', 'warn'], ['Move', 'Gait', 'SEMLS at 6 to 10 years: muscles and bones together.', 'op'], ['Footprints', 'Feet', 'Brace first; gastrocnemius recession, SPLATT, calcaneal osteotomy.', 'ok'], ['Ruler', 'Spine', 'Soft brace for sitting; fuse long when curves pass 50° to 60°.', 'info']),
    sequence('New child with CP, in order', 'Problem list from the family’s priorities', 'GMFCS, type, distribution; hip X-ray screening', 'Examine tone, contractures, spine, gait with and without braces', 'Braces, stretching, toxin; review serially', 'Surgery only when nonoperative care fails: multilevel, single event, with therapy committed'),
    dodont(['Screen every hip with X-rays from age 2 to 3', 'Check the ankle with the hindfoot inverted', 'Do an adequate adductor lengthening with every VDRO'], ['Lengthen the Achilles tendon when a gastrocnemius recession will do', 'Do soft-tissue surgery in dystonia', 'Put a rigid TLSO on a child who cannot tell you about pressure'])
  ],
  mistakes: [
    ['Releasing one muscle group a year', 'Each operation is followed by a long recovery and the next problem appears.', 'Correct the whole problem list at one sitting, SEMLS, with gait analysis or video (Staying Out of Trouble ch. 16).'],
    ['Lengthening the Achilles tendon for equinus', 'It weakens the calf far more than a gastrocnemius recession and leads to calcaneal crouch.', 'Recess the gastrocnemius in nearly all; Achilles lengthening only for the severest contracture (Staying Out of Trouble ch. 16).'],
    ['Relying on a normal hip film at age 4', 'A hip can look good at 4 and be dislocated and painful at 17.', 'Repeat screening films by GMFCS level until maturity (Staying Out of Trouble ch. 16, Fig. 16-3).']
  ],
  from: 'Kay RM, Flynn JM, Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 16 (guru Jon Davids); Apley and Solomon 10e ch. 10.',
  parts: [
    { id: 'classify', title: 'What it is and how to classify', refs: ['sootp-ch16', 'apley10-ch10'], blocks: [
      facts(
        ['Cerebral palsy is a group of disorders from a static brain lesion before age 2. The lesion does not progress; stiffness, contractures and bone deformity do. If the neurology seems to progress, ask a neurologist or geneticist to look again (hydrocephalus, other diagnoses).', 'Staying Out of Trouble ch. 16.'],
        ['Most children with CP have no known risk factor. Reassure parents it is not their fault. Children gain motor milestones until about 6 to 8 years; motor function often dips a little in adolescence at GMFCS III to V.', 'Staying Out of Trouble ch. 16.'],
        ['Distribution: hemiplegia, diplegia, triplegia, quadriplegia (tetraplegia adds bulbar involvement); Europe says unilateral or bilateral. Type: spastic (the group orthopaedics helps most), dystonic (worse with time, especially in adolescence), hypotonic, or mixed.', 'Staying Out of Trouble ch. 16.'],
        ['GMFCS level I: walks without aids, no rails on stairs. II: walks without aids, uses rails, trouble on uneven ground. III: walks with crutches or walker. IV: limited walking in therapy or school. V: no head and neck control, dependent. Also assess hand function (MACS) and communication (CFCS). Do not assume a severe motor problem means a severe cognitive problem.', 'Staying Out of Trouble ch. 16.'],
        ['Prognosis for walking, given hopefully: head control by 9 months and sitting alone by 2 years predict GMFCS III or better by about 7 years; statistics are for populations, not individuals.', 'Staying Out of Trouble ch. 16 (Davids).'],
        ['Conditions mistaken for CP: familial spastic paraparesis, mitochondrial disease, leukodystrophy, congenital ataxia, brain or cord tumours and infection, Rett syndrome, metabolic or chromosomal causes.', 'Staying Out of Trouble ch. 16.']
      )
    ] },
    { id: 'exam', title: 'Examine the child with CP', refs: ['sootp-ch16'], blocks: [
      facts(
        ['Watch how the child comes in and walks to the room: that gait is more honest than the “doctor’s walk”. Talk to the child, not only the carers.', 'Staying Out of Trouble ch. 16.'],
        ['Be patient: an anxious child tenses, and you then measure spasticity rather than range. Test hip abduction with the hips and knees extended. For the popliteal angle, keep the other hip extended (a flexed opposite hip slackens the hamstrings).', 'Staying Out of Trouble ch. 16.'],
        ['Silfverskiold test: first flex the hip and knee to put the child in a flexor pattern, dorsiflex with the hindfoot inverted (eversion lets the midfoot fool you), then slowly extend the knee. Tight only with the knee straight: gastrocnemius. Tight with the knee bent too: soleus as well.', 'Staying Out of Trouble ch. 16.'],
        ['Spine: sit the child up to see the true shape, then lie on the side to see whether the curve is fixed (a rotational hump means structural).', 'Staying Out of Trouble ch. 16.'],
        ['Observe gait from the front and the side, with and without braces. Worn toes on the shoes suggest poor clearance (equinus or stiff knee). Inconsistent strides, face and toe movements point to a movement disorder.', 'Staying Out of Trouble ch. 16.'],
        ['There is no test for CP. A brain MRI is for the neurologist; the orthopaedist should ask for one only for a hemiplegic child with no explained cause.', 'Staying Out of Trouble ch. 16.']
      ),
      quickFig('paeds-cp-silfverskiold', 'Checking ankle dorsiflexion: A, wrong (the foot everts and dorsiflexion occurs through the midfoot, hiding the equinus). B, right (hindfoot inverted) and it shows a true equinus contracture.', S(16, '1'))
    ] },
    { id: 'hip', title: 'The hip: screen, stretch, reconstruct, salvage', refs: ['sootp-ch16'], blocks: [
      facts(
        ['Hip subluxation is detected only by X-ray. All children with CP need hip screening, usually beginning at age 2 to 3; repeat according to GMFCS, previous films and examination (more often in levels IV and V). Risk by GMFCS in one cohort: 0% in level I, rising to 90% in level V. Hemiplegic children of Winters and Gage type IV (flexed, internally rotated hip and flexed knee) are at later risk.', 'Staying Out of Trouble ch. 16.'],
        ['Warning signs: positive Galeazzi, asymmetric abduction or loss since the last visit or under 20° in extension, a femoral head felt posteriorly when the knees are pushed back with the hips flexed 90°.', 'Staying Out of Trouble ch. 16.'],
        ['Pain in a child with CP: look for reflux, constipation and hernia first; spastic adductors often cause pain in a younger child; true joint pain is unlikely in a young child even with severe subluxation.', 'Staying Out of Trouble ch. 16.'],
        ['Anterior dislocation (under 5%): the child lies in the figure-4 position with the hips extended, abducted and externally rotated and you feel an anterior prominence; the film may show little lateral displacement; get a CT.', 'Staying Out of Trouble ch. 16.'],
        ['Nonoperative: adductor stretching, night abduction pillow or orthosis, botulinum toxin (3 to 5 months). These delay surgery; they do not avoid it.', 'Staying Out of Trouble ch. 16.'],
        ['Surgery: consider when migration is over 40% and progressing. Under 3 to 4 years, soft-tissue adductor (and psoas) lengthening is a temporary measure. Bone surgery is best avoided under 5 because of recurrence. A VDRO with an adequate adductor lengthening is the core (a varus osteotomy acts as an adduction osteotomy); the psoas is released with the lesser trochanter. Add open reduction and pelvic osteotomy only as an arthrogram shows they are needed (“a la carte”: shorter operations, less blood loss). In bilateral cases under 10 operate on both sides, shortening 1.5 to 2 cm.', 'Staying Out of Trouble ch. 16.'],
        ['Painful chronic dislocation that cannot be reconstructed: salvage with proximal femoral resection (Castle), McHale (keeps weight-bearing), Schanz valgus osteotomy or other options; about 80% get pain relief, slowly over months. Heterotopic ossification is common after resection (single low-dose radiation on day 1 in the author’s practice). Windswept hips usually call for a VDRO on the other side.', 'Staying Out of Trouble ch. 16.']
      ),
      fig('paeds-cp-hip-screening', 'A screening X-ray at age 4 (A) with well-reduced hips; he was not screened again, and at 17 (B) he has windswept hips and a dislocated, painful, unreconstructible right hip.', S(16, '3')),
      fig('paeds-cp-hip-ct', 'A 15-year-old with GMFCS IV, Galeazzi positive and a posterior femoral head: the film shows only mild lateral uncovering, but CT shows marked posterior subluxation and posterior acetabular dysplasia.', S(16, '4')),
      fig('paeds-cp-vdro-adduction', 'Adduction made worse by a VDRO when the adductor longus is not released (lower), against adequate release (upper).', S(16, '5')),
      fig('paeds-cp-hip-arthrogram', 'A dislocated hip in a 6-year-old (A); the arthrogram at surgery (B) showed good acetabular shape and no dye pool, so no open reduction or pelvic osteotomy was needed; C, result at 6 years.', S(16, '6')),
      fig('paeds-cp-hip-salvage', 'A 15-year-old with windswept hips, left hip pain and poor sitting (A); after right VDRO and left McHale (B); at 5 years the proximal femur had remodelled and the hardware was prominent (C).', S(16, '7')),
      link('/topic/paeds-ddh-guide', 'DDH page', 'Arthrogram, spica and osteotomies for the infant hip')
    ] },
    { id: 'spine', title: 'The spine', refs: ['sootp-ch16'], blocks: [
      facts(
        ['Scoliosis rate follows GMFCS: like the general population in I and II, most in V. Early curves are postural; a rotational hump means fixed. X-ray (sitting, consistent from visit to visit).', 'Staying Out of Trouble ch. 16.'],
        ['A TLSO does not change the natural history but helps sitting and frees the hands. Use a soft foam type; rigid braces cause pressure sores. A moulded wheelchair back is the option when surgery is declined.', 'Staying Out of Trouble ch. 16.'],
        ['Fusion is a big decision with a higher risk profile than idiopathic scoliosis but satisfaction is high. Do not book on the first visit when the curve passes 50°; review in 4 to 6 months and not beyond 6 to 9 months, since curves over 60° can collapse. Usually long (upper thoracic to pelvis). Stopping at L5 is possible only when L3, L4 and L5 can be levelled with bilateral screws; otherwise fuse to the pelvis.', 'Staying Out of Trouble ch. 16.'],
        ['Infection rates were high; better preparation, broad-spectrum antibiotics, wound lavage and impermeable dressings have lowered them.', 'Staying Out of Trouble ch. 16.']
      ),
      fig('paeds-cp-spine-fusion', 'Spine deformity correction in CP: pre-operative AP and lateral films and the post-operative fusion from the upper thoracic spine to the pelvis.', S(16, '2'))
    ] },
    { id: 'knee', title: 'Knee: crouch, stiff knee, pain', refs: ['sootp-ch16'], blocks: [
      facts(
        ['Crouch gait has three types, all with flexed hips and knees: calcaneal crouch (ankle excessively dorsiflexed), apparent equinus (neutral) and jump gait (ankle equinus). Look at every level.', 'Staying Out of Trouble ch. 16.'],
        ['Early hamstring contracture: stretching and night knee immobilisers, then botulinum toxin. Consider hamstring lengthening if the popliteal angle is over 40° to 50° and the knees are too flexed in gait. It can worsen anterior pelvic tilt: use gait analysis. Do not measure the popliteal angle at the end of surgery (peroneal neuropraxia risk).', 'Staying Out of Trouble ch. 16.'],
        ['Child over 10 with a flexion contracture over 10°: bone surgery, for instance distal femoral anterior hemiepiphysiodesis with patellar tendon advancement (patella baja is not a problem; tension the extensor mechanism well).', 'Staying Out of Trouble ch. 16.'],
        ['Stiff knee gait: consider distal rectus femoris transfer only if the knee is stiff in swing, the rectus is overactive (dynamic EMG or a positive Duncan-Ely test) and GMFCS is I or II. Poor results in III and IV.', 'Staying Out of Trouble ch. 16.'],
        ['Knee pain is underappreciated (21% of children at a gait laboratory). Most treatment is nonoperative: stretching, strengthening, knee immobiliser; surgery is rarely for pain alone.', 'Staying Out of Trouble ch. 16.']
      ),
      fig('paeds-cp-crouch-surgery', 'Patella alta and open physes in a 12½-year-old girl with crouch gait (A); after anterior distal femoral hemiepiphysiodesis with patellar tendon advancement (B).', S(16, '8'))
    ] },
    { id: 'foot', title: 'Foot and ankle', refs: ['sootp-ch16'], blocks: [
      facts(
        ['Equinus: find out whether it is a true contracture (Silfverskiold). If surgery is needed, gastrocnemius recession in the vast majority; Achilles lengthening only in severe cases. Children tend to move from equinus toward calcaneal crouch as they grow, so keep gastrocsoleus surgery to a minimum. Long-standing equinus may also need toe-flexor lengthening.', 'Staying Out of Trouble ch. 16.'],
        ['Varus (commoner in hemiplegia): a wrap-around brace controls it for years. Use the confusion test for tibialis anterior (foot supinates when the child flexes the hip seated). Varus with marked equinus in stance points to tibialis posterior; varus with little equinus to tibialis anterior. Surgery: split anterior tibial tendon transfer (SPLATT, tendon-to-tendon avoids plantar pressure sores) and/or posterior tibial lengthening; fixed deformity needs a calcaneal (Dwyer) osteotomy; lateral column shortening for forefoot adduction.', 'Staying Out of Trouble ch. 16.'],
        ['Valgus (commoner in bilateral CP): most are managed in a brace. Check the ankle: if the lateral malleolus is not distal to the medial malleolus the valgus is at the ankle; get a standing AP ankle. Surgery for the foot: medial calcaneal slide or calcaneal lengthening (may overcorrect into varus in CP), talonavicular fusion for a severe midfoot break in limited walkers; plantarflexion osteotomy of the medial cuneiform for forefoot supination. Ankle valgus: guided growth with a medial malleolar screw.', 'Staying Out of Trouble ch. 16.'],
        ['Hallux valgus: toe strap in the brace; surgery for underlapping toe, pain or brace failure; first MTP fusion in brace users and non-walkers. Dorsal bunion: soft elastic straps; if flexible, tibialis anterior lengthening or SPLATT plus FHL transfer to the first metatarsal head; if rigid, first MTP fusion.', 'Staying Out of Trouble ch. 16.']
      ),
      fig('paeds-cp-splatt-sore', 'A plantar pressure sore after a split anterior tibial tendon transfer to the cuboid with a felt and button. A tendon-to-tendon transfer avoids it.', S(16, '9')),
      fig('paeds-cp-valgus-ankle', 'Standing ankle films in a GMFCS IV boy: the right valgus comes from the ankle, the left from the foot, so they need different operations.', S(16, '10')),
      fig('paeds-cp-valgus-foot-fusion', 'Severe midfoot breaks in a GMFCS III girl who could not wear braces (A), and the alignment 2 years after medial calcaneal slides and talonavicular fusions (B).', S(16, '11')),
      fig('paeds-cp-dorsal-bunion', 'Severe dorsal bunion that interferes with shoes and braces.', S(16, '12'))
    ] },
    { id: 'semls', title: 'Single-event multilevel surgery (SEMLS)', refs: ['sootp-ch16'], blocks: [
      how(
        ['Who', 'Age 6 to 10 years, motor function plateaued for at least 6 months, and no nonoperative way to address the problems. It is hard after 10.', 'Staying Out of Trouble ch. 16.'],
        ['Evidence', 'Computerised gait analysis helps; without it, examine several times and film the gait from front and side (phone apps can slow the video and measure angles).', 'Staying Out of Trouble ch. 16.'],
        ['Plan all levels together', 'Bone and soft tissue at hip, knee, ankle and foot in one operation. Avoid the “birthday syndrome”.', 'Staying Out of Trouble ch. 16.'],
        ['Do it precisely', 'Overlengthening and under-derotation give poor results. Overlengthening at the hip with obturator neurectomy gives hyperabduction; hamstrings give recurvatum or stiff knee; the heel cord gives calcaneal crouch.', 'Staying Out of Trouble ch. 16.'],
        ['Therapy', 'Family must commit to physical therapy 2 to 3 times a week for 2 to 3 months. Return to baseline takes 4 to 6 months (up to a year in teenagers); gains continue for 2 years.', 'Staying Out of Trouble ch. 16.'],
        ['After surgery', 'Manage tone: diazepam is used routinely for spasm, narcotics are less useful. Limit casts; use foam padding to protect skin.', 'Staying Out of Trouble ch. 16.']
      ),
      warn('Rarely recommend surgery at the first visit; the exceptions are a dislocated hip, severe scoliosis or a severe long-standing gait problem (Staying Out of Trouble).')
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch16'], blocks: [
      ifthen('Which one, and when', [
        ['Any child with CP, age 2 to 3 onwards', 'Hip X-ray screening, by GMFCS level', 'Staying Out of Trouble ch. 16.'],
        ['Hip “at risk”, migration under 40%', 'Stretching, night abduction, botulinum toxin; review', 'Staying Out of Trouble ch. 16.'],
        ['Migration over 40% and rising', 'Hip reconstruction: VDRO with adductor lengthening; open reduction or pelvic osteotomy as the arthrogram shows', 'Staying Out of Trouble ch. 16.'],
        ['Painful hip that cannot be rebuilt', 'Salvage (McHale or Castle)', 'Staying Out of Trouble ch. 16.'],
        ['Age 6 to 10, plateaued, several gait problems', 'SEMLS with gait analysis', 'Staying Out of Trouble ch. 16.'],
        ['Tight calf only with the knee straight', 'Gastrocnemius recession, not Achilles lengthening', 'Staying Out of Trouble ch. 16.'],
        ['Dystonic child', 'Avoid soft-tissue surgery; consider bone surgery', 'Staying Out of Trouble ch. 16.'],
        ['Spine curve over 50° to 60° in a sitter', 'Plan a long fusion, review in 4 to 6 months', 'Staying Out of Trouble ch. 16.']
      ], 'Staying Out of Trouble ch. 16. The steps are the authors’ practice, not a rule.')
    ] }
  ],
  refs: ['sootp-ch16', 'apley10-ch10'],
  verify: [
    'Everything here comes from one book, Staying Out of Trouble ch. 16. No second source was opened for the surgical details. Apley ch. 10 is listed for background only.',
    'Hip screening intervals are not given as numbers because the book says guidelines differ worldwide and depend on GMFCS level.',
    'Botulinum toxin is named as a class; no doses are given.',
    'Figure 16-9 (pressure sore after SPLATT) is on an earlier page than its caption; the mapping was checked by its content.'
  ]
});
