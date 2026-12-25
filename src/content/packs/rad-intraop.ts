import { TIPS_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radCarm = pack({
  id: 'rad-carm-guide', title: 'The C-arm in Theatre: Parts, Automatic Brightness, Centring and Movements', place: 'radIntraop', updated: '2026-12-25',
  summary: 'How the fluoroscope makes the image, why centring and metal change exposure, how reliable fluoroscopy is for judging a reduction, and the C-arm movements you call out (roll over, tilt, wag, swivel, obturator outlet)',
  aliases: ['c arm', 'c-arm', 'fluoroscopy', 'image intensifier', 'automatic brightness control', 'abc', 'kvp ma', 'fluoroscope movements', 'roll over roll back', 'swivel', 'obturator outlet view', 'inverted c arm', 'wag', 'fluoroscopy accuracy', 'intraoperative imaging'],
  badges: ['Tips and Tricks ch. 1', 'Appendix 1'],
  basis: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (2018): chapter 1 Introduction (Ricci) and Appendix 1, Fluoroscope Movements',
  tagline: 'Centre the bone, collimate, and know the lever you need before you ask for the view.',
  stats: [
    ['2 to 6 mA', 'Usual tube current in fluoroscopy, with 75 to 125 kVp', 'info', 'Tips and Tricks ch. 1.'],
    ['12 inch', 'Usual image intensifier diameter: round and small, so poor for judging long-bone alignment', 'info', 'Tips and Tricks ch. 1.'],
    ['2 mm', 'Fracture displacement at or below which fluoroscopy detection fell to 37 to 83% (90% at 5 mm)', 'warn', 'Tips and Tricks ch. 1: Haller et al.']
  ],
  look: [
    ['Centre the part of interest so tissue fills most of the round field. A field full of air makes the machine think the subject is thin and underexposes the image.', 'Tips and Tricks ch. 1, Fig. 1-2.'],
    ['Collimate to the area of interest. It cuts scatter, improves contrast and lowers dose to patient and surgeon.', 'Tips and Tricks ch. 1, Fig. 1-1.']
  ],
  act: [
    ['Bring the C-arm to the table at 90° with the intensifier parallel to the floor.', 'Tips and Tricks, Appendix 1.'],
    ['Use the inverted C-arm so the intensifier acts as the table for hand and child supracondylar surgery.', 'Tips and Tricks, Appendix 1.'],
    ['Check alignment of a long bone with a plain film, not the 12 inch field.', 'Tips and Tricks ch. 1.']
  ],
  flags: [['Metal in the field can give overexposed images in automatic mode, and a field of air gives underexposed ones.', 'Tips and Tricks ch. 1.']],
  numbers: ['Fluoroscopy: 2 to 6 mA, 75 to 125 kVp; raising kVp by 15% equals a 200% rise in mA (the machine raises kVp first)', 'Roll over about 35°; roll back about 90°; micro wag about 15° each way'],
  key: [
    ['A fluoroscope has an x-ray tube, a collimator, an image intensifier and a video camera. The intensifier converts the beam to a bright image on the output phosphor, about 3,000 times brighter.', 'Tips and Tricks ch. 1.'],
    ['In automatic brightness control the machine raises kVp first, then mA, until the image is bright enough. Thicker tissue and metal change what it chooses.', 'Tips and Tricks ch. 1.'],
    ['Fluoroscopy has less contrast and less detail than a plain film. Studies disagree on whether it judges reduction as well: in one series 8.2% of cases showed information on the post-operative film that would change the plan.', 'Tips and Tricks ch. 1: Horst et al.'],
    ['Customary movements: push in and out, raise up and down, move and wag, roll over (about 35°) and roll back (about 90°), tilt or cant. Multiplanar views combine them: obturator outlet, smart view.', 'Tips and Tricks, Appendix 1.']
  ],
  glance: [
    cards('Which lever, what it does', ['Compass', 'Roll over and back', 'AP, lateral and oblique views', 'info'], ['Compass', 'Tilt or cant', 'Angle the base toward the head or feet', 'info'], ['Compass', 'Wag and swivel', 'Rotate the beam around the base', 'info'], ['Compass', 'Inverted C-arm', 'Hand and child supracondylar surgery', 'info']),
    dodont(['Centre tissue in the round field', 'Collimate the beam', 'Agree the same terms for views with the technician'], ['Leave air filling the field', 'Judge long-bone alignment from the small field', 'Rely on one fluoroscopy view for a 2 mm step'])
  ],
  mistakes: [
    ['Leaving a big air gap in the field', 'The machine is fooled into thinking the field is radiolucent, so the tissue is underpenetrated.', 'Centre the tissue so it fills most of the field (Tips and Tricks ch. 1, Fig. 1-2).'],
    ['Accepting a reduction on fluoroscopy alone when the step is 2 mm or less', 'In a model of tibial plateau fractures detection fell to 37 to 83% at 2 and 0 mm.', 'Add direct vision or plain radiographs for articular steps (Tips and Tricks ch. 1).'],
    ['Asking for a view without naming the movements', 'Poor communication causes badly aligned shots, extra radiation and delay.', 'Use the names of the levers and agree a standard vocabulary (Tips and Tricks ch. 1, Appendix 1).']
  ],
  from: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery, chapter 1 (Ricci WM) and Appendix 1',
  refs: ['tips-imaging-2018'],
  verify: [
    'Read: chapter 1 (components, physics, ABC, accuracy, terminology) and Appendix 1 (all movements). Only the movements named in Appendix 1 are given.',
    'The book proposes a standard lexicon for views but prints none in the parts read; each hospital should agree its own.',
    'Region-wise views (hip, pelvis, femur, tibia, ankle, calcaneus) are in chapters 12 to 28 and are not summarised yet.'
  ],
  parts: [
    { id: 'machine', title: 'How the machine makes the image', blocks: [
      quickFig('rad-ca-components', 'A fluoroscopy unit: x-ray tube, collimator, patient, image intensifier (input and output phosphor) and video camera.', TIPS_FIG('1-1', '')),
      facts(
        ['Fluoroscopy normally runs at 2 to 6 mA and 75 to 125 kVp. Raising kVp by 15% equals a 200% rise in mA.', 'Tips and Tricks ch. 1.'],
        ['The image intensifier is about 12 inches round. It cannot show a whole long bone, so use a plain film for alignment.', 'Tips and Tricks ch. 1.']
      )
    ], more: [
      quickFig('rad-ca-abc', 'Same plate, two centrings. A: field mostly air, tissue underpenetrated (66 kVp, 1.9 mA). B: tissue fills the field, well exposed (78 kVp, 2.8 mA).', TIPS_FIG('1-2', '')),
      facts(
        ['Automatic brightness control raises kVp first and then mA. Metal can overexpose; air underexposes.', 'Tips and Tricks ch. 1.'],
        ['Accuracy: in one series fluoroscopy missed information in 8.2% of cases against the post-operative film. In another, detection of tibial plateau displacement was 90% at 5 mm but 37 to 83% at 2 or 0 mm.', 'Tips and Tricks ch. 1: Horst; Haller.'],
        ['Other studies found fluoroscopy better than plain films for screw position in acetabular fractures and for thumb metacarpal fractures compared with direct vision.', 'Tips and Tricks ch. 1: Norris; the thumb study.']
      ),
      link('/topic/rad-radiation-safety-guide', 'Radiation safety in the operating room')
    ] },
    { id: 'moves', title: 'The movements you call out', blocks: [
      quickFig('rad-ca-roll', 'Roll over and roll back (rainbow over or back): the movement for AP, lateral and oblique views.', TIPS_FIG('A1-9', '')),
      facts(
        ['Roll over: about 35°. Roll back: about 90°. Tilt or cant angles the base toward head or feet.', 'Tips and Tricks, Appendix 1.'],
        ['Macro push, move and wag change the base position; micro wag is limited to about 15° each way.', 'Tips and Tricks, Appendix 1.']
      )
    ], more: [
      quickFig('rad-ca-macro', 'Macro movements of the base (push in and out, move right and left, wag) and raise up and down.', TIPS_FIG('A1-6', '')),
      quickFig('rad-ca-inverted', 'Inverted C-arm: the intensifier acts as the operating table (hand, child supracondylar fracture).', TIPS_FIG('A1-8', '')),
      quickFig('rad-ca-swivel', 'Multiplanar movement: swivel alone or with roll over or back.', TIPS_FIG('A1-10', '')),
      quickFig('rad-ca-obturator', 'Obturator outlet: outlet plus roll over, a combination for pelvic and acetabular surgery.', TIPS_FIG('A1-12', '')),
      quickFig('rad-ca-smart', 'Smart view: inlet or outlet first, swivel second, giving more roll over or back than uniplanar roll alone.', TIPS_FIG('A1-13', '')),
      warn('Approach the table at 90° with the intensifier parallel to the floor.')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['AP, lateral, oblique of a limb', 'Roll over and roll back.', 'Tips and Tricks, Appendix 1.'],
        ['Hand or child supracondylar fracture', 'Inverted C-arm so the intensifier is the table.', 'Tips and Tricks, Appendix 1.'],
        ['Pelvis and acetabulum', 'Combined movements: obturator outlet or smart view.', 'Tips and Tricks, Appendix 1.'],
        ['Long bone alignment', 'Plain film, not the 12 inch field.', 'Tips and Tricks ch. 1.']
      ], 'Tips and Tricks for Intraoperative Imaging, chapter 1 and Appendix 1.')
    ] }
  ]
});

export const radRadiationSafety = pack({
  id: 'rad-radiation-safety-guide', title: 'Radiation Safety in the Operating Room: Doses, Distance and Shielding', place: 'radIntraop', updated: '2026-12-25',
  summary: 'The printed doses for a C-arm, a surgeon’s scatter dose in nailing, the annual limits, and the four ways to cut exposure: time, distance, shielding, and collimation',
  aliases: ['radiation safety', 'radiation dose c arm', 'lead apron', 'thyroid shield', 'leaded glasses', 'scatter radiation', 'surgeon radiation exposure', 'fluoroscopy time nailing', 'dose aware', 'rem sievert', 'alara', 'pregnant fluoroscopy'],
  badges: ['Tips and Tricks ch. 1'],
  basis: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (2018), chapter 1 (Ricci): radiation exposure and reduction strategies',
  tagline: 'The scatter comes from the patient. Shorten the time, step back, wear the lead, and collimate.',
  stats: [
    ['1,200 to 4,000', 'mrem per minute: direct C-arm exposure to the patient (lower for limbs, higher for pelvis)', 'warn', 'Tips and Tricks ch. 1.'],
    ['< 36 inches', 'Distance within which the surgical team is at highest risk', 'op', 'Tips and Tricks ch. 1: Mehlman and DiPasquale.'],
    ['60%', 'Drop in exposure with real-time dose feedback (DoseAware)', 'ok', 'Tips and Tricks ch. 1: Baumgartner et al.']
  ],
  look: [
    ['Know where the beam and the scatter go. Hands in the beam are the commonest direct exposure.', 'Tips and Tricks ch. 1.'],
    ['Eyes are the most sensitive organ that is not normally shielded.', 'Tips and Tricks ch. 1.']
  ],
  act: [
    ['Cut exposure time, increase distance, use shielding, control contamination.', 'Tips and Tricks ch. 1.'],
    ['Collimate to the area of interest to reduce scatter and direct exposure.', 'Tips and Tricks ch. 1.'],
    ['Wear a lead garment and thyroid shield; consider leaded glasses.', 'Tips and Tricks ch. 1.']
  ],
  flags: [['Doses and limits on this page are the ones printed in an American textbook (units: mrem, rem). The legal limit in your country (for example AERB in India) was not opened and may differ.', 'Not read in this app: verify with your radiation safety officer.']],
  numbers: ['Average yearly public exposure about 360 mrem (300 background, 60 diagnostic)', 'Chest film about 25 mrem; hip radiograph 500; hip CT 1,000; C-arm 1,200 to 4,000 mrem per minute (patient, direct)', 'Recommended yearly limits: 2 to 5 rem torso, 15 rem eyes, 30 rem thyroid, 50 rem hands; fetus 0.5 rem over 9 months', 'Surgeon scatter in femoral or tibial nailing about 100 mrem per operation (1993 study)'],
  key: [
    ['The surgeon is exposed by scatter from the patient, and the hands by the direct beam. Those within 36 inches carry the highest risk.', 'Tips and Tricks ch. 1.'],
    ['In a 1993 study the surgeon’s scatter dose in femoral and tibial nailing was about 100 mrem per operation. At that dose the yearly limit to the eyes would be reached after about 150 cases.', 'Tips and Tricks ch. 1: Sanders et al.'],
    ['Average fluoroscopy time for antegrade femoral nailing was 153 s through a piriformis start and 95 s through a trochanteric start; tibial nailing about 72 to 83 s in newer studies.', 'Tips and Tricks ch. 1: Ricci et al.'],
    ['The first assistant at 2 feet received about 6 mrem per minute in simulated pelvic surgery. At 3 feet (scrub nurse) and 5 feet (anaesthesia) no exposure was detected.', 'Tips and Tricks ch. 1: Mehlman and DiPasquale.']
  ],
  glance: [
    cards('Four ways to cut exposure', ['Clock', 'Time', 'Shorter screening, fewer shots', 'ok'], ['Ruler', 'Distance', 'Step back beyond 36 inches where you can', 'ok'], ['Shield', 'Shielding', 'Lead apron, thyroid shield, glasses', 'ok'], ['Compass', 'Collimation', 'Smaller field, less scatter', 'ok']),
    dodont(['Wear lead and a thyroid shield', 'Keep hands out of the beam', 'Collimate and keep shots few'], ['Stand next to the beam unnecessarily', 'Forget eye protection', 'Quote limits from another country without checking'])
  ],
  mistakes: [
    ['Keeping the hands in the direct beam', 'Hands are the commonest site of direct exposure (up to 570 mrem per procedure in studies).', 'Keep them out or use instruments, and collimate (Tips and Tricks ch. 1).'],
    ['Forgetting eye protection', 'Eye exposure can be many times higher than central body exposure and the eyes are not shielded by an apron.', 'Consider leaded glasses (Tips and Tricks ch. 1).'],
    ['Assuming a scrub nurse at arm’s length is protected', 'The first assistant at 2 feet received about 6 mrem per minute; no dose was detected at 3 feet or 5 feet.', 'Increase distance and shield the team (Tips and Tricks ch. 1).']
  ],
  from: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery, chapter 1 (Ricci WM)',
  refs: ['tips-imaging-2018'],
  verify: [
    'Read: chapter 1, sections on units, radiation exposure, surgeon exposure, team exposure and reduction strategies. Every number is as printed.',
    'The limits and doses are from American studies (some from 1993 to 1998); newer C-arms give less exposure per case. Not checked against ICRP or Indian AERB limits; no source for these was opened.',
    'Radiation in pregnancy and for children is only given as the fetal limit of 0.5 rem over 9 months.'
  ],
  parts: [
    { id: 'doses', title: 'The printed doses and limits', blocks: [
      facts(
        ['Average yearly public exposure is about 360 mrem: 300 mrem from background and 60 mrem from diagnostic radiographs.', 'Tips and Tricks ch. 1.'],
        ['Patient doses: chest film about 25 mrem, hip radiograph 500 mrem, hip CT 1,000 mrem, C-arm 1,200 to 4,000 mrem per minute.', 'Tips and Tricks ch. 1.'],
        ['Recommended yearly limits: 2 to 5 rem to the torso, 15 rem to the eyes, 30 rem to the thyroid, 50 rem to the hands. Fetal limit 0.5 rem over 9 months.', 'Tips and Tricks ch. 1.']
      ),
      warn('These limits are from an American textbook. Check the limit that applies where you work.')
    ], more: [
      facts(
        ['Dominant index finger: about 127 mrem per case in nailing (4.6 minutes of fluoroscopy). Hand exposure ranged from undetectable to 570 mrem per procedure.', 'Tips and Tricks ch. 1: Muller; other studies.'],
        ['Average antegrade femoral nailing: 153 s (piriformis) or 95 s (trochanteric). Tibial nailing about 72 to 83 s.', 'Tips and Tricks ch. 1.']
      )
    ] },
    { id: 'reduce', title: 'How to reduce exposure', blocks: [
      quickFig('rad-ca-components', 'The collimator narrows the beam: less tissue exposed, less scatter, better contrast, lower dose to patient and surgeon.', TIPS_FIG('1-1', '')),
      facts(
        ['Four standard strategies: shorter time, more distance, shielding and contamination control.', 'Tips and Tricks ch. 1.'],
        ['Lead garments shield the body; thyroid shields are a common adjunct; leaded glasses are recommended because eye exposure can be many times the central dose.', 'Tips and Tricks ch. 1.'],
        ['Real-time dose feedback (DoseAware) reduced exposure by 60%.', 'Tips and Tricks ch. 1: Baumgartner et al. 2016.']
      )
    ], more: [
      link('/topic/rad-carm-guide', 'The C-arm: collimation, centring and movements')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['You are standing next to the beam', 'Step back: those within 36 inches are at highest risk.', 'Tips and Tricks ch. 1.'],
        ['Long case with many shots', 'Collimate and cut screening time; consider real-time dose feedback.', 'Tips and Tricks ch. 1.'],
        ['Your hands must be near the beam', 'Keep them out of the direct beam where possible; they are the commonest direct exposure.', 'Tips and Tricks ch. 1.'],
        ['Pregnant patient or staff member', 'The printed fetal limit is 0.5 rem over 9 months; ask your radiation safety officer.', 'Tips and Tricks ch. 1.']
      ], 'Tips and Tricks for Intraoperative Imaging, chapter 1.')
    ] }
  ]
});
