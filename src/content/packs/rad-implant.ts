import { GRAINGER_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radPainfulImplant = pack({
  id: 'rad-painful-implant-guide', title: 'The Painful Implant: Which Image, in What Order', place: 'radImplant', updated: '2026-12-25',
  summary: 'A work-up order for a painful joint replacement or fixation device: serial films, aspiration, CT and MRI with metal-artefact settings, and labelled-leucocyte scintigraphy to separate infection from loosening; with links to the app’s Gruen, cup, stem-loosening and PJI pages',
  aliases: ['painful hip replacement imaging', 'painful knee replacement imaging', 'loose implant xray', 'infection versus loosening', 'periprosthetic lucency', 'periprosthetic infection imaging', 'mri near metal', 'mars mri', 'white cell scan prosthesis', 'implant imaging work up', 'postoperative infection nail imaging'],
  badges: ['Grainger ch. 46', 'Links to arthroplasty pages'],
  basis: 'Grainger & Allison’s Diagnostic Radiology, ch. 46 (osteomyelitis secondary to prosthetic devices); the app’s arthroplasty radiograph pages',
  tagline: 'Film first, then fluid. Fancy imaging comes last, and only after you have the serial films and the aspirate.',
  stats: [
    ['< 3 months', 'Early infection after implant: contamination at surgery, usually Staph. aureus', 'info', 'Grainger ch. 46.'],
    ['3 to 24 months', 'Subacute: low-virulence organisms such as coagulase-negative staphylococci', 'info', 'Grainger ch. 46.'],
    ['95%', 'Accuracy of labelled-leucocyte plus sulphur-colloid scanning when leucocytes are active and the marrow scan is not', 'ok', 'Grainger ch. 46.']
  ],
  look: [
    ['Compare with the immediate post-operative film and every later one. Small change over time is the point: asymmetric lucency in the first months should raise suspicion of infection.', 'Grainger ch. 46.'],
    ['A plain film may only show soft-tissue swelling or loosening, and does not separate infection from aseptic loosening.', 'Grainger ch. 46.']
  ],
  act: [
    ['Aspirate the joint for culture before more imaging; use the PJI pages to interpret the results.', 'Grainger ch. 46 and the app’s PJI pages.'],
    ['Metal near the MRI field: avoid gradient-echo, prefer STIR to fat suppression, use a high matrix with wide bandwidth, repeat with swapped phase and frequency.', 'Grainger ch. 46.'],
    ['CT with metal-artefact reduction for bone loss and collections; it can also guide aspiration.', 'Grainger ch. 46 and the CT page.']
  ],
  flags: [['PET/CT is not accurate for this question: hypercellular marrow around a prosthesis takes up tracer in loosening and infection alike, and tracer is also taken up in healing for up to 4 months.', 'Grainger ch. 46.']],
  numbers: ['Early under 3 months, subacute 3 to 24, late after 24 months', 'Combined leucocyte and sulphur-colloid scan over 90% (mismatch 95%)', 'Anti-granulocyte antibody scan: sensitivity 83%, specificity 80%'],
  key: [
    ['Timing guides the germ: early infection is from the operation (Staph. aureus); subacute is low-virulence organisms; chronic after 24 months is usually from the blood.', 'Grainger ch. 46.'],
    ['Contrast-enhanced MRI after metal-artefact settings can show marrow oedema, fluid and abscess. Contrast CT can show collections.', 'Grainger ch. 46.'],
    ['Combined labelled-leucocyte and sulphur-colloid scintigraphy is the gold standard for prosthetic infection in the chapter. Leucocyte uptake in a place where the marrow scan is silent confirms infection (95%). Limits: cost, a labour-intensive labelling process, availability, and inconvenience for the elderly and unwell.', 'Grainger ch. 46.'],
    ['Three-phase bone scan: increased uptake around the prosthesis is found in infection and in loosening, and remains after surgery; it cannot separate them.', 'Grainger ch. 46, figure 46.17.']
  ],
  glance: [
    cards('Which test, what it gives', ['ScanLine', 'Serial films', 'Change in lucency, position', 'ok'], ['Waves', 'Aspirate', 'The germ and the cells', 'ok'], ['Layers', 'CT or MRI', 'Collections, bone loss, marrow', 'info'], ['Atom', 'Leucocyte plus colloid scan', 'Infection against loosening', 'info']),
    dodont(['Compare every film from day one', 'Aspirate first', 'Tell the MRI unit there is metal'], ['Use PET for loosening against infection', 'Order a bone scan to separate infection from loosening', 'Judge infection from one plain film'])
  ],
  mistakes: [
    ['Calling a lucent line stable because it looks the same as last week', 'Small slow change is only visible against old films.', 'Lay out every film in order (Grainger ch. 46).'],
    ['Reading increased tracer on a bone scan as infection', 'Bone remodelling after surgery and loosening also take up tracer.', 'Use the combined leucocyte and colloid scan if imaging is needed (Grainger ch. 46).'],
    ['Sending a patient with metal for standard MRI sequences', 'Gradient-echo and fat-suppressed sequences magnify artefact.', 'Ask for STIR, high matrix, wide bandwidth (Grainger ch. 46).']
  ],
  from: 'Grainger & Allison’s Diagnostic Radiology ch. 46 (osteomyelitis secondary to prosthetic devices) with the app’s arthroplasty pages',
  refs: ['rad-gr-46'],
  verify: [
    'Read: Grainger ch. 46 sections on prosthetic infection and its figures 46.16, 46.17 and 46.19, and the MRI metal-artefact paragraph. Loosening signs (Gruen zones, DeLee-Charnley, cup migration, tibial lucency) are taken from the app’s own arthroplasty pages, not from this chapter.',
    'The percentages (95%, over 90%, 83% and 80%) are the chapter’s own and come from research it cites, not from a pooled analysis.',
    'No aspiration cut-offs are given here: the app’s EBJIS and ICM tools carry them.',
    'Implant brand artefacts and individual MARS protocols were not read.'
  ],
  parts: [
    { id: 'film', title: 'The film and the existing pages', blocks: [
      facts(
        ['Look at serial radiographs for small change: component position, cement, lucent lines and bone loss.', 'Grainger ch. 46.'],
        ['Zones and grading for loosening are in the arthroplasty pages: Gruen zones for the femur, DeLee and Charnley zones for the cup, and the cup position and migration guides.', 'App arthroplasty pages.']
      ),
      link('/topic/thr-postop-xray-guide', 'Hip: the post-operative X-ray'),
      link('/topic/tkr-postop-xray-guide', 'Knee: the post-operative X-ray'),
      link('/classifications/gruen', 'Gruen zones'),
      link('/classifications/cemented-stem-loosening', 'Cemented stem: how loose?')
    ], more: [
      warn('Asymmetric periprosthetic lucency within the first months after arthroplasty should raise suspicion of infection.')
    ] },
    { id: 'metal', title: 'CT and MRI near metal', blocks: [
      facts(
        ['MRI: avoid gradient-echo sequences, use STIR rather than fat suppression, acquire on a high image matrix with wide bandwidth, and repeat with swapped phase and frequency.', 'Grainger ch. 46.'],
        ['Contrast MRI can show marrow oedema and fluid next to the implant; contrast CT shows deep collections and can guide aspiration.', 'Grainger ch. 46.']
      ),
      link('/topic/rad-ct-guide', 'CT: implants, dual-energy and metal artefact'),
      link('/topic/rad-mri-sequences-guide', 'MRI sequences in plain words')
    ], more: [] },
    { id: 'nuclear', title: 'Nuclear imaging: infection or loosening?', blocks: [
      quickFig('rad-imp-wbc', 'Osteomyelitis of the left femur: (A) sulphur colloid shows the normal marrow, (B) labelled leucocytes accumulate around the site of infection. Together, mismatch means infection.', GRAINGER_FIG('46.16', '1199')),
      facts(
        ['Combined labelled-leucocyte and sulphur-colloid scanning is the gold standard in the chapter: infection is confirmed (95% accuracy) when leucocytes are active in the area and the colloid scan is not.', 'Grainger ch. 46.'],
        ['Anti-granulocyte antibody scanning: sensitivity 83%, specificity 80%. Labelled immunoglobulin lacks specificity.', 'Grainger ch. 46.']
      ),
      link('/topic/rad-bone-scan-arthro-guide', 'Bone scan, SPECT-CT and arthrography')
    ], more: [
      link('/topic/pji-diagnosis-guide', 'PJI: prove it'),
      link('/tools/ebjis-2021', 'EBJIS 2021: is it infected?')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Painful implant, no fever, film unchanged', 'Serial films, then aspirate and check the PJI criteria.', 'Grainger ch. 46 and the PJI pages.'],
        ['Suspected infection, aspirate unclear', 'Labelled-leucocyte plus sulphur-colloid scan if available.', 'Grainger ch. 46.'],
        ['Suspect collection or bone loss', 'CT with metal-artefact reduction, or MRI with metal settings and contrast.', 'Grainger ch. 46.'],
        ['Fixation device (nail, plate) with pain or drainage', 'Film for loosening or screw back-out; MRI for abscess; culture is what decides.', 'Grainger ch. 46, figure 46.20.']
      ], 'Grainger ch. 46.')
    ] }
  ]
});
