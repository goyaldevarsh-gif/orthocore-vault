import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrBearings = pack({
  id: 'thr-bearings-guide', title: 'Bearings: What Should Rub on What?', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Plastic, ceramic and metal. What wears, what squeaks, what breaks, which head size to choose, and why metal on metal is nearly gone',
  aliases: ['bearing surfaces', 'bearing couples', 'highly crosslinked polyethylene', 'HXLPE', 'XLPE', 'ceramic on polyethylene', 'ceramic on ceramic', 'metal on metal', 'metal on polyethylene', 'squeaking', 'stripe wear', 'trunnionosis', 'ALTR', 'ARMD', 'pseudotumour', 'vitamin E polyethylene', 'BIOLOX delta', 'oxidised zirconium', 'Oxinium', 'head size', 'osteolysis threshold', 'wear rate', '32 mm head', '36 mm head', 'resurfacing'],
  badges: ['Campbell', 'Apley', 'Australian registry'],
  basis: 'Campbell ch. 3, pp. 185–186 and 196–200 · Apley 10th ed. ch. 19, Table 19.4',
  tagline: 'For most patients: a ceramic or metal head on crosslinked plastic. All else needs a reason.',
  stats: [
    ['6.2 vs 11.7%', 'Revised at 16 years: crosslinked vs old plastic', 'ok', 'Australian registry, all causes. This one change of material nearly halved the revisions.'],
    ['0.1 mm', 'Wear per year above which bone starts to melt', 'danger', 'Below it the body can clean up the dust. Modern plastic stays well below.'],
    ['5 mm', 'Thinnest plastic you should accept', 'warn', 'Thinner plastic is under high stress and can crack, mostly at the rim of a steep cup.'],
    ['32–36 mm', 'Head size for most hips', 'info', 'Good movement and stability, and still enough plastic. Our reading of the data in Campbell.']
  ],
  look: ['Age and activity, metal allergy history, kidney disease.', 'Cup size: it decides the largest head.'],
  act: [
    ['Take crosslinked plastic as your standard liner.', 'It wears far less, and more than ten years of data support it.'],
    ['Choose head size by cup size and leave enough plastic.', 'The gain in stability is lost if the liner breaks.'],
    ['Clean and dry the taper. One firm blow.', 'Movement at the taper makes metal dust.']
  ],
  flags: [
    ['Old metal-on-metal hip: needs regular checks even without pain.', 'Metal dust can destroy muscle and bone silently.'],
    ['Broken ceramic: act soon, and clean out every piece.', 'Splinters grind any new bearing. A new metal head would be scratched to pieces.']
  ],
  numbers: ['Squeaking with ceramic on ceramic: usually rare, but over 10% in some series.'],
  key: [
    ['Wear dust is the enemy, not friction.', 'Cells eat the plastic dust and send a signal that melts the bone. This is osteolysis.'],
    ['Crosslinked: bombarded with radiation, so the chains hold together.', 'It wears less but is a little more brittle. So it must not be thin.'],
    ['Vitamin E or careful heating removes free radicals.', 'Otherwise the plastic would age in the body.'],
    ['Ceramic on ceramic wears least of all.', 'But it is not forgiving: a steep cup gives edge wear, squeak and chips.'],
    ['A cobalt-chrome head on a titanium neck can corrode.', 'This is trunnionosis. It is one reason why ceramic heads are now so common.'],
    ['Metal on metal is left only for some resurfacings in young men.', 'Women, small heads and steep cups did badly.']
  ],
  glance: [
    cards('Four pairs', ['CheckCircle2', 'Ceramic on plastic', 'Lowest revision overall', 'ok'], ['CheckCircle2', 'Metal on plastic', 'Longest record, lower cost', 'ok'], ['AlertTriangle', 'Ceramic on ceramic', 'Least wear, squeak, chips', 'warn'], ['CircleX', 'Metal on metal', 'Nearly abandoned', 'danger']),
    sequence('How wear loosens a hip', 'Rubbing', 'Fine dust', 'Cells eat it', 'Bone melts', 'Implant loose'),
    dodont(['Crosslinked liner', 'Head and stem of the same maker', 'Cup under 50 degrees'], ['Thin liner for a big head', 'Metal head after a broken ceramic', 'Ignore a new noise'])
  ],
  mistakes: [
    ['36 mm head in a 46 mm cup “for stability”', 'Too little plastic. It cracks at the rim.', 'Look at the table of your system. Take a smaller head and get the angle right.'],
    ['New ceramic head on an old, scratched taper', 'Uneven load. The head can break.', 'Use a ceramic head with a metal sleeve, made for this.'],
    ['Hitting the head on a wet taper', 'It is not locked. It moves and corrodes.', 'Wipe, dry, twist on, one blow with the plastic impactor.']
  ],
  from: 'Campbell ch. 3, pp. 185–186 and 194–200; Apley pp. 564–566.',
  refs: ['campbell-2021-ch3', 'apley10-ch19'],
  verify: [
    'Revision at 16 years (6.2% against 11.7%) is Australian registry data quoted in Campbell.',
    'Ceramic again after a broken ceramic is common teaching. We did not open a study for it.',
    'Head size 32 to 36 mm for most hips is our reading of Campbell, not a printed rule.',
    'The first mistake uses an example size. The exact table differs between systems.',
    'Follow-up of metal-on-metal hips differs between countries. No national schedule was opened.',
    'Infection may be lower with ceramic bearings in some databases (Campbell). The reason is not known, so we do not use it as an argument.'
  ],
  parts: [
    { id: 'pairs', title: 'The four pairs', blocks: [
      table('Compare', ['Pair', 'Good', 'Bad'], [
        ['Metal on crosslinked plastic', 'Long record, cheap, forgiving', 'Taper corrosion with cobalt-chrome'],
        ['Ceramic on crosslinked plastic', 'Lowest revision, smooth, no metal ions', 'Costs more. Breakage is very rare'],
        ['Ceramic on ceramic', 'Lowest wear', 'Squeak, chips, needs a perfect cup angle'],
        ['Metal on metal', 'Big head, low wear when perfect', 'Metal dust destroys tissue. Out of use']
      ], 'Campbell ch. 3, pp. 197–200; Apley Table 19.4.'),
      ifthen('Which pair?', [
        ['Most patients', 'Ceramic or metal head on crosslinked plastic', 'Safe and proven.'],
        ['Young and active', 'Ceramic on crosslinked plastic', 'Low wear without squeak.'],
        ['Very young, perfect cup, informed patient', 'Ceramic on ceramic is an option', 'Least wear for the longest life.'],
        ['After a broken ceramic', 'Ceramic again, never metal', 'Splinters scratch metal.'],
        ['High risk of dislocation', 'Dual mobility', 'The biggest head that fits.']
      ], 'Our summary of Campbell ch. 3 and Apley ch. 19. The broken ceramic line is common teaching.'),
      quickFig('apley-19-49-uncemented-tha', 'Today’s usual hip: ceramic head on a plastic liner in a cementless cup.', APLEY('19.49', '565'))
    ] },
    { id: 'plastic', title: 'Plastic: old and new', blocks: [
      p('Polyethylene is a bowl of long noodles. Radiation ties the noodles to each other. Now they do not pull out so easily.'),
      table('Three words on the box', ['Word', 'Means', 'Why'], [
        ['Crosslinked', 'Radiation with 5 to 10 Mrad', 'Less wear'],
        ['Remelted or annealed', 'Heated above or just below melting', 'Removes free radicals. Remelting costs some strength'],
        ['Vitamin E', 'Soaked in an antioxidant', 'Protects without melting']
      ], 'Campbell ch. 3, p. 197.'),
      facts(
        ['Measured wear: from 0.003 to 0.05 mm per year.', 'The limit for bone loss is about 0.1. In patients under 50 one series had no revision for wear at 15 years.'],
        ['The first year looks worse.', 'The plastic is pressed into shape. This is bedding in, not wear. Compare films after the first year.'],
        ['Bigger heads do not wear crosslinked plastic deeper, but they make more dust.', 'The area is larger. So there is no reason to go bigger than you need.']
      ),
      fig('camp-hip-3-33-liners', 'Liner shapes. The thinnest part is at the rim.', CAMPBELL('3.33', '196'))
    ] },
    { id: 'ceramic', title: 'Ceramic: smooth, hard, not elastic', blocks: [
      facts(
        ['Very smooth, very hard, wets well.', 'So it hardly scratches and hardly wears.'],
        ['Modern ceramic is a mix of alumina and zirconia.', 'It is much tougher than the first generation. Breakage has become very rare.'],
        ['Breakage is more likely with a small head and a short neck.', 'There is less material around the corner of the hole. A 28 mm short head is the weakest.'],
        ['Squeak usually starts after the first year.', 'Edge load, stripe wear and a flexible stem play together. It can be the reason for a revision.'],
        ['Oxidised zirconium: metal inside, ceramic skin.', 'It cannot shatter, but the skin is damaged when the hip dislocates.']
      ),
      warn('Do not let a ceramic liner jump in crooked. Check the edge all around before you hit. A tilted liner chips.')
    ] },
    { id: 'size', title: 'Head size and taper', blocks: [
      table('Head size', ['Size', 'Gain', 'Price'], [
        ['22–28 mm', 'Thick plastic', 'Early impingement, short jump'],
        ['32 mm', 'About 8 degrees more flexion than 28', 'Small'],
        ['36 mm', 'Very few dislocations', 'Needs a larger cup'],
        ['Over 38 mm', 'No more movement: bone hits bone', 'Thin plastic, more load on the taper']
      ], 'Campbell ch. 3, pp. 185–186.'),
      fig('camp-hip-3-11-head-rom', 'A bigger head turns further before the neck hits.', CAMPBELL('3.11', '186')),
      fig('camp-hip-3-8-head-neck', 'A skirt makes the neck thicker and takes away what the big head gave.', CAMPBELL('3.8', '185')),
      fig('camp-hip-3-14', 'Why necks are not round: a neck cut flat on two sides (white) turns further than a round one (grey) before it hits the rim.', CAMPBELL('3.14', '186')),
      p('The taper is the cone on which the head sits. Most are called 12/14. The name is the same, but the angle and the surface are not. So never mix makers.'),
      fig('apley-19-50-hip-resurfacing', 'Hip resurfacing: the last place for metal on metal, in selected young men.', APLEY('19.50', '565')),
      pearl('Good habit: read head size, neck length and taper aloud with the nurse before the box is opened.'),
      remember(['PLASTIC with ties', 'Crosslinked is the standard.'], ['FIVE', 'Not less than 5 mm of plastic.'], ['Broken ceramic, ceramic again', 'Never metal.']),
      link('/topic/thr-cup-guide', 'Cup and liner'),
      link('/topic/thr-stability-guide', 'Stability and head size')
    ] }
  ]
});
