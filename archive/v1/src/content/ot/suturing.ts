import type { Topic } from '../types';
import { DRAFT } from '../review';

export const suturing: Topic = {
  id: 'suturing',
  dept: 'ot',
  title: 'Suturing: Needles, Materials, Knots and Closure',
  summary: 'Pick the needle and suture, hold the instruments, take equal bites, tie a secure square knot, and choose the stitch. Paraphrased from Suture Like a Surgeon.',
  aliases: ['suture', 'sutures', 'stitch', 'stitching', 'knot', 'knots', 'square knot', 'surgeon\'s knot', 'reef knot', 'needle holder', 'vertical mattress', 'horizontal mattress', 'Donati', 'running suture', 'interrupted', 'subcuticular', 'dermal', 'Kessler', 'tendon repair', 'bolster', 'suture removal', 'vicryl', 'prolene', 'nylon', 'monocryl', 'PDS', 'catgut', 'reverse cutting', 'wound closure', 'dehiscence', 'laceration repair'],
  tags: ['OT', 'casualty', 'suturing', 'wound closure', 'knots'],
  order: 2,
  review: {
    ...DRAFT,
    checkpoints: [
      'Written as a paraphrase of one source, Suture Like a Surgeon (2019), by chapter. The supplied copy has no page numbers. The book is a general surgical, emergency and family medicine guide, not orthopaedic: check the choices for fascia, tendon and joint capsule against your consultant’s routine.',
      'Suture removal days and the "do not suture infected wounds" advice follow the book. Confirm against your unit protocol, especially over joints and for open fractures (those are not closed primarily here).',
      'Absorption and strength figures for materials are the book’s and vary by manufacturer; check the pack insert for the product you actually use.'
    ]
  },
  references: ['sls2019'],
  related: ['dressing-trolley', 'ot-checklist-positioning'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'A suture brings tissue edges together so they heal, supports the wound until it has its own strength, closes dead space and lowers the risk of bleeding and infection. It also ties off vessels, repairs tendon and nerve, anchors drains and tubes, and retracts tissue. Poor suturing causes wound breakdown, hernia, bleeding, infection and ugly scars, so it is a real stage of the operation, not a chore left to the end (Ch. 2).' },
        { t: 'redflag', title: 'Do not simply suture if', items: [
          'The wound is infected: close it only once the infection is controlled (Ch. 2)',
          'The wound is superficial and does not gape, or lies in a concave crease such as the nasal alar crease (Ch. 2)',
          'A dehisced wound is more than 24 hours old: let it heal by secondary intention instead of re-suturing it (Ch. 6)'
        ] },
        { t: 'pearl', text: 'Choose the simplest stitch and knot that does the job. A stitch is only as good as its knot, and a bulky knot over a deep layer can stop the layer above from closing (Ch. 3).' }
      ],
      refs: ['sls2019']
    },
    {
      id: 'needles',
      kind: 'concepts',
      title: 'Needles',
      quick: [
        { t: 'table', caption: 'Needle body (curve), Ch. 1 Table 1', head: ['Curve', 'Best for'], rows: [
          ['Straight', 'Rare; skin closed by hand'],
          ['1/4 circle', 'Convex surfaces; eye and microsurgery'],
          ['3/8 circle', 'The commonest. Superficial and large wounds. Needs a wide arc to turn, so poor in deep wounds'],
          ['1/2 circle', 'Confined spaces: gut, peritoneum, airway'],
          ['5/8 circle', 'Deep, narrow spaces: pelvis, throat, mouth']
        ] },
        { t: 'table', caption: 'Needle tip (cross-section), Ch. 1 Table 2', head: ['Tip', 'Use'], rows: [
          ['Round, tapered', 'Muscle, fascia, mucosa, peritoneum, viscera'],
          ['Round, blunt', 'Delicate or friable organ tissue'],
          ['Cutting (edge on the inner curve)', 'Tough, scarred tissue, sternum'],
          ['Reverse cutting (edge on the outer curve)', 'Tough tissue that can tear, such as skin'],
          ['Spatula', 'Eye and microsurgery']
        ] },
        { t: 'pearl', text: 'Swaged (eyeless) needles pull one strand through the tissue, so they injure less than eyed needles, which pull two strands and leave a hole wider than the suture (Ch. 1). Skin needs a reverse cutting needle; fascia and muscle need a round tapered one.' }
      ],
      refs: ['sls2019']
    },
    {
      id: 'materials',
      kind: 'concepts',
      title: 'Suture Material and Size',
      quick: [
        { t: 'p', text: 'No ideal suture exists, so pick by the tissue, the site and the patient. Synthetic materials cause less reaction and behave more predictably than natural ones. Absorbable material suits deep layers you cannot remove. Non-absorbable suits skin and tissue that heal slowly (fascia, tendon, abdominal wall). Braided (multifilament) handles well and holds knots, but can harbour bacteria. Monofilament slips through tissue and resists infection but is stiffer and knots less securely (Ch. 1).' },
        { t: 'table', caption: 'Size: the higher the number, the finer the thread (Ch. 1 Table 4)', head: ['Size', 'Typical use'], rows: [
          ['0 and 1-0', 'Abdominal wall; securing drains'],
          ['2-0 and 3-0', 'Thick tissue: skin, fascia, muscle, tendon'],
          ['4-0 and 5-0', 'Skin where looks matter: hands, feet, face; children'],
          ['6-0 and 7-0', 'Plastic surgery; vessel repair'],
          ['8-0 to 11-0', 'Eye and microsurgery']
        ] },
        { t: 'table', caption: 'Commonly used materials (Ch. 1 Table 5, as the book states them)', head: ['Material', 'Key points', 'Typical use'], rows: [
          ['Plain catgut', 'Strength 7 to 10 days; marked tissue reaction; unpredictable', 'Rarely used now'],
          ['Chromic catgut', 'Delayed absorption (about 90 days); can cause allergy', 'Mucosal wounds, occasionally'],
          ['Polyglactin 910 (Vicryl)', 'Easy to handle, good knot security; about 60% strength at 2 weeks; absorbed in 60 to 90 days', 'Deep tissue closure'],
          ['Coated Vicryl (triclosan)', 'Antibacterial coating', 'Wounds at higher risk of infection'],
          ['Polydioxanone (PDS)', 'Stiff; keeps about 75% strength at 2 weeks; low reaction', 'Wounds needing prolonged support'],
          ['Poliglecaprone (Monocryl)', 'Pliable, good knots; strength falls to about 30% by day 14', 'Buried sutures where long support is not needed'],
          ['Silk', 'Handles and knots well; weak; reactive', 'Securing drains; temporary stay sutures'],
          ['Nylon', 'Strong; stiff; poor knot security; low reaction', 'Skin; buried sutures needing long support'],
          ['Polypropylene (Prolene)', 'Very low reaction; stiff; poor knot security; stretches with swelling', 'Skin; areas that will swell']
        ] },
        { t: 'pearl', text: 'Strength is lost faster in a wet wound, and each knot and instrument crush weakens the thread. Never grasp the working part of the suture with an instrument; hold only the free end (Ch. 1 and 3).' }
      ],
      refs: ['sls2019']
    },
    {
      id: 'instruments',
      kind: 'concepts',
      title: 'Holding the Instruments',
      quick: [
        { t: 'steps', title: 'Needle holder (Ch. 1 and 2)', items: [
          { title: 'Hand', text: 'Thumb and ring finger in the rings, only the tips of the fingers through. The index finger rests along the shaft to steer.' },
          { title: 'Needle', text: 'Grasp at one-third of the way from the swage end and two-thirds from the tip, square to the jaws. Lock the ratchet.' },
          { title: 'Forceps', text: 'Pen grip in the other hand. Toothed for tough tissue such as skin and fascia, plain for delicate tissue such as vessel and bowel. Lift, never crush.' },
          { title: 'Scissors', text: 'Cut with the tips. A sharp pair prevents fraying. At depth, rest the free index finger on the blade to steady it.' }
        ] },
        { t: 'pearl', text: 'A needle holder has short jaws with cross-hatching and a central groove. A haemostat has parallel grooves and will not grip a needle; do not mix them up (Ch. 1).' }
      ],
      refs: ['sls2019']
    },
    {
      id: 'bites',
      kind: 'management',
      title: 'Taking the Bite and Placing the Knot',
      quick: [
        { t: 'steps', title: 'Principles for any stitch (Ch. 2)', items: [
          { title: 'Evert the edge', text: 'Lift the first edge with forceps so you can see the needle emerge.' },
          { title: 'Enter at 90 degrees', text: 'About 5 mm from the edge. Drive the needle through along its own curve, not by pushing it straight.' },
          { title: 'Take each bite separately', text: 'Never take both edges in one pass. Same distance from the edge and same depth on both sides, or the edge will step.' },
          { title: 'Move in the right direction', text: 'Work from movable to fixed tissue, from thin to thick, and from deep to superficial.' },
          { title: 'Knot beside, not over, the wound', text: 'Tight enough to appose, not so tight that the edge blanches. Put all knots on the same side of the line.' },
          { title: 'Cut correctly', text: 'Interrupted: cut both ends. Running: cut only the short end. Buried absorbable: cut close to the knot but not at it. Skin non-absorbable: leave at least 5 mm to grasp on removal.' }
        ] },
        { t: 'mistakes', items: [
          'Taking both edges in one bite.',
          'Unequal bite distance or depth, leaving a step in the wound.',
          'Tying so tight that the skin is strangled, which causes cross-hatch marks and ischaemia.',
          'Placing the knot directly on the wound.',
          'Blunt scissors fraying the suture before the next pass.'
        ] }
      ],
      refs: ['sls2019']
    },
    {
      id: 'knots',
      kind: 'concepts',
      title: 'Knots',
      quick: [
        { t: 'p', text: 'Every knot has an approximation loop (the first one, which must pull the edges together) and securing loops (the rest). Loop security is how tight the first throws stay while you tie, and depends on technique and keeping the thread taut between throws. Knot security is the strength of the finished knot (Ch. 3).' },
        { t: 'table', caption: 'Knots at a glance (Ch. 3)', head: ['Knot', 'Use', 'Remember'], rows: [
          ['Square (reef when tied with an instrument)', 'The standard knot for most closures', 'Throws in opposite directions. Done wrongly it becomes a granny'],
          ['Surgeon’s', 'Wound under tension', 'Extra twist on the first throw; bulkier, so only if a square knot will not hold the edges together'],
          ['Granny', 'Rare', 'Throws in the same direction; weakest and prone to slip'],
          ['Slip', 'Deep cavities; control of tension', 'Slide it down, then add two square throws or it will fail later'],
          ['Miller’s / constrictor', 'Tying off vessels and pedicles', 'Constrictor is described as more secure than Miller’s'],
          ['Aberdeen', 'Finishing a running suture', 'Six to eight loops without bulk'],
          ['Half blood', 'Many throws, small knot', 'Six to eight winds'],
          ['Forwarder', 'Self-locking', 'Does not slip'],
          ['Delimar', 'Endoscopic and arthroscopic work', 'Tied with the needle holder']
        ] },
        { t: 'list', items: [
          'Leave at least 3 mm of tail beyond the knot.',
          'Nylon, PDS and Vicryl need three to five throws; running sutures and fatty wounds need more.',
          'Thicker thread holds a knot better.',
          'Alternate the pull direction on every throw and keep even tension on both ends.',
          'Do not saw the thread back and forth; friction weakens it.',
          'Pull the last throw horizontally to seat it.',
          'If the knot looks insecure, redo it. A slipped knot is a wound breakdown or a bleed.'
        ] },
        { t: 'pearl', text: 'The first loop does the work of closing the wound; the next ones lock it. Keep the thread tight between throws so the first loop does not loosen (Ch. 3).' }
      ],
      refs: ['sls2019']
    },
    {
      id: 'stitches',
      kind: 'management',
      title: 'Choosing the Stitch',
      quick: [
        { t: 'table', caption: 'Basic stitches (Ch. 4)', head: ['Stitch', 'Use', 'Advantage', 'Watch for'], rows: [
          ['Simple interrupted', 'Lacerations; the first stitch to learn. Start at the centre and place the rest about 0.5 cm apart', 'Easy; each stitch independent, so one failing does not open the wound; copes with swelling', 'Slow; cross-hatch marks unless removed by about day 5'],
          ['Simple running', 'Long wounds, speed', 'Fast', 'If it breaks the whole line can open'],
          ['Running locked', 'Flaps and bleeding scalp wounds', 'Stronger, haemostatic', 'Not for poorly perfused tissue'],
          ['Vertical mattress (Donati)', 'Wounds that invert; closure over important structures', 'Strong eversion and less dead space', 'Four symmetrical bites needed, or a shelf forms; avoid in aesthetic areas'],
          ['Horizontal mattress', 'Narrow wounds; where the needle holder will not fit', 'Eversion without a visible loop in the gap', 'Marks; avoid under tension'],
          ['Figure-of-8', 'Closing two or three layers in one stitch; round or elliptical wounds', 'Tension shared across layers', 'Harder to place; more painful to remove'],
          ['Cruciate (cross)', 'Minor wounds not under tension', 'Several knots, an X over the line', 'Not suited to wounds under tension']
        ] },
        { t: 'table', caption: 'Other techniques named in the book (Ch. 5)', head: ['Stitch', 'Use'], rows: [
          ['Buried (simple)', 'Deep layers before skin closure; first bite goes deep to superficial'],
          ['Subcuticular (dermal)', 'Skin edges closed by dermal bites for a neat scar; invisible stitch'],
          ['Purse-string', 'Closing a round defect; puckers, so avoid where appearance matters'],
          ['Winch', 'Temporary: holds tissue together under tension while other stitches are placed'],
          ['Lattice', 'Wounds under high tension or in atrophic tissue; parallel interrupted stitches plus cross stitches'],
          ['Lembert', 'Inverts the edges; for naturally inverted structures and gut'],
          ['Kessler locking loop', 'Tendon repair: a locking loop in each cut end'],
          ['Bolster', 'Tie-over stitch to hold a graft or dressing; and to share tension in fragile skin']
        ] },
        { t: 'pearl', text: 'In casualty lacerations are rarely neat. Interrupted stitches let you vary depth and spacing to the wound and let swelling happen without strangling it (Ch. 4).' }
      ],
      detailed: [
        { t: 'concept', c: {
          understand: 'Vertical mattress needs four bites per stitch: two far bites 4 to 8 mm from the edge through deep tissue, then two near bites 1 to 2 mm from the edge, nearer the surface. Then a reef knot. The deep far bite pulls the edge into an everted ridge that flattens as it heals.',
          application: 'Use it where the skin tends to roll inwards or where you need extra strength over a vital structure. Check that all four bites are the same distance on each side.',
          principles: [
            'The needle crosses back through the near side after the far bites.',
            'Pulley and far-and-near variants spread tension across the bites in wounds under tension.',
            'The running vertical mattress repeats the pattern along the wound with one knot at each end.'
          ]
        } }
      ],
      refs: ['sls2019']
    },
    {
      id: 'aftercare',
      kind: 'rehab',
      title: 'Dressing, Removal and Complications',
      quick: [
        { t: 'steps', title: 'Aftercare (Ch. 6)', items: [
          { title: 'Dress straight away', text: 'Do not put dry gauze on the wound; it sticks. Use a non-adherent medicated gauze or a thin layer of antibiotic cream under gauze. A pressure dressing if swelling is expected.' },
          { title: 'First days', text: 'Keep it clean and dry for 24 hours. Leave the dressing for at least 48 hours unless it soaks through. After that clean gently with saline or soap and water.' },
          { title: 'Remove non-absorbables on time', text: 'Face 2 to 3 days; scalp 5 days; upper limb, groin and mouth 7 days; abdomen 10 days; back, lower trunk and limbs 10 to 14 days (the book’s general rules).' }
        ] },
        { t: 'steps', title: 'Removing a stitch', items: [
          { title: 'Clean', text: 'Wipe off crust and blood with saline gauze.' },
          { title: 'Lift', text: 'Lift the knot gently with forceps.' },
          { title: 'Cut', text: 'Cut one side just below the knot.' },
          { title: 'Pull out', text: 'Draw the knot and thread out in one slide.' },
          { title: 'Running stitch', text: 'Lift and cut every loop and remove each piece separately.' }
        ] },
        { t: 'table', caption: 'Complications', head: ['Problem', 'What to do'], rows: [
          ['Infection (pain, warmth, redness, fever, pus)', 'Remove some stitches to drain; debride, irrigate, systemic antibiotics if needed'],
          ['Dehiscence', 'Causes: infection, tension, poor undermining. If clean and under 24 hours, re-suture; otherwise let heal by secondary intention'],
          ['Railroad-track scars', 'Stitches left too long or too tight; remove on time and avoid tight knots'],
          ['Hypertrophic scar', 'Stays within the wound; pressure dressing after excision'],
          ['Keloid', 'Grows beyond the wound; steroid injection reduces recurrence; can return after excision']
        ] }
      ],
      refs: ['sls2019']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Where on the needle should the holder grasp it?',
            options: ['At the eye or swage', 'One-third from the swage end and two-thirds from the tip', 'At the tip', 'At the midpoint'],
            answer: 1,
            explain: 'The book places the holder one-third of the way from the end and two-thirds from the tip, square to the jaws (Ch. 1 and 2).'
          },
          {
            q: 'Which needle tip is for skin?',
            options: ['Round tapered', 'Blunt round', 'Reverse cutting', 'Spatula'],
            answer: 2,
            explain: 'Reverse cutting needles suit tough tissue that can tear, such as skin (Ch. 1 Table 2).'
          },
          {
            q: 'Which knot has throws in opposite directions and is the standard knot?',
            options: ['Granny', 'Square', 'Slip', 'Aberdeen'],
            answer: 1,
            explain: 'The square (reef) knot; throws in the same direction make a granny knot, which slips (Ch. 3).'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Needle: reverse cutting for skin, round tapered for fascia and muscle.',
          'Thicker numbers on the pack mean finer thread (4-0 is finer than 2-0).',
          'Bite 5 mm from the edge, at 90 degrees, same on both sides.',
          'Square knot first; use a surgeon’s knot only if tension demands it.',
          'Do not suture an infected wound until infection is controlled.',
          'Remove skin stitches on time to avoid track marks.'
        ] }
      ],
      refs: ['sls2019']
    }
  ]
};
