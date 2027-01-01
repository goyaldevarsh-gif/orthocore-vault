import { facts, fig, quickFig, p as p2, how, link, pack, table, warn, dodont, sequence } from './kit';

const WC = (p: string) => `Courtesy: Wound Care Made Incredibly Visual!, 2nd ed. (Lippincott Williams & Wilkins, 2012), Surgical drains, p. ${p}.`;
const ML = (what: string) => `Source: MedlinePlus (US National Library of Medicine), ${what}, patient instructions, opened 31 Dec 2026.`;

export const traumaWardEquipment = pack({
  id: 'trauma-ward-equipment-guide', title: 'Ward Equipment: Incentive Spirometer, Bulb Drain, Compression Stockings', place: 'traumaWardMap', updated: '2026-12-31',
  summary: 'How to use and check three ward items: the incentive spirometer, a closed suction (bulb) drain and compression stockings, with what to record and when to call',
  aliases: ['incentive spirometer', 'triflow', 'tri flow', 'spirometer', 'breathing exerciser', 'surgical drain', 'bulb drain', 'redivac', 'jackson pratt', 'hemovac', 'drain care', 'drain output', 'compression stockings', 'TED stockings', 'anti embolism stockings', 'ward equipment', 'strip the drain'],
  badges: ['Ward', 'MedlinePlus'],
  basis: 'MedlinePlus patient instructions (US National Library of Medicine), opened 31 Dec 2026. These are patient-level instructions, written for the patient. Ortho-specific limits come from the surgeon and local protocol',
  tagline: 'Spirometer: slow breath in, hold, out. Drain: empty, squeeze flat, close, record. Stockings: roll on smooth, no wrinkles.',
  stats: [
    ['10 to 15', 'Breaths on the spirometer, every 1 to 2 hours while awake', 'info', 'MedlinePlus spirometer page.'],
    ['3 to 5 s', 'Hold the breath at the top of each spirometer breath', 'info', 'MedlinePlus spirometer page.'],
    ['38.0 °C', 'Drain patient: temperature at or above this, call the surgeon', 'warn', 'MedlinePlus bulb drain page.'],
    ['3 to 6 months', 'Replace compression stockings', 'info', 'MedlinePlus stockings page.']
  ],
  look: [['Check that each item is working, not only that it is present.', 'Ward round habit.']],
  act: [
    ['Teach the spirometer before surgery, then check it at each round.', 'MedlinePlus.'],
    ['Record drain output at each emptying, with date and time.', 'MedlinePlus bulb drain page.'],
    ['Smooth out stocking wrinkles and check the heel is in the heel.', 'MedlinePlus stockings page.']
  ],
  flags: [
    ['Drain stops suddenly after steady output, bulb will not stay flat, cloudy or foul fluid, or fever: tell the surgeon.', 'MedlinePlus bulb drain page.'],
    ['Dizzy on the spirometer: stop, breathe normally, then go on.', 'MedlinePlus spirometer page.']
  ],
  numbers: ['Spirometer 10 to 15 breaths every 1 to 2 hours', 'Drain: record every emptying', 'Stockings: 2 fingers below the knee bend'],
  key: [
    ['A ball in the middle of the spirometer chamber means the breath speed is right.', 'MedlinePlus spirometer page.'],
    ['A clogged drain: squeeze the tubing to loosen the clot and strip it toward the bulb.', 'MedlinePlus bulb drain page.'],
    ['Knee-length stockings should reach 2 fingers below the knee bend.', 'MedlinePlus stockings page.']
  ],
  glance: [
    sequence('Spirometer breath', 'Sit up', 'Seal the lips on the mouthpiece', 'Breathe out normally', 'Breathe in slowly and keep the ball in the middle', 'Hold 3 to 5 seconds', 'Breathe out slowly'),
    dodont(['Record the amount at each emptying', 'Keep the bulb squeezed flat when closing the cap', 'Check the skin around the drain for redness, swelling, pus'], ['Touch the inside of the bulb cap', 'Wear wrinkled stockings', 'Stop stockings without asking the surgeon'])
  ],
  mistakes: [
    ['Breathing in too fast on the spirometer', 'The ball goes to the top and the breath is shallow.', 'Slow breath, ball in the middle (MedlinePlus).'],
    ['Closing the bulb drain before squeezing it flat', 'The bulb has no suction.', 'Squeeze flat, hold, then close the cap (MedlinePlus).'],
    ['Stockings bunched or wrinkled', 'Pressure bands on the skin.', 'Smooth them out before the patient gets up (MedlinePlus).']
  ],
  from: 'MedlinePlus patient instructions.',
  refs: ['medlineplus-spirometer', 'medlineplus-drain', 'medlineplus-stockings', 'wcmiv2', 'army-md0916'],
  verify: ['Patient instructions, not an ortho guideline. Drain figures are from WCMIV. The spirometer and stockings have no sourced photograph yet.', 'Pressure-relieving air mattress is not covered here because no opened source was found. The Balkan frame part is from one military manual.'],
  parts: [
    { id: 'spirometer', title: 'Incentive spirometer (Triflow type)', refs: ['medlineplus-spirometer'], blocks: [
      how(
        ['Sit up', 'Sit up and hold the device.', 'MedlinePlus.'],
        ['Seal', 'Put the mouthpiece in your mouth and seal your lips around it.', 'MedlinePlus.'],
        ['Breathe out', 'Breathe out normally.', 'MedlinePlus.'],
        ['Breathe in slowly', 'The top piece rises. Raise it as high as you can, up to the marker your provider set. Keep the small ball in the middle of the chamber.', 'MedlinePlus: too fast sends the ball up, too slow leaves it at the bottom.'],
        ['Hold', 'Hold the breath for 3 to 5 seconds, then breathe out slowly.', 'MedlinePlus.'],
        ['Repeat', '10 to 15 breaths every 1 to 2 hours, or as instructed.', 'MedlinePlus.']
      ),
      warn('Dizzy or light-headed: take out the mouthpiece, breathe normally, then go on. Call for more breathlessness, chest pain, fever or more cough (MedlinePlus).')
    ] },
    { id: 'drain', title: 'Closed suction (bulb) drain', refs: ['medlineplus-drain', 'wcmiv2'], blocks: [
      quickFig('wcmiv-drain-system', 'A closed-wound drainage system: perforated tubing in the wound, leaving through a separate exit site, joined to a portable vacuum unit.', WC('80')),
      p2('A closed-wound drain sucks serosanguineous fluid from the wound. Purposes: promote healing, prevent swelling, reduce the risk of infection and skin breakdown, and reduce the need for dressing changes. If the drainage is heavy it may stay for more than 1 week. It must be emptied and measured often to keep the suction and avoid strain on the suture line. Treat the tube exit site as an extra surgical wound (WCMIV ch. 5).'),
      fig('wcmiv-drain-empty', 'Re-establishing suction. Jackson-Pratt: squeeze the bulb flat, then close. Hemovac: empty it, press the unit against a firm surface to push the air out, and put the plug back while holding it down.', WC('80')),
      how(
        ['Measuring cup', 'Get a measuring cup ready.', 'MedlinePlus.'],
        ['Hands', 'Clean your hands, then dry them.', 'MedlinePlus.'],
        ['Open the cap', 'Do not touch the inside. If you do, clean it with alcohol.', 'MedlinePlus.'],
        ['Empty', 'Pour the fluid into the cup.', 'MedlinePlus.'],
        ['Squeeze and close', 'Squeeze the bulb flat and hold it. Close the cap while it is squeezed.', 'MedlinePlus.'],
        ['Record', 'Write down the amount, date and time at every emptying.', 'MedlinePlus.']
      ),
      facts(
        ['Empty every few hours at first, before it is full. When drainage slows, once or twice a day.', 'MedlinePlus.'],
        ['No fluid in the bulb: the tube may be clogged. Squeeze the tubing to loosen the clot and strip it toward the bulb. Repeat until fluid drains.', 'MedlinePlus.'],
        ['Dressing change: wash hands, clean gloves, remove the old dressing and look for new redness, swelling, odour or pus. Clean with soapy water on a fresh cotton swab, 3 or 4 times, change gloves, apply a new dressing.', 'MedlinePlus.']
      ),
      table('Tell the surgeon', ['Sign', 'Why'], [
        ['Stitches loose or missing, tube out', 'The drain may fall out'],
        ['Temperature 38.0 °C or more', 'Possible infection'],
        ['Very red skin, leak around the tube, worse tenderness or swelling', 'Local infection or blockage'],
        ['Cloudy or foul drainage', 'Infection'],
        ['Output rising for more than 2 days, bulb will not stay flat, or output stops suddenly', 'Check the tube and the wound']
      ], ML('Closed suction drain with bulb'))
    ] },
    { id: 'frame', title: 'Balkan frame and trapeze', refs: ['army-md0916'], blocks: [
      facts(
        ['An orthopaedic bed is a standard hospital bed with a firm mattress. A slatted bedboard may go under the mattress for extra support.', 'US Army MD0916, Special Equipment.'],
        ['It often needs an over-bed frame (Balkan frame) to take any traction or suspension set-up. The frame allows adjustable pulleys, slings, harnesses, clamps and other attachments.', 'US Army MD0916, Special Equipment.'],
        ['The trapeze lets the patient pull up and lift the upper body off the bed. It makes bathing, linen changes, bedpan use and repositioning easier.', 'US Army MD0916, Special Equipment.']
      ),
      warn('Source to confirm: one military nursing manual, no figure and no set-up steps. Frame assembly and weights follow the maker manual and local protocol. Air mattress is not covered: no opened source.'),
      link('/topic/trauma-traction-guide', 'Traction: skin, skeletal pins and tongs')
    ] },
    { id: 'stockings', title: 'Compression stockings', refs: ['medlineplus-stockings'], blocks: [
      how(
        ['When', 'Put them on first thing in the morning, before getting out of bed, when swelling is least.', 'MedlinePlus.'],
        ['Roll down', 'Hold the top and roll the stocking down to the heel.', 'MedlinePlus.'],
        ['Foot in', 'Put the foot in as far as you can, heel in the stocking heel.', 'MedlinePlus.'],
        ['Unroll up the leg', 'Pull up and unroll over the leg. Smooth out wrinkles.', 'MedlinePlus.'],
        ['Check the height', 'Knee-length stockings reach 2 fingers below the knee bend.', 'MedlinePlus.']
      ),
      facts(
        ['Hard to put on: lotion (let it dry first), a little powder, rubber gloves, or a stocking donner.', 'MedlinePlus.'],
        ['Wash daily with mild soap, air dry. Two pairs are better. Replace every 3 to 6 months.', 'MedlinePlus.'],
        ['The page does not say who should not wear them. Check with the surgeon, especially with poor circulation.', 'MedlinePlus gives no contraindications; ask the surgeon.']
      ),
      link('/topic/vte-prophylaxis', 'VTE prophylaxis: who needs stockings or pneumatic compression')
    ] }
  ]
});
