import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const REFS = ['apley10-ch7'];

export const mbdCalciumVitd = pack({
  id: 'mbd-calcium-vitd-guide', title: 'Calcium, Phosphate, PTH and Vitamin D: How Bone Is Regulated', place: 'mbdBasics', updated: '2026-12-24',
  summary: 'How the body holds calcium steady: PTH, vitamin D (D2, D3, 25-OHD, calcitriol), phosphate and FGF23, magnesium; what a low calcium looks like and how it is treated',
  aliases: ['calcium homeostasis', 'parathyroid hormone', 'PTH', 'vitamin D metabolism', '25-OHD', 'calcitriol', 'FGF23', 'phosphate', 'magnesium', 'hypocalcaemia', 'Trousseau', 'Chvostek', 'tetany', 'calcium gluconate', 'vitamin D deficiency', 'vitamin D units', 'calcium sensing receptor'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): mineral metabolism and hypocalcaemia',
  tagline: 'PTH and vitamin D keep calcium in a narrow range. When calcium falls, PTH rises, the kidney makes active vitamin D, and bone pays the bill.',
  stats: [
    ['25-OHD', 'The test for vitamin D status', 'info', 'Apley ch. 7: 1,25-(OH)2D has a half-life of only 15 hours, so it is a poor indicator.'],
    ['Above 50 nmol/L', 'Usually called sufficient 25-OHD', 'ok', 'Apley ch. 7. Some advocate more than 75 nmol/L.'],
    ['400 to 800 IU', 'Daily vitamin D with little sunlight', 'op', 'Apley ch. 7: the higher dose for people over 70.']
  ],
  look: [
    ['Calcium alone is not enough. Ask for phosphate, PTH, 25-OHD and kidney function too.', 'Apley ch. 7: each hormone moves calcium and phosphate in its own way.'],
    ['Low calcium with tingling, spasm or a long QT on the ECG needs quick treatment.', 'Apley ch. 7, hypocalcaemia.']
  ],
  act: [
    ['Severe or acute low calcium is an emergency. It is treated with calcium gluconate into a vein.', 'Apley ch. 7, treatment.'],
    ['If calcium stays low after replacement, check magnesium.', 'Apley ch. 7: PTH needs magnesium to work.']
  ],
  flags: [
    ['Tetany, convulsions, laryngeal spasm or arrhythmia mean severe hypocalcaemia.', 'Apley ch. 7, clinical features.']
  ],
  numbers: ['Plasma phosphate 0.9 to 1.3 mmol/L (2.8 to 4.0 mg/dL)', '25-OHD: above 50 nmol/L sufficient; 1,25-(OH)2D half-life 15 hours'],
  key: [
    ['PTH is the main controller of calcium. It rises when ionised calcium falls and it acts on bone, kidney and, through vitamin D, on the gut.', 'Apley ch. 7, PTH.'],
    ['Vitamin D is made in the skin or eaten. The liver adds one hydroxyl group (25-OHD) and the kidney adds another (1,25-(OH)2D, calcitriol).', 'Apley ch. 7, vitamin D, Figure 7.9.'],
    ['FGF23 from osteocytes makes the kidney lose phosphate and lowers active vitamin D. Too much of it gives rickets and osteomalacia.', 'Apley ch. 7, FGF23.']
  ],
  glance: [
    sequence('Calcium falls, what happens', 'Parathyroid gland senses low ionised calcium', 'PTH is released', 'Kidney keeps calcium, loses phosphate, makes calcitriol', 'Gut absorbs more calcium; bone releases calcium'),
    cards('Four players', ['Activity', 'PTH', 'Raises calcium, lowers phosphate', 'info'], ['Sun', 'Vitamin D', 'Gut calcium and phosphate', 'ok'], ['Bone', 'FGF23', 'Lets the kidney lose phosphate', 'op'], ['Zap', 'Magnesium', 'Needed for PTH to work', 'warn']),
    dodont(['Measure 25-OHD for vitamin D status', 'Check magnesium when calcium will not correct', 'Treat severe low calcium at once'], ['Use 1,25-(OH)2D as the vitamin D test', 'Judge by calcium alone', 'Wait on an acute tetany'])
  ],
  mistakes: [
    ['Ordering 1,25-(OH)2D to check vitamin D status', 'Its half-life is only 15 hours and it is not a good indicator of vitamin D stores.', 'Order serum 25-OHD (Apley ch. 7).'],
    ['Replacing calcium again and again when it stays low', 'Without magnesium, PTH cannot be released or work properly, so calcium cannot be fully corrected.', 'Check and correct magnesium (Apley ch. 7).'],
    ['Treating a low phosphate or a low calcium alone', 'Calcium, phosphate, PTH and vitamin D move together. One number can mislead.', 'Read the set: calcium, phosphate, ALP, PTH, 25-OHD (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Metabolic and endocrine bone disorders (mineral metabolism, hypocalcaemia). Figure 7.9.',
  refs: REFS,
  verify: [
    'All numbers on this page are from Apley ch. 7. The book gives no upper limit for vitamin D dosing and no calcium dose, so none is shown.',
    'The 50 nmol/L cut-off is the book’s “generally considered sufficient”. The book says some advocate more than 75 nmol/L, so both are shown.',
    'Hypercalcaemia and parathyroid disease are on their own pages.'
  ],
  parts: [
    { id: 'regulation', title: 'How calcium is held steady', blocks: [
      quickFig('mbd-vitd-metabolism', 'Vitamin D metabolism: sunlight or food gives vitamin D, the liver makes 25-OHD, the kidney makes active 1,25-(OH)2D, switched on by PTH.', APLEY_FIG('7.9', '131')),
      table('What PTH and calcitriol do', ['', 'PTH', '1,25-(OH)2 vitamin D (calcitriol)'], [
        ['Made by', 'Parathyroid glands', 'Kidney'],
        ['Rises when', 'Calcium falls', 'Calcium falls, phosphate falls, PTH rises'],
        ['Gut', 'No direct effect; acts through calcitriol', 'More calcium and phosphate absorbed'],
        ['Kidney', 'Keeps calcium, loses phosphate', 'More calcium absorbed'],
        ['Bone', 'More bone resorption (through RANKL)', 'More osteoclast formation and resorption'],
        ['Result', 'Calcium up, phosphate down', 'Calcium and phosphate up']
      ], 'Our short form of Apley & Solomon 10e, Table 7.1, p. 131.')
    ], more: [
      facts(
        ['The calcium-sensing receptor on the parathyroid cell detects low ionised calcium and releases PTH.', 'Apley ch. 7, PTH.'],
        ['In the kidney tubule PTH makes the kidney lose phosphate and keep calcium.', 'Apley ch. 7, PTH.'],
        ['PTH turns on 1α-hydroxylase, so more 25-OHD becomes active 1,25-(OH)2D. When PTH is low and phosphate high, the kidney makes inactive 24,25-(OH)2D instead.', 'Apley ch. 7, vitamin D.'],
        ['In bone, PTH works through osteoblasts: more RANKL and less osteoprotegerin, so more osteoclasts and more bone resorption.', 'Apley ch. 7, PTH.'],
        ['Rare activating or inactivating changes in the calcium-sensing receptor cause low calcium (hypoparathyroidism) or high calcium (familial hypocalciuric hypercalcaemia).', 'Apley ch. 7.']
      )
    ] },
    { id: 'phosphate', title: 'Phosphate, FGF23 and magnesium', blocks: [
      facts(
        ['Normal plasma phosphate is 0.9 to 1.3 mmol/L (2.8 to 4.0 mg/dL). About 90% of what the kidney filters is taken back in the proximal tubule.', 'Apley ch. 7, phosphorus.'],
        ['Calcium and phosphate are held in a constant solubility product. If one rises the other falls.', 'Apley ch. 7.'],
        ['FGF23 comes from osteocytes. It makes the kidney lose phosphate and lowers calcitriol.', 'Apley ch. 7, FGF23.'],
        ['Magnesium is needed for PTH to be released and to act. A low calcium with low magnesium will not fully correct until magnesium is restored.', 'Apley ch. 7, magnesium.']
      )
    ], more: [
      facts(
        ['Antacids with aluminium hydroxide bind phosphate in the gut and reduce its absorption.', 'Apley ch. 7, phosphorus.'],
        ['Too much FGF23 activity (for example some forms of hypophosphataemic rickets) leads to low phosphate and soft bone. See the rickets page.', 'Apley ch. 7, FGF23.']
      )
    ] },
    { id: 'vitd', title: 'Vitamin D: sources, status, dose', blocks: [
      facts(
        ['Vitamin D3 (cholecalciferol) comes from skin exposed to ultraviolet light, from food and from supplements. Vitamin D2 (ergocalciferol) comes only from supplements.', 'Apley ch. 7.'],
        ['Vitamin D itself is inactive. The liver makes 25-OHD. The kidney makes active 1,25-(OH)2D.', 'Apley ch. 7, Figure 7.9.'],
        ['The best test is serum 25-OHD. Above 50 nmol/L is generally considered sufficient. Some advocate above 75 nmol/L.', 'Apley ch. 7.'],
        ['For people with too little sunlight the recommended need is 400 to 800 IU (10 to 20 µg) a day, the higher dose over age 70.', 'Apley ch. 7.'],
        ['Some anti-epileptic drugs interfere with vitamin D metabolism and can cause deficiency.', 'Apley ch. 7.']
      ),
      pearl('Levels below 50 nmol/L are common in winter at northern latitudes, in older people and in the housebound (Apley ch. 7).')
    ] },
    { id: 'low-calcium', title: 'Low calcium: causes, signs, first treatment', blocks: [
      table('Causes of low calcium', ['Group', 'Examples'], [
        ['Vitamin D', 'Dietary lack, malabsorption, rare enzyme or receptor gene changes'],
        ['Kidney', 'Chronic renal failure'],
        ['Parathyroid', 'Low PTH after parathyroidectomy, autoimmune, DiGeorge syndrome, pseudohypoparathyroidism'],
        ['Other', 'Low magnesium, pancreatitis, high phosphate'],
        ['Drugs', 'Denosumab, zoledronate, cinacalcet']
      ], 'Apley & Solomon 10e, Box 7.3, p. 142.'),
      facts(
        ['Mild low calcium may cause no symptoms.', 'Apley ch. 7.'],
        ['Severe low calcium gives tetany, numbness, tingling, spasms, fits, arrhythmia and laryngeal spasm.', 'Apley ch. 7.'],
        ['Signs: Trousseau (hand spasm when a blood-pressure cuff is inflated) and Chvostek (face twitch on tapping the facial nerve). The ECG shows a long QT.', 'Apley ch. 7.']
      ),
      warn('Acute low calcium can be fatal. Treat at once with intravenous calcium gluconate (Apley ch. 7).')
    ], more: [
      facts(
        ['Hypoparathyroidism gives low calcium, high phosphate and low or absent PTH.', 'Apley ch. 7.'],
        ['Chronic low calcium is often managed with a vitamin D metabolite such as calcitriol. Watch for high urine calcium, kidney stones and calcification.', 'Apley ch. 7.'],
        ['Albright’s hereditary osteodystrophy (short stature, short fourth and fifth metacarpals) goes with pseudohypoparathyroidism type Ia.', 'Apley ch. 7.']
      ),
      link('/topic/mbd-bone-tests-guide', 'Which blood tests to order', 'Next page')
    ] }
  ]
});
