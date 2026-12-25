import { GRAINGER_FIG, MRI_ORTHO_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const G = ['rad-gr-38'];
const GFIG = (f: string, p: string) => GRAINGER_FIG(f, p);

export const radChooseTest = pack({
  id: 'rad-choose-test-guide', title: 'Which Test for Which Question: X-ray, Ultrasound, CT, MRI, Bone Scan', place: 'radFound', updated: '2026-12-25',
  summary: 'What each test shows best and worst, the first test for fracture, arthritis, tendon, tumour and infection questions, and the extra tests that settle the doubt',
  aliases: ['which scan', 'imaging choice', 'investigation choice', 'xray or mri', 'ct or mri', 'imaging modalities', 'plain film', 'ultrasound', 'bone scan', 'arthrogram'],
  badges: ['Grainger ch. 38'],
  basis: 'Grainger & Allison ch. 38 (Kapoor, Toms): current status of musculoskeletal imaging',
  tagline: 'Start with the plain film. Add the second test only for the question the film cannot answer.',
  stats: [
    ['2 views', 'The least a radiograph needs, at right angles', 'ok', 'Grainger ch. 38: one projection can hide a fracture behind intact bone.'],
    ['50%', 'Local bone loss a plain film may need before it shows a lesion', 'warn', 'Grainger ch. 38: some authors suggest at least half of the local bone mass must go.'],
    ['0.001 mSv', 'One extremity film', 'info', 'Grainger ch. 38: about 3 hours of background radiation. A lumbar spine series is 1.5 mSv, about 6 months.']
  ],
  look: [
    ['A normal plain film does not exclude a tumour or early infection.', 'Grainger ch. 38: the film is insensitive to bone loss from aggressive lesions.'],
    ['Ask one clear question before you order: fracture, joint, tendon, tumour or infection.', 'Each test answers different questions, so the question picks the test.']
  ],
  act: [
    ['Fracture or arthritis: plain film first. Add CT for a complex fracture, MRI for a hidden one.', 'Grainger ch. 38.'],
    ['Tendon, muscle, bursa, a joint you can reach with a probe: ultrasound can answer and guide an injection.', 'Grainger ch. 38: ultrasound is an extension of the examination.'],
    ['Marrow, cartilage, ligament, early tumour or infection: MRI.', 'Grainger ch. 38: MRI has the best soft-tissue contrast.']
  ],
  flags: [['Suspected scaphoid fracture with a normal film: early limited MRI is advised in the book.', 'Grainger ch. 38: fractures of the scaphoid are often missed on films.']],
  numbers: ['Extremity film about 0.001 mSv; lumbar spine 1.5 mSv', 'At least two views at right angles'],
  key: [
    ['The plain film is still the first test for fractures, arthritis and primary bone tumours.', 'Grainger ch. 38: films are quick, give high bone detail and are cheap.'],
    ['Ultrasound is dynamic and high resolution for superficial tissues, but the beam fades with depth and cannot see into bone.', 'Grainger ch. 38: high-frequency probes (10 MHz and above) give the detail, absorption limits depth.'],
    ['CT extends the film for complex fractures and for implants. MRI shows marrow, cartilage, ligament and soft tissue.', 'Grainger ch. 38.']
  ],
  glance: [
    cards('First test by question', ['Bone', 'Fracture', 'Plain film; CT if complex; MRI if the film is normal but you still suspect one', 'ok'], ['Waves', 'Tendon or bursa', 'Ultrasound or MRI', 'info'], ['Brain', 'Marrow or cartilage', 'MRI', 'info'], ['Flame', 'Tumour or infection', 'Film first, then MRI; a normal film does not exclude them', 'warn']),
    sequence('A sensible order', 'Plain film, two views', 'CT for complex bone', 'MRI for marrow and soft tissue', 'Bone scan or SPECT-CT where the question is function or loosening'),
    dodont(['Ask a specific question on the request', 'Weight-bear the lower limb film when it matters', 'Repeat a film at right angles'], ['Trust one view', 'Call a tumour or infection excluded on a normal film', 'Order spine films for back pain without a reason'])
  ],
  mistakes: [
    ['Relying on one view', 'The planar film puts intact bone over a fracture, so a crack can be hidden.', 'Take at least two views at right angles (Grainger ch. 38).'],
    ['Accepting a normal film for a suspected tumour', 'A lesion may need to destroy half of the local bone before the film shows it.', 'Add MRI when the story fits (Grainger ch. 38).'],
    ['Ordering spine films for back pain or sciatica', 'Plain films identify the source of back pain or radiculopathy poorly, and the dose is higher.', 'Keep them for suspected osteoporotic fracture or a clear reason (Grainger ch. 38).']
  ],
  from: 'Grainger & Allison ch. 38 (Kapoor G, Toms AP), pp. 969 to 976',
  refs: G,
  verify: [
    'All statements are from Grainger chapter 38. The edition is not printed in our file, so only the chapter is cited.',
    'ACR Appropriateness Criteria and iRefer are not opened for this page. No “which scan for which complaint” rule beyond the book is given.',
    'Dose figures are the book’s round figures, not a dose calculator.'
  ],
  parts: [
    { id: 'overview', title: 'What each test does best', blocks: [
      quickFig('rad-xray-knee-avulsions', 'Flake avulsion fractures of the knee after a transient dislocation: a film shows these shell-like bone flakes, which MRI can miss.', GFIG('38.3', '970')),
      table('Strengths and limits', ['Test', 'Best at', 'Limits'], [
        ['Plain film', 'Fracture, arthritis, primary bone tumour, avulsions, calcification', 'Three-dimensional shape flattened; insensitive to early bone loss'],
        ['Ultrasound', 'Tendon, ligament, muscle, periosteum, guided injection, dynamic movement', 'Beam is absorbed at depth; cannot see inside bone'],
        ['CT', 'Complex fracture, implants, guided procedures', 'Radiation; metal artefact'],
        ['MRI', 'Marrow, cartilage, ligament, soft tissue, early tumour and infection', 'Metal artefact; cost; calcification is hard to see'],
        ['Bone scan, SPECT-CT', 'Function: metastases, insufficiency fracture, loosening', 'Poor spatial detail; uptake is not specific']
      ], 'Our short form of Grainger & Allison ch. 38, pp. 969 to 975.')
    ], more: [
      facts(
        ['Soft-tissue calcification and ossification are often obvious on a film and impossible to see on MRI.', 'Grainger ch. 38.'],
        ['The standard of care for staging multiple myeloma has moved from skeletal survey to whole-body MRI.', 'Grainger ch. 38: films miss metastases and can falsely reassure.'],
        ['Ultrasound-guided steroid injection has marginal or no proven benefit over a clinically guided one. The real gain is the diagnostic part of the visit.', 'Grainger ch. 38: few good studies compare the two.']
      ),
      link('/topic/rad-xray-views-guide', 'Next: the plain film, views and extra views'),
      link('/topic/rad-mri-sequences-guide', 'Then: MRI sequences in plain words')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Suspected fracture', 'Plain film, two views. CT if the fracture is complex. Early MRI if the film is normal and a hidden fracture is likely, as in the scaphoid.', 'Grainger ch. 38.'],
        ['Arthritis, joint space, deformity', 'Plain film, weight-bearing for the lower limb.', 'Grainger ch. 38.'],
        ['Tendon, ligament laxity, a small superficial mass, guided injection', 'Ultrasound, which can examine the moving joint.', 'Grainger ch. 38.'],
        ['Cartilage, marrow, deep soft tissue, early tumour or infection', 'MRI, after a plain film.', 'Grainger ch. 38.'],
        ['Suspected gout with a normal urate or a dry aspirate', 'Dual-energy CT.', 'Grainger ch. 38.'],
        ['Possible loosening, insufficiency fracture or hard-to-localise uptake', 'Bone scan with SPECT-CT.', 'Grainger ch. 38.']
      ], 'Grainger & Allison ch. 38.')
    ] }
  ]
});

export const radXrayViews = pack({
  id: 'rad-xray-views-guide', title: 'The Plain Film: Views, Stress Views, Weight-bearing and Dose', place: 'radFound', updated: '2026-12-25',
  summary: 'What a radiograph can and cannot show, why two views, stress and weight-bearing films, fat-pad signs, and the dose of common films',
  aliases: ['xray views', 'two views', 'weight bearing xray', 'stress view', 'clenched fist view', 'fat pad sign', 'radiation dose xray', 'tomosynthesis', 'plain radiograph'],
  badges: ['Grainger ch. 38'],
  basis: 'Grainger & Allison ch. 38 (Kapoor, Toms): conventional radiography',
  tagline: 'A film is a flat shadow of a solid bone. Two views at right angles, and the right extra view, give it back its depth.',
  stats: [
    ['2', 'Views at right angles, as standard', 'ok', 'Grainger ch. 38: each point of interest imaged with at least two perpendicular projections.'],
    ['4 to 6', 'Standard projections advised for the scaphoid', 'info', 'Grainger ch. 38: its long axis is curved and oblique to all three planes.'],
    ['Weight-bearing', 'Lower limb joint films', 'op', 'Grainger ch. 38: joint space narrowing and varus or valgus show better when loaded.']
  ],
  look: [
    ['Joint effusion and tendons show on lateral elbow, knee and ankle films through fat contrast.', 'Grainger ch. 38: fat attenuates differently from fluid and soft tissue.'],
    ['Thin shell-like flakes beside a joint mean a ligament avulsion.', 'Grainger ch. 38.']
  ],
  act: [
    ['Use two views at right angles. For the scaphoid use four to six.', 'Grainger ch. 38.'],
    ['For the lower limb, ask for weight-bearing films.', 'Grainger ch. 38.'],
    ['Stress the structure you doubt: flexion and extension, clenched fist, held weight.', 'Grainger ch. 38: stress views assess ligaments indirectly.']
  ],
  flags: [['A normal film with strong suspicion of a hidden fracture or tumour needs a second test.', 'Grainger ch. 38: films miss subtle fracture and early bone loss.']],
  numbers: ['Extremity about 0.001 mSv', 'Lumbar spine 1.5 mSv, about 6 months of background'],
  key: [
    ['Films are the first test for fracture, arthritis and primary bone tumour.', 'Grainger ch. 38.'],
    ['Stress views read ligaments indirectly: flexion and extension for the atlantoaxial joint, clenched fist for the scapholunate ligament, a held weight for the acromioclavicular joint.', 'Grainger ch. 38, conventional radiography.'],
    ['For the foot and ankle, weight-bearing films record the angles, but the diagnosis of planovalgus or cavovarus is made by examination.', 'Grainger ch. 38.']
  ],
  glance: [
    cards('Which extra view', ['Move', 'Neck', 'Flexion and extension for stability', 'info'], ['Hand', 'Wrist', 'Clenched fist for the scapholunate ligament', 'info'], ['Scale', 'Shoulder', 'Held weight for the AC joint', 'info'], ['Footprints', 'Knee, foot, ankle', 'Weight-bearing', 'ok']),
    dodont(['Check both views before you report a fracture', 'Look for flakes beside the joint', 'Use the dose in the risk talk'], ['Rely on one projection', 'Order a lumbar film without a reason', 'Skip weight-bearing for a joint-space question'])
  ],
  mistakes: [
    ['Calling a lower-limb joint space normal on a supine film', 'Without load the narrowing and the varus or valgus deformity are under-shown.', 'Ask for a weight-bearing film (Grainger ch. 38).'],
    ['Reading only the bone', 'Fat-pad displacement and avulsion flakes carry the diagnosis of effusion and ligament injury.', 'Read the soft tissues and the joint edges too (Grainger ch. 38).'],
    ['Ordering a lumbar spine film for a routine back pain visit', 'Dose is about 1.5 mSv and the film rarely finds the cause.', 'Reserve it for suspected osteoporotic fracture (Grainger ch. 38).']
  ],
  from: 'Grainger & Allison ch. 38 (Kapoor G, Toms AP), conventional radiography, pp. 969 to 970',
  refs: G,
  verify: ['All content is from chapter 38 of Grainger. Region-specific views are on the region pages of this track.', 'Digital tomosynthesis is only named; the book says it has not displaced ultrasound, CT or MRI.'],
  parts: [
    { id: 'views', title: 'Views, soft tissues and avulsions', blocks: [
      quickFig('rad-xray-elbow-effusion', 'Lateral elbow in rheumatoid arthritis: a large erosion and pannus lift the front and back fat pads.', GFIG('38.1', '970')),
      facts(
        ['Two projections at right angles are the minimum, to reduce the effect of superimposed bone.', 'Grainger ch. 38.'],
        ['For the clavicle two perpendicular views are not possible. For the scaphoid, four to six projections are advised.', 'Grainger ch. 38.'],
        ['For complex fractures, multiplanar CT is more convenient and more accurate.', 'Grainger ch. 38.']
      )
    ], more: [
      facts(
        ['Marginal erosions in the hand are shown better with oblique views, but ultrasound and MRI are more accurate.', 'Grainger ch. 38.'],
        ['Avulsion fractures are thin shell-like crescents beside the origin or insertion of a ligament. They are easy to see on a film and can be missed on MRI.', 'Grainger ch. 38.'],
        ['In the scaphoid with normal films, routine early limited MRI is advised.', 'Grainger ch. 38.']
      ),
      warn('A film that looks normal can hide an aggressive lesion until about half of the local bone mass is lost. Do not call a lesion absent on film alone.')
    ] },
    { id: 'stress', title: 'Stress and weight-bearing views, dose', blocks: [
      facts(
        ['Flexion and extension views of the cervical spine test the atlantoaxial joint.', 'Grainger ch. 38.'],
        ['Clenched-fist views test the scapholunate ligament.', 'Grainger ch. 38.'],
        ['The unstable acromioclavicular joint can be pulled apart when the patient holds a weight.', 'Grainger ch. 38.']
      )
    ], more: [
      facts(
        ['An extremity film is about 0.001 mSv, equal to about 3 hours of background radiation.', 'Grainger ch. 38.'],
        ['A lumbar spine series is 1.5 mSv, equal to about 6 months of background radiation, with a low diagnostic yield.', 'Grainger ch. 38.'],
        ['Digital tomosynthesis uses low-dose projections in an arc of 15 to 60 degrees and has not been widely adopted.', 'Grainger ch. 38.']
      ),
      link('/tools/xray', 'Measure on a film: the X-ray measure tool')
    ] }
  ]
});

export const radCtDect = pack({
  id: 'rad-ct-guide', title: 'CT: Fractures, Implants, Dual-Energy CT and Metal Artefact', place: 'radFound', updated: '2026-12-25',
  summary: 'When CT adds to the film, dual-energy CT for gout, and three ways to cut metal artefact around an implant',
  aliases: ['ct scan', 'dect', 'dual energy ct', 'gout ct', 'metal artefact reduction', 'beam hardening', 'ct arthrography', 'ct guided biopsy'],
  badges: ['Grainger ch. 38'],
  basis: 'Grainger & Allison ch. 38 (Kapoor, Toms): computed tomography and CT arthrography',
  tagline: 'CT is the film in three dimensions. Use it for complex bone and for implants, and know how metal fools it.',
  stats: [
    ['80 and 140 kVp', 'The two tube voltages typically used in dual-energy CT', 'info', 'Grainger ch. 38: kV switching, usually 80 and 140 kVp.'],
    ['3 ways', 'To reduce metal artefact: position and metal, standard settings, advanced software', 'ok', 'Grainger ch. 38 (MRI section) and DECT monoenergetic reconstruction.']
  ],
  look: [['Streaks and bright and dark bands around a metal implant are beam hardening.', 'Grainger ch. 38: beam hardening artefact from a total hip.']],
  act: [
    ['Use CT to define a complex fracture and to follow an implant.', 'Grainger ch. 38: the main indications.'],
    ['Think of dual-energy CT for a suspected gout with a normal serum urate or a dry aspirate.', 'Grainger ch. 38: it shows urate deposits.']
  ],
  flags: [['CT arthrography is an alternative when MRI is contraindicated.', 'Grainger ch. 38.']],
  numbers: ['DECT: 80 and 140 kVp', 'Monoenergetic reconstructions at high keV reduce metal artefact'],
  key: [
    ['The commonest uses of CT in bone are extension of the film for fractures and follow-up of implants.', 'Grainger ch. 38.'],
    ['Dual-energy CT separates uric acid crystals from other calcification, which looks the same on a film.', 'Grainger ch. 38: it separates salts by their attenuation at two voltages.'],
    ['Metal artefact on CT can be reduced by monoenergetic reconstruction from dual-energy data.', 'Grainger ch. 38, Fig. 38.6.']
  ],
  glance: [
    sequence('Why CT helps a fracture', 'Film shows the fracture', 'Planar film hides depth and complexity', 'CT reformats show the pieces in three planes', 'Plan the fixation'),
    dodont(['Use dual-energy CT when urate is normal but gout is likely', 'Ask for metal artefact reduction near an implant'], ['Expect a clean image beside a steel stem', 'Order CT where an ultrasound would answer'])
  ],
  mistakes: [
    ['Reading streaks beside an implant as bone destruction', 'Beam hardening makes dark and bright bands that mimic lysis.', 'Compare with the film and use a metal artefact reduction protocol (Grainger ch. 38).'],
    ['Excluding gout because the serum urate is normal', 'Urate can be normal in an acute attack. Dual-energy CT can show the deposits.', 'Consider DECT when aspiration is dry (Grainger ch. 38).'],
    ['Ordering MRI for a patient with a contraindication', 'MRI is not safe in some patients with implants or devices.', 'CT arthrography is an option (Grainger ch. 38).']
  ],
  from: 'Grainger & Allison ch. 38 (Kapoor G, Toms AP), pp. 972 and 975',
  refs: G,
  verify: ['Radiation dose of CT is not given in the opened pages, so no figure is shown. See the safety pages once the dose source is opened.', 'MRI safety with implants is on its own page.'],
  parts: [
    { id: 'ct', title: 'What CT is for', blocks: [
      quickFig('rad-38-6', 'Beam-hardening artefact around a total hip replacement, and how monoenergetic dual-energy reconstructions reduce it.', GFIG('38.6', '972')),
      facts(
        ['CT extends the film for fractures that are too three-dimensional for a flat image, and follows implants.', 'Grainger ch. 38.'],
        ['CT also guides bone and spinal interventions.', 'Grainger ch. 38.']
      )
    ], more: [
      facts(
        ['Dual-energy CT was first made to identify the make-up of renal stones. It now detects urate deposits in soft tissue in gout.', 'Grainger ch. 38.'],
        ['It helps when serum urate is normal in the acute phase, or when the joint aspirate is dry and other signs have not yet appeared.', 'Grainger ch. 38.'],
        ['CT arthrography gives better spatial resolution than MR arthrography and is fast. It helps after meniscus or cartilage surgery and when MRI cannot be used.', 'Grainger ch. 38.']
      )
    ] },
    { id: 'metal', title: 'Which one, and when: CT, MRI or film near metal', blocks: [
      ifthen('Which one, and when', [
        ['Complex fracture, plan the fixation', 'CT with three-plane reformats.', 'Grainger ch. 38.'],
        ['Follow-up of an implant for loosening or bone loss', 'Film first. CT if the film cannot answer. Ask for a metal artefact reduction protocol.', 'Grainger ch. 38.'],
        ['Suspected gout, urate normal or aspirate dry', 'Dual-energy CT.', 'Grainger ch. 38.'],
        ['Cannot have MRI and need to see the meniscus or cartilage after surgery', 'CT arthrography.', 'Grainger ch. 38.']
      ], 'Grainger & Allison ch. 38.')
    ] }
  ]
});

export const radMriSequences = pack({
  id: 'rad-mri-sequences-guide', title: 'MRI Sequences in Plain Words: T1, T2, STIR, Gadolinium, Gradient Echo', place: 'radFound', updated: '2026-12-25',
  summary: 'How to tell a T1 from a T2 image, what fat-suppressed and STIR images are for, when contrast and arthrography are used, and how to reduce metal artefact',
  aliases: ['t1', 't2', 'stir', 'fat suppressed', 'gadolinium', 'gradient echo', 'mr arthrography', 'tr te', 'mri sequences', 'bone marrow oedema', 'metal artefact mri'],
  badges: ['MRI ch. 3', 'Grainger ch. 38'],
  basis: 'MRI for Orthopaedic Surgeons ch. 3 (Khanna) and Grainger & Allison ch. 38',
  tagline: 'Find the fluid. Bright fluid means T2. Dark fluid means T1. Then read the sequence for what it is good at.',
  stats: [
    ['300 to 800 ms', 'TR of a T1 image on a spin-echo sequence', 'info', 'MRI book ch. 3: T1 images use a TR of about 300 to 800 ms.'],
    ['2000 to 5000 ms', 'TR of a T2 image on a spin-echo sequence', 'info', 'MRI book ch. 3.'],
    ['Bright fluid', 'Means T2 weighting', 'ok', 'MRI book ch. 3: CSF or joint fluid is bright on T2 and dark on T1.']
  ],
  look: [
    ['Look at the CSF, the bladder or the joint fluid. If it is white the image is T2. If it is dark it is T1.', 'MRI book ch. 3: fluid-recognition technique.'],
    ['Fat-suppressed or STIR images look darker overall. Oedema stands out as bright.', 'MRI book ch. 3: suppression of fat accentuates increased T2 signal.']
  ],
  act: [
    ['Use T1 for anatomy and T2 or STIR for oedema and fluid.', 'MRI book ch. 3.'],
    ['Use gadolinium images for infection, tumour and scar.', 'MRI book ch. 3.'],
    ['Near a metal implant, ask for a metal-artefact sequence and do not trust gradient echo.', 'MRI book ch. 3: gradient echo images show signal dropout near metal.']
  ],
  flags: [['Bright fluid and dark pathology on a post-contrast image means T1 with gadolinium, not T2.', 'MRI book ch. 3.']],
  numbers: ['T1: TR 100s to about 800 ms', 'T2: TR 1000s ms'],
  key: [
    ['STIR and fat-suppressed T2 show bone marrow oedema far better than ordinary T2, so a non-displaced femoral neck fracture or an acute vertebral fracture is easy to see.', 'MRI book ch. 3, Figs 3.4 and 3.5.'],
    ['Gradient-echo images are best for articular cartilage, but they lose signal beside metal or blood products.', 'MRI book ch. 3.'],
    ['Titanium gives much less artefact than steel. A long thin implant along the main magnetic field gives less artefact than one across it.', 'Grainger ch. 38.']
  ],
  glance: [
    cards('Which sequence for what', ['Bone', 'T1', 'Anatomy and marrow replaced by tumour or fracture line', 'info'], ['Droplet', 'T2 or STIR', 'Oedema, fluid, cysts', 'warn'], ['Zap', 'Gadolinium T1', 'Infection, tumour, post-surgery scar', 'op'], ['Waves', 'Gradient echo', 'Cartilage; drops out near metal', 'info']),
    sequence('Name the image', 'Find fluid (CSF, joint, bladder)', 'Bright = T2, dark = T1', 'If pathology is bright but fluid is dark = post-gadolinium T1', 'Check TR: 100s = T1, 1000s = T2')
  ],
  mistakes: [
    ['Calling a post-gadolinium T1 image T2', 'Both show bright pathology. The difference is the fluid, which is dark on T1.', 'Check fluid and TR first (MRI book ch. 3).'],
    ['Missing marrow oedema on plain T2', 'Fat is bright on conventional T2 and hides the oedema.', 'Look at STIR or fat-suppressed T2 (MRI book ch. 3).'],
    ['Reading gradient-echo images beside an implant', 'Metal and haemosiderin cause signal dropout.', 'Use a metal-artefact protocol (MRI book ch. 3; Grainger ch. 38).']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 3 (Khanna AJ), pp. 77 to 82; Grainger & Allison ch. 38, p. 972',
  refs: ['rad-mri-3', 'rad-gr-38'],
  verify: ['Pulse physics is not covered; see chapter 1 of the MRI book if needed. TR ranges are the book’s “in most cases” values for spin-echo and may differ on newer sequences.', 'Specific sequence names for metal-artefact reduction are vendor-specific and not listed.'],
  parts: [
    { id: 'tell', title: 'Telling T1 from T2', blocks: [
      quickFig('rad-mri-t1-t2-knee', 'Knee: fat-suppressed T2 (A) with bright fluid and a meniscal cyst, and T1 (B) with dark fluid.', MRI_ORTHO_FIG(3, 'Khanna AJ', '3.2', '78')),
      facts(
        ['Look for known fluid: CSF in the spine, urine in the bladder, joint fluid in a knee.', 'MRI book ch. 3.'],
        ['If the TR is in the hundreds of milliseconds the image is T1. If it is in the thousands it is T2.', 'MRI book ch. 3. Less reliable with newer sequences.']
      )
    ], more: [
      facts(
        ['STIR does not acquire fat signal at all. Fat-suppressed T2 acquires it and then suppresses it.', 'MRI book ch. 3.'],
        ['Postgadolinium T1 images are used to look at infection, tumour and surgical change.', 'MRI book ch. 3.'],
        ['MR arthrography images follow an injection of gadolinium or saline into the joint and are usually marked by the technician.', 'MRI book ch. 3.']
      )
    ] },
    { id: 'oedema', title: 'Oedema and hidden fractures', blocks: [
      quickFig('rad-mri-stir-fnfracture', 'Non-displaced femoral neck fracture: STIR shows oedema along the fracture (A), T1 shows the dark fracture line (B).', MRI_ORTHO_FIG(3, 'Khanna AJ', '3.4', '79')),
      quickFig('rad-mri-stir-vertebral', 'Vertebral compression fractures: STIR shows oedema in the acute T6 fracture but not in the chronic T8 fracture.', MRI_ORTHO_FIG(3, 'Khanna AJ', '3.5', '80'))
    ], more: [
      pearl('A bright STIR signal in a vertebral fracture says acute or subacute. No signal says chronic.')
    ] },
    { id: 'metal', title: 'Metal and small joints', blocks: [
      facts(
        ['Titanium implants cause much less artefact than steel.', 'Grainger ch. 38.'],
        ['A long thin implant parallel to the main magnetic field causes less artefact than one perpendicular to it.', 'Grainger ch. 38.'],
        ['Three approaches reduce artefact: implant position and metal, standard parameter changes, and advanced vendor metal-artefact sequences.', 'Grainger ch. 38.']
      ),
      link('/topic/rad-mri-routine-guide', 'Next: the five-step routine to read an MRI')
    ] }
  ]
});

export const radMriRoutine = pack({
  id: 'rad-mri-routine-guide', title: 'Reading Any MRI in Five Steps', place: 'radFound', updated: '2026-12-25',
  summary: 'A fixed five-step routine for every musculoskeletal MRI: which sequences, T2 plane by plane, T1, special sequences, then the patient',
  aliases: ['how to read mri', 'mri routine', 'systematic mri', 'mri checklist', 'mri review steps', 'orthopaedic mri reading'],
  badges: ['MRI ch. 3'],
  basis: 'MRI for Orthopaedic Surgeons ch. 3 (Khanna): a systematic approach to the review of musculoskeletal MRI studies',
  tagline: 'Never read one image. Name each sequence, read every plane, and then match the patient.',
  stats: [
    ['5 steps', 'The routine for every MRI', 'ok'],
    ['Sagittal first', 'For spine, knee, elbow and ankle', 'info', 'MRI book ch. 3: start with sagittal T2.'],
    ['Coronal first', 'For hip and shoulder', 'info', 'MRI book ch. 3: begin with the coronal or coronal oblique images.']
  ],
  look: [['Hang or scroll all sagittal, then all coronal, then all axial.', 'MRI book ch. 3.']],
  act: [
    ['Step 1: list the sequences. Step 2: T2 and STIR, plane by plane. Step 3: T1 for anatomy. Step 4: special sequences. Step 5: match to history and examination.', 'MRI book ch. 3.']
  ],
  flags: [['Reviewing one sequence or one plane leads to errors.', 'MRI book ch. 3: shortcuts make interpretation less accurate and less reliable.']],
  numbers: ['Five steps'],
  key: [
    ['Step 1 is to find out which sequences are on the study.', 'MRI book ch. 3.'],
    ['Step 2 is T2 or STIR in every plane, to find signal that is not expected.', 'MRI book ch. 3.'],
    ['Step 3 is T1 to see anatomy and match it to the bright areas on T2.', 'MRI book ch. 3.'],
    ['Step 5 matches what you saw to the history, examination and laboratory results to shape the differential.', 'MRI book ch. 3.']
  ],
  glance: [
    sequence('The five steps', 'Which sequences are here', 'T2 and STIR, each plane', 'T1 for anatomy', 'Special sequences', 'Match to the patient'),
    dodont(['Start with the midline image', 'Read left to right through each plane', 'Check level counts from a landmark'], ['Skip a plane', 'Read only one sequence', 'Report without the clinical picture'])
  ],
  mistakes: [
    ['Reading only one sequence or plane', 'Lesions can be visible on one sequence only.', 'Use all five steps in order (MRI book ch. 3).'],
    ['Starting with the wrong plane', 'Sagittal suits spine and knee; coronal suits hip and shoulder.', 'Pick the plane for the region (MRI book ch. 3).'],
    ['Leaving out the patient', 'An MRI finding may be incidental.', 'Match it with history and examination (MRI book ch. 3).']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 3 (Khanna AJ), pp. 77 to 82',
  refs: ['rad-mri-3'],
  verify: ['Only the general routine is given here. Region-specific routines are in the region pages and in the Arthroscopy track.', 'Only chapter 3 pages 77 to 82 were read for this page.'],
  parts: [
    { id: 'routine', title: 'The routine', blocks: [
      quickFig('rad-mri-stir-fnfracture', 'The same hip fracture on STIR (oedema) and T1 (fracture line): two sequences tell more than one.', MRI_ORTHO_FIG(3, 'Khanna AJ', '3.4', '79')),
      facts(
        ['Step 1. Work out which sequences are on the study: T1, conventional T2, fat-suppressed T2 or STIR, postgadolinium T1, gradient echo, arthrography, angiography.', 'MRI book ch. 3.'],
        ['Step 2. Read T2-weighted images plane by plane, looking for increased signal that should not be there.', 'MRI book ch. 3.'],
        ['Step 3. Read T1 to see anatomy and match it to the T2 bright areas.', 'MRI book ch. 3.'],
        ['Step 4. Look at any special sequences for the region or the disease.', 'MRI book ch. 3.'],
        ['Step 5. Match the findings to the history, examination and tests.', 'MRI book ch. 3.']
      )
    ], more: [
      facts(
        ['In the cervical spine, find the midline image by seeing the whole cord from midbrain to upper thoracic spine, and the basion, opisthion and fourth ventricle.', 'MRI book ch. 3.'],
        ['Then read to each side for foraminal or lateral recess stenosis.', 'MRI book ch. 3.']
      ),
      link('/topic/scopy-mri-read-guide', 'Knee version of this routine'),
      link('/topic/scopy-shoulder-mri-read-guide', 'Shoulder version of this routine')
    ] },
    { id: 'plane', title: 'Which one, and when: plane first and sequence to trust', blocks: [
      ifthen('Which one, and when', [
        ['Spine, knee, elbow, ankle', 'Start with sagittal T2, find the midline image, then go to each side.', 'MRI book ch. 3.'],
        ['Hip, shoulder', 'Start with coronal or coronal oblique images.', 'MRI book ch. 3.'],
        ['Looking for marrow oedema or an occult fracture', 'STIR or fat-suppressed T2, then T1 to confirm a fracture line.', 'MRI book ch. 3.'],
        ['Looking at infection, tumour or scar', 'Postgadolinium T1, compared with pre-contrast T1.', 'MRI book ch. 3.'],
        ['Looking at cartilage', 'Gradient-echo or fat-suppressed sequences made for cartilage.', 'MRI book ch. 3.']
      ], 'MRI for Orthopaedic Surgeons ch. 3.')
    ] }
  ]
});

export const radNuclearArthro = pack({
  id: 'rad-bone-scan-arthro-guide', title: 'Bone Scan, SPECT-CT and Arthrography: What They Add', place: 'radFound', updated: '2026-12-25',
  summary: 'What a bone scan shows, when SPECT-CT localises it, white-cell scans around implants, and the two places where a plain arthrogram still wins',
  aliases: ['bone scan', 'scintigraphy', 'spect ct', 'technetium', 'white cell scan', 'arthrogram', 'hydrodilatation', 'mr arthrography', 'ct arthrography', 'foot joint injection'],
  badges: ['Grainger ch. 38'],
  basis: 'Grainger & Allison ch. 38 (Kapoor, Toms): nuclear medicine and arthrography',
  tagline: 'A bone scan says where bone is busy. SPECT-CT says exactly where. An arthrogram says which joints talk to each other.',
  stats: [
    ['Normal scan', 'High negative predictive value for many conditions', 'ok', 'Grainger ch. 38: if the study is normal there is usually no disease.'],
    ['Low sensitivity', 'White-cell scan around implants', 'warn', 'Grainger ch. 38: specific, but sensitivity is low. Not used routinely.'],
    ['2 settings', 'Where a plain arthrogram still wins', 'info', 'Grainger ch. 38: shoulder hydrodilatation and pre-operative foot injections.']
  ],
  look: [['A single focus of uptake is not specific. Degeneration, fracture, metastasis and infection can all look alike.', 'Grainger ch. 38.']],
  act: [
    ['Use SPECT-CT to localise uptake in the spine, for pars fractures, osteoid osteoma, insufficiency fractures and implant problems.', 'Grainger ch. 38: promising indications.'],
    ['Use foot joint arthrography to show which joints communicate before a single, double or triple fusion.', 'Grainger ch. 38.']
  ],
  flags: [['A normal scan does not exclude disease with reduced osteoblastic activity, such as myeloma.', 'Grainger ch. 38.']],
  numbers: ['Technetium-99m MDP bone scan', 'Two-thirds of adhesive capsulitis may respond to hydrodilatation'],
  key: [
    ['A bone scan is a functional test. It is very sensitive for increased osteoblastic activity, but it is planar and its detail is poor.', 'Grainger ch. 38.'],
    ['Communications between the ankle and the posterior subtalar joint, and between joints in the mid-foot, are common. Only arthrography shows them.', 'Grainger ch. 38.'],
    ['MR arthrography is standard for young patients with shoulder instability who may need labral repair, but better coils and 3T MRI may make it unnecessary.', 'Grainger ch. 38.']
  ],
  glance: [
    cards('Which one', ['Activity', 'Bone scan', 'Metastases, Paget, insufficiency fracture pattern', 'info'], ['Compass', 'SPECT-CT', 'Where exactly: spine, pars, loose screw', 'ok'], ['Droplet', 'Arthrogram', 'Foot joint links; shoulder stretch', 'op'], ['Microscope', 'White-cell scan', 'Specific for infection but not sensitive', 'warn']),
    dodont(['Correlate hot spots with film, CT or MRI', 'Use SPECT-CT to place uptake', 'Use arthrography before a foot fusion plan'], ['Call a single hot spot a metastasis', 'Trust a normal scan in myeloma', 'Use a white-cell scan routinely for a failing arthroplasty'])
  ],
  mistakes: [
    ['Calling a single hot spot a metastasis', 'Degeneration, fracture and infection also take up tracer.', 'Correlate with film, CT or MRI (Grainger ch. 38).'],
    ['Using a normal scan to exclude myeloma', 'Myeloma lowers osteoblastic activity, so scans can be normal.', 'Use whole-body MRI (Grainger ch. 38).'],
    ['Fusing a foot joint without knowing its neighbours', 'Joints can communicate, so one injection can treat more than one joint.', 'Arthrography shows the links (Grainger ch. 38).']
  ],
  from: 'Grainger & Allison ch. 38 (Kapoor G, Toms AP), pp. 974 to 976',
  refs: G,
  verify: ['Dose of nuclear tests is not shown in the opened pages and is not given here.', 'The two-thirds response of adhesive capsulitis to hydrodilatation is the book’s statement; the page does not cite its trial.'],
  parts: [
    { id: 'scan', title: 'Bone scan and SPECT-CT', blocks: [
      quickFig('rad-spect-ct-loosening', 'Fused SPECT-CT after lumbosacral fusion: uptake around the left iliac screw shows loosening, and uptake in the right sacral ala shows an insufficiency fracture.', GFIG('38.13', '975')),
      facts(
        ['The pattern of uptake can be typical for metastases, Paget disease and insufficiency fracture.', 'Grainger ch. 38.'],
        ['SPECT-CT adds detailed bone anatomy to function and is promising for pars fractures, periprosthetic infection and insufficiency fractures.', 'Grainger ch. 38.']
      )
    ], more: [
      facts(
        ['Indium-labelled white-cell and sulphur colloid scans are specific for infection around hip and knee replacements but their sensitivity is low.', 'Grainger ch. 38.'],
        ['Octreotide scans can show oncogenic osteomalacia, a rare disorder from FGF-23-secreting tumours.', 'Grainger ch. 38.']
      )
    ] },
    { id: 'arthro', title: 'Arthrography', blocks: [
      facts(
        ['Conventional arthrography is mostly replaced by MRI, MR arthrography or CT arthrography.', 'Grainger ch. 38.'],
        ['It is still useful for shoulder hydrodilatation and pre-operative foot injections.', 'Grainger ch. 38.']
      )
    ], more: [
      facts(
        ['A conventional arthrogram can confirm adhesive capsulitis: reduced joint volume, retracted axillary recess, reduced subcoracoid recess and block to the biceps sheath.', 'Grainger ch. 38.'],
        ['MR arthrography is still common for the wrist TFCC and the hip labrum and cartilage, but is much less common in other joints.', 'Grainger ch. 38.'],
        ['CT arthrography is useful where MRI is contraindicated and after meniscus or cartilage surgery.', 'Grainger ch. 38.']
      )
    ] }
  ]
});
