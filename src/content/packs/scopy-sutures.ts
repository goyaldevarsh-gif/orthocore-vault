import { AANA_SHOULDER_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const SH = (fg: string, page: string) => AANA_SHOULDER_FIG(1, 'Pedowitz RA', fg, page);

export const scopySutures = pack({
  id: 'scopy-sutures-anchors-guide', title: 'Sutures, Anchors and Arthroscopic Knots', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'How to choose a suture and an anchor, why a knot fails, and the knot rules that hold in every joint',
  aliases: ['arthroscopic knot', 'knot tying', 'sliding knot', 'nonsliding knot', 'sliding locking knot', 'reversed half hitch', 'half hitches', 'alternating posts', 'loop security', 'knot security', 'super suture', 'FiberWire', 'braided suture', 'monofilament', 'suture anchor', 'knotless anchor', 'PEEK anchor', 'biocomposite anchor', 'all-suture anchor', 'knot pusher', 'FAST workstation', 'knot tester', 'Duncan loop', 'Roeder', 'Weston', 'Tennessee slider', 'SMC knot', 'suture tangling', 'mattress suture', 'Mason-Allen'],
  badges: ['AANA Shoulder ch. 1', 'AANA Shoulder ch. 2, 5, 13'],
  basis: 'AANA The Shoulder ch. 1 (Pedowitz: knot tying) · ch. 2 (Song, Abrams) · ch. 5 (single-row cuff repair) · ch. 13 (bony Bankart)',
  tagline: 'The knot is the weak link, not the suture. Snug loop, three reversed half-hitches on alternating posts, every time.',
  stats: [
    ['3', 'Reversed half-hitches on alternating posts to back up a knot', 'op', 'AANA Shoulder ch. 1: at least 3 reversed throws on alternating posts. The chapter calls this a rule to follow every time.'],
    ['< 3 mm', 'Gap at the repair that healing can tolerate (cuff repair)', 'warn', 'AANA Shoulder ch. 1: there is no proven answer for every repair. 3 mm is a reasonable standard, and the author says it is an oversimplification to use it for all repairs.'],
    ['2', 'Strands only in the cannula while you tie', 'ok', 'AANA Shoulder ch. 1: extra sutures tangle and get caught in the knot.'],
    ['6 to 12 wk', 'Time for tendon-to-bone or soft tissue healing to gain some strength', 'info', 'AANA Shoulder ch. 1: under normal conditions, and with thousands of loading cycles in that time.']
  ],
  look: [
    ['Check that the suture slides before you choose a sliding knot.', 'AANA Shoulder ch. 1: sutures can bind in the anchor eyelet. It is critical to assess sliding every time.'],
    'The assistant watches the monitor while you tie and calls out a loop that loosens'
  ],
  act: [
    ['Take out every suture except the two you are tying, then tie down the cannula.', 'AANA Shoulder ch. 1: extra sutures tangle, and tangles in a knot are very hard to correct.'],
    ['Make the loop snug before the knot: pull the post limb to remove slack.', 'AANA Shoulder ch. 1: slack inside the loop becomes a gap at the repair.'],
    ['Back up the knot with at least 3 reversed half-hitches on alternating posts.', 'AANA Shoulder ch. 1: this locks the primary knot in place.']
  ],
  flags: [
    ['The loop loosens after the first knot and you add hitches anyway.', 'AANA Shoulder ch. 1: once more hitches are in place, a loose loop is hard, and sometimes impossible, to correct.'],
    ['A hitch is not seen going down to the knot.', 'AANA Shoulder ch. 1: a knot can lock in the cannula if a hitch is not delivered. Stop and avoid tightening further.'],
    ['Anchor pull-out in osteoporotic or revision bone.', 'AANA Shoulder ch. 1: modern sutures are strong enough to pull an anchor from bone.']
  ],
  numbers: ['Anchors: 5 to 10 mm apart in a cuff repair (ch. 5).', 'Cancellous anchors 3.5 to 5.5 mm. 6.5 mm in osteoporotic bone (ch. 5).', 'FAST knot tester: 15-lb pull, failure at > 3 mm of loop expansion.'],
  key: [
    ['The knot, not the suture, is often the weak link.', 'AANA Shoulder ch. 1: a stronger suture does not guarantee a secure knot.'],
    ['Know two go-to knots: one sliding and one nonsliding. A third, sliding-locking, is a bonus.', 'AANA Shoulder ch. 1: every surgeon must be able to tie a secure nonsliding knot because it will occasionally be required.'],
    ['With at least 3 backup half-hitches on alternating posts, most knots perform alike at normal loads.', 'AANA Shoulder ch. 1: technique matters more than which knot you choose.']
  ],
  glance: [
    cards('Two kinds of security', ['Anchor', 'Loop security', 'How tight the loop stays after you tie it', 'op'], ['Link', 'Knot security', 'How well the knot holds without slipping', 'info'], ['Repeat', 'Backup hitches', 'At least 3 reversed, on alternating posts', 'ok'], ['AlertTriangle', 'Gap', 'Under 3 mm is the working limit', 'warn']),
    sequence('Tying an arthroscopic knot', 'Plan the sutures and check that they slide', 'Remove all other sutures from the cannula', 'Snug the loop with the post limb', 'Watch the first knot on screen', 'Three reversed half-hitches on alternating posts'),
    dodont(['Practise on a board and a tester', 'Keep only 2 strands in the cannula', 'Tie down a cannula'], ['Trust a strong suture to make a safe knot', 'Add hitches on a loose loop', 'Use one knot only because it is easy'])
  ],
  mistakes: [
    ['Leaving extra sutures in the cannula while tying', 'Sutures tangle and can be caught in the knot. A knot can lock in the cannula.', 'Park other sutures outside the cannula. Keep only the 2 strands you tie.'],
    ['Adding half-hitches on a loose loop', 'Loop expansion makes a gap at the repair, and once the hitches are down you cannot fix it.', 'Snug the loop with the post limb, watch it on the monitor, then add the hitches.'],
    ['Choosing a sliding knot without testing the slide', 'The suture may bind in the anchor eyelet, so the knot never reaches the tissue.', 'Test the sliding every time. If it does not slide, tie a nonsliding knot.']
  ],
  from: 'AANA The Shoulder ch. 1 (Pedowitz); ch. 2; ch. 5; ch. 13.',
  refs: ['aana-shoulder-ch1', 'aana-shoulder-book'],
  verify: [
    'Knot rules come from one chapter by one author (AANA Shoulder ch. 1). He also cites studies in which results differ between suture types. We name them but could not open them, so they are not repeated here as findings.',
    'Anchor size, spacing and material come from one cuff chapter (ch. 5). Another chapter (ch. 13) prefers composite or PEEK over metal. These are the authors’ choices, not a standard.',
    'Brand names appear in the source chapters. We leave them out so that the page stays neutral.',
    'The tables of suture and knot types are from one chapter and show choices, not a ranking.'
  ],
  parts: [
    { id: 'principles', title: 'Why knots fail: loop and knot security', refs: ['aana-shoulder-ch1'], blocks: [
      p('A repair is a race: tissue healing against slow loosening of the suture under repeated load. The knot is often the weakest part of the chain. It is more likely to fail than the suture, the anchor or the tissue.'),
      quickFig('scopy-knot-loop-security', 'Loop security and knot security. A gap at the tissue-bone interface after surgery can stop healing.', SH('1-1', '3')),
      facts(
        ['Healing takes 6 to 12 weeks to give some strength, so the repair sees thousands of load cycles first.', 'AANA Shoulder ch. 1: this is the estimate for tendon-to-bone and soft tissue-to-soft tissue repairs.'],
        ['Aim for a gap of less than 3 mm.', 'AANA Shoulder ch. 1: there is no firm answer for every repair. The chapter uses 3 mm as a reasonable working limit, at least for the rotator cuff.'],
        ['A knot has failed when the loop grows by 3 mm or more.', 'AANA Shoulder ch. 1: this is also how the FAST knot tester defines failure.'],
        ['Super-sutures break less often, but they do not make a secure knot.', 'AANA Shoulder ch. 1: some of them are slippery and slip without breaking.'],
        ['Use more than one suture to share the load, but not too many.', 'AANA Shoulder ch. 1: too many sutures cost time, may reduce blood supply to the tissue, add bulk and tangle in tight spaces.']
      ),
      p('Four things are under your control: a snug loop, a tight knot, enough backup half-hitches, and a suture layout that does not allow early loop expansion.')
    ], more: [
      table('What the chapter reports', ['Point', 'What the chapter says'], [
        ['Estimated load on each suture in a cuff repair', 'Up to about 60 N per suture for an idealised 4 cm tear with 3 anchors and 3 sutures. This comes from a model, not from measurements in patients.'],
        ['Suture tensile strength of modern super-sutures', 'About 300 N, if the suture is not nicked. Loads near this are unusual after surgery, but a knot can fail at much lower loads.'],
        ['Does shortcutting the half-hitches matter?', 'One study found that tensioning the hitches without switching the knot pusher reduced performance after a Tennessee slider. It made no difference after a surgeon’s knot.'],
        ['Complex grasping stitches (modified Mason-Allen)', 'Stronger in open repair. In an arthroscopic study they did not add strength to a mattress stitch, and early gap formation was seen. Take the slack out before you set the knot.']
      ], 'AANA Shoulder ch. 1. We show both the claims and what the chapter says about them.')
    ] },
    { id: 'sutures', title: 'Suture materials', refs: ['aana-shoulder-ch1'], blocks: [
      table('Suture types', ['Type', 'Good', 'Watch for'], [
        ['Monofilament (for example PDS)', 'Passes easily through tissue, especially with hollow needles', 'Hard to tie tight knots because of its memory. Knots tend to unravel or slip.'],
        ['Braided, standard strength', 'Knots hold better than monofilament', 'Breaks and frays more than a super-suture'],
        ['Braided, high strength (super-suture)', 'Much less breakage and fraying', 'Slippery. Slip without breakage has been reported. Can cut gloves and fingers.']
      ], 'AANA Shoulder ch. 1.'),
      facts(
        ['Practise with several sutures, braided and monofilament.', 'AANA Shoulder ch. 1: knots perform differently with different materials.'],
        ['Nicked or frayed suture breaks. Take care with sharp passers and stabber-graspers.', 'AANA Shoulder ch. 1: a needle can cut a suture that is already in place.'],
        ['Super-sutures can tear gloves and cut fingers. Check your gloves.', 'AANA Shoulder ch. 1: a glove tear risks skin bacteria entering the field.']
      ),
      p('To carry a braided suture through tissue, you can tie it to a monofilament that has already been passed, then pull the monofilament out. Commercial shuttle devices do the same.')
    ] },
    { id: 'anchors', title: 'Suture anchors', refs: ['aana-shoulder-book'], blocks: [
      p('The chapters below describe anchors in the shoulder. Their authors choose by bone quality, the repair, and what a revision would need.'),
      table('Choosing an anchor', ['Choice', 'What the chapters say', 'Source'], [
        ['Material', 'Anchors can be metal, PEEK or biocomposite. Purely bioabsorbable anchors are not generally recommended for a cuff repair. All-suture anchors are becoming available.', 'AANA Shoulder ch. 5'],
        ['Material, one author’s view', 'Prefers biocomposite or PEEK over metal, to avoid metal debris, image distortion, and bone loss if you must place a revision anchor. Also avoids proud or loose metal anchors.', 'AANA Shoulder ch. 13'],
        ['Bone type and size', 'Anchors made for cancellous bone, usually 3.5 to 5.5 mm. In osteoporotic bone use 6.5 mm to lower the risk of pull-out.', 'AANA Shoulder ch. 5'],
        ['Spacing', 'Place anchors 5 to 10 mm apart.', 'AANA Shoulder ch. 5'],
        ['Sutures per anchor', 'Many anchors are loaded with two #2 braided sutures. Triple-loaded anchors are preferred in that chapter.', 'AANA Shoulder ch. 5']
      ], 'The chapters give their authors’ choices. They differ, so both views are shown.'),
      facts(
        ['Leave enough bone between anchor holes.', 'AANA Shoulder ch. 2: many anchor holes can make a stress riser. A glenoid rim fracture followed a new dislocation after a Bankart repair. Narrow drill holes and good spacing lower the risk.'],
        ['Think of mattress or alternating mattress and simple stitches to keep suture away from the joint surface.', 'AANA Shoulder ch. 2: knots and sutures on the articular margin can cause a squeaky shoulder.'],
        ['If a painful shoulder follows, anchor materials can cause cysts.', 'AANA Shoulder ch. 2: look at X-rays, 3D CT and test for hidden infection. Debridement and removal are rarely needed.']
      )
    ], more: [
      p('Knotless anchors are an option for some repairs, including capsulolabral repair, SLAP repair, rotator cuff repair (for example double-row without medial knots) and biceps tenodesis (AANA Shoulder ch. 1).')
    ] },
    { id: 'knots', title: 'Tying the knot', refs: ['aana-shoulder-ch1'], blocks: [
      how(
        ['Plan the suture path', 'Rehearse each shuttling step in your head.', 'AANA Shoulder ch. 1: this lowers the risk of tangling.'],
        ['Clear the cannula', 'Remove every suture except the two you will tie. Use a loop grasper or a crochet hook to bring the others out of another portal or cannula.', 'AANA Shoulder ch. 1: tangles are easy to make and hard to correct.'],
        ['Test the slide', 'Pull on the post limb to check that the suture slides in tissue and anchor.', 'AANA Shoulder ch. 1: if it does not slide, you must tie a nonsliding knot.'],
        ['Snug the loop', 'Pretension the post limb to take out all the slack. This may need a few assertive pulls.', 'AANA Shoulder ch. 1: slack in the loop turns into gap at the repair.'],
        ['Watch the first knot', 'The person holding the scope must tell you if the loop loosens.', 'AANA Shoulder ch. 1: you can only fix a loose loop before the hitches are added.'],
        ['Back up with 3 reversed half-hitches on alternating posts', 'Tie each one down through the cannula and see it arrive.', 'AANA Shoulder ch. 1: at least three, every time.']
      ),
      table('Sliding and nonsliding knots', ['Type', 'How it works', 'Use when'], [
        ['Sliding', 'You make the knot outside the cannula and slide it to the repair along the post strand. Needs a short post.', 'The suture slides in tissue and anchor'],
        ['Sliding-locking', 'Snug the knot, slip the knot pusher past it, trip and lock the knot by pulling the non-post limb.', 'The repair springs back from the target tissue'],
        ['Nonsliding', 'A series of reversed half-hitches on alternating posts, tied on limbs of similar length.', 'The suture will not slide, for example with a triple-loaded anchor where sutures bind in the eyelet']
      ], 'AANA Shoulder ch. 1. Examples it names are the Duncan loop, Roeder, Weston, Tennessee slider, Revo-SCOI and SMC knots. No knot is best for all surgeons.'),
      pearl('Knot pusher: a single-lumen pusher with a small distal hole is the most used. A “sixth finger” design keeps tension on the knot while the hitches are delivered. Whether to swap the pusher from one limb to the other for each hitch is debated: compare both in your hands on a tester (AANA Shoulder ch. 1).'),
      warn('Tie down a cannula, so that suture is not wrapped around tissue you do not want to include.'),
      link('/checklists/scopy-knot', 'Knot checklist')
    ], more: [
      ifthen('If something goes wrong', [
        ['A knot locks in the cannula', 'Do not tighten further. Try to deliver the knot into the working space without tension. Two loop graspers from different portals can tease it open and free the limbs.', 'AANA Shoulder ch. 1.'],
        ['The knot slips and the loop grows', 'Keep tension on the post limb until the first hitch or the lock. An assistant can hold the tissue with a grasper to stop spring-back.', 'AANA Shoulder ch. 1: knot slippage is probably the most common and most important pitfall.'],
        ['The suture breaks', 'This is less common with super-sutures, but it can happen if you pull too roughly or if the suture is nicked.', 'AANA Shoulder ch. 1.']
      ])
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['aana-shoulder-ch1', 'aana-shoulder-book'], blocks: [
      ifthen('Which suture, anchor or knot?', [
        ['You need a suture that passes easily through tissue, for example with a hollow needle', 'Monofilament (for example PDS); it is hard to tie tight and may slip', 'AANA Shoulder ch. 1.'],
        ['You need a knot that holds better', 'Braided suture; a high-strength braid breaks and frays less but is slippery', 'AANA Shoulder ch. 1.'],
        ['Rotator cuff repair, and you want to avoid metal', 'Biocomposite or PEEK anchor; purely bioabsorbable anchors are not generally recommended for a cuff repair', 'AANA Shoulder ch. 5 and ch. 1.'],
        ['Osteoporotic bone', 'A 6.5 mm anchor, to lower the risk of pull-out', 'AANA Shoulder ch. 5.'],
        ['Spacing of several anchors', '5 to 10 mm apart, with enough bone left between holes', 'AANA Shoulder ch. 5 and ch. 2.'],
        ['The suture slides in tissue and anchor', 'Sliding knot, then three reversed half-hitches on alternating posts', 'AANA Shoulder ch. 1.'],
        ['The repair springs back from the target tissue', 'Sliding-locking knot', 'AANA Shoulder ch. 1.'],
        ['The suture will not slide (for example a triple-loaded anchor that binds in the eyelet)', 'Nonsliding knot: reversed half-hitches on alternating posts', 'AANA Shoulder ch. 1.'],
        ['You want to avoid knots at the joint margin', 'Knotless anchor (capsulolabral, SLAP, cuff double-row, biceps tenodesis), or mattress stitches', 'AANA Shoulder ch. 1 and ch. 2.']
      ]),
      warn('The chapters give their authors’ choices and differ, so no one combination is shown as best. No knot is best for all surgeons.')
    ] },
    { id: 'practice', title: 'Practice and test your knots', refs: ['aana-shoulder-ch1'], blocks: [
      p('Even experienced surgeons tie knots of very different strength. Practise on a board and test the result with a knot tester. The FAST kit (Fundamentals of Arthroscopic Surgery Training) was made for this by AANA with AAOS and ABOS.'),
      fig('scopy-fast-knot-tester', 'The FAST knot tester. A gentle pull applies a 15-lb load. Failure is more than 3 mm of loop expansion.', SH('1-6', '9')),
      facts(
        ['The FAST knot tester applies a 15-lb pull and measures the loop again. Failure is more than 3 mm of loop expansion.', 'AANA Shoulder ch. 1: Figure 1-6.'],
        ['Videos for practice are on the ABOS website, under basic surgical skills modules.', 'AANA Shoulder ch. 1.']
      )
    ], more: [
      fig('scopy-fast-base', 'The FAST base station. It can be used with rope to learn knot tying.', SH('1-2', '8')),
      fig('scopy-fast-dome-clear', 'A clear dome with several portals: practise through cannulas under direct vision.', SH('1-4', '9')),
      fig('scopy-fast-dome-usb', 'An opaque dome with a cheap USB camera and a laptop: practise under video control.', SH('1-5', '9'))
    ] }
  ]
});
