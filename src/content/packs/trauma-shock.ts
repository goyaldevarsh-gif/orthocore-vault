import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const MC = (fg: string, page: string) => MCRAE_FIG(2, 'Management of the injured patient', fg, page);

export const traumaShock = pack({
  id: 'trauma-shock-resuscitation-guide', title: 'Shock, Blood and the Lethal Triad', place: 'traumaCasualty', updated: '2026-12-23',
  summary: 'What kind of shock it is, how much fluid, when to give blood and plasma, and how to stop the spiral of cold, acid and bleeding',
  aliases: ['shock', 'haemorrhagic shock', 'hypovolaemic shock', 'neurogenic shock', 'spinal shock', 'cardiogenic shock', 'septic shock', 'massive transfusion', 'major haemorrhage protocol', 'code red', 'damage control resuscitation', 'permissive hypotension', 'tranexamic acid', 'TXA', 'lethal triad', 'blood products', 'fresh frozen plasma', 'FFP', 'platelets', 'cryoprecipitate', 'REBOA', 'thromboelastography', 'TEG', 'lactate', 'base excess', 'responder', 'non responder', 'crystalloid', 'fluid resuscitation', 'wrap em up warm em up fill em up'],
  badges: ['Rockwood & Green ch. 14', 'McRae ch. 2'],
  basis: 'McRae 4e ch. 2 (intravascular fluid, blood products, decision-making) · Rockwood and Green 10e ch. 14 (shock, resuscitation, REBOA)',
  tagline: 'Bleeding is the commonest cause. Give blood like with like, not litres of clear fluid. Keep the patient warm. Stop the bleeding in theatre, not in the scanner.',
  stats: [
    ['1 L', 'First bolus of warmed crystalloid. More than 1.5 L raises death rate.', 'warn', 'McRae ch. 2: over 1.5 L of crystalloid cools the patient, dilutes the blood and raises blood pressure so that a new clot can be pushed off.'],
    ['1 : 1 : 1', 'Red cells : plasma : platelets in a massive transfusion', 'op', 'Rockwood ch. 14 and McRae ch. 2 (Fig. 2.5): replacing clotting factors together with volume helps clotting and oxygen delivery.'],
    ['pH 7.25', 'Acid level the lethal triad starts at (also base excess below −5, lactate above 2.5)', 'warn', 'McRae ch. 2, Fig. 2.6.'],
    ['35 °C', 'Below this temperature clotting fails', 'warn', 'McRae ch. 2: cold impairs the enzymes of the clotting pathway.']
  ],
  look: [
    ['Pulse, blood pressure, breathing rate, skin, urine, mind: put the patient in a grade I to IV of shock.', 'McRae ch. 2, table 2.1 (see the Primary survey page).'],
    'Lactate, base excess, haemoglobin, clotting, fibrinogen, temperature',
    ['Does the patient respond to the first fluid and blood? Responder, transient responder, or non-responder.', 'McRae ch. 2, Box 2.1: the response decides where the patient goes next.']
  ],
  act: [
    ['Give 1 L warm crystalloid, then blood and plasma like with like. Call the major haemorrhage protocol.', 'McRae ch. 2.'],
    ['Give tranexamic acid early.', 'McRae ch. 2: it improves survival from bleeding if given early after injury.'],
    'Stop the bleeding: binder, splint, tourniquet, theatre'
  ],
  flags: [
    ['Non-responder: do not scan. Go to theatre.', 'McRae ch. 2, Box 2.1: the patient is too unstable for time-consuming investigation.'],
    ['Low blood pressure with a slow pulse: think of a cord injury, but exclude blood loss first.', 'Rockwood ch. 14: late bleeding also shows as low pressure and slow pulse.']
  ],
  numbers: ['Lactate over 2.5 mmol/L: only life-saving surgery. Under 2: ready for surgery. 2 to 2.5: look at the trend (McRae)', 'Lethal triad: pH under 7.25, temperature under 35 °C, INR over 1.5 or platelets under 120 (McRae)', 'Pack A: 6 red cells and 4 plasma. Pack B adds 2 cryoprecipitate and 1 platelets (McRae)'],
  key: [
    ['Replace blood with blood, early.', 'McRae ch. 2: survival is better with early “like with like” replacement than with crystalloid alone.'],
    ['Cold, acid and failing clotting feed each other. Break the circle.', 'Rockwood ch. 14: the three together become metabolically synergistic, to the point of no return.'],
    ['The trend of the numbers matters more than one result.', 'McRae ch. 2: individual measurements are important, but trends over time are particularly informative.'],
    ['A patient who is stable is not always normal inside. Wrap them up, warm them up, fill them up.', 'McRae ch. 2: ICU resuscitation before surgery is beneficial.']
  ],
  glance: [
    cards('Four kinds of shock', ['Droplet', 'Bleeding (hypovolaemic)', 'Most common after trauma. Cold, fast pulse, low urine', 'warn'], ['Heart', 'Heart failure (cardiogenic)', 'Rare after trauma. Cool limbs, low pressure, slow to fix with fluid', 'info'], ['Zap', 'Spinal cord (neurogenic)', 'Low pressure and slow pulse, warm dry skin, high cord injury', 'op'], ['Bug', 'Infection (septic)', 'Rare early. Late in the ward: look for missed injuries', 'info']),
    sequence('Major haemorrhage in order', 'Stop the source: pressure, binder, splint, tourniquet', 'Group O blood from the ED fridge, send samples', 'Pack A: 6 red cells and 4 plasma', 'Pack B if still bleeding: 6 cells, 4 plasma, 2 cryoprecipitate, 1 platelets', 'Tranexamic acid early', 'Theatre if not responding'),
    dodont(['Warm every fluid and the room', 'Look at lactate, base excess, clotting and temperature together', 'Keep systolic about 90, a palpable radial pulse, while bleeding is not controlled'], ['Pour in more than 1.5 L of crystalloid', 'Send a non-responder for scans', 'Rewarm only at the end']),
    { k: 'flow', title: 'Where does the shocked patient go?', steps: [
      { q: 'How did blood pressure and pulse change after fluid and blood?', branches: [
        { label: 'Non-responder', text: 'Theatre now: thoracotomy, laparotomy or pelvic packing, by the likely source', tone: 'warn' },
        { label: 'Transient responder', text: 'Theatre too. The bleeding is faster than the replacement', tone: 'warn' },
        { label: 'Responder', text: 'Scans and further resuscitation. ICU if the lethal triad persists', tone: 'ok' }
      ] }
    ] }
  ],
  mistakes: [
    ['Giving a large volume of clear fluid to chase the blood pressure', 'The patient gets cold and dilute, clots fail, and the clot already formed is washed off.', 'Give the first litre warm, then blood and plasma in a fixed ratio, and tolerate a systolic of about 90 (McRae ch. 2).'],
    ['Treating low blood pressure with a slow pulse as spinal shock', 'Late bleeding looks the same. The patient bleeds out.', 'Look for bleeding first. Neurogenic shock gives warm, dry skin (Rockwood ch. 14).'],
    ['Taking the patient to theatre for definitive fixation while cold, acidotic and oozing', 'The long operation worsens the shock and clotting.', 'Do only life-saving surgery. Reverse the triad in ICU first (McRae ch. 2).']
  ],
  from: 'McRae 4e ch. 2; Rockwood and Green 10e ch. 14.',
  refs: ['rg10-ch14', 'koval-hof6', 'mcrae4-c2'],
  verify: [
    'The ATLS manual is not among our sources. Fluid and blood product advice follows McRae ch. 2 and Rockwood ch. 14. Local protocols and doses of tranexamic acid are not given here: follow your hospital protocol.',
    'The two books differ in detail: McRae gives pack A and pack B and the lethal-triad numbers; Rockwood gives the 1:1:1 ratio, TEG and REBOA. Both are shown with their source.',
    'REBOA is only available in centres with immediate surgical and endovascular resources. We describe it from Rockwood ch. 14 and give no technique.'
  ],
  parts: [
    { id: 'types', title: 'Four kinds of shock', refs: ['rg10-ch14'], blocks: [
      p('Shock means that not enough blood reaches the organs. In a trauma patient think of bleeding first.'),
      table('Shock in the trauma patient', ['Type', 'Cause', 'Clues', 'Treatment'], [
        ['Bleeding (hypovolaemic)', 'Blood loss. The commonest cause, and about 40% of trauma deaths', 'Fast pulse, low urine, cold skin, anxious or agitated', 'Stop the bleeding. Blood and plasma'],
        ['Heart (cardiogenic)', 'Pump failure: heart attack, rarely a bruised heart or air embolism', 'Pressure under 90 despite fluid, cool limbs', 'Support the heart once blood loss and cord injury are excluded'],
        ['Spinal cord (neurogenic)', 'Cord injury in the neck or upper chest. 7 to 10% of cord injuries', 'Low pressure and slow pulse, warm and dry skin', 'Restore volume first, then drugs to support the pressure'],
        ['Infection (septic)', 'Rare early. A patient who was ill before the accident', 'Fever, confusion, fast breathing, low pressure, high lactate', 'Treat the source. In the ward, think of a missed injury']
      ], 'Rockwood ch. 14.'),
      warn('“Spinal shock” is not shock. It is a temporary loss of reflexes below a cord injury. Do not confuse it with neurogenic shock (Rockwood ch. 14).'),
      pearl('Heart rate in the bleeding patient goes up, then down, then stops. A slow pulse can be late.')
    ], more: [
      p('Rockwood ch. 14 notes that the picture can mislead. Older patients may not become fast. The very young show a strong fast pulse until they suddenly collapse. Drugs that slow the heart, such as beta-blockers, hide the fast pulse. The total blood volume of a 70 kg man is only about 4.7 to 5 litres.'),
      table('Septic shock: the definition', ['Part', 'Value'], [
        ['Pressure', 'Needs drugs to keep mean pressure at 65 mmHg or more despite fluid'],
        ['Lactate', 'Over 2 mmol/L without blood loss'],
        ['Screen outside ICU', 'qSOFA: altered mind, low systolic pressure, fast breathing']
      ], 'Rockwood ch. 14.')
    ] },
    { id: 'fluids-blood', title: 'Fluids, blood and tranexamic acid', refs: ['rg10-ch14', 'koval-hof6', 'mcrae4-c2'], blocks: [
      p('First a litre of warm crystalloid. Then blood. A radial pulse you can feel (systolic about 90) is enough while the bleeding is not controlled.'),
      quickFig('tr-mhp-pack', 'The major haemorrhage pack: red cells, plasma and platelets in a 1 : 1 : 1 ratio.', MC('2.5', '26')),
      table('Which blood, how fast', ['Blood', 'Ready in', 'Note'], [
        ['Group O negative', 'At once, from the ED', 'Small risk of reaction. For the dying patient'],
        ['Group specific', 'About 10 minutes', 'Needs a sample, matched for ABO group'],
        ['Fully cross-matched', 'About 45 minutes', 'Safest. For the patient who can wait']
      ], 'McRae ch. 2.'),
      how(
        ['Use group O from the ED fridge', 'When transfusion is needed at once.', 'McRae ch. 2.'],
        ['Send samples', 'Group and save, full blood count, clotting screen and fibrinogen. This releases the packs.', 'McRae ch. 2.'],
        ['Pack A', '6 red cells and 4 plasma, given rapidly.', 'McRae ch. 2: replaces volume and starts correcting the clotting.'],
        ['Pack B if still bleeding', '6 red cells, 4 plasma, 2 cryoprecipitate and a unit of platelets. Repeat as needed.', 'McRae ch. 2. The further need depends on the patient’s response.'],
        ['Tranexamic acid early', 'Give it early after injury in a patient with major blood loss.', 'McRae ch. 2: improves survival from bleeding if given early. Check the dose in your local protocol.']
      ),
      facts(
        ['Replace clotting factors early. A gradual failure of clotting follows consumption, dilution, cold and DIC.', 'McRae ch. 2: early plasma and platelets improve survival, but crystalloid alone raises the death rate.'],
        ['Blood given fast cools the patient, can cause reactions and raises potassium.', 'McRae ch. 2.']
      ),
      link('/topic/trauma-primary-survey-guide', 'Primary survey: grades of shock', 'Table of blood loss by pulse, pressure, breathing, urine and mind')
    ], more: [
      p('Rockwood ch. 14 explains the 1:1:1 rule: replacing the clotting factors along with the volume helps clotting and oxygen delivery. Crystalloid is the first choice in most US centres, and Ringer’s lactate and saline give the same results. Crystalloid is better than colloid for survival. Large short cannulae (14 or 16 gauge, or sheath introducers) give the best flow, because flow depends on the radius to the fourth power.'),
      table('Reading a thromboelastogram (TEG or ROTEM)', ['Finding', 'Likely lack', 'What to give'], [
        ['Long R time', 'Clotting factors', 'Fresh frozen plasma or concentrates'],
        ['Long K time or wide alpha angle', 'Fibrinogen', 'Cryoprecipitate'],
        ['Maximum amplitude high', 'Platelets', 'Platelets'],
        ['Amplitude falls at 30 minutes', 'Excess fibrinolysis', 'Tranexamic acid or aminocaproic acid']
      ], 'Rockwood ch. 14. Viscoelastic tests improve the use of blood products and speed haemostasis.')
    ] },
    { id: 'lethal-triad', title: 'The lethal triad and the response to resuscitation', refs: ['rg10-ch14', 'koval-hof6', 'mcrae4-c2'], blocks: [
      p('Cold, acid and failing clotting each cause the others. Once the circle is running, bleeding gets worse. The aim is to break it early.'),
      quickFig('tr-lethal-triad', 'The lethal triad: acidosis, hypothermia and coagulopathy, with the values that define each.', MC('2.6', '27')),
      table('Where the lethal triad starts', ['Part', 'Value'], [
        ['Acidosis', 'pH under 7.25, base excess under −5 mmol/L, lactate over 2.5 mmol/L'],
        ['Hypothermia', 'Under 35 °C'],
        ['Coagulopathy', 'INR over 1.5, platelets under 120 × 10⁹/L']
      ], MC('2.6', '27')),
      ifthen('Lactate guide before surgery', [
        ['Over 2.5 mmol/L', 'Only life-saving surgery', 'McRae ch. 2: a lactate this high is a marker of persistent tissue hypoxia.'],
        ['Under 2 mmol/L', 'Resuscitated well enough for surgery'],
        ['2 to 2.5 mmol/L', 'Indeterminate: look at the trend']
      ], 'McRae ch. 2.'),
      table('Response to the fluid challenge', ['Group', 'What happens', 'Next step'], [
        ['Non-responder', 'Stays shocked. Blood loss is faster than replacement', 'Straight to theatre. Too unstable for scans'],
        ['Transient responder', 'Improves, then worsens. The bleeding outstrips replacement', 'Emergency surgery'],
        ['Responder', 'Improves. Stable for scans and further resuscitation', 'Trauma CT, then theatre or ICU']
      ], 'McRae ch. 2, Box 2.1.'),
      pearl('Wrap them up, warm them up, fill them up. A stable patient who is still cold and acid does better after an ICU period (McRae ch. 2).')
    ], more: [
      p('Rockwood ch. 14 describes REBOA (resuscitative endovascular balloon occlusion of the aorta) for exsanguination from below the diaphragm. A balloon is placed in zone 1 (from the left subclavian artery to the coeliac trunk) for belly bleeding, or zone 3 (from the lowest renal artery to the aortic bifurcation) for pelvic bleeding. The ischaemia limits use: survival has been reported up to about 60 minutes in zone 1 and 90 minutes in zone 3. The patient must go straight to theatre or the procedure suite. Watch for compartment syndrome in the legs after reperfusion.'),
      p('Rockwood lists the strongest evidence for REBOA in exsanguinating pelvic haemorrhage and gives indications and contraindications. It is mainly a major trauma centre tool.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'rg10-ch14', 'mcrae4-c2'], blocks: [
      table('Handbook of Fractures against this page', ['Point', 'Handbook of Fractures', 'This page (McRae, Rockwood)'], [
        ['Default assumption', 'In a trauma patient shock is haemorrhagic until proven otherwise; over 90% of post-trauma shock is haemorrhagic', 'Bleeding is the commonest cause'],
        ['Blood loss classes', 'I under 15%: crystalloid. II 15% to 30%: tachycardia, normal pressure, crystalloid. III 30% to 40%: tachycardia, tachypnoea, low pressure: rapid crystalloid then blood. IV over 40%: marked tachycardia and low pressure: blood at once', 'Giving blood like with like rather than litres of clear fluid'],
        ['Blood', 'Fully cross-matched about 1 hour; saline cross-match about 10 minutes; O negative for life-threatening exsanguination; warm the blood; monitor clotting, platelets and calcium', 'Group O at once; warm blood and plasma in a fixed ratio'],
        ['Control of bleeding', 'Direct pressure rather than tourniquets or blind clamping; Thomas or limb splints to limit bleeding from unstable fractures; angio-embolisation or surgery', 'Stop the bleeding in theatre, not in the scanner'],
        ['Other shock types', 'Cardiogenic including tamponade (Beck triad); neurogenic (low pressure without tachycardia, volume then vasoactive drugs); septic (fever, late, from missed open injuries or contaminated closed wounds)', 'Spinal shock is not shock; neurogenic shock after blood loss is excluded'],
        ['Anti-shock garment', 'Field use only; contraindicated in severe chest trauma; risk of compartment syndrome', 'Pelvic binder page']
      ], KOVAL_CH(2, 'Multiple Trauma')),
      p('The books agree. The Handbook gives the four-class table and the 90% figure; this page prefers blood over crystalloid and does not reproduce the class table from a second source.')
    ] }
  ]
});
