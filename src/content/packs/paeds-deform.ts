import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, pack, quickFig, sequence, warn } from './kit';

/** Staying Out of Trouble in Pediatric Orthopaedics 2e: chapter and figure number as printed in the book. */
const S = (ch: number, f: string) => `Courtesy: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG (eds). Staying Out of Trouble in Pediatric Orthopaedics, 2nd ed. (Wolters Kluwer, 2021), Figure ${ch}-${f}.`;

/** Varshney, Essential Orthopedics: book page printed on the page (pdf page minus 29 in this section). */
const E = (ch: number, f: string, pg: string) => `Courtesy: Varshney MK (ed). Essential Orthopedics (Principles and Practice), 2 vols (Jaypee, 2016), chapter ${ch}, Figure ${f}, p. ${pg}.`;

/** Apley and Solomon 10e: printed page = file page minus 25. */
const A = (f: string, pg: string) => APLEY_FIG(f, pg);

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
      fig('paeds-cp-dorsal-bunion', 'Severe dorsal bunion that interferes with shoes and braces.', S(16, '12')),
      link('/topic/paeds-in-toeing-guide', 'In-toeing and the rotational profile (torsion measurements)')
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

/* ------------------------------------------------------------------ BOW LEGS, KNOCK KNEES, BLOUNT */
export const paedsBlount = pack({
  id: 'paeds-blount-guide', title: 'Bow Legs, Knock Knees and Blount Disease: Normal, Suspicious, Treat', place: 'paedsDeform', updated: '2027-01-01',
  summary: 'The child with bent legs: what is normal at each age, how to tell physiological bowing from infantile Blount disease, late-onset Blount, rickets and focal fibrocartilaginous dysplasia, knock knees, and the treatment choices: brace, guided growth, osteotomy. With pictures',
  aliases: ['bow legs', 'bowlegs', 'genu varum', 'physiological bowing', 'knock knees', 'genu valgum', 'Blount disease', 'infantile Blount', 'late onset Blount', 'tibia vara', 'adolescent tibia vara', 'Langenskiold', 'metaphyseal diaphyseal angle', 'Drennan angle', 'lateral thrust', 'medial beaking', 'intermalleolar distance', 'intercondylar distance', 'guided growth', 'hemiepiphysiodesis', 'eight plate', 'tension band plate', 'Metaizeau screw', 'tibial osteotomy compartment syndrome', 'focal fibrocartilaginous dysplasia', 'rickets bow legs', 'tibial torsion looks like bow legs', 'dhanush taang', 'O-shaped legs', 'X-shaped legs'],
  badges: ['Staying Out of Trouble 2e ch. 27', 'Essential Orthopedics ch. 29'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 27 (Caird, Skaggs) · Varshney, Essential Orthopedics ch. 29, pp. 716 to 719',
  tagline: 'Most bent legs are normal. Bowing that is not improving after age 2, is asymmetric, with a lateral thrust or medial beak, is Blount disease until shown otherwise. Under 4 years treat early; older or with a bony bar needs more.',
  stats: [
    ['Over 95%', 'Of bowlegs at 18 months are physiological, not Blount', 'ok', 'Staying Out of Trouble ch. 27.'],
    ['Up to 12°', 'Normal knock-knee angle between 2 and 11 years, intermalleolar distance up to 8 cm', 'info', 'Staying Out of Trouble ch. 27 (Heath and Staheli).'],
    ['Under 4 years', 'Age at which osteotomy or guided growth for infantile Blount works best', 'op', 'Staying Out of Trouble ch. 27.']
  ],
  look: [
    ['Age, growth on the curve, early walking, weight, unilateral or bilateral, improving or worsening, family history, past infection or trauma.', 'Staying Out of Trouble ch. 27.'],
    ['Turn the patellae to face forward before you judge alignment, clinically and on the film; tibial torsion can look like bowing. Measure the intercondylar or intermalleolar distance.', 'Staying Out of Trouble ch. 27.'],
    ['Standing AP long-leg film with patellae forward; look at the medial proximal tibial physis for beaking and slope after 2 years.', 'Staying Out of Trouble ch. 27.']
  ],
  act: [
    ['Improving, symmetrical, generalised bowing of femur and tibia: observe, review in 6 months, parents photograph the child standing.', 'Staying Out of Trouble ch. 27.'],
    ['Suspect Blount: MRI if over 4 to rule out a bony bar; guided growth or osteotomy, early, to overcorrect slightly.', 'Staying Out of Trouble ch. 27.'],
    ['Short child, widened physes: check for rickets or a dysplasia and treat the cause first.', 'Staying Out of Trouble ch. 27.']
  ],
  flags: [
    ['Tibial osteotomy: the anterior tibial artery passes the interosseous membrane; release the anterior compartment and avoid epidurals.', 'Staying Out of Trouble ch. 27.'],
    ['Guided growth needs follow-up to the end; overcorrection and rebound are real.', 'Staying Out of Trouble ch. 27.']
  ],
  numbers: ['Maximum bowing at birth, straight at about 18 months, maximum valgus at about 4 years, straight to slight valgus at maturity', 'Tibial metaphyseal-diaphyseal angle over 16° raises the chance of Blount (over 11° in older work; under 10° resolves in 95%)', 'Late-onset Blount: age 9 or more; half have distal femoral varus too'],
  key: [
    ['Normal development never gets worse with time: worsening is always a concern.', 'Staying Out of Trouble ch. 27 (Skaggs).'],
    ['Blount is a disorder of the medial proximal tibial physis under load (Hueter-Volkmann principle), common in early walkers who are heavy.', 'Essential Orthopedics ch. 29.'],
    ['Before you correct an obvious deformity, look for a compensatory deformity that keeps the mechanical axis straight.', 'Staying Out of Trouble ch. 27.']
  ],
  glance: [
    cards('Sort the child', ['Baby', 'Physiological', 'Symmetric, generalised bow, improving, age under 2 to 3.', 'ok'], ['Siren', 'Blount disease', 'Lateral thrust, focal tibial angulation, medial beak, not improving.', 'warn'], ['Bone', 'Other causes', 'Rickets, dysplasia, infection, focal fibrocartilaginous dysplasia.', 'info']),
    sequence('Bowed legs, in order', 'History: age, early walker, weight, growth percentile, family', 'Patellae forward; measure distance; long-leg standing film', 'Physiological: review in 6 months; Blount: stage it', 'Under 4: guided growth or osteotomy; over 4: MRI for a bar', 'Follow to correction; overcorrect slightly'),
    dodont(['Rotate the knees so the patellae point forward before you judge', 'Look for a compensatory deformity in metabolic disease', 'Place cannulated epiphyseal and solid metaphyseal screws for guided growth'], ['Rely on X-rays to call Blount under 2 years', 'Use a standard Blount staple in a young cartilaginous tibia', 'Use a tension band plate for growth arrest in leg length'])
  ],
  mistakes: [
    ['Diagnosing Blount disease from an X-ray under 2 years', 'Definite signs (beaking, fragmentation) do not show before 2.', 'Use clinical signs and follow-up; take a standing film and compare in 6 months (Staying Out of Trouble ch. 27).'],
    ['Judging alignment with the feet forward', 'In tibial torsion the patellae point outwards, so the legs seem bowed.', 'Turn the patellae forward; photograph and draw an X on the patella for the film (Staying Out of Trouble ch. 27).'],
    ['Osteotomy alone when a bony bar is present', 'The deformity recurs quickly while there is growth left.', 'MRI after age 4; excise the bar as well (Staying Out of Trouble ch. 27).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 27 (Caird, Skaggs); Varshney, Essential Orthopedics ch. 29, pp. 716 to 719.',
  parts: [
    { id: 'normal', title: 'What is normal, and how to measure', refs: ['sootp-ch27'], blocks: [
      facts(
        ['Maximum bowing at birth; straight legs at about 18 months; maximum knock knees around 4 years; straight to slightly valgus at maturity.', 'Staying Out of Trouble ch. 27.'],
        ['History helps: normal pregnancy, early walking (Blount), nutritional rickets risk (dark skin, northern climate, breast-fed), previous infection or trauma, unilateral or bilateral, overweight, family history of bent bones (for example X-linked hypophosphataemic rickets).', 'Staying Out of Trouble ch. 27.'],
        ['A child with bent legs whose height is more than 2 standard deviations below normal needs a search for rickets or a skeletal dysplasia.', 'Staying Out of Trouble ch. 27.'],
        ['Measure the intercondylar distance (bowlegs) or intermalleolar distance (knock knees) and plot it; repeat at 6 months. Normal children of 2 to 11 years may have knock knees up to 12° and a distance up to 8 cm; bowlegs after 2 years is abnormal (Heath and Staheli).', 'Staying Out of Trouble ch. 27.'],
        ['Same film conditions every time: weight-bearing status and patellae forward.', 'Staying Out of Trouble ch. 27.']
      ),
      quickFig('paeds-blount-normal-alignment', 'Normal progression: A, 6 months (bowed); B, 18 months (straight); C, 4 years (knock knees); D, adult (straight to slight valgus).', S(27, '1')),
      fig('paeds-blount-normal-limits', 'Normal limits of knee angle (top) and intercondylar or intermalleolar distance (bottom) by age, with 2 standard deviations.', S(27, '4')),
      fig('paeds-blount-patella-forward', 'Radiograph of a child with clinical left knock knee: externally rotated, the valgus is hidden (A); with the patella pointing forward the valgus shows (B).', S(27, '5')),
      fig('paeds-blount-tibial-torsion-mimic', 'Apparent genu varum of tibial torsion: with the feet forward the knees point outwards (A); with the patellae forward there is no bowing (B).', S(27, '6'))
    ] },
    { id: 'varum', title: 'Genu varum: physiological, or Blount disease?', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      facts(
        ['At 18 months, over 95% are physiological. Cover the foot and turn the patella to the ceiling: if the knee is then in valgus it is internal tibial torsion and not Blount.', 'Staying Out of Trouble ch. 27.'],
        ['Suspect Blount when: the child is over 2, there is a lateral thrust in stance, focal angulation at the proximal tibia, medial beaking and downward slope of the proximal tibial metaphysis (not visible before 2 years), and the parents say it is not improving. Obesity, African ancestry, early walking and one side only raise suspicion.', 'Staying Out of Trouble ch. 27.'],
        ['Likely physiological when: improving, symmetric, generalised bow of femur and tibia.', 'Staying Out of Trouble ch. 27.'],
        ['Radiographic risk: metaphyseal-diaphyseal angle over 16° at 18 months raises the likelihood of Blount (Drennan’s older cut-off was 11°, and 15° is considered more appropriate); under 10° resolves in 95%.', 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29.'],
        ['Blount disease is a growth disorder of the posteromedial proximal tibial physis under load (Hueter-Volkmann principle), causing varus, internal tibial torsion and sometimes flexion of the diaphysis on the epiphysis. It never occurs under 1 year. Infantile: under 3 years; juvenile: 4 to 10; adolescent: over 10.', 'Essential Orthopedics ch. 29.'],
        ['Langenskiold staged the infantile form in six stages: 1 medial beak; 2 medial wedge and saucer; 3 step; 4 epiphysis crosses the physeal level; 5 medial cleft or double epiphysis; 6 medial physeal bridge. Simple osteotomy works up to stage IV before age 8; beyond that it often fails.', 'Essential Orthopedics ch. 29.']
      ),
      fig('paeds-blount-physiologic-siblings', 'A 3-year-old with bowed legs next to his brother who outgrew it; the radiograph shows generalised bowing of femur and tibia and normal physes, so he was observed; at 5 it had resolved.', S(27, '7')),
      fig('paeds-blount-signs', 'Signs of Blount: lateral thrust (A), focal angulation at the proximal tibia (B), medial beaking with a downward-sloping metaphysis (C).', S(27, '8')),
      fig('paeds-blount-langenskiold', 'Langenskiold stages 1 to 6 of infantile tibia vara.', E(29, '31A to F', '719'))
    ] },
    { id: 'treat', title: 'Treating Blount disease', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      facts(
        ['Brace: an unjointed KAFO to unload the knee is argued for before age 3. It is hard to fit in an obese child and worn by day; its effect on natural history is controversial. About half of tibia vara may improve with time; progression is linked to Langenskiold stage 3 changes.', 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29.'],
        ['Child over 3 with progressive varus and infantile radiographic changes: guided growth (temporary lateral hemiepiphysiodesis) or osteotomy, by shared decision. Guided growth: best under 4 years with no medial bony bar (check MRI); modular screw-and-plate rather than a standard staple (poor purchase in the cartilaginous tibia); not for a child with marked internal tibial torsion; follow until full correction, then remove the implant or arrest the physis to prevent recurrence. Tell families the leg will not be straight at once.', 'Staying Out of Trouble ch. 27.'],
        ['Osteotomy: best under 4; over 4 get an MRI for a bar and excise it with the osteotomy. Cut the fibula obliquely first, midway down the leg. Straight tibial cut below the tubercle (pre-drill and finish with an osteotome). External rotation and lateral translation of the distal fragment first, then correct angulation; overcorrect into slight valgus; K-wires and a long leg cast. Check the mechanical axis in theatre with a cord and C-arm; it should pass through the knee centre or just lateral. The anterior tibial artery can be occluded by acute correction: release the anterior compartment and avoid epidural or intrathecal anaesthesia.', 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29.'],
        ['Overcorrect the mechanical axis to at least 5° and translate the distal fragment laterally to reduce recurrence; add derotation. Stage IV and V cannot be treated by simple osteotomy; excise the bridge and interpose material. Stage VI with under 2 years of growth: realignment with lateral epiphysiodesis, later lengthening.', 'Essential Orthopedics ch. 29.'],
        ['Late-onset (age 9 or more, usually obese): the beaking and fragmentation of the infantile form are rare; varus is in the tibia and half also have distal femoral varus. Femoral varus over 8° with much growth left: guided growth; little growth: femoral osteotomy with plate. Tibial osteotomy: an external fixator with acute or gradual correction is usually best (or the Afghan percutaneous osteotomy with a Gigli saw through two small incisions).', 'Staying Out of Trouble ch. 27.']
      ),
      fig('paeds-blount-guided-growth', 'A 3½-year-old with bilateral infantile Blount: MRI showed no bar; modular plates and screws were placed; at 22 and 31 months the correction is asymmetric and needs follow-up to avoid recurrence.', S(27, '9')),
      fig('paeds-blount-staple-extrusion', 'A Blount staple extruding from a young tibia: use a modular screw-and-plate instead.', S(27, '10')),
      fig('paeds-blount-mri-bar', 'MRI showing a bony bridge across the medial physis: osteotomy alone will recur.', S(27, '11')),
      fig('paeds-blount-late-onset', 'Late-onset Blount disease in a 12-year-old: widened lateral physes of femur and tibia (yellow) and a blunted medial tibial epiphysis (red); there is no fragmentation.', S(27, '12'))
    ] },
    { id: 'other', title: 'Other causes of varus and the compensatory trap', refs: ['sootp-ch27'], blocks: [
      facts(
        ['Rickets (nutritional, renal, hypophosphataemic) gives varus or valgus, with widened and cupped physes. Renal rickets after age 4 usually goes into valgus. Control the disease medically first; surgery before that recurs, and osteotomies may not heal if the doses are wrong. Work with the endocrinologist.', 'Staying Out of Trouble ch. 27 (Caird).'],
        ['Compensatory deformity: a child with hypophosphataemic rickets may have shaft varus balanced by distal femoral valgus. Correcting only the shaft leaves excess valgus. When a big anatomic deformity has a normal mechanical axis, look for the compensating one.', 'Staying Out of Trouble ch. 27.'],
        ['Focal fibrocartilaginous dysplasia: a focal indentation of the medial proximal tibia with normal physis and epiphysis and no metaphyseal slope. At least 45% of tibial cases resolve, so observe first.', 'Staying Out of Trouble ch. 27.'],
        ['Other causes: growth plate injury from trauma or infection (neonatal, meningococcal), skeletal dysplasia. Short stature plus deformity needs a work-up. Do not just do something: a 2-year-old with renal failure improved once the kidney problem was managed.', 'Staying Out of Trouble ch. 27.']
      ),
      fig('paeds-blount-rickets-compensation', 'Hypophosphataemic rickets: primary femoral shaft varus with compensatory distal femoral valgus.', S(27, '15')),
      fig('paeds-blount-focal-fibrocartilaginous', 'Focal fibrocartilaginous dysplasia: a focal defect in the medial proximal tibia without metaphyseal sloping.', S(27, '16')),
      link('/topic/mbd-rickets-osteomalacia-guide', 'Rickets and osteomalacia')
    ] },
    { id: 'valgum', title: 'Genu valgum and guided growth', refs: ['sootp-ch27'], blocks: [
      facts(
        ['Symmetric valgum peaks at 3 to 4 years and settles to 5° to 9°. Severe valgum, or at other ages, suggests renal osteodystrophy, skeletal dysplasia, or a post-traumatic cause (an incomplete proximal tibial metaphyseal, or Cozen, fracture).', 'Staying Out of Trouble ch. 27.'],
        ['Consider surgery when symptomatic (gait, running, pain, patellar symptoms) or when the mechanical axis passes lateral to the middle of the lateral femoral condyle. The aim: axis within the middle two quadrants of the knee. Overcorrect slightly under age 10 because of rebound after implant removal.', 'Staying Out of Trouble ch. 27.'],
        ['Guided growth: single screw (Metaizeau; good for distal tibia and distal femur; not the proximal tibia), 8-plate, or modular screw and plate. Permanent hemiepiphysiodesis overcorrected in 12%. Screws parallel to the physis give better correction than divergent ones; cannulated screw in the epiphysis over a wire, solid screw in the metaphysis.', 'Staying Out of Trouble ch. 27.'],
        ['Follow every guided growth patient: a boy with spina bifida was lost for 4 years. An open growth plate does not mean a growing one: results are unpredictable in metabolic disease and skeletal dysplasia (a boy with Lowe syndrome got worse).', 'Staying Out of Trouble ch. 27.']
      ),
      fig('paeds-blount-valgum-axis', 'Renal osteodystrophy: widened physis, and a mechanical axis that falls lateral to the knee.', S(27, '17')),
      fig('paeds-blount-single-screw', 'A single threaded screw across the edge of the growth plate as a hemiepiphysiodesis.', S(27, '18')),
      fig('paeds-blount-eight-plate', 'The 8-plate: growth is blocked on one side, and the screws angle as the physis grows asymmetrically.', S(27, '19')),
      fig('paeds-blount-plate-correction', 'Progressive angulation of the screws as the deformity corrects: at implantation, 2 and 9 months.', S(27, '20')),
      fig('paeds-blount-malleolar-screw', 'A medial malleolar screw for a valgus ankle in a boy with spina bifida: almost neutral in A; 4 years later (B) after he was lost to follow-up.', S(27, '21')),
      fig('paeds-blount-screw-plate-types', 'Cannulated screw in the epiphysis over a wire, solid screw in the metaphysis.', S(27, '23'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      ifthen('Which one, and when', [
        ['Under 2 to 3 years, symmetric, improving', 'Observe, measure, review in 6 months', 'Staying Out of Trouble ch. 27.'],
        ['Not improving or worsening, with lateral thrust or beak, under 3', 'Consider a KAFO (controversial) and review at short intervals', 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29.'],
        ['Progressive infantile Blount, age 3 to 4, no bar', 'Guided growth (modular plate) or osteotomy', 'Staying Out of Trouble ch. 27.'],
        ['Over 4, or Langenskiold 4 or more', 'MRI for a bar; osteotomy with bar excision', 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29.'],
        ['Late-onset, growth left', 'Guided growth for femoral varus over 8°; tibial osteotomy with an external fixator', 'Staying Out of Trouble ch. 27.'],
        ['Rickets or short stature', 'Treat the disease first; surgery later', 'Staying Out of Trouble ch. 27.'],
        ['Symptomatic valgum, axis lateral to the knee', 'Guided growth of the distal femur', 'Staying Out of Trouble ch. 27.']
      ], 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29. The steps are the authors’ practice, not a rule.')
    ] }
  ],
  refs: ['sootp-ch27', 'varshney-2016'],
  verify: [
    'The MDA cut-offs differ by source: 16° (Staying Out of Trouble), 11° (Drennan, older) and 15° (Essential Orthopedics says newer studies favour it). We show all three.',
    'The Langenskiold table is from Essential Orthopedics; Staying Out of Trouble does not give stages. The EO picture is small.',
    'Essential Orthopedics says simple osteotomy works to stage IV before 8 years; Staying Out of Trouble says best under 4 years. Both shown.',
    'No implant sizes or drug doses are given.',
    'The link to the rickets page was checked to exist.'
  ]
});

/* ------------------------------------------------------------------ CONGENITAL MUSCULAR TORTICOLLIS */
export const paedsTorticollis = pack({
  id: 'paeds-torticollis-guide', title: 'Congenital Muscular Torticollis and the Child with a Wry Neck', place: 'paedsDeform', updated: '2027-01-01',
  summary: 'The infant with a head tilt: sternomastoid tumour and congenital muscular torticollis, what else it can be (atlantoaxial rotatory fixation, Klippel-Feil, tumour, infection), stretching, helmet, and the rare release. With pictures',
  aliases: ['torticollis', 'wry neck', 'congenital muscular torticollis', 'CMT', 'sternomastoid tumour', 'sternocleidomastoid tumour', 'SCM tightness', 'cock robin position', 'plagiocephaly', 'facial asymmetry infant', 'head tilt infant', 'atlantoaxial rotatory subluxation', 'atlantoaxial rotatory fixation', 'Grisel syndrome', 'Klippel-Feil', 'sternocleidomastoid release', 'bipolar release', 'molding helmet', 'gardan tedhi', 'neck tilt baby'],
  badges: ['Staying Out of Trouble 2e ch. 21', 'Apley 10e ch. 17'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 21 (Vitale, Skaggs, Flynn) and ch. 12 · Apley and Solomon 10e ch. 17, pp. 462 to 464',
  tagline: 'About 80% of congenital muscular torticollis resolves on its own. Stretch early, look for the hips and the cause if there is no tight muscle, and release only for a tight cord in an older child with persistent deformity.',
  stats: [
    ['About 80%', 'Of congenital muscular torticollis resolves spontaneously', 'ok', 'Staying Out of Trouble ch. 21.'],
    ['About 1%', 'Reported incidence in newborns and infants', 'info', 'Apley 10e ch. 17.'],
    ['About 8%', 'Of congenital torticollis has coexisting hip dysplasia', 'warn', 'Essential Orthopedics ch. 32.']
  ],
  look: [
    ['Head tilted to the side of the tight muscle, face turned to the other shoulder; a lump in the SCM in the first weeks; facial asymmetry and plagiocephaly later.', 'Apley 10e ch. 17.'],
    ['Examine the spine, hips and limbs first, then the neck. Hips and spine of every child under 5.', 'Staying Out of Trouble ch. 12.'],
    ['Feel for a tight, hard SCM. If there is no tight muscle, suspect another cause.', 'Staying Out of Trouble ch. 21.']
  ],
  act: [
    ['Tight SCM, otherwise well: daily stretching taught to the parents; review.', 'Apley 10e ch. 17; Staying Out of Trouble ch. 21.'],
    ['Marked plagiocephaly: consider a molding helmet.', 'Staying Out of Trouble ch. 21.'],
    ['Not resolving or no tight muscle: spine radiographs, look for another cause; CT for a C1 to occiput anomaly.', 'Staying Out of Trouble ch. 21.']
  ],
  flags: [
    ['Acute painful tilt after a throat infection or surgery: atlantoaxial rotatory fixation (Grisel). Do not do physiotherapy.', 'Apley 10e ch. 17.']
  ],
  numbers: ['Tumour appears in the first weeks and usually fades in months', 'Persisting beyond 1 year: operative correction is advised (Apley)', 'Bipolar release: take out 1 cm of muscle at each end (Skaggs)'],
  key: [
    ['The lump and the tight cord are probably scarring after a compartment-type injury, not an overactive muscle.', 'Staying Out of Trouble ch. 21.'],
    ['Never release an SCM you cannot feel to be tight.', 'Staying Out of Trouble ch. 21 (Skaggs).'],
    ['Botulinum toxin added to physiotherapy is illogical and could be harmful in the authors’ view.', 'Staying Out of Trouble ch. 21.']
  ],
  glance: [
    cards('Tight, or not?', ['Baby', 'Muscular', 'Tight SCM, lump early, tilt to that side.', 'ok'], ['Siren', 'Acute painful tilt', 'After an infection or trauma: rotatory fixation.', 'warn'], ['Search', 'No tight muscle', 'Spine films, CT of C1 to occiput, eyes, neurology.', 'info']),
    sequence('Wry neck, in order', 'Examine hips and spine first', 'Feel the SCM and look at the face and skull', 'Stretch daily; review', 'Not resolving: spine films, look for another cause', 'Older child with a tight cord: release'),
    dodont(['Examine the hips of every torticollis baby', 'Take spine radiographs if it does not resolve', 'Consider a helmet for marked plagiocephaly'], ['Release an SCM that is not clearly tight', 'Add botulinum toxin to stretching', 'Give physiotherapy for an acute Grisel subluxation'])
  ],
  mistakes: [
    ['Looking only at the neck', 'Hip dysplasia and spine or limb problems travel with torticollis.', 'Examine hips and spine first, the neck last (Staying Out of Trouble ch. 12).'],
    ['Calling every wry neck congenital muscular', 'Klippel-Feil, C1 anomalies, tumours, infection, eyes and neurology can cause it.', 'If no tight muscle, or no resolution, X-ray the spine and look further (Staying Out of Trouble ch. 21; Apley 10e ch. 17).'],
    ['Releasing a muscle that is not tight', 'The child keeps the tilt and gets a scar.', 'Operate only for an obvious tight cord (Skaggs, Staying Out of Trouble ch. 21).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 21 and ch. 12; Apley and Solomon 10e ch. 17; Varshney, Essential Orthopedics ch. 32.',
  parts: [
    { id: 'cmt', title: 'Congenital muscular torticollis', refs: ['sootp-ch12', 'sootp-ch21', 'apley10-ch17'], blocks: [
      facts(
        ['One sternocleidomastoid (SCM) is fibrous and does not lengthen with growth. Head tilts to that side; the face turns to the opposite shoulder, the ear approaching the shoulder. Incidence about 1%. Linked to intrauterine packaging or birth injury; difficult labour or breech is common.', 'Apley 10e ch. 17.'],
        ['A lump is visible in the first weeks and disappears over months. The deformity may not show until 1 to 2 years. Later: facial hemihypoplasia and plagiocephaly.', 'Apley 10e ch. 17.'],
        ['Roughly 80% resolve spontaneously. Stretching may speed resolution and helps late presenters and recalcitrant cases.', 'Staying Out of Trouble ch. 21.'],
        ['If the diagnosis is made early, daily muscle stretching may prevent the incipient deformity.', 'Apley 10e ch. 17.'],
        ['Hip dysplasia coexists in about 8%: examine the hips. Examine the chief complaint last: examine spine, upper and lower limbs first.', 'Essential Orthopedics ch. 32; Staying Out of Trouble ch. 12.']
      ),
      quickFig('paeds-torticollis-clinical-ct', 'Congenital torticollis: head tilted to the left shoulder with slight rotation to the other side; 3D CT of the same child showing atlantoaxial fusion, a reminder that some tilts are bony.', A('17.10', '462')),
      fig('paeds-torticollis-xray', 'AP cervical spine of a child with congenital torticollis, head tilted to the right.', A('17.11', '463')),
      fig('paeds-torticollis-natural-history', 'Natural history: sternomastoid tumour in a baby (a); early wry neck (b); deformity with facial hemiatrophy in the adolescent (c); sites for division of the sternomastoid (d); before and after operation (e, f).', A('17.12', '463')),
      link('/topic/paeds-ddh-guide', 'DDH: examine and image the hips')
    ] },
    { id: 'treat', title: 'Treatment, and when to release', refs: ['sootp-ch21', 'apley10-ch17'], blocks: [
      facts(
        ['Physiotherapy (stretching) is commonly used; it may speed resolution and manage delayed or recalcitrant cases.', 'Staying Out of Trouble ch. 21.'],
        ['If significant plagiocephaly is present, consider a molding helmet; this needs a good orthotist.', 'Staying Out of Trouble ch. 21.'],
        ['Botulinum toxin has been used with physiotherapy, but the authors consider this illogical: the pathology is probably scarring from compartment syndrome and not an overactive muscle.', 'Staying Out of Trouble ch. 21.'],
        ['Surgical release is rare; limit it to older children with significant persistent deformity despite conservative treatment. The authors have done very few. Apley advises operation if it persists beyond 1 year to avoid progressive facial deformity; the two advice sets differ, so show the family the real indication.', 'Staying Out of Trouble ch. 21; Apley 10e ch. 17.'],
        ['Skaggs: never release an SCM unless you feel an obvious tight muscle. Bipolar release, taking out 1 cm of muscle at both ends. He has not seen overcorrection or a defect at the resection site, but has seen undercorrection needing a second operation. C1-occiput anomalies are often seen only on CT.', 'Staying Out of Trouble ch. 21 (Skaggs).']
      )
    ] },
    { id: 'other', title: 'When it is not muscular', refs: ['sootp-ch21', 'apley10-ch17'], blocks: [
      facts(
        ['Differential: Klippel-Feil syndrome, Grisel syndrome, neurological causes, neoplasms, infection, congenital scoliosis. Also eye and semicircular canal disorders; a disc lesion or cervical injury in the adult.', 'Staying Out of Trouble ch. 21; Apley 10e ch. 17.'],
        ['In atlantoaxial subluxation the SCM is prominent on the opposite side; in congenital torticollis it is prominent and tight on the tilted side.', 'Apley 10e ch. 17.'],
        ['Acquired causes: infection (lymphadenitis, retropharyngeal abscess, discitis, tuberculosis), tumours (posterior fossa, intraspinal, eosinophilic granuloma), juvenile arthritis, benign paroxysmal torticollis, trauma, idiopathic.', 'Apley 10e ch. 17.'],
        ['Atlantoaxial rotatory fixation (Grisel): acute painful tilt after minor trauma, nasopharyngeal infection, tonsillectomy or retropharyngeal abscess; the chin is shifted to one side. Get open-mouth views and CT in neutral and maximum lateral rotation. Mild: soft collar and analgesics; if no resolution in a week, halter traction and bed rest; halo in resistant cases; C1-C2 fusion if unstable, recurrent or neurologically compromised. Physiotherapy may be contraindicated; manual reduction without general anaesthetic is not tolerated.', 'Apley 10e ch. 17.'],
        ['Klippel-Feil: fusion of at least two cervical segments; often renal, Sprengel, deafness and heart associations; short neck, low hairline and limited movement, though under 50% have all of these.', 'Apley 10e ch. 17.']
      ),
      fig('paeds-torticollis-grisel', 'Atlantoaxial rotatory subluxation: a child on halter traction (a); axial CT (b) and 3D reconstruction (c) of the C1-C2 rotatory subluxation.', A('17.13', '464'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch21', 'apley10-ch17'], blocks: [
      ifthen('Which one, and when', [
        ['Tight SCM, baby, well', 'Daily stretching taught to parents; review; hips examined', 'Staying Out of Trouble ch. 21; Apley 10e ch. 17.'],
        ['Marked plagiocephaly', 'Consider a molding helmet', 'Staying Out of Trouble ch. 21.'],
        ['No tight muscle, or not resolving', 'Spine radiographs; CT of C1 to occiput; look for another cause', 'Staying Out of Trouble ch. 21.'],
        ['Acute painful tilt after infection or trauma', 'Open-mouth view and CT; collar, then traction; fuse only if unstable', 'Apley 10e ch. 17.'],
        ['Older child, clearly tight cord, deformity persisting', 'Bipolar SCM release (1 cm from each end)', 'Staying Out of Trouble ch. 21.']
      ], 'Staying Out of Trouble ch. 21; Apley 10e ch. 17. The steps are the authors’ practice, not a rule.')
    ] }
  ],
  refs: ['sootp-ch12', 'sootp-ch21', 'apley10-ch17'],
  verify: [
    'Staying Out of Trouble limits release to older children after failed conservative care; Apley says operate if it persists beyond 1 year. We show both; the cord must be obviously tight in either case.',
    'The chapter 21 reference for torticollis is the early-onset scoliosis chapter in the book, where CMT is listed at its end. Figure 17.10 is from Apley.',
    'No stretching technique, helmet schedule or drug dose is given because neither book prints one.',
    'Ultrasound for the sternomastoid lump is not described in the books we hold.'
  ]
});

/* ------------------------------------------------------------------ FLATFOOT AND COALITION */
export const paedsFlatfoot = pack({
  id: 'paeds-flatfoot-guide', title: 'Flatfoot in the Child: Flexible, Rigid, Coalition', place: 'paedsDeform', updated: '2027-01-01',
  summary: 'The child with a flat foot: when to do nothing, how to tell flexible from rigid, the tight heel cord, tarsal coalition, and the few cases that need surgery. With pictures',
  aliases: ['flatfoot', 'flat foot', 'pes planus', 'flexible flatfoot', 'rigid flatfoot', 'pes planovalgus', 'tarsal coalition', 'calcaneonavicular coalition', 'talocalcaneal coalition', 'C-sign', 'anteater sign', 'accessory navicular', 'tight heel cord', 'Achilles contracture', 'orthotics for children', 'arch support', 'calcaneal lengthening osteotomy', 'arthroereisis', 'calcaneovalgus foot', 'vertical talus', 'congenital vertical talus', 'oblique talus', 'peroneal spastic flatfoot', 'chapta paer', 'flat feet child'],
  badges: ['Staying Out of Trouble 2e ch. 29'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 29 (Milbrandt and others)',
  tagline: 'Flat feet are the normal shape of an infant and common in adults. Treat the symptom, not the shape: a painful, rigid or tight-heeled foot needs work-up; an asymptomatic flexible one needs reassurance and no orthotic.',
  stats: [
    ['23%', 'Of adults have flatfoot, usually without symptoms', 'ok', 'Staying Out of Trouble ch. 29.'],
    ['8 to 16 years', 'Usual age when a tarsal coalition becomes painful', 'info', 'Staying Out of Trouble ch. 29.'],
    ['20%', 'Of patients with a coalition on CT had a second coalition (tertiary centre)', 'warn', 'Staying Out of Trouble ch. 29.']
  ],
  look: [
    ['Stand on toes: the hindfoot goes from valgus to varus and the arch appears in a flexible foot. Cup the heel and invert and evert it.', 'Staying Out of Trouble ch. 29.'],
    ['Test the heel cord: ankle dorsiflexion under 10° with the knee straight and the subtalar joint neutral to slightly varus.', 'Staying Out of Trouble ch. 29.'],
    ['Weight-bearing X-rays only; many films patients bring are not.', 'Staying Out of Trouble ch. 29.']
  ],
  act: [
    ['Asymptomatic flexible flatfoot: reassure; no orthotic, no special shoes.', 'Staying Out of Trouble ch. 29.'],
    ['Painful flexible flatfoot: soft off-the-shelf insert first; Achilles stretching twice daily if tight.', 'Staying Out of Trouble ch. 29.'],
    ['Rigid or painful stiff foot: suspect coalition; oblique view, CT, MRI.', 'Staying Out of Trouble ch. 29.']
  ],
  flags: [
    ['Rigid flatfoot with a neuromuscular, inflammatory, infective or connective-tissue cause needs that diagnosis first.', 'Staying Out of Trouble ch. 29.'],
    ['Avoid triple arthrodesis and subtalar arthroereisis implants in a child.', 'Staying Out of Trouble ch. 29.']
  ],
  numbers: ['Heel cord test: at least 10° ankle dorsiflexion expected', 'Coalition pain starts between 8 and 16 years', 'C-sign present in only 40% of coalitions in one series of 48 patients'],
  key: [
    ['Regardless of the form of the foot, altered function (pain, sores, difficult shoe wear) dictates treatment.', 'Staying Out of Trouble ch. 29.'],
    ['Corrective shoes and inserts do not change the course of flexible flatfoot in children.', 'Staying Out of Trouble ch. 29.'],
    ['Rigidity does not predict need for treatment: many rigid flatfeet are painless.', 'Staying Out of Trouble ch. 29.']
  ],
  glance: [
    cards('Sort the flat foot', ['Footprints', 'Flexible, no pain', 'Normal variant. Reassure, no orthotic.', 'ok'], ['Ruler', 'Tight heel cord or accessory navicular', 'Stretch, soft insert, then reassess.', 'info'], ['Siren', 'Rigid or painful', 'Coalition, vertical talus, neuromuscular or inflammatory cause.', 'warn']),
    sequence('Flat foot, in order', 'Stand, toe-rise, cup the heel', 'Heel cord test', 'Weight-bearing X-rays', 'Rigid: oblique view, CT, MRI', 'Treat symptoms; surgery last'),
    dodont(['Reassure the family about a painless flexible foot', 'Test the heel cord in every painful flatfoot', 'Get weight-bearing films'], ['Prescribe a hard custom orthotic for a painless flexible foot', 'Use a subtalar arthroereisis implant', 'Fuse the subtalar joints as a first resort'])
  ],
  mistakes: [
    ['Treating an asymptomatic flexible foot', 'Shoes and inserts do not change the natural course and the child gets self-esteem problems.', 'Reassure; treat only pain, sores or poor shoe fit (Staying Out of Trouble ch. 29).'],
    ['Missing the tight heel cord', 'It can cause medial midfoot pain and is easily overlooked.', 'Test dorsiflexion with the knee extended and the subtalar neutral to varus; stretch twice daily (Staying Out of Trouble ch. 29).'],
    ['Calling a rigid painful foot "just flat"', 'A tarsal coalition or other cause can hide on plain films.', 'Look at subtalar motion; get an oblique view, CT and, if negative, MRI (Staying Out of Trouble ch. 29).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 29 (Milbrandt and others).',
  parts: [
    { id: 'flexible', title: 'Flexible flatfoot: assess and reassure', refs: ['sootp-ch29'], blocks: [
      facts(
        ['Flatfoot is the normal foot shape of infants: excess fat plus true valgus of bones and joints. The arch becomes pronounced as the fat goes. Present in 23% of adults and usually asymptomatic.', 'Staying Out of Trouble ch. 29.'],
        ['Key predictor of symptoms: hindfoot motion. Stiff flatfeet tend to be more symptomatic. Causes of rigid flatfoot: tarsal coalition, vertical talus, neuromuscular condition, inflammatory arthritis, infection, connective tissue disorders such as arthrogryposis.', 'Staying Out of Trouble ch. 29.'],
        ['Test: stand on the toes; a flexible hindfoot moves valgus to varus and the arch appears. Or cup the heel and shift it from side to side.', 'Staying Out of Trouble ch. 29.'],
        ['Tell the family it is a normal variation; flexible flatfeet were not a source of disability in military recruits or shop workers. Corrective shoes or inserts do not change the course and shoe modification in childhood has been linked to lower self-esteem in adult life.', 'Staying Out of Trouble ch. 29.'],
        ['Painful flexible flatfoot: treat by symptoms, not by flexible or rigid. Over-the-counter soft inserts often help diffuse aching; custom inserts if that fails. Podiatrist orthotics tend to be hard and painful. No evidence that one shoe type helps foot development: choose what is comfortable.', 'Staying Out of Trouble ch. 29.'],
        ['Painful flexible flatfoot may have an accessory navicular or a tight heel cord. Test the heel cord with the knee extended and the subtalar joint neutral to slightly varus: under 10° dorsiflexion and medial midfoot pain means treat. Start twice-daily Achilles stretching in neutral alignment with the knee extended.', 'Staying Out of Trouble ch. 29.']
      ),
      quickFig('paeds-flatfoot-flexible-toestand', 'Flexible flatfoot: very flat foot standing (A); the arch appears on tiptoe (B).', S(29, '13')),
      fig('paeds-flatfoot-hindfoot-toes', 'Toe-stand test: hindfoot valgus (A) goes to varus on tiptoe (B), proving the hindfoot is mobile.', S(29, '15')),
      fig('paeds-flatfoot-heel-cup', 'Hindfoot mobility: cup the heel and shift it into inversion and eversion.', S(29, '16')),
      fig('paeds-flatfoot-weightbearing-xray', 'Non-weight-bearing AP looks reasonable (A); weight-bearing view moments later shows medial subluxation of the talar head (B).', S(29, '17'))
    ] },
    { id: 'coalition', title: 'Rigid foot: tarsal coalition', refs: ['sootp-ch29'], blocks: [
      facts(
        ['Common cause of foot pain in older children and adolescents, and of recurrent ankle sprains. Suspect it from reduced subtalar motion and inability to invert the hindfoot; many have a rigid heel valgus and tight peroneal tendons.', 'Staying Out of Trouble ch. 29.'],
        ['Radiographs: AP and lateral give clues only. Oblique view is usually diagnostic of a calcaneonavicular coalition (elongated anterior process, the anteater sign). Harris view sometimes shows a talocalcaneal coalition; CT is the most reliable. C-sign on the lateral: present in 40% of coalitions in one series, so its absence does not rule one out. A dorsal talar head spur suggests a subtalar coalition.', 'Staying Out of Trouble ch. 29.'],
        ['CT every foot with a calcaneonavicular coalition on plain films: a second coalition was found in 20% at one tertiary centre.', 'Staying Out of Trouble ch. 29.'],
        ['Older child with lateral sinus tarsi pain and reduced hindfoot motion but no bone coalition on X-ray and CT: MRI for a thickened fibrous calcaneonavicular band or T2 oedema; a diagnostic local anaesthetic injection helps.', 'Staying Out of Trouble ch. 29.'],
        ['Most coalitions are asymptomatic; treating one that is not painful is a pitfall. A few weeks in a cast or boot may get a child through a painful spell but in most painful cases pain returns and surgery follows.', 'Staying Out of Trouble ch. 29.'],
        ['Surgery: resect the bridge (bone or fibrous tissue) and interpose material; make the plantar resection adequate in calcaneonavicular coalition or pain recurs early (Milbrandt). Remove enough bone in talocalcaneal coalition to see normal cartilage at the edges, with free heel inversion. Count the coalitions. Very large coalitions with hindfoot malalignment may need a calcaneal sliding or lengthening osteotomy. Warn the family that pain relief is not guaranteed.', 'Staying Out of Trouble ch. 29.']
      ),
      fig('paeds-coalition-inversion', 'A patient with bilateral coalitions (right, blue trousers) cannot invert his feet; the volunteer (left) can.', S(29, '18')),
      fig('paeds-coalition-anteater', 'Calcaneonavicular coalition: the elongated anterior process (anteater sign) on the lateral; the oblique view is conclusive.', S(29, '19')),
      fig('paeds-coalition-csign-talar-beak', 'Talocalcaneal coalition: talar beaking and the C-sign on a plain lateral.', S(29, '20')),
      fig('paeds-coalition-talar-spur', 'Subtalar coalition: faint C-sign and a traction spur off the talar head from extra motion at the Chopart joints.', S(29, '21')),
      fig('paeds-coalition-mri-band', 'MRI (A), diagnostic injection (B), exposure (C) and fluoroscopy after resection (D) of a thickened calcaneonavicular band in an 11-year-old.', S(29, '22'))
    ] },
    { id: 'surgery', title: 'When surgery is on the table', refs: ['sootp-ch29'], blocks: [
      facts(
        ['Surgery for flatfoot is a last resort.', 'Staying Out of Trouble ch. 29.'],
        ['Take weight-bearing films.', 'Staying Out of Trouble ch. 29.'],
        ['Fusions lead to adjacent-joint degeneration. Avoid triple arthrodesis; extra-articular osteotomies and soft-tissue plications or lengthenings manage most painful flatfeet. Calcaneal lengthening osteotomy relieves pain and keeps subtalar motion. Consider selective talonavicular fusion in connective-tissue and spastic disorders.', 'Staying Out of Trouble ch. 29.'],
        ['Avoid subtalar arthroereisis implants: the authors have seen disasters, mainly more pain.', 'Staying Out of Trouble ch. 29.'],
        ['Compensatory forefoot supination balances the hindfoot valgus; correcting the hindfoot may uncover a supinated forefoot needing a midfoot osteotomy.', 'Staying Out of Trouble ch. 29.'],
        ['Calcaneal lengthening: pin the calcaneocuboid joint before distracting to stop dorsal cuboid subluxation; lengthen peroneus brevis and release the abductor digiti minimi aponeurosis but never lengthen peroneus longus; plicate the talonavicular capsule and tibialis posterior; watch the sinus tarsi skin; a heel cord lengthening or gastrocnemius recession is needed in nearly all.', 'Staying Out of Trouble ch. 29.']
      ),
      fig('paeds-flatfoot-marfan-failure', 'A Marfan patient whose lateral column lengthening with soft-tissue plication failed; a limited talonavicular fusion may have worked better.', S(29, '14'))
    ] },
    { id: 'newborn', title: 'The flat foot of the newborn', refs: ['sootp-ch29'], blocks: [
      facts(
        ['Positional calcaneovalgus is very common in newborns and can look striking, even with the dorsum touching the leg; spontaneous correction is the rule. Stretching mostly reassures the parents. An apparent calcaneovalgus foot may be posteromedial bowing of the tibia, which usually corrects but can leave a 3 to 6 cm leg length difference at maturity.', 'Staying Out of Trouble ch. 29.'],
        ['Congenital vertical talus is a fixed dorsal dislocation of the navicular on the talus, with a rocker-bottom foot and a tight Achilles. Confirm on a plantar-flexion lateral that the talus axis passes plantar to the first metatarsal axis. About half have an associated diagnosis (genetics and neurology review). Treat by the Dobbs method. An oblique talus lies between flatfoot and vertical talus and may respond to stretching and heel cord tenotomy.', 'Staying Out of Trouble ch. 29.']
      ),
      fig('paeds-flatfoot-calcaneovalgus', 'Calcaneovalgus foot in a newborn: the dorsum may touch the leg.', S(29, '7')),
      fig('paeds-flatfoot-vertical-talus', 'Vertical talus: rocker-bottom medial prominence (A); lateral radiograph in neutral (B) and forced plantar flexion (C).', S(29, '8')),
      fig('paeds-flatfoot-vt-axes', 'Vertical talus: talus and first metatarsal axes nearly parallel in plantar flexion, but the metatarsal is translated dorsally.', S(29, '9')),
      link('/topic/paeds-blount-guide', 'Posteromedial tibial bowing: see the bow legs page')
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch29'], blocks: [
      ifthen('Which one, and when', [
        ['Flexible, painless', 'Reassure; no orthotic', 'Staying Out of Trouble ch. 29.'],
        ['Flexible, painful, heel cord tight', 'Stretch twice daily; soft insert', 'Staying Out of Trouble ch. 29.'],
        ['Rigid or lateral sinus tarsi pain', 'Oblique view, CT, MRI; cast or boot for a painful spell', 'Staying Out of Trouble ch. 29.'],
        ['Painful coalition, failed rest', 'Resection with interposition', 'Staying Out of Trouble ch. 29.'],
        ['Painful flexible flatfoot, failed conservative care', 'Calcaneal lengthening or sliding osteotomy with cord lengthening', 'Staying Out of Trouble ch. 29.'],
        ['Newborn rocker-bottom foot', 'Plantar-flexion lateral to confirm vertical talus; Dobbs method', 'Staying Out of Trouble ch. 29.']
      ], 'Staying Out of Trouble ch. 29. The steps are the authors’ practice, not a rule.')
    ] }
  ],
  refs: ['sootp-ch29'],
  verify: [
    'Only Staying Out of Trouble ch. 29 is used. Apley ch. 21 and Essential Orthopedics ch. 29 were not read for flatfoot in this page.',
    'The Dobbs method for vertical talus is named in the book but not described here; no technique or cast schedule is given.',
    'The 20% second-coalition and 40% C-sign figures come from single series the book quotes.'
  ]
});

/* ------------------------------------------------------------------ IN-TOEING, OUT-TOEING, ROTATIONAL PROFILE */
export const paedsInToeing = pack({
  id: 'paeds-in-toeing-guide', title: 'In-toeing and Out-toeing: The Rotational Profile', place: 'paedsDeform', updated: '2027-01-01',
  summary: 'The child whose feet turn in or out: the rotational profile (foot progression angle, hip rotation, thigh-foot angle, transmalleolar axis), metatarsus adductus, tibial torsion, femoral anteversion, what to observe, and the few who need derotation. With pictures',
  aliases: ['in-toeing', 'intoeing', 'pigeon toes', 'out-toeing', 'outtoeing', 'rotational profile', 'Staheli rotational profile', 'foot progression angle', 'thigh-foot angle', 'transmalleolar axis', 'femoral anteversion', 'femoral torsion', 'internal tibial torsion', 'tibial torsion', 'external tibial torsion', 'femoral retroversion', 'W sitting', 'squinting patellae', 'miserable malalignment syndrome', 'derotation osteotomy', 'supramalleolar derotation osteotomy', 'metatarsus adductus', 'torsional deformity', 'corrective shoes', 'Denis Browne bar', 'billi paer', 'andar ki taraf paer'],
  badges: ['Staying Out of Trouble 2e ch. 27', 'Essential Orthopedics ch. 29'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 27 (Caird, Skaggs) · Varshney, Essential Orthopedics ch. 29, pp. 700 to 704',
  tagline: 'Most in-toeing is normal and corrects by 8 to 10 years. Measure the rotational profile, rule out hip, neuromuscular and asymmetric causes, and reserve derotation for the rare older child with a real gait problem. Braces and shoes do nothing.',
  stats: [
    ['Under 1%', 'Of rotational deformities need surgery', 'ok', 'Essential Orthopedics ch. 29.'],
    ['95%', 'Of excessive femoral anteversion resolves with time', 'ok', 'Essential Orthopedics ch. 29.'],
    ['Up to 30°', 'Normal internal tibial rotation at birth', 'info', 'Staying Out of Trouble ch. 27.']
  ],
  look: [
    ['Age: 1st year metatarsus adductus; 2nd year internal tibial torsion; 3rd year and later femoral anteversion.', 'Essential Orthopedics ch. 29.'],
    ['Rotational profile: foot progression angle, hip internal and external rotation prone, thigh-foot angle, transmalleolar axis.', 'Essential Orthopedics ch. 29.'],
    ['One foot only, limp, pain, or stiff hips: search for another cause.', 'Staying Out of Trouble ch. 27.']
  ],
  act: [
    ['Symmetric, painless, no limp: observe and reassure; no braces, no special shoes.', 'Staying Out of Trouble ch. 27.'],
    ['Asymmetric femoral rotation, or severe external rotation with no internal rotation: pelvis X-ray.', 'Staying Out of Trouble ch. 27.'],
    ['Persisting after 8 to 10 years with gait disturbance: derotation osteotomy (femur proximal, tibia supramalleolar).', 'Essential Orthopedics ch. 29.']
  ],
  flags: [
    ['Out-toeing with hip pain and limited internal rotation in an older child: SCFE until excluded.', 'Staying Out of Trouble ch. 27.'],
    ['One foot turning in: consider hemiplegia or another neuromuscular disorder.', 'Staying Out of Trouble ch. 27.']
  ],
  numbers: ['Foot progression angle normal +10° (range −3° to +20°)', 'Thigh-foot angle normal −5° to +30° by age 8', 'Femoral derotation indications: anteversion over 45°, internal rotation over 80°, external rotation under 20°, with gait disturbance, after age 8'],
  key: [
    ['Symmetric torsional deformities are not associated with long-term problems in otherwise normal children, so measuring progression is usually moot.', 'Staying Out of Trouble ch. 27.'],
    ['No evidence that bracing, shoes or orthotics changes the natural history of torsional deformities.', 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29.'],
    ['Torsion rarely causes a limp or pain; search for another cause if it does (exception: miserable malalignment).', 'Staying Out of Trouble ch. 27.']
  ],
  glance: [
    cards('Where is the turn?', ['Footprints', 'Foot', 'Metatarsus adductus, first year.', 'info'], ['Ruler', 'Tibia', 'Internal tibial torsion, second year.', 'info'], ['Bone', 'Femur', 'Anteversion, from 3 years.', 'info']),
    sequence('Rotational profile, in order', 'Age, symmetry, limp, pain', 'Watch gait: foot progression angle', 'Prone: hip internal and external rotation', 'Prone: thigh-foot angle; sitting: transmalleolar axis', 'Normal, so observe; abnormal, so look for cause or treat'),
    dodont(['Explain that rotation is a spectrum of normal', 'X-ray the pelvis if femoral rotation is asymmetric', 'Let the family choose observation after the risk-benefit talk'], ['Brace, shoe-correct or use Denis Browne bars', 'Operate below 8 years for femoral torsion', 'Derotate at the shaft or distal femur'])
  ],
  mistakes: [
    ['Treating a normal variant', 'Braces and shoes do not change torsion and corrective shoes lower self-esteem into adulthood.', 'Explain the spectrum; offer observation (Staying Out of Trouble ch. 27).'],
    ['Missing the hip', 'Asymmetric rotation or a stiff external-rotation hip may be DDH, SCFE or coxa vara.', 'Pelvis X-ray (Staying Out of Trouble ch. 27).'],
    ['Derotating too early or at the wrong level', 'Torsion usually resolves; shaft or distal osteotomy is not cosmetic and can stiffen the knee.', 'Wait to 8 years; proximal intertrochanteric femoral or supramalleolar tibial only (Essential Orthopedics ch. 29).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 27 (Caird, Skaggs); Varshney, Essential Orthopedics ch. 29, pp. 700 to 704.',
  parts: [
    { id: 'normal', title: 'Normal rotation and the profile', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      facts(
        ['Infants have external hip rotation from residual intrauterine contracture. At birth femoral anteversion is 30° to 40° (fetal up to 50°) and the tibia is neutral. With growth, femoral anteversion falls to about 10° to 15° (20° at maturity) and the tibia gains about 15° of external version. Toddlers therefore start with an out-toeing gait.', 'Essential Orthopedics ch. 29.'],
        ['Term: "version" is tilt around the long axis; "torsion" is pathological, more than 2 standard deviations from version.', 'Essential Orthopedics ch. 29.'],
        ['Up to 30° of internal tibial rotation at birth is normal; most improve spontaneously. Femoral anteversion and hip rotation decrease spontaneously over the first decade. Soft-tissue external-rotation contractures at birth can mask bony torsion, so in-toeing may seem to worsen as they resolve.', 'Staying Out of Trouble ch. 27.'],
        ['Rotational profile: foot progression angle during gait (normal +10°, range −3° to +20°; mild −5° to −10°, moderate −10° to −15°, severe over −15°); hip internal and external rotation prone; thigh-foot angle prone, knee at 90° (normal −5° to +30° by age 8); transmalleolar axis sitting (about +20° after 8 years). Femoral version on CT: under 25° after 8.', 'Essential Orthopedics ch. 29.'],
        ['Sitting W-position and a high hip internal rotation (over 60% of total arc) suggest anteversion; Buddha-position preference with frog-eye patellae suggests retroversion.', 'Essential Orthopedics ch. 29.']
      ),
      quickFig('paeds-rot-foot-progression', 'Foot progression angle: feet out-turned from the line of progression is positive; in-toeing is negative.', E(29, '10', '703')),
      fig('paeds-rot-tfa', 'Thigh-foot angle, prone, knee flexed 90°: the left side shows tibial intorsion.', E(29, '8', '702')),
      fig('paeds-rot-tibia-tubercle', 'Tibia-foot axis: a perpendicular from the tibial tubercle should cross the second metatarsal or second web.', E(29, '9', '702')),
      fig('paeds-rot-intoeing-ct', 'In-toeing gait with increased femoral anteversion (A) and CT measurement of version (B).', E(29, '6', '701')),
      fig('paeds-rot-w-sitting', 'W-sitting (A) and the uncomfortable Buddha position (B) in a child with increased femoral anteversion.', E(29, '7', '702'))
    ] },
    { id: 'cause', title: 'The cause by age, and what else to look for', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      facts(
        ['Commonest cause by age: first year, metatarsus adductus; second year, internal tibial torsion; third year and later, femoral anteversion.', 'Essential Orthopedics ch. 29.'],
        ['Internal tibial torsion: most resolve by 18 to 24 months; persistence beyond 8 years is pathological. Up to 30° is normal at birth. High-performance sprinters have more internal tibial torsion.', 'Essential Orthopedics ch. 29; Staying Out of Trouble ch. 27.'],
        ['Femoral anteversion: the commonest cause of in-toeing after 3 years; knees and feet point in, and running looks clumsy. About 95% resolve. Compensatory lateral tibial torsion may develop after 4 to 5 years. There is little evidence of long-term problems; it does not predispose to osteoarthritis.', 'Essential Orthopedics ch. 29; Staying Out of Trouble ch. 27.'],
        ['Other in-toeing causes: neuromuscular (cerebral palsy, myelomeningocele, ITB contracture), usually unilateral and progressive; congenital vertical talus; fibular hemimelia; developmental coxa vara; tarsal coalition. Protective in-toeing occurs with genu valgum or flexible flatfoot.', 'Essential Orthopedics ch. 29.'],
        ['Pitfalls: feet turning out, consider SCFE, coxa vara or tibial torsion; one foot turning in, consider hemiplegia; limp or pain means search for another cause. Exception: miserable malalignment syndrome (excessive femoral anteversion, excessive external tibial rotation and patellofemoral pain); two small series report good results from femoral and tibial osteotomies.', 'Staying Out of Trouble ch. 27.'],
        ['Out-toeing causes: external tibial torsion, foot pronation or abduction, and physiological persistence (longer in premature babies).', 'Essential Orthopedics ch. 29.'],
        ['Malalignment types: simple (one bone), additive (for example anteversion plus tibial intorsion) or compensatory (one bone balances another).', 'Essential Orthopedics ch. 29.'],
        ['Get a pelvis X-ray when femoral torsion is asymmetric, or when there is severe external rotation with no internal rotation in the prone position. For torsion in CP and derotation planning, see the CP page.', 'Staying Out of Trouble ch. 27.']
      ),
      fig('paeds-rot-femoral-anteversion', 'Femoral anteversion: the knee and foot both point inward.', S(27, '26')),
      link('/topic/paeds-cp-guide', 'Cerebral palsy: torsion and derotation in the spastic child'),
      link('/topic/paeds-scfe-guide', 'SCFE: the out-toeing adolescent with a painful hip'),
      link('/topic/paeds-coxa-vara-guide', 'Coxa vara')
    ] },
    { id: 'talk', title: 'Treatment, and the talk with the family', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      facts(
        ['Most rotational deformities correct by 8 to 10 years; less than 1% need surgery. Orthotics are not proven to help though often prescribed. Hallux adductus and external-rotation contracture resolve; flexible metatarsus adductus resolves, rigid needs treatment.', 'Essential Orthopedics ch. 29.'],
        ['Explain that all physical characteristics are a spectrum (hair colour, height). State the risk-benefit analysis aloud; families almost always choose observation, and being allowed to choose keeps them satisfied.', 'Staying Out of Trouble ch. 27.'],
        ['No evidence that bracing changes the natural history. Corrective shoes have detrimental psychological effects, with lasting lowered self-esteem as adults.', 'Staying Out of Trouble ch. 27.'],
        ['Internal tibial torsion uncorrected by 8 to 10 years with a transmalleolar axis more than 3 standard deviations from the mean (less than −10° or over 35°) and a significant gait abnormality: supramalleolar tibial derotation osteotomy, K-wires and cast.', 'Essential Orthopedics ch. 29.'],
        ['Femoral anteversion with gait disturbance after 8 years: proximal (intertrochanteric) derotation osteotomy; indications anteversion over 45°, internal rotation over 80° and external rotation under 20°. The osteotomy is judged by equal internal and external rotation. Shaft or distal osteotomies are not cosmetic and the distal one may stiffen the knee; proximal osteotomies heal well.', 'Essential Orthopedics ch. 29.'],
        ['Essential Orthopedics says waiting for spontaneous correction of persistent anteversion is futile and recommends osteotomy; Staying Out of Trouble finds little evidence that persistent anteversion causes problems. Decide with the family, on symptoms.', 'Essential Orthopedics ch. 29; Staying Out of Trouble ch. 27.']
      ),
      fig('paeds-rot-no-braces', 'No evidence that bracing with shoes and bars affects the natural history of torsional deformities.', S(27, '25'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch27', 'varshney-2016'], blocks: [
      ifthen('Which one, and when', [
        ['Symmetric, painless, age under 8', 'Observe and reassure; no braces or special shoes', 'Staying Out of Trouble ch. 27.'],
        ['Asymmetric femoral rotation or severe external rotation', 'Pelvis X-ray', 'Staying Out of Trouble ch. 27.'],
        ['One foot in, limp, or neuromuscular signs', 'Neurological work-up; see CP page', 'Staying Out of Trouble ch. 27.'],
        ['Tibial intorsion persisting after 8 to 10 years, abnormal gait', 'Supramalleolar derotation osteotomy', 'Essential Orthopedics ch. 29.'],
        ['Femoral anteversion over 45° with gait problem, after 8', 'Proximal femoral derotation osteotomy', 'Essential Orthopedics ch. 29.'],
        ['Anteversion, tibial external rotation and knee pain', 'Think miserable malalignment; osteotomies in selected cases', 'Staying Out of Trouble ch. 27.']
      ], 'Staying Out of Trouble ch. 27; Essential Orthopedics ch. 29. The steps are the authors’ practice, not a rule.')
    ] }
  ],
  refs: ['sootp-ch27', 'varshney-2016'],
  verify: [
    'The two books differ on waiting versus operating for persistent femoral anteversion; both are shown.',
    'Normal values (thigh-foot angle, foot progression angle) are from Essential Orthopedics and are given as ranges, not cut-offs for surgery.',
    'Metatarsus adductus treatment is covered on the clubfoot page, not here.',
    'No drug doses or implant sizes are given.'
  ]
});

/* ------------------------------------------------------------------ CLUBFOOT (PONSETI) AND METATARSUS ADDUCTUS */
export const paedsClubfoot = pack({
  id: 'paeds-clubfoot-guide', title: 'Clubfoot (CTEV): Ponseti Casting, Tenotomy, Bracing, Relapse', place: 'paedsDeform', updated: '2027-01-01',
  summary: 'The newborn clubfoot, congenital talipes equinovarus: recognise it, score it (Pirani), cast it the Ponseti way, do the heel cord tenotomy, keep it corrected with the abduction brace, and handle relapse and the resistant foot. Metatarsus adductus and skewfoot are separated out. With pictures',
  aliases: ['clubfoot', 'club foot', 'CTEV', 'congenital talipes equinovarus', 'talipes equinovarus', 'Ponseti', 'Ponseti method', 'Ponseti casting', 'Pirani score', 'Dimeglio score', 'Harrold Walker', 'Achilles tenotomy', 'percutaneous tenotomy', 'foot abduction brace', 'Denis Browne bar', 'Steenbeek brace', 'Mitchell shoes', 'relapsed clubfoot', 'resistant clubfoot', 'complex clubfoot', 'neglected clubfoot', 'split anterior tibial tendon transfer', 'SPLATT', 'posteromedial release', 'JESS', 'Ilizarov clubfoot', 'metatarsus adductus', 'skewfoot', 'Z foot', 'serpentine foot', 'Kite method', 'tedha paer', 'CTEV cast'],
  badges: ['Staying Out of Trouble 2e ch. 29', 'Essential Orthopedics ch. 31'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 29 (Milbrandt) and ch. 12 · Varshney, Essential Orthopedics ch. 31, pp. 801 to 820',
  tagline: 'Start Ponseti casting in the first weeks: supinate the forefoot, fulcrum on the talar head, cast to above the knee, tenotomise only when the foot is abducted beyond 60° and the heel is in valgus, then brace full time. Most relapses are brace failures.',
  stats: [
    ['Up to 95%', 'Initial correction of idiopathic clubfoot with Ponseti casts and a heel cord tenotomy', 'ok', 'Staying Out of Trouble ch. 29.'],
    ['About 5', 'Weekly casts on average when started in the first month', 'info', 'Essential Orthopedics ch. 31.'],
    ['Up to a third', 'May have recurrent or residual deformity over time', 'warn', 'Staying Out of Trouble ch. 29.']
  ],
  look: [
    ['Equinus, heel varus, forefoot adduction and cavus; the foot cannot be dorsiflexed to neutral. Deep medial and posterior creases, empty heel, small calf.', 'Essential Orthopedics ch. 31; Staying Out of Trouble ch. 12.'],
    ['Look for syndromic and neuromuscular causes (arthrogryposis, spina bifida, Larsen) and look-alikes such as tibial hemimelia.', 'Staying Out of Trouble ch. 12.'],
    ['Score the foot at each visit (Pirani midfoot and hindfoot scores).', 'Essential Orthopedics ch. 31.']
  ],
  act: [
    ['Weekly long-leg casts: cavus first by supinating the forefoot, then abduct the foot under the talar head; equinus last.', 'Essential Orthopedics ch. 31; Staying Out of Trouble ch. 29.'],
    ['Tenotomy when the foot is abducted to at least 60° with the heel in valgus and equinus remains; last cast 3 weeks.', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
    ['Foot abduction brace full time for the first 3 months, then nights until 4 to 5 years.', 'Essential Orthopedics ch. 31.']
  ],
  flags: [
    ['Never evert or pronate the foot and never dorsiflex before the hindfoot is corrected.', 'Staying Out of Trouble ch. 29.'],
    ['Stiff or syndromic feet: go slow, more casts, watch for pressure sores. Relapse surgery: protect the posterior tibial artery.', 'Staying Out of Trouble ch. 29.']
  ],
  numbers: ['Abduct at least 60° to 70° at the end of casting; brace 50° to 70° external rotation, bar as wide as the shoulders', 'Tenotomy about 1 cm proximal to the distal heel crease; expect 15° to 30° immediate dorsiflexion', 'Pirani: 0, 0.5 or 1 for each of 6 signs; tenotomy if hindfoot score over 1 with midfoot score under 1'],
  key: [
    ['Correct the foot, not the apparent forefoot: the fulcrum is the head of the talus, not the calcaneocuboid joint.', 'Staying Out of Trouble ch. 29.'],
    ['Do not cast beyond what the manipulation has achieved.', 'Staying Out of Trouble ch. 29.'],
    ['Non-compliance with the abduction brace is the commonest reason for recurrence.', 'Essential Orthopedics ch. 31.']
  ],
  glance: [
    cards('Which foot?', ['Baby', 'Idiopathic', 'Ponseti casts, tenotomy, brace.', 'ok'], ['Siren', 'Syndromic or stiff', 'Ponseti still, slower, more casts.', 'warn'], ['Search', 'Not a clubfoot', 'Metatarsus adductus, skewfoot, tibial hemimelia.', 'info']),
    sequence('Ponseti, in order', 'Supinate the forefoot: correct cavus', 'Abduct under the talar head: varus and adduction', 'Tenotomy when abduction is 60° or more', 'Last cast 3 weeks', 'Brace full time, then nights to 4 years'),
    dodont(['Fulcrum on the head of the talus', 'Mould with 2 or 3 layers of padding and a long-leg cast', 'Check skin at every diaper change in week one'], ['Pronate the first ray or evert the foot', 'Dorsiflex before the hindfoot is corrected', 'Give brace holidays'])
  ],
  mistakes: [
    ['Hyperpronating the first ray or pushing on the calcaneocuboid joint', 'The calcaneus locks under the talus and the subtalar joint never corrects.', 'Keep the foot supinated and fulcrum on the talar head (Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31).'],
    ['Tenotomy before the heel is in valgus and the foot abducted 60°', 'Blocks calcaneal eversion and gives a midfoot breech with rocker bottom.', 'Correct the hindfoot first; do early tenotomies in theatre until confident (Staying Out of Trouble ch. 29).'],
    ['Under-selling the brace', 'Parents think casting is the end of treatment; relapse follows.', 'Explain bracing before casting starts; no holidays (Essential Orthopedics ch. 31).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 29 and ch. 12; Varshney, Essential Orthopedics ch. 31.',
  parts: [
    { id: 'diagnose', title: 'Recognise and score the clubfoot', refs: ['sootp-ch29', 'sootp-ch12', 'varshney-2016'], blocks: [
      facts(
        ['Clubfoot is not an emergency, but earlier manipulation and casting is probably best. Radiographs are of limited value in newborns. Be aware of underlying conditions (Larsen, myelomeningocele or lipomeningocele, arthrogryposis, Freeman-Sheldon, Moebius, constriction band syndrome, diastrophic dysplasia) and look-alikes such as tibial hemimelia.', 'Staying Out of Trouble ch. 12 and ch. 29.'],
        ['Hallmark: no dorsiflexion to neutral even with firm pressure. Equinus with heel inversion, forefoot adduction and cavus; medial border concave, lateral border convex, head of talus prominent dorsolaterally, skin creases deep medially and behind the heel, empty heel, small calf, often knee hyperextension.', 'Essential Orthopedics ch. 31.'],
        ['Metatarsus adductus is flexible and the ankle dorsiflexes; in clubfoot there is also hindfoot varus.', 'Staying Out of Trouble ch. 12 and ch. 29.'],
        ['Hips: the books disagree. Staying Out of Trouble ch. 29 finds no association and no indication for pelvis films; ch. 12 says clubfoot has a higher likelihood of DDH and suggests hip ultrasound. Everyone should have a careful hip exam; image by risk factors or findings.', 'Staying Out of Trouble ch. 12 and ch. 29.'],
        ['Pirani score: six signs, each 0, 0.5 or 1. Midfoot (curved lateral border, medial crease, talar head coverage) and hindfoot (posterior crease, rigid equinus, empty heel). Tenotomy if hindfoot score is above 1 and midfoot under 1 with the talar head covered. Score at every visit.', 'Essential Orthopedics ch. 31.'],
        ['Other classifications exist (Harrold-Walker, Catterall, Dimeglio, Ponseti-Smoley); Essential Orthopedics lists them but recommends using one standard system. Categories: untreated, neglected (after 2 years), recurrent, relapsed, resistant, complex (after non-Ponseti treatment), atypical.', 'Essential Orthopedics ch. 31.'],
        ['Explain to the family at the first visit that there is an excellent chance the child will run, jump and play. In a unilateral foot, a thinner calf and shorter, wider foot will remain.', 'Staying Out of Trouble ch. 29 (Milbrandt).']
      ),
      quickFig('paeds-cf-medial-crease', 'Severe intrinsic clubfoot: deep medial crease.', E(31, '2A', '802')),
      fig('paeds-cf-posterior-crease', 'Severe clubfoot: the heel is tucked up with a posterior crease.', E(31, '2B', '802')),
      fig('paeds-cf-syndromic', 'Syndromic clubfoot in a child with genu valgum, knee hyperextension, shiny skin and ulnar club hand: functional result is often poor.', E(31, '2C', '802')),
      fig('paeds-cf-radiology-angles', 'Radiological parameters of clubfoot: talocalcaneal angles and talo-first metatarsal angle.', E(31, '3A to C', '805')),
      fig('paeds-cf-flat-top-talus', 'Flat-top talus: an apparent deformity from an oblique view.', E(31, '4A and B', '806'))
    ] },
    { id: 'ponseti', title: 'Ponseti casting, step by step', refs: ['sootp-ch29', 'varshney-2016'], blocks: [
      how(
        ['1. Supinate the forefoot', 'Correct the cavus: lift the first ray so the forefoot lines up with the hindfoot. The foot must stay supinated throughout casting; as correction improves, supination falls.', 'Essential Orthopedics ch. 31; Staying Out of Trouble ch. 29.'],
        ['2. Abduct under the talar head', 'Thumb on the lateral side of the head of the talus as a fulcrum; hold the foot supinated and flexed and abduct it gradually, cast by cast. Aim at least 60° to 70° abduction at the end. Never evert or pronate the foot.', 'Essential Orthopedics ch. 31.'],
        ['3. Keep equinus while correcting', 'Do not dorsiflex before the hindfoot is corrected: it blocks calcaneal eversion. Keep the foot in equinus during manipulation and casting.', 'Staying Out of Trouble ch. 29.'],
        ['4. Cast', 'Two or three layers of cotton roll, plaster applied in two sections: a short-leg section moulded around the foot, then extended above the knee. Weekly above-knee casts; an average of five when started in the first month.', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
        ['5. Tenotomy', 'Percutaneous Achilles tenotomy once the heel is in valgus and abduction is over 60° but equinus remains. Last cast for 3 weeks in about 70° abduction and 10° dorsiflexion.', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
        ['6. Brace', 'Foot abduction brace; see the bracing part.', 'Essential Orthopedics ch. 31.']
      ),
      facts(
        ['Comfort the baby: bottle-feeding, sucrose water, low lighting in a private room. Plaster is easier to mould; soak casts off at home.', 'Staying Out of Trouble ch. 29 (Milbrandt).'],
        ['Cast pitfalls: agitated baby; not using long-leg casts; too much or too little padding; casting beyond the degree of correction; popliteal pressure from the short-leg trim line; overtrimming that exposes the dorsum and causes a tourniquet effect on the toes. In spina bifida and arthrogryposis pressure sores are common: go slow in stiff feet.', 'Staying Out of Trouble ch. 29.'],
        ['Complex clubfoot pattern during treatment: red, swollen, very tender foot, retracted great toe and a full plantar crease. Stop, rest some weeks, restart more slowly.', 'Staying Out of Trouble ch. 29.'],
        ['Kite’s older method corrected deformities in sequence and the foot was pronated, locking the calcaneus; results were poor and surgery frequent. The method is now only historical.', 'Essential Orthopedics ch. 31.']
      ),
      quickFig('paeds-cf-ponseti-fulcrum', 'Ponseti manipulation: the thumb is the fulcrum on the talar head while the other hand abducts the supinated foot.', E(31, '5', '809')),
      fig('paeds-cf-casts-1-4', 'Ponseti casts 1 to 4: cavus, then varus and adduction, then abduction, then equinus.', E(31, '6', '809')),
      fig('paeds-cf-pressure-sore', 'A pressure sore over the talar head from a Ponseti cast in a 9-month-old with arthrogryposis: in stiff feet go slow and never cast beyond what manipulation achieved.', S(29, '1')),
      fig('paeds-cf-complex', 'Complex clubfoot pattern: swollen, red, irritable foot with a retracted great toe and full plantar crease.', S(29, '3')),
      fig('paeds-cf-pirani-sheet', 'Treatment record sheet with Pirani scores for each visit.', E(31, '7', '810'))
    ] },
    { id: 'tenotomy', title: 'Heel cord tenotomy', refs: ['sootp-ch29', 'varshney-2016'], blocks: [
      facts(
        ['When: after the heel is in valgus and the foot abducted more than 60°. Earlier tenotomy blocks eversion of the calcaneus and leads to midfoot breech and rocker bottom. Newcomers should do them in theatre.', 'Staying Out of Trouble ch. 29.'],
        ['Where: about 1 cm proximal to the distal heel crease (the crease itself is too distal). Medial side, a No. 15 blade introduced in front of the tendon, cut from front to back, about 2 cm above the insertion; the angle of dorsiflexion rises suddenly by 10° to 15° (30° is possible).', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
        ['Technique points: do not hold the ankle in excessive dorsiflexion before cutting; do not infiltrate much local anaesthetic before (use cream, inject after); wait 15 minutes before the cast. Incomplete tenotomy: no pop and no immediate gain of 15° to 30°; revisit with the knife.', 'Staying Out of Trouble ch. 29.'],
        ['Bleeding: venous structures and possibly the peroneal artery may be cut; pressure on the heel cord for 3 to 4 more minutes is usually enough.', 'Staying Out of Trouble ch. 29.'],
        ['Percutaneous tenotomy can also be done in older children with complete regeneration, so open Z-lengthening is rarely needed.', 'Essential Orthopedics ch. 31.']
      ),
      fig('paeds-cf-tenotomy-site', 'Tenotomy location: the solid arrow about 1 cm proximal to the distal crease, not at the crease (dashed).', S(29, '2')),
      fig('paeds-cf-tenotomy', 'Percutaneous tenotomy with a blade medial to the tendon.', E(31, '10', '812'))
    ] },
    { id: 'brace', title: 'Bracing keeps the correction', refs: ['sootp-ch29', 'varshney-2016'], blocks: [
      facts(
        ['Brace = shoes on a bar as wide as the shoulders, feet externally rotated 50° to 70° (60° to 70° in Essential Orthopedics) with 10° to 15° of dorsiflexion; in a unilateral foot, the affected side 30° to 50° abduction (Essential Orthopedics) and the normal foot 30° to 40°. Check the fit: heel down in the shoe; the bar length changes with growth.', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
        ['Protocol: 22 to 23 hours a day for 3 months, then nights (12 to 14 hours) and naps until 4 to 5 years. No brace holidays: even a few days can lose months of correction.', 'Essential Orthopedics ch. 31.'],
        ['Skin: the foot is stunned after casting; use cotton socks, check every diaper change for the first week, report redness or dimpling, check for clawing of toes and broken bars weekly.', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
        ['Non-compliance with the brace is the commonest reason for recurrence, especially of the equinus. Counsel parents before casting starts, because many think casting is the end.', 'Essential Orthopedics ch. 31; Staying Out of Trouble ch. 29.'],
        ['Braces: foot abduction bar (Mitchell type), Wheaton-type KAFO, simple AFO (no abduction), Dobbs dynamic and Kessler flexible bars; the low-cost Steenbeek brace from Uganda follows Ponseti’s recommendations.', 'Essential Orthopedics ch. 31.']
      ),
      fig('paeds-cf-brace-steenbeek', 'A Steenbeek brace made from cheap, local materials for maintaining correction.', E(31, '8', '811')),
      fig('paeds-cf-brace-infant', 'The foot abduction brace in use on an infant.', E(31, '9A', '812')),
      fig('paeds-cf-brace-feet', 'The same child from below, showing the feet in the brace.', E(31, '9B', '812'))
    ] },
    { id: 'relapse', title: 'Relapse, resistant feet and surgery', refs: ['sootp-ch29', 'varshney-2016'], blocks: [
      facts(
        ['Over 98% have good initial correction without extensive posteromedial release. Recurrent or residual deformity over time in up to a third: repeat serial casting. If full correction is not possible: repeat tenotomy, open Achilles lengthening or posterior ankle release for posterior contracture; an anterior tibial tendon transfer to the lateral cuneiform for dynamic forefoot supination.', 'Staying Out of Trouble ch. 29.'],
        ['Surgery for a relapsed foot: protect the vascular supply. The anterior tibial artery is absent or much smaller in about 90% of clubfeet; preserve the posterior tibial artery. Do not fully exsanguinate before tourniquet inflation so you can see the bundle; a hypertrophied peroneal bundle may be present if the posterior tibial cannot be found.', 'Staying Out of Trouble ch. 29.'],
        ['Split anterior tibial tendon transfer (SPLATT): after a relapse in a child over 3 years with supination pull or evertor insufficiency; the split half of tibialis anterior goes to the lateral cuneiform.', 'Essential Orthopedics ch. 31.'],
        ['Posteromedial release (Turco, one stage) is now rarely needed where Ponseti is practised; optimal age 1 to 2 years if needed. Complications: loss of correction, skewfoot, neurovascular damage, talar osteonecrosis, over- and under-correction, dorsal subluxation of the navicular.', 'Essential Orthopedics ch. 31.'],
        ['Other options for the resistant or neglected foot: Dwyer (lateral closing wedge) calcaneal osteotomy, Lichtblau or Dillwyn-Evans procedures, external fixators (Joshi JESS, Ilizarov) and, only in adolescents and adults, triple arthrodesis. External fixator distraction: 1 mm/day medial and 0.5 mm/day lateral.', 'Essential Orthopedics ch. 31.'],
        ['Poor prognosis: female child, late presentation, severe and rigid deformity, associated cavus, clawing, small heel.', 'Essential Orthopedics ch. 31.']
      ),
      fig('paeds-cf-jess', 'The Joshi external stabilisation system applied to a clubfoot.', E(31, '13A', '817'))
    ] },
    { id: 'mta', title: 'Metatarsus adductus and skewfoot', refs: ['sootp-ch29'], blocks: [
      facts(
        ['Hard to get in trouble if the diagnosis is right and you do not treat it. Check for normal ankle dorsiflexion; without it, think clubfoot. Hindfoot valgus means skewfoot: metatarsus adductus has a normal hindfoot.', 'Staying Out of Trouble ch. 29.'],
        ['In infants MTA and skewfoot cannot be separated on films because the navicular is not ossified; with time the navicular is seen laterally displaced on the talar head.', 'Staying Out of Trouble ch. 29.'],
        ['MTA may be confused with a bracket epiphysis of the first metatarsal; resection of the medial growth plate is usual in that case.', 'Staying Out of Trouble ch. 29.'],
        ['If surgery is ever needed for MTA, do not do a capsular release. Osteotomy of the medial cuneiform rather than the first metatarsal (avoids the proximal physis); lateral osteotomies of the second to fifth metatarsals or the cuboid.', 'Staying Out of Trouble ch. 29.']
      ),
      fig('paeds-mta-skewfoot', 'Bilateral metatarsus adductus from above (A) and severe hindfoot valgus from behind (B): a skewfoot.', S(29, '4')),
      fig('paeds-mta-skewfoot-xray', 'Serial films: inconclusive at presentation (A); later the navicular is laterally displaced on the talar head, confirming skewfoot (B).', S(29, '5')),
      fig('paeds-mta-bracket-epiphysis', 'Severe asymmetric metatarsus adductus of the first ray from a bracket epiphysis (A, B).', S(29, '6')),
      link('/topic/paeds-in-toeing-guide', 'In-toeing: other causes of a turned-in foot'),
      link('/topic/paeds-flatfoot-guide', 'Flatfoot: vertical talus and calcaneovalgus in the newborn')
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch29', 'varshney-2016'], blocks: [
      ifthen('Which one, and when', [
        ['Newborn, cannot dorsiflex past neutral', 'Start Ponseti casting in the first weeks; Pirani score each visit', 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31.'],
        ['Abduction over 60°, heel in valgus, equinus remains', 'Percutaneous tenotomy and a final 3-week cast', 'Staying Out of Trouble ch. 29.'],
        ['Casts finished', 'Foot abduction brace full time 3 months, then nights to 4 years', 'Essential Orthopedics ch. 31.'],
        ['Syndromic or stiff foot', 'Ponseti, slower, many more casts; watch skin', 'Staying Out of Trouble ch. 29.'],
        ['Relapse, child under 3', 'Repeat casts and tenotomy; then brace again', 'Staying Out of Trouble ch. 29.'],
        ['Relapse with supination, over 3 years', 'Split or full tibialis anterior transfer to the lateral cuneiform', 'Essential Orthopedics ch. 31; Staying Out of Trouble ch. 29.'],
        ['Neglected or resistant older child', 'Soft-tissue and bone procedures or an external fixator; triple fusion only late', 'Essential Orthopedics ch. 31.']
      ], 'Staying Out of Trouble ch. 29; Essential Orthopedics ch. 31. The steps are the authors’ practice, not a rule.')
    ] }
  ],
  refs: ['sootp-ch29', 'sootp-ch12', 'varshney-2016'],
  verify: [
    'Hips: Staying Out of Trouble ch. 29 says there is no known DDH association and no need for pelvis films; ch. 12 of the same book says clubfoot babies have a higher likelihood and suggests hip ultrasound. Both shown.',
    'Brace abduction for a bilateral foot: 50° to 70° (Staying Out of Trouble) against 60° to 70° (Essential Orthopedics); unilateral: 30° to 50° affected side is from Essential Orthopedics only.',
    'The number of casts, brace hours and weaning are from Essential Orthopedics and are typical figures, not fixed rules.',
    'Casting technique is summarised from the two books; Ponseti’s original text was not used. No anaesthetic or analgesic doses are printed.',
    'Figure 1 of Essential Orthopedics chapter 31 and the classification tables are not reproduced.'
  ]
});
