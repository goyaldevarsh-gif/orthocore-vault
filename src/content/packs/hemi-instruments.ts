import { EO_FIG, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, sequence, table } from './kit';
import { tool } from './instr-kit';

const M = (f: string, pg: string) => MCRAE_FIG(17, 'Hip', f, pg);
const EO = (f: string, pg: string) => EO_FIG(127, f, pg);

export const hemiInstruments = pack({
  id: 'hemi-instruments-guide', title: 'Hemiarthroplasty: Unipolar and Bipolar, Instruments and Steps', place: 'hipSurgery', updated: '2026-12-27',
  summary: 'The femoral head replacement used for hip fracture: unipolar against bipolar, the instruments from head extractor to cement, and which to choose',
  aliases: ['hemiarthroplasty', 'hemi', 'hemi arthroplasty', 'unipolar', 'bipolar', 'unipolar hemiarthroplasty', 'bipolar hemiarthroplasty', 'monoblock', 'Austin Moore', 'Thompson', 'austin moore prosthesis', 'thompson prosthesis', 'head sizing', 'femoral head extractor', 'corkscrew', 'head corkscrew', 'cemented hemiarthroplasty', 'cemented hemi', 'hip fracture replacement', 'neck of femur replacement', 'trial head', 'bone hook', 'cement restrictor', 'centralizer', 'hemiarthroplasty instruments', 'bipolar head', 'dual articulation', 'inner head', 'outer shell'],
  badges: ['McRae ch. 17', 'Rockwood & Green 10e ch. 53'],
  basis: 'McRae’s Orthopaedic Trauma, 4e ch. 17 (Hip) · Rockwood & Green’s Fractures in Adults, 10e ch. 53 (Femoral Neck Fractures)',
  tagline: 'Hemiarthroplasty replaces only the femoral side. Choose unipolar or bipolar, size the head exactly, and cement the stem with modern technique.',
  stats: [
    ['1', 'Side replaced: femoral only', 'info', 'McRae ch. 17 and Rockwood & Green ch. 53: hemiarthroplasty replaces the femoral head and neck and leaves the acetabulum.'],
    ['10 to 15°', 'Broach anteversion', 'op', 'McRae ch. 17: the broach is put in with 10 to 15° of anteversion.'],
    ['2 cm', 'Cement restrictor beyond the stem tip', 'op', 'McRae ch. 17: the restrictor lies 2 cm beyond the length of the stem.'],
    ['about 3%', 'Dislocation after unipolar hemiarthroplasty', 'warn', 'Rockwood & Green ch. 53 gives a dislocation rate of about 3% for unipolar hemiarthroplasty.']
  ],
  look: [
    ['Know what the head is: one block (unipolar) or a small head moving inside a larger shell (bipolar).', 'McRae ch. 17, Fig. 17.10 shows THR (A), unipolar (B) and bipolar (C).'],
    'Head sizers, trial heads, a corkscrew, a bone hook, a cement restrictor, lavage and a gun are on the trolley'
  ],
  act: [
    ['Take the head out with a corkscrew. If it will not come, check the capsule cut and use a spoon retractor.', 'McRae ch. 17, Fig. 17.15.'],
    ['Measure the head. If it falls between two sizes, choose the smaller.', 'McRae ch. 17: an oversized head may not seat.'],
    ['Cement the stem: restrictor, lavage and brush, retrograde fill, pressurize, centralizer.', 'McRae ch. 17 and Rockwood & Green ch. 53: cemented stems are favoured for hip fracture patients.']
  ],
  flags: [
    ['A head that is too big or too small.', 'Rockwood & Green ch. 53: a wrong neck cut or stem size on a monoblock causes leg-length error.'],
    ['A bipolar head that has stopped moving inside its shell.', 'Rockwood & Green ch. 53: the dual articulation can stop working and then behaves as a unipolar head.']
  ],
  numbers: ['Broach: 10 to 15° anteversion, neck centre level with the greater trochanter tip.', 'Restrictor: 2 cm beyond the stem.'],
  key: [
    ['Unipolar is one block head. Bipolar has an inner head that moves inside an outer shell.', 'McRae ch. 17, Fig. 17.10 B and C.'],
    ['Randomised data do not show a clear difference between unipolar and bipolar. Cemented stems are favoured.', 'Rockwood & Green ch. 53: a Cochrane review found no clear difference; randomised data favour cemented stems.'],
    ['If the head is between sizes, choose the smaller.', 'McRae ch. 17: an oversized head may not seat.'],
    ['Dislocated bipolar heads are harder to reduce by closed means, and the parts can come apart.', 'Rockwood & Green ch. 53.']
  ],
  glance: [
    cards('Two heads', ['Circle', 'Unipolar', 'One solid head against the cartilage or bone. Simple.', 'info'], ['CircleDot', 'Bipolar', 'A small inner head moves inside a larger shell. The theory is less socket wear; not proven.', 'op'], ['Bone', 'Stem', 'Cemented in hip fracture patients', 'ok'], ['Ruler', 'Size', 'Measure head. Choose smaller if between sizes', 'warn']),
    sequence('Steps and tools', 'Head out with a corkscrew', 'Measure the head', 'Box chisel, T-handled reamer, broaches', 'Trial head and bone hook for reduction', 'Restrictor, lavage and brush, cement gun, pressurize', 'Stem with centralizer, then head'),
    dodont(['Choose the smaller head if between sizes', 'Cement the stem in a fracture patient', 'Keep the broach angle and stem angle the same'], ['Force an oversized head', 'Change the stem anteversion after cement goes in', 'Forget that a bipolar head can stick'])
  ],
  mistakes: [
    ['Choosing a larger head when the measured head falls between two sizes', 'An oversized head may not seat, and it can sit tight against the socket.', 'Take the smaller size (McRae ch. 17).'],
    ['Inserting the cemented stem late, or changing its anteversion once it is in', 'Cement sets, and a stem that is moved leaves a poor mantle and a bad angle.', 'Insert the stem without delay at the broach anteversion and do not change it.'],
    ['Treating a bipolar head as if it will always move', 'If the inner head locks, it behaves as a unipolar head, and a dislocation can be harder to reduce.', 'Check the movement of the inner head at trial and know that the parts can separate (Rockwood & Green ch. 53).']
  ],
  from: 'McRae 4e ch. 17 (Hip); Rockwood & Green 10e ch. 53 (Femoral Neck Fractures).',
  refs: ['mcrae4-hip-hemi', 'rg10-ch53', 'varshney-2016'],
  verify: [
    'The measuring gauge, corkscrew, rasp, impactor and prosthesis photographs come from Varshney, Essential Orthopedics ch. 127, and show Austin Moore type instruments. Modern systems have their own sizers.',
    'No photograph of a trial head or bipolar trial was found in any source we opened. That part has the set-up drawing and text only.',
    'Our sources do not give head-sizing calliper numbers or implant-specific trial steps. They are left out.',
    'McRae says the benefit of a bipolar head is theoretical (less socket wear) and unproven; Rockwood & Green cites a Cochrane review of no clear difference. Both are shown.',
    'Rockwood & Green figures 53-14 to 53-16 are radiographs of unipolar and bipolar hemiarthroplasty. We use the McRae radiographs instead, so one set only is shown.',
    'The cemented-stem preference is for the usual hip fracture patient; it is not stated as a rule for every patient.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['mcrae4-hip-hemi', 'rg10-ch53'], blocks: [
      quickFig('instr-mcrae-17-10-hemi-radiographs', 'Radiographs of A, a total hip replacement, B, a unipolar hemiarthroplasty and C, a bipolar hemiarthroplasty.', M('17.10', '361')),
      ifthen('Which one, and when', [
        ['Choosing the head', 'Either unipolar or bipolar. Trials do not show a clear difference.', 'Rockwood & Green ch. 53: a Cochrane review found no clear difference.'],
        ['Stem fixation in a hip fracture patient', 'Cement it, with modern technique.', 'McRae ch. 17 and Rockwood & Green ch. 53.'],
        ['Head size falls between two sizes', 'Take the smaller.', 'McRae ch. 17.'],
        ['Head will not come out', 'Check the capsular cut, then use a spoon-shaped retractor.', 'McRae ch. 17.'],
        ['Monoblock unipolar', 'Make the neck cut and stem size exact, or leg length will be wrong.', 'Rockwood & Green ch. 53.'],
        ['Reducing a dislocated bipolar', 'Expect a harder closed reduction and consider component separation.', 'Rockwood & Green ch. 53.'],
        ['Lower the risk of dislocation', 'Use an approach with lower dislocation risk, such as the Hardinge anterolateral or a lateral or anterior approach.', 'McRae ch. 17.']
      ]),
      link('/topic/adv-neck-femur-guide', 'Neck of femur fracture', 'Fix, hemiarthroplasty or THR')
    ] },
    { id: 'heads', title: 'Unipolar and bipolar heads', refs: ['mcrae4-hip-hemi', 'rg10-ch53'], blocks: [
      p('A unipolar head is one solid piece that moves against the acetabulum. A bipolar head has a small inner head that moves inside a larger outer shell, so movement can happen at two places.')
    ], more: [
      table('Unipolar and bipolar compared', ['', 'Unipolar', 'Bipolar'], [
        ['Build', 'One solid head on a stem (monoblock)', 'Inner head inside an outer shell, on a stem'],
        ['Idea', 'One articulation only, so simple', 'Movement shared between two places, so less wear on the socket (theory, not proven)'],
        ['Problem', 'Leg-length error if the neck cut or stem size is wrong (monoblock)', 'Inner head can lock and behave as a unipolar; harder closed reduction; parts can separate'],
        ['Evidence', 'Dislocation about 3%', 'No clear difference from unipolar in a Cochrane review']
      ], 'Source: McRae ch. 17 and Rockwood & Green ch. 53.'),
      fig('instr-eo-127-105-moore-thompson', 'Austin Moore and Thompson prostheses, the older unipolar stems.', EO('105', '1960')),
      fig('instr-eo-127-106-bipolar', 'A bipolar hip prosthesis.', EO('106', '1961')),
      facts(
        ['Austin Moore and Thompson stems are largely replaced by modern stems.', 'Rockwood & Green ch. 53.'],
        ['A bipolar head has an inner head chosen per design and an outer diameter based on the size of the patient’s own head.', 'Rockwood & Green ch. 53: the inner head per design, outer diameter from the anatomic head.'],
        ['Modern bipolar designs have modular inner head and neck lengths, with trial heads.', 'Rockwood & Green ch. 53.']
      )
    ] },
    tool('head-removal', 'Head extractor (corkscrew) and head sizer', { file: 'instr-mcrae-17-15-head-removal', cap: 'The femoral head is removed with a corkscrew.', credit: M('17.15', '365'), quick: true }, [
      ['What it is', 'A corkscrew that screws into the head. A spoon-shaped retractor is used if the head is stuck.', 'McRae ch. 17.'],
      ['How it works', 'The screw gives a handle on the head so it can be twisted and pulled out of the socket after the neck cut and capsule release.', 'McRae ch. 17.'],
      ['Use', 'Measure the head after removal. The size of the head sets the implant head or the shell.', 'McRae ch. 17.'],
      ['Choose', 'If the head is between two sizes, choose the smaller. An oversized head may not seat.', 'McRae ch. 17.'],
      ['Watch', 'If the head will not come, check the capsule cut first.', 'McRae ch. 17.']
    ], ['mcrae4-hip-hemi', 'varshney-2016'], [
      fig('instr-eo-127-107-corkscrew', 'A corkscrew head extractor (T-handled).', EO('107', '1961'))
    ]),
    tool('gauge', 'Head measuring gauge', { file: 'instr-eo-127-108-measuring-gauge', cap: 'A measuring gauge: a stack of thin plates with graded holes.', credit: EO('108', '1961') }, [
      ['What it is', 'A set of thin metal plates, each with a round hole of a different size. The photograph shows the gauge for an Austin Moore type prosthesis.', 'Varshney ch. 127, Fig. 108 (caption: AMP measuring gauge).'],
      ['How it works', 'The removed head is tried in the holes. The hole it just passes through gives its size.', 'Our own reading of the photograph and of McRae ch. 17: measure the head, and take the smaller size if it falls between two.'],
      ['Use', 'Measure the removed head before you choose the implant head or the bipolar shell.', 'McRae ch. 17 and Rockwood & Green ch. 53.'],
      ['Watch', 'If the head is between two sizes, choose the smaller. An oversized head may not seat.', 'McRae ch. 17.']
    ], ['varshney-2016', 'mcrae4-hip-hemi']),
    tool('canal', 'Box chisel, T-handled reamer and broach', { file: 'instr-mcrae-17-16-canal-prep', cap: 'Canal preparation: the box chisel opens the canal, and the broach direction and depth are shown.', credit: M('17.16', '366') }, [
      ['What it is', 'A box chisel, a T-handled reamer and broaches shaped like the stem.', 'McRae ch. 17.'],
      ['How it works', 'The chisel opens the canal behind and to the side of the neck cut. The T-handled reamer follows. Broaches then shape the canal.', 'McRae ch. 17: box chisel posterolaterally.'],
      ['Use', 'Use stem-specific broaches with 10 to 15° of anteversion. Go to a depth where the centre of the broach neck is level with the tip of the greater trochanter.', 'McRae ch. 17.'],
      ['Watch', 'Use the broaches of the stem you plan to implant.', 'McRae ch. 17: stem-specific broaches.']
    ], ['mcrae4-hip-hemi', 'varshney-2016'], [
      fig('instr-eo-127-109-amp-rasp', 'A rasp for an Austin Moore type stem. The rasp shapes the canal for that stem.', EO('109', '1961')),
      fig('instr-eo-127-110-amp-impactor', 'An impactor with a nylon face, used with a mallet to drive the prosthesis into the femoral canal.', EO('110', '1961'))
    ]),
    { id: 'trial', title: 'Set-up, trial head and bone hook', refs: ['mcrae4-hip-hemi'], blocks: [
      fig('instr-mcrae-17-11-hemi-setup', 'Hip hemiarthroplasty: set-up, with the patient on the side.', M('17.11', '365')),
      p('A trial head is a copy of the final head. A bone hook goes around the neck of the broach to lift or dislocate the hip.')
    ], more: [
      facts(
        ['A trial reduction is optional because the large head is stable.', 'McRae ch. 17.'],
        ['When used, place the bone hook around the neck of the broach to dislocate the hip afterwards.', 'McRae ch. 17.']
      )
    ] },
    tool('cement-stem', 'Cement restrictor, lavage, gun and centralizer', { file: 'instr-mcrae-17-17-cement-stem', cap: 'Phases of cementing the stem and pressurizing the cement.', credit: M('17.17', '366') }, [
      ['What it is', 'A plug that limits cement depth, a lavage and brush, a cement gun and a stem centralizer.', 'McRae ch. 17.'],
      ['How it works', 'Lavage and brushing clean the canal. The restrictor stops cement flowing down. Cement is injected from the bottom up (retrograde), then pressurized above mean arterial pressure.', 'McRae ch. 17.'],
      ['Use', 'Put the restrictor 2 cm beyond the stem length. Insert the stem without delay, with a centralizer, and do not change its anteversion.', 'McRae ch. 17.'],
      ['Choose', 'Cemented stems are preferred in the hip fracture patient group.', 'McRae ch. 17 and Rockwood & Green ch. 53.']
    ], ['mcrae4-hip-hemi', 'rg10-ch53'])
  ]
});
