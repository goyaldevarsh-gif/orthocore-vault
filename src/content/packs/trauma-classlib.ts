import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, link, pack, quickFig, sequence, table } from './kit';

const LIB = 'Courtesy: OrthoCore Vault classification index; names and grades as given on the linked classification and fracture pages, each with its own source.';

export const traumaClassLib = pack({
  id: 'trauma-classification-library-guide', title: 'Trauma Classifications: Master Library', place: 'traumaClassLib', updated: '2026-12-24',
  summary: 'Index of trauma classifications by region: what each grades, which have a classification entry with figures, and which fracture page uses them (Gustilo, Neer, Schatzker, Weber, Lauge-Hansen, Garden, Young-Burgess, Sanders, Judet-Letournel, Salter-Harris and more)',
  aliases: ['classification list', 'fracture classifications', 'all classifications', 'AO classification', 'Garden', 'Pauwels', 'Evans', 'Vancouver', 'Robinson clavicle', 'Allman', 'Frykman', 'Winquist', 'TLICS', 'Bado', 'Herbert scaphoid', 'Gustilo', 'Neer', 'Schatzker', 'Weber', 'Lauge-Hansen', 'Hawkins', 'Sanders', 'Young Burgess', 'Salter Harris', 'Gartland'],
  badges: ['Index'],
  basis: 'Index page. Each classification keeps its own source: McRae 4e for the classification entries, and the fracture pages (McRae, Rockwood and Green 10e, Handbook of Fractures 6e)',
  tagline: 'Find any trauma classification by region: what it grades, whether it has a figure entry, and which page uses it to decide treatment.',
  stats: [
    ['20', 'Trauma classifications with a figure entry in Classifications', 'info', 'Classifications list, trauma group.'],
    ['Garden', 'Group as undisplaced (1, 2) or displaced (3, 4)', 'info', 'Hip fracture page (McRae ch. 17).'],
    ['Schatzker', 'Get a CT: type III on plain films is often type II', 'info', 'Schatzker classification entry (McRae ch. 20).'],
    ['TLICS', 'Morphology, nerves and posterior ligament scored', 'info', 'Thoracolumbar page (McRae ch. 14).']
  ],
  look: [
    'Pick the region below',
    'Open the classification entry for grades and figures',
    'Open the page to see how the class changes treatment'
  ],
  act: [
    'Use the entry to name the type',
    'Use the page to choose treatment',
    'Describe the fracture too: classes disagree between observers'
  ],
  flags: [
    'Classification does not replace a CT when the plan depends on it',
    'Sources may disagree on cut-offs: the page shows both'
  ],
  numbers: ['20 entries with figures', 'About 15 more used inside pages', 'Garden: 2 groups'],
  key: [
    ['A classification is a description tool; treatment follows the page, not the number alone.', 'Fracture pages (McRae, Handbook of Fractures 6e).'],
    ['Garden is unreliable between types; reduce it to undisplaced versus displaced.', 'Hip fracture page, McRae ch. 17.'],
    ['TLICS decides spinal fractures better than the older Denis theory.', 'Thoracolumbar page, McRae ch. 14.']
  ],
  glance: [
    cards('Region groups', ['Open fractures', 'Gustilo', 'Entry and page', 'info'], ['Shoulder and arm', 'Neer, Rockwood AC, Robinson, Allman', 'Entries and pages', 'info'], ['Hip and pelvis', 'Garden, Evans, Young-Burgess, Judet-Letournel', 'Entries and pages', 'info'], ['Knee, ankle, foot', 'Schatzker, Weber, Lauge-Hansen, Hawkins, Sanders', 'Entries and pages', 'info']),
    sequence('Use a classification', 'Look at the films', 'Name the type', 'Check the CT if needed', 'Open the page', 'Decide treatment'),
    dodont(['Name the type and describe the fracture', 'Use the page to choose treatment', 'Check the other source when the page lists a disagreement'], ['Treat the class number as the plan', 'Trust a plain-film class when CT will change it', 'Mix cut-offs from two sources'])
  ],
  mistakes: [
    ['Treating the number as the treatment', 'The same class can need different care by age, bone quality and soft tissue.', 'Use the fracture page, which gives choices and conditions.'],
    ['Classifying a plateau or calcaneus on plain films alone', 'CT changes the class and the plan.', 'Get a CT (Schatzker and Sanders entries).'],
    ['Over-reading Garden grades', 'Observers disagree between types.', 'Use undisplaced versus displaced (hip fracture page).']
  ],
  from: 'Index of existing pages; each carries its own references.',
  refs: ['mcrae4-c20'],
  verify: ['ATLS is not among our sources.', 'Index only: no classification content is added here. Names and grades come from the linked entries and pages.', 'Classifications not listed (for example AO/OTA alphanumeric codes, Tscherne, Lichtman, Seinsheimer) have no entry or page yet.'],
  parts: [
    { id: 'upper', title: 'Upper limb and chest', refs: ['mcrae4-c20'], blocks: [
      quickFig('cls-t-schatzker', 'Example of a classification entry: Schatzker I to VI with drawing and X-ray of each.', MCRAE_FIG(20, 'Tibia', '20.2', '449')),
      table('Upper limb', ['Classification', 'Grades', 'Entry', 'Page'], [
        ['Neer', 'Count of displaced parts', 'Yes', 'Proximal humerus'],
        ['Rockwood AC', 'Six grades of AC injury', 'Yes', 'AC joint'],
        ['Robinson (Edinburgh) and Allman', 'Clavicle fracture location and displacement', 'No', 'Clavicle'],
        ['Mason', 'Radial head and neck', 'Yes', 'Radial head'],
        ['Regan and Morrey', 'Coronoid size', 'Yes', 'Elbow dislocation'],
        ['Bado', 'Monteggia types', 'No', 'Monteggia'],
        ['Frykman', 'Distal radius, 8 types', 'No', 'Distal radius fracture'],
        ['Herbert', 'Scaphoid', 'No', 'Scaphoid'],
        ['Mayfield', 'Four stages of perilunate instability', 'Yes', 'Perilunate']
      ], LIB),
      link('/classifications/neer', 'Neer'), link('/classifications/rockwood-ac', 'Rockwood AC'), link('/classifications/mason', 'Mason'), link('/classifications/regan-morrey', 'Regan and Morrey'), link('/classifications/mayfield', 'Mayfield'),
      link('/topic/trauma-prox-humerus-guide', 'Proximal humerus'), link('/topic/trauma-clavicle-guide', 'Clavicle'), link('/topic/trauma-ac-joint-guide', 'AC joint'), link('/topic/trauma-radial-head-guide', 'Radial head'), link('/topic/trauma-monteggia-guide', 'Monteggia'), link('/topic/trauma-dr-fracture-guide', 'Distal radius'), link('/topic/trauma-scaphoid-guide', 'Scaphoid'), link('/topic/trauma-perilunate-guide', 'Perilunate')
    ] },
    { id: 'lower', title: 'Pelvis, hip, femur, knee, ankle, foot', refs: ['mcrae4-c20'], blocks: [
      table('Pelvis to foot', ['Classification', 'Grades', 'Entry', 'Page'], [
        ['Young and Burgess', 'Force direction: APC, LC, vertical shear', 'Yes', 'Pelvic ring'],
        ['Judet and Letournel', 'Five simple and five combined acetabular patterns', 'Yes', 'Acetabulum'],
        ['Pipkin', 'Femoral head fracture, 4 types', 'Yes', 'Hip dislocation'],
        ['Garden and Pauwels', 'Femoral neck: displacement and angle', 'No', 'Hip fracture'],
        ['Modified Evans', 'Extracapsular, 5 types', 'No', 'Hip fracture'],
        ['Vancouver', 'Periprosthetic hip fracture A, B1 to B3, C', 'No', 'Hip dislocation page'],
        ['Winquist-Hansen', 'Femoral shaft comminution I to IV', 'No', 'Femoral shaft'],
        ['Schatzker', 'Tibial plateau, six types', 'Yes', 'Tibial plateau'],
        ['Gustilo and Anderson', 'Open fracture', 'Yes', 'Open fracture, tibial shaft'],
        ['Weber (AO 44) and Lauge-Hansen', 'Ankle fracture level and mechanism', 'Yes', 'Ankle fracture'],
        ['Hawkins', 'Talar neck and avascular necrosis risk', 'Yes', 'Talus'],
        ['Sanders', 'Calcaneus on CT', 'Yes', 'Calcaneus']
      ], LIB),
      link('/classifications/young-burgess', 'Young and Burgess'), link('/classifications/judet-letournel', 'Judet and Letournel'), link('/classifications/pipkin', 'Pipkin'), link('/classifications/schatzker', 'Schatzker'), link('/classifications/gustilo-anderson', 'Gustilo and Anderson'), link('/classifications/weber', 'Weber'), link('/classifications/lauge-hansen', 'Lauge-Hansen'), link('/classifications/hawkins', 'Hawkins'), link('/classifications/sanders', 'Sanders'),
      link('/topic/trauma-pelvic-ring-guide', 'Pelvic ring'), link('/topic/trauma-acetabulum-guide', 'Acetabulum'), link('/topic/trauma-hip-fracture-guide', 'Hip fracture'), link('/topic/trauma-hip-dislocation-guide', 'Hip dislocation and periprosthetic'), link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft'), link('/topic/trauma-tibial-plateau-guide', 'Tibial plateau'), link('/topic/trauma-open-fracture-guide', 'Open fracture'), link('/topic/trauma-ankle-fracture-guide', 'Ankle fracture'), link('/topic/trauma-talus-guide', 'Talus'), link('/topic/trauma-calcaneus-guide', 'Calcaneus')
    ] },
    { id: 'spine-paeds', title: 'Spine and children', refs: ['mcrae4-c20'], blocks: [
      table('Spine and children', ['Classification', 'Grades', 'Entry', 'Page'], [
        ['Anderson and D’Alonzo', 'Odontoid, 3 types', 'Yes', 'Cervical spine'],
        ['Effendi', 'Hangman’s fracture, 3 types', 'Yes', 'Cervical spine'],
        ['Levine', 'Atlas fracture, 5 patterns', 'Yes', 'Cervical spine'],
        ['TLICS and AO Spine', 'Thoracolumbar injury scoring and morphology', 'No', 'Thoracolumbar spine'],
        ['Salter-Harris', 'Growth plate injury, 6 types', 'Yes', 'Paediatric principles'],
        ['Gartland (modified)', 'Supracondylar fracture', 'Yes', 'Paediatric supracondylar'],
        ['Delbet', 'Paediatric hip fracture, 4 types', 'Yes', 'Paediatric hip']
      ], LIB),
      link('/classifications/anderson-dalonzo', 'Anderson and D’Alonzo'), link('/classifications/effendi-hangman', 'Effendi'), link('/classifications/levine-c1', 'Levine'), link('/classifications/salter-harris', 'Salter-Harris'), link('/classifications/gartland', 'Gartland'), link('/classifications/delbet', 'Delbet'),
      link('/topic/trauma-spine-cervical-guide', 'Cervical spine'), link('/topic/trauma-spine-thoracolumbar-guide', 'Thoracolumbar spine'), link('/topic/trauma-paeds-principles-guide', 'Paediatric principles'), link('/topic/trauma-paeds-supracondylar-guide', 'Supracondylar'), link('/topic/trauma-paeds-hip-guide', 'Paediatric hip')
    ] }
  ]
});
