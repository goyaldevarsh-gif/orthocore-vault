import type { Block } from './types';

/** Release order, shared by the bone-cut and gap-balancing topics. Campbell Techniques 7.4 to 7.7; Scott ch. 3 and 4. */
export const RELEASE_LADDER: Extract<Block, { t: 'ladder' }> = {
  t: 'ladder',
  title: 'What to release, in what order',
  tabs: [
    {
      label: 'Varus knee', tight: 'The medial side is tight. Release from the tibia. Test again after every step.',
      steps: [
        { name: 'Deep MCL', gap: 'start', text: 'Lifted off the tibia to the posteromedial corner. This is already part of the exposure.' },
        { name: 'Osteophytes, femur and tibia', gap: 'start', text: 'They tent the medial sleeve. In many knees this is enough. If you are using a posterior-stabilised knee, remove the PCL before you go further.' },
        { name: 'Posterior oblique ligament', gap: 'ext', text: 'Release with the posterior half of the superficial MCL.' },
        { name: 'Semimembranosus and posteromedial capsule', gap: 'ext', text: 'Next, if it is still tight in extension.' },
        { name: 'Anterior half of the superficial MCL', gap: 'flex', text: 'Add the pes anserinus insertion if needed.' },
        { name: 'PCL, if you kept it', gap: 'flex', text: 'It is a medial structure, so it can hold the medial side tight. Recess it step by step.' },
        { name: 'Advance the LCL, or use a constrained implant', gap: 'last', text: 'Only for a severe deformity that stays tight after the whole sleeve is released.' }
      ],
      note: 'Scott rarely releases the MCL formally. The alternative: a smaller tray, shifted laterally, with the uncovered medial tibia removed.'
    },
    {
      label: 'Valgus knee', tight: 'The lateral side is tight. The order varies: feel for the tight band and release that one. Protect the stretched medial side.',
      steps: [
        { name: 'Osteophytes', gap: 'start', text: 'Down to the normal joint margins.' },
        { name: 'Iliotibial band', gap: 'ext', text: 'Pie-crust it. Do not divide it completely.' },
        { name: 'Posterolateral corner', gap: 'ext', text: 'Before the LCL if only a little more is needed. The peroneal nerve is within 1.5 cm: keep the knee bent.' },
        { name: 'Lateral collateral ligament', gap: 'both', text: 'Opens both gaps. Scott needs this very rarely.' },
        { name: 'Popliteus', gap: 'flex', text: 'Leave it alone unless it is tight.' },
        { name: 'Posterior capsule, then lateral gastrocnemius', gap: 'ext', text: 'Off the lateral femoral condyle, if full extension is still tight.' },
        { name: 'Advance the MCL, or use a constrained implant', gap: 'last', text: 'When the medial side is too stretched to balance.' }
      ],
      note: 'Scott never releases the biceps tendon, because this tendon protects the peroneal nerve from stretch.'
    },
    {
      label: 'Flexion contracture', tight: 'The back of the knee is tight. Balance the two sides first. That often solves it.',
      steps: [
        { name: 'Posterior osteophytes and loose bodies', gap: 'ext', text: 'Use a curved osteotome after the posterior femoral cuts.' },
        { name: 'Posterior capsule', gap: 'ext', text: 'Strip it off the femur just above the condyles. Going higher risks the superior geniculate artery.' },
        { name: 'Gastrocnemius origins', gap: 'ext', text: 'Only if needed.' },
        { name: 'Distal femur, 2 mm more', gap: 'ext', text: 'Then another 2 mm at most. Beyond 4 mm the knee can become unstable in mid-flexion.' },
        { name: 'Constrained implant', gap: 'last', text: 'If mid-flexion instability appears.' }
      ],
      note: 'PCL release alone does not correct a flexion contracture. The PCL is tight mainly in flexion, so cutting it loosens flexion and leaves extension tight. In severe cases, Scott removes it to reach the posterior capsule.'
    }
  ],
  credit: 'Campbell ch. 7, Techniques 7.4–7.7, pp. 444–448; Scott ch. 3 and 4.'
};
