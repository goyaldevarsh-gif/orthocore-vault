/**
 * Common mistakes, three per topic, shown in Quick. Every line restates something in the same topic; `from` names its source.
 * `src` is a figure that the same topic already shows, so its caption and credit are reused.
 */
export interface Mistake { wrong: string; leads: string; instead: string }
export interface MistakeSet { items: Mistake[]; src?: string; from: string }

export const MISTAKES: Record<string, MistakeSet> = {
  'tka-approaches': {
    items: [
      { wrong: 'Bending a stiff knee by force', leads: 'The patellar tendon peels off the tubercle.', instead: 'Rotate the tibia outward. Do a quadriceps snip early.' },
      { wrong: 'New cut medial to an old scar', leads: 'The skin between the two may die.', instead: 'Use the most lateral usable scar, with thick flaps.' },
      { wrong: 'Short incision, tight skin edges', leads: 'Wound edge necrosis and a poor view.', instead: 'Lengthen the incision.' }
    ],
    from: 'Campbell ch. 7, pp. 436–438; Insall & Scott ch. 149.'
  },
  'tka-bone-cuts-alignment': {
    items: [
      { wrong: 'Rod entered at the true centre of the notch', leads: 'Too much valgus in the distal femur.', instead: 'Mark the entry point on the film. It is usually slightly medial.' },
      { wrong: 'Tibia cut in varus', leads: 'Beyond 5 degrees, the tray tends to sink further into varus.', instead: 'Move the ankle clamp medially and check the cut.' },
      { wrong: 'Rod used in a bowed tibia', leads: 'The rod follows the bow, so the cut can be crooked.', instead: 'Look for a bow on the film. Use an extramedullary guide.' }
    ],
    src: 'figures/campbell-7-40-bowed-tibia-em-guide.webp',
    from: 'Campbell ch. 7, pp. 417 and 439; Scott ch. 2.'
  },
  'tka-component-rotation': {
    items: [
      { wrong: 'Trusting the posterior condyles in a valgus knee', leads: 'The small lateral condyle turns the femur inward.', instead: 'Check the AP line and the epicondylar axis too.' },
      { wrong: 'Fitting the tray to the back edge of the tibia', leads: 'The tray turns inward and the patella is pulled laterally.', instead: 'Point the tray at the medial third of the tubercle.' },
      { wrong: 'Lateral release to hide a rotation error', leads: 'The cause stays, and so does the maltracking.', instead: 'Check femoral and tibial rotation first.' }
    ],
    src: 'figures/scott-5-7-internal-rotation-skyline.webp',
    from: 'Insall & Scott ch. 145, 150; Campbell ch. 7; Scott ch. 2, 5.'
  },
  'tka-gap-balancing': {
    items: [
      { wrong: 'Posterior osteophytes left behind', leads: 'The knee will not go fully straight.', instead: 'Clear them all, then test the gap again.' },
      { wrong: 'Several structures released at once', leads: 'Over-release. The knee gives way sideways.', instead: 'Release one structure, test, then decide.' },
      { wrong: 'Tight PCL missed in a PCL-retaining knee', leads: 'The tray lifts off in front, and bending is limited.', instead: 'Look at the front of the tray at 80 to 100 degrees. Recess the PCL in small steps.' }
    ],
    src: 'figures/campbell-7-52-tight-flexion-liftoff.webp',
    from: 'Campbell ch. 7, pp. 442–449; Insall & Scott ch. 150.'
  },
  'tka-deformity-correction': {
    items: [
      { wrong: 'Cutting back to the small lateral condyle in a valgus knee', leads: 'A huge extension gap, a high joint line and a wobble in mid-flexion.', instead: 'Set the depth from the medial condyle. Fill the lateral side.' },
      { wrong: 'Taking more distal femur before clearing the back', leads: 'The real block stays, and the joint line rises for nothing.', instead: 'Posterior osteophytes, then capsule, then bone.' },
      { wrong: 'One normal foot check after a valgus correction', leads: 'A late peroneal palsy is missed.', instead: 'Repeat the check over 24 to 48 hours. If weak, bend the knee and loosen the dressing.' }
    ],
    src: 'figures/scott-4-8-do-not-resect-to-deficiency.webp',
    from: 'Scott ch. 4 and 7; Campbell ch. 7, pp. 445–448.'
  },
  'tka-patella-final-checks': {
    items: [
      { wrong: 'Patella left thicker than it was', leads: 'The knee bends less, and the patella tracks badly.', instead: 'Measure with a caliper before and after the cut.' },
      { wrong: 'Same amount cut from both facets', leads: 'The patella ends up tilted.', instead: 'Take more bone from the medial facet.' },
      { wrong: 'Button placed laterally', leads: 'The lateral side tightens, and the patella tilts.', instead: 'Place it medially. Trim the uncovered lateral bone.' }
    ],
    src: 'figures/insall-145-29-patellar-errors-xray.webp',
    from: 'Insall & Scott ch. 145, 150; Campbell ch. 7; Scott ch. 5.'
  },
  'knee-osteoarthritis': {
    items: [
      { wrong: 'Judging the joint on a lying film', leads: 'The cartilage loss looks milder than it is.', instead: 'Ask for a standing film.' },
      { wrong: 'Not examining the hip', leads: 'Hip disease is missed, because it can present as knee pain.', instead: 'Check hip rotation in every painful knee.' },
      { wrong: 'Choosing surgery by X-ray grade', leads: 'X-ray grade matches symptoms poorly.', instead: 'Decide on symptoms, function and failed non-surgical care.' }
    ],
    src: 'figures/apley-20-32-knee-oa-standing.webp',
    from: 'NICE NG226; Apley 10e ch. 20.'
  },
  'hip-osteoarthritis-tha': {
    items: [
      { wrong: 'Calling it “just OA” in a young adult', leads: 'Dysplasia or impingement is missed until the joint is destroyed.', instead: 'Read the shape of the hip on the film. Refer early.' },
      { wrong: 'Calling fast bone loss simple OA', leads: 'Infection or rapidly destructive disease is missed.', instead: 'Rapid loss of the head, or fever, needs urgent work-up.' },
      { wrong: 'No X-ray check after replacement because there is no pain', leads: 'Osteolysis can be silent.', instead: 'Look for bone loss around the implant on the film.' }
    ],
    src: 'figures/apley-19-34-pincer-crossover.webp',
    from: 'Apley 10e ch. 5, 19.'
  },
  'hip-avn': {
    items: [
      { wrong: 'Stopping at a normal X-ray', leads: 'Early disease is missed. Changes seldom show before 3 months.', instead: 'Order an MRI if you suspect it.' },
      { wrong: 'Calling a collapsed head OA', leads: 'The cause and the other hip are missed.', instead: 'Look at the joint space. In AVN it stays normal until late.' },
      { wrong: 'Checking only the painful hip', leads: 'Disease on the other side is missed.', instead: 'Look at both hips.' }
    ],
    src: 'figures/apley-6-5-avn-xrays.webp',
    from: 'ARCO/AAOS 2026; Apley 10e ch. 6.'
  }
};
