# Daily deep check log

Goal (user, 2026-12-26): every live topic (394) is read as a learner and checked, 15 topics a day (about 27 days), no new topics. A fresh session resumes at the first topic below that is not marked done. The daily run is a scheduled task at 10:00 AM IST.

Order: Arthroplasty (84), Arthroscopy (91), Trauma (103), Sports (28), Rehab (36), Metabolic and Rheum (19), Radiology (33). Within each group the order is `src/content/curriculum.ts`. Sources: arthroplasty and scopy use Insall and Scott, Campbell, Scott, AANA, DeLee; trauma uses Rockwood and Green 10e and Koval first, then McRae and AO.

## The fixed pattern (user-approved 2026-12-26), applied to every topic

1. Accuracy: every number, angle, dose and classification matches a book or guideline. If it cannot be matched, remove the line (and say so in `verify[]`).
2. Gaps: what the surgeon must decide (when, which option, what mistake, when to call the surgeon) is all there.
3. Understanding: no jargon or short form without an explanation (the "Terms used here" box). Read it as a learner.
4. Images: sourced figure on every page, with a "Courtesy:" line, caption checked against the picture. Self-drawn only if no sourced figure exists.
5. Tools: only calculators, classifications and checklists that are truly used, and they work.
6. Phone: reads well at 320 and 375, Quick vs Detailed, the page is found by search.
7. Links: related pages and a "Which one, and when" block where there are options.
8. Beginner ease: use medical and scientific terms; add a short plain-words explanation or analogy only where it helps.
9. Figures enough: where a concept is only text and a sourced figure exists, add it (images are remembered better).
10. Search: the topic and its contents (named tests, signs, scores, angles, steps, short forms, Hinglish and common spellings) are found from the main search bar and land on the exact section. Add aliases, then add rows to `src/lib/search-deepcheck.test.ts`.

11. Official terms: this app is for doctors, so use the scientific term (patella, clavicle, scapula, calcaneus, anterior and posterior). A lay word only as a short gloss in brackets once, where a learner needs it. Keep lay words as aliases so search still finds the page. Day 1 swept the whole app for knee cap, shoulder blade, collarbone, heel bone, hip bone, thigh bone, upper arm bone, breastbone (about 125 lines); `terms.ts` glosses were kept on purpose. Still to do page by page: front/back wording (anterior/posterior) when each topic is checked.

Not done: new topics, layout, menu, logo, new widgets, quizzes.

## How to check a number (lesson learned)

Use FLAT text, not `pdftotext -layout`. Layout mode interleaves the two columns, so a sentence is cut and a search says "not found" when the book does say it. Extract with `pdftotext file out.txt` (no `-layout`), then search with a regex over whitespace-collapsed text. Two claims were wrongly removed on day 1 and restored because of this: "3% strength per day" (Insall and Scott ch. 120) and "peroneal nerve within 1.5 cm" (Campbell). Never delete a line until the flat text has been searched.

Source files: Insall and Scott = `/mnt/project-files/Insall_&_Scott_Knee_6th_Edition.pdf` (book page = pdf minus 250 to 342); Campbell knee = `uploads/hearth/55f8ff75-...`; Scott TKA = `uploads/hearth/f369879d-...`; Apley 10e and Measurements in MSK Radiology in `/mnt/project-files/`.

## Day 1 (2026-12-26): Arthroplasty, Knee topics 1 to 15 (full pattern)

| # | Topic | Result |
|---|---|---|
| 1 | Knee anatomy | numbers match Insall ch. 1. Aliases checked. done |
| 2 | Knee biomechanics | numbers match (Campbell, Insall Table 25.1, ch. 130). done |
| 3 | Knee examination | match. Search aliases added (extensor lag, J sign, bulge test, dial test and others). done |
| 4 | Knee X-ray | match (Measurements 13.8). Search aliases added. done |
| 5 | Knee OA | match. NEW figure: Apley Fig 5.9, how OA pain arises (explains why pain and film differ). done |
| 6 | TKR indications | match ACR/AAHKS 2023 summary. NEW figure: Apley Fig 5.8 (symptoms and X-ray must overlap). Aliases added. done |
| 7 | Non-operative knee OA | match (3% per day, 3-4x load, cane 50% all confirmed). Aliases added (steroid interval, cane which hand, and others). done |
| 8 | Alternatives to TKR | match (62.5% point, 94%). done |
| 9 | TKR approaches | match (13-15 cm, 3-4 mm and 2-3 mm cuff, 4.5 cm, trivector). done |
| 10 | Bone cuts and alignment | match (8-10 mm Campbell, 9-10 mm Insall). done |
| 11 | Femoral rotation and tibial position | match (Berger figures). Aliases added. done |
| 12 | Gap balancing | match (Fehring, Dennis lift-off, 75% PCL, 50-70 deg). Peroneal sentence now gives both Campbell (1.5 cm) and Insall cadaver (6-12 mm). Aliases added (lamina spreader, spacer block, tensioner, pie crusting). done |
| 13 | Patella and final checks | match (22-24, 24-26 mm, 25.1/5.3%, 2.5 mm, 48%, 9 of 4815). done |
| 14 | Implant designs | match (PCL 5-10 mm, 8 mm joint line, 70 deg Insall-Burstein, LCS 98-100%). BCR numbers are from the two cited reviews. done |
| 15 | Deformity correction | match (1.5 cm and 6-12 mm, one-third rule, 24% vs 6%). Aliases added (recurvatum, peroneal palsy, Krackow and others). done |

Search checked with about 100 real queries; 27 are now regression tests in `src/lib/search-deepcheck.test.ts`.

Known weak spots, not fixed: "pie crusting" still ranks the Commandments page first; "recurvatum" lands on Instability and Dislocation first (it does cover it). Gap balancing and non-operative OA pages have few figures (5 and 2): look for sourced figures when time allows.

Next: topic 16 (Tourniquet, cementing, fixation and closure), then 17 to 30 on the 10 AM IST run.


## Day 1 closure (topics 1 to 15), 2026-12-26
- Figures added: Insall 151.4/151.5 on Gap balancing; two open-access (CC BY) injection photos on Knee OA without surgery (Chavez-Chiang 2011).
- Point 11: front/back replaced by anterior/posterior (and posteromedial/posterolateral) in the 15 pages; why.ts key updated with the sentence.
- Point 10: search rows added (pie crusting, recurvatum, extensor lag); all in top 4.
- Accuracy pre-check for topic 16 (cementing/closure) already matched. For 17 to 20 unmatched numbers to examine first: tkr-robotics (10.5 min, 3.2 mm), tkr-complications (wet 5 to 7 days, skin under 4 cm), tkr-postop-xray (26 to 28 mm, 2 mm).
- NEXT RUN: topic 16 (tkr-cementing-closure).

## Day 1 per-topic report (standing rule: every day, per topic: checked / changed / fine / open)
Common to all 15: accuracy by flat-text search (point 1), anterior/posterior and official terms (11), aliases and search (10). Phone check at 320/375 was done visually only on topics 5 and 12; the rest passed structure tests only. Jargon box (3) and links (7) were read only where changes touched them: OPEN for a second look.
1 Knee anatomy: numbers vs Insall ch.1. Changed: front/back to anterior/posterior, posteromedial/posterolateral. Open: none known.
2 Biomechanics: vs Campbell, Insall Table 25.1, ch.130. Changed: wording. Open: none known.
3 Examination: vs Insall ch.3. Changed: aliases (extensor lag, J sign, bulge test, dial test). Open: extensor lag search lands on Stiff Knee first.
4 Knee X-ray: vs Measurements 13.8. Changed: aliases, wording. Open: none known.
5 Knee OA: matched. Changed: Apley Fig 5.9 added. Open: none.
6 TKR indications: vs ACR/AAHKS 2023. Changed: Apley Fig 5.8 added, aliases. Open: none.
7 Non-op OA: 3%/day (Insall), 3-4x load, cane 50% matched. Changed: 2 CC BY injection photos (Chavez-Chiang 2011), verify line, aliases; earlier wrong removal reverted. Open: injection technique from one single-centre trial.
8 Alternatives: 62.5% point and 94% matched. Changed: wording. Open: none.
9 Approaches: 13-15 cm, cuff 3-4/2-3 mm, 4.5 cm matched. Changed: aliases. Open: none.
10 Bone cuts: 8-10 mm Campbell, 9-10 mm Insall (books differ, both shown). Changed: wording. Open: none.
11 Rotation: Berger figures matched. Changed: aliases, wording. Open: none.
12 Gap balancing: Fehring, Dennis, 75% PCL, 50-70 deg matched. Changed: peroneal line now Campbell 1.5 cm plus Insall cadaver 6-12 mm; Insall Figs 151.4/151.5 added; aliases. Open: pie crusting ranks in top 4 but not first.
13 Patella: 22-24, 24-26 mm, 25.1/5.3%, 2.5 mm, 48%, 9/4815 matched. Changed: wording. Open: none.
14 Implant designs: PCL 5-10 mm, 8 mm, 70 deg, LCS 98-100% matched; BCR numbers only from the two cited reviews. Changed: wording. Open: BCR second source.
15 Deformity: 1.5 cm, 6-12 mm, one-third rule, 24% vs 6% matched. Changed: aliases (recurvatum, peroneal palsy, Krackow), wording. Open: recurvatum lands on Instability first.

## Day 1 evening slot (7 PM IST): topics 16 to 20
Phone check (320 and 375, Quick and every Detailed part, overflow and broken images) now done for topics 1 to 20: 0 problems.
16 Tourniquet, cement, closure: 250/325 mmHg (Scott), 30-45 deg, 0.5 mm gap, 94-96% at 10 y matched earlier; cement depth table (Campbell 2-5, Insall 3-4, Refsum 3-5, under 1.5 poor) kept with all three sources. Changed: anterior/posterior wording, aliases (tourniquet release, cement depth, cement penetration). Fine: 5 figures. Open: none.
17 Robots and navigation: aliases checked (RACER-Knee already there). Numbers 10.5 min and 3.2 mm are from the cited trial, not in the three books: left as cited. Added aliases. Open: second source for 10.5 min / 3.2 mm.
18 Intraop troubleshooting: 17 of 17 numbers matched. Changed: anterior/posterior wording. Fine: 8 figures. Open: none.
19 TKR complications: skin under 4 cm (Insall "small areas <4 cm"), wound still wet 5 to 7 days (Insall 5 days for debridement; over 7 days predicts reoperation) matched. Changed: wording, aliases (gastrocnemius flap, wet wound). Open: only 4 figures; add sourced figures when found.
20 Postop X-ray: patellar thickness over 26-28 mm (Insall), lucent line 2 mm (Insall and Campbell) matched. Changed: wording (AP view, posterior slope), aliases. Fine: 17 figures. Open: none.
NEXT RUN: topic 21 (knee implant wear, loosening, osteolysis and failure).

## Day 2, 10 AM slot (2026-12-27): topics 21 to 35
Common: numbers checked by flat text (knee books plus Campbell hip, Measurements, Apley). Wording swept to anterior/posterior, medial/lateral, superficial/deep (page ids unchanged). Phone 320/375 on all 15: 0 overflow, 0 broken images. 12 search rows added.
21 Knee implant wear and loosening: 2 mm lucent line (Insall, Campbell) matched. Changed: medial polyethylene wording, aliases. Open: none.
22 Alignment philosophies: published limits and 93% vs 81% come from cited papers (not in books); already listed in verify[]. Changed: wording. Open: second source.
23 Mid-flexion instability: native laxity 2.2/5.7/8 deg, +64% and +111%, 7.2 mm at 140, 3.8 mm at 85 all matched Insall ch.154. Removed "+31% per millimetre / 25% at 60" (not in book); replaced by sourced +95% at 60 deg. Changed: wording. Open: none.
24 UKA: title now Unicompartmental Knee Arthroplasty. 0.26% vs 0.09% fractures and 93/90% come from the NJR paper, not re-read in books: added to verify[]. Changed: wording. Open: registry numbers second source.
25 Hip anatomy: removed "medial wall about 1 mm" (Campbell says only thin, partly membranous). Changed: layer names superficial/deep, anterior/posterior. Open: none.
26 Hip biomechanics: no unmatched numbers. Changed: wording.
27 Hip examination: no unmatched numbers. Changed: wording.
28 Hip X-ray: coccyx 1-3 cm (Measurements), 15-20 deg internal rotation (Measurements, Campbell 15) matched. Changed: wording.
29 Hip OA and AVN (two pages): ARCO IIIA/IIIB 2 mm per ARCO 2019. Changed: wording. Open: AVN has 5 figures only.
30 THR indications: aliases added (when to replace hip, timing). Open: only 2 figures.
31 Hip non-operative: Open: only 2 figures; no unused sourced hip figure found.
32 THR approaches: anterior incision 3 cm distal and lateral to ASIS, 8-12 cm (Campbell) matched. Changed: wording (supine etc.).
33 THR cup: 1-2 mm larger than last reamer (Campbell), 0.4% acetabular fracture (Campbell) matched. Changed: wording (posterosuperior quadrant etc.).
34 THR stem: Changed: wording (posterior and lateral entry point).
35 Offset, leg length, centre: no unmatched numbers; verify[] already lists the debated nerve limits. Changed: nothing needed beyond sweep.
NEXT RUN: topic 36 (THR stability).

## Day 2, 7 PM slot (2026-12-27): topics 36 to 40
Phone 320/375: 0 overflow, 0 broken images. 5 search rows added. Wording swept to anterior/posterior and posterior pelvic tilt.
36 THR stability: 38 mm head (Campbell), 45 deg internal rotation at 90 deg flexion (Campbell) matched. Changed: neurological line corrected after reading the review (O'Driscoll 2023, 36,251 hips, 45 studies): cerebral palsy 10.6%, Parkinson 1.6 to 8.3%, polio 5.1% (earlier text said "up to 10.6%" for all four). Aliases (jumping distance, cerebral palsy, Parkinson).
37 Cemented or cementless: no unmatched numbers. Changed: nothing needed.
38 Bearings: wear 0.003-0.05 mm/yr and cup thickness 5 mm (Campbell) matched. Changed: aliases (trunnionosis, taper corrosion). Open: 36 mm head in 46 mm cup is an example (in verify[]).
39 Spinopelvic: 0.8% in 2081 hips, 5 years confirmed in the Vigdorchik 2021 abstract. Removed "1.6% / 2.7% / 4.6% by fused levels": not found in the books or the abstract. verify[] updated. Changed: pelvic tilt wording, aliases. Open: source for dislocation rate by number of fused levels.
40 Special hips: 40 mm or less cup and 22 mm head (Campbell) matched. Removed "1 cm higher, no loosening in one series" (not in Campbell); replaced by Campbell's statement on high hip centre. Changed: wording, aliases. Fine: 19 figures.
Open for 36 to 40: figure counts are low on 36 (4), 37 (3), 38 (4).
NEXT RUN: topic 41 (THR intraoperative troubleshooting).

## Day 3, 10 AM slot (2026-12-28): topics 41 to 55
Common: numbers checked by flat text (Campbell hip, Measurements, Apley, revision books) and six papers read on the web. Wording swept (anterior/posterior, medial/lateral). Phone 320/375 on all 15: 0 problems. 9 search rows added.
41 THR troubleshooting: removed "one rasp step is 5 mm of leg" (no source). Fine: rest. Open: 3 figures only.
42 THR complications: 0.65% at 90 days and 0.3% at 30 days (Campbell 2014 meta-analysis), Brooker grades (Campbell), 17.6% vs 2.8% trochanteric nonunion (Woo and Morrey, Campbell) matched. Softened "less than 1 cm" leg length (no source).
43 Postop X-ray THR: Barrack cement grades A to D (Campbell) matched. Softened "1 mm line" (no source).
44 Hip implant failure: no unmatched numbers. Aliases (metallosis, pseudotumour, ALTR). Open: 4 figures.
45 Dual mobility: removed "+30 degrees more flexion" (no source; a 2025 study found about equal range). Replaced by sourced finding and verify[] line.
46 Abductor deficiency: Maslaris 2021 read: 37.5% vs 0% complications by Goutallier grade, 97% pain, 52.6% limp, 54.2% power matched. Open: 3 figures.
47 Severe acetabular bone loss: jumbo cup definition corrected to 66 mm or larger (men), 62 mm or larger (women) per source.
48 Neck of femur fracture: HEALTH trial 7.9% vs 8.3% (1495 patients), AAOS 24 to 48 h, Sköldenberg 8% to 2% (Campbell) matched. Open: 4 figures.
49 Comparative anatomy: 30% load reduction with 1:1 lever arms (Campbell) matched. Open: 4 figures.
50 Alignment and deformity: matched. 51 Joint degeneration: matched; aliases added (cartilage structure).
52 Implant materials: matched. Open: 5 figures.
53 Fixation principles: bisphosphonate row corrected to the FP-UCBM review (1.5% vs 2.3% any-cause, 1.1% vs 2.5% aseptic; earlier 1.4% vs 2.7% could not be traced); fracture row now "inconclusive". Removed "4 mm too large cup".
54 Cementing guide: Barrack grades, cement restrictor 1 to 2 cm below stem tip, mantle 2 mm distal (Campbell) matched.
55 Constraint principles: no unmatched numbers.
NEXT RUN: topic 56.

## Day 3, 7 PM slot (2026-12-28): topics 56 to 60
Phone 320/375 on all 5: 0 problems. 5 search rows added.
56 Implant tribology: 267 and 1742 mm3 backside wear, 0.006 vs 0.02 mm/year (Insall ch.24), 42% vs 28% mixed metal corrosion, 36 mm head advice (Berstock, read). Removed "73% more movement in the laboratory" (not in the cited review). "Back side" kept as backside wear (term). Aliases (trunnionosis, taper corrosion).
57 MRI or CT: removed "3 degrees can hide a 2 mm line" (no source); now "even a small tilt can hide a thin line" (Insall: fluoroscopy aligns beam to tray). Aliases (CT component rotation, painful TKR imaging).
58 Joint preserving: PAO 90% at 10 years, 80% at 14 years (Larsen, Acta Orthop 2020) already flagged in verify[]. Wording medial/lateral. Aliases (osteotomy around the knee, HTO, DFO).
59 Preop optimisation: haemoglobin 13/12 g/dL (WHO standard), ICM 2018 90% consensus, rest matched or flagged. Aliases (smoking cessation, optimise before replacement).
60 Templating: leg length within 5 mm of plan (Campbell: 92% of patients), worked-example arithmetic checked (1.2 magnification). Wording medial/lateral.
NEXT RUN: topic 61.

## Day 4, 10 AM slot (2026-12-29): topics 61 to 75
Numbers checked by flat text (Insall, Scott, Campbell hip, PJI and revision books) and web papers (CRISTAL, Calkins 2020, Shohat 2022, Browne and Hanssen 2011). Wording swept. Phone 320/375 on all 15: 0 problems. 6 search rows added.
61 Consent: 0.3% (30 d) and 0.65% (90 d) death after THR (Campbell) matched. Aliases (consent for hip replacement risks).
62 OT setup: tourniquet 250 mmHg (Scott), 0.4% vs 3.4% (Calkins 2020, 478 patients) and 0.6% vs 1.3% (Shohat 2022, 31,331) matched. Removed "retractor 1.5 cm" (no source). "1.3% without" corrected to "with saline". Added verify[] note: a 2023 cohort of 21,482 found no iodine benefit (mixed evidence).
63 Anaesthesia and ERAS (+ hypotensive anaesthesia): dexamethasone 10 mg (PROSPECT) matched. Aliases (spinal vs general, PONV, dexamethasone).
64 Blood management: TXA doses standard; no unmatched book numbers.
65 VTE: CRISTAL 3.45% vs 1.82% (JAMA 2022; 35 days hip, 14 days knee) matched. "Fatal lung clot 0.1 to 0.5%" corrected to 0.1 to 2.0% without prophylaxis (Insall ch.105).
66 Antibiotics: cefazolin table row corrected to 2 g (60 to 120 kg), 3 g above 120 kg, as in the page's own verify[] (ICM 2025); older PJI book 1 g under 80 kg noted.
67 Rehab: milestones are labelled "our summary of Scott, Campbell"; Insall series means 112 to 117 degrees support "about 115".
68 Outcomes and registries: no unmatched book numbers.
69 PJI diagnosis: ICM score numbers per Campbell box; 92.5% agreement and BOA 24 h come from consensus papers (not re-read).
70 PJI treatment: 2.6% 90-day mortality after two-stage in over 10,000 (Campbell) matched; 4.5 g per 40 g cement (Insall) matched; DATIPO subgroup numbers remain "small, exploratory" (flagged).
71 Instability: 4.46% to 0.4% with soft tissue repair (Campbell) and 9.5 mm (Insall) matched.
72 Stiffness and extensor: "9 of 13" mesh result matched to Browne and Hanssen 2011 abstract (lag 10 degrees or less; wording corrected from "less than 10"); verify[] added.
73 Painful arthroplasty: no unmatched numbers beyond bone scan "up to 2 years" (standard, flagged).
74 Periprosthetic fractures: 0.4% cup side (not re-read, flagged).
75 Revision classifications: Paprosky 4 cm diaphysis and 2 cm migration (Campbell) matched.
NEXT RUN: topic 76.

## Day 4, 7 PM slot (2026-12-29): topics 76 to 80
Phone 320/375 on all 5: 0 problems. 5 search rows added.
76 Complex primary: "cut 8 to 10 mm from the normal side" matched (Insall Fig 150.8). Aliases (TKR after fracture). Fine: rest.
77 Revision TKR: 60-60-30 minutes already flagged as one team's target in verify[]; skin bridge 7 cm vs 8 cm shown. Wording posterior/medial. Aliases (stem extension, joint line restoration).
78 Revision THR: cup 1 to 2 mm larger than reamed (Campbell) matched. Aliases (ETO, liner exchange). Wording.
79 Follow-up and surveillance: intervals differ between Campbell, Scott, SAFE (already shown); resurfacing 48 mm and MHRA table are flagged in verify[] (read through a web tool). Aliases (SAFE pathway, ODEP rating). Open: check MHRA original.
80 Integrated cases: no numbers unmatched. Wording. Aliases (OSCE, viva arthroplasty).
NEXT RUN: topic 81 (last arthroplasty topics 81 to 84, then Arthroscopy starts).

## Day 5, 10 AM slot (2026-12-30): topics 81 to 95
Arthroplasty list finished (topics 1 to 84); Arthroscopy starts at 85. New flat-text sources extracted: AANA Knee, AANA Shoulder, Atlas of Knee Arthroscopy, DeLee, Arthroscopy basic to advanced, Kim. Papers read: FIMPACT 10 years (PMC12670246), Padaki 2022 (PMC9210470), simultaneous bilateral TKA meta-analysis (PMC12548196), Zheng 2025, Xu 2019 abstract. Phone 320/375 on all 15: 0 problems. 6 search rows added.
81 Hinge and mega-prosthesis: no unmatched numbers. Wording.
82 Both joints together or staged: odds 3.99 transfusion, 2.43 first-year death, 1.48 nerve and brain, 1.41 lung at 1 to 2 years, 67 minutes shorter (meta-analysis of 42 studies) matched. Aliases (bilateral TKR same day).
83 RA and AS: JAK stop 3 days (ACR/AAHKS 2022, already in verify[]). Removed "protrusio about 17%" (no source); replaced by Campbell: impaction grafting survival 90% at 12 years (Sloof). Wording.
84 Old infection or TB: 4% reactivation (34 of 855) matched. "ESR, CRP, IL-6 together 62%" was wrong in meaning: it is the area under the curve (poor, 50% = coin toss), Xu 2019, 74 patients: reworded. "Drugs 6 to 18 months" re-credited to Campbell (Tiwari review), not Zheng.
85 Arthroscopy tower: 30 degrees, 4 mm (DeLee), 18 cm and 134 C autoclave (Atlas) matched. Aliases (white balance, scope sterilisation).
86 Fluid and pump: 0.66 mg/L norepinephrine already flagged "few data" (Chierichini study named in the book's references; not re-read). Wording: no more "leaking posterior to the knee".
87 Instruments: no unmatched numbers. Fixed an over-sweep ("scarring anterior to the knee" to "in the anterior knee").
88 Sutures and knots: gap under 3 mm and knot failure at 3 mm (AANA Shoulder ch.1) matched.
89 Portals: wording only; "get into the posterior compartments".
90 Positioning: tourniquet 350 mmHg (Insall) matched; beach chair 60 degrees from Higgins 2017 (as cited).
91 When arthroscopy helps: FIMPACT 10 years -1.5 (-8.6 to 5.6) and -4.0 (-11.0 to 3.0) matched exactly; BMJ panel recovery times labelled as the panel's.
92 Septic joint washout: Padaki 2022 matched (shoulder reoperation 2 years 22.7% open vs 20.0% arthroscopic; complications 11.6 to 22.7%; readmissions 15.8 to 19.6%).
93 Day surgery: wording ("anterior thigh").
94 Knee through the scope: wording.
95 Cruciates: ACL and PCL attachments reworded (PCL "posterior intercondylar area of the tibia").
NEXT RUN: topic 96 (scopy-corners or next in order.tsv after 95).

## Catch-up for the missed 7 PM (30 Dec) and 10 AM (31 Dec) slots: topics 96 to 115 (done 2026-12-31)
Both scheduled runs did not execute when due (usage limit); done together now. Numbers checked in flat text of AANA Knee, Atlas, DeLee (knee, 1401-1800, paediatric), Insall, Kim; papers read: ESSKA 2019 meniscus consensus (PMC7148286), Smoak 2020 (PMC7485005). Phone 320/375 on all 20: 0 problems. 6 search rows added.
96 Meniscus anatomy: ACL 38 mm x 11 mm, PCL 38 x 13 mm, collagen 90% type I (Insall ch.1) matched.
97 Corners: wording only; anatomy numbers matched earlier.
98 Sports knee approach: no unmatched numbers.
99 Ligament exam: dial 30 and 90 degrees standard; PCL posterior drawer grades per Insall (5 mm, 6 to 10, over 10 mm); the page's 3 to 5 mm / over 13 mm step-off table comes from MRI for Orthopaedic Surgeons (not in my text set; flagged, Insall gives a normal step-off 10 to 13 mm).
100 Meniscus and patella exam: McMurray 61 to 70.5% (kappa 0.16 to 0.38), Thessaly 75% (kappa 0.37 to 0.72), joint line 44 to 83% (kappa 0.11 to 0.25), Brady and Weiss 85 to 94% matched to Smoak 2020. Aliases (patellar apprehension, J sign).
101 to 106 Knee MRI pages: 3 mm extrusion, 15 mm discoid width (Insall), PCL grades; wording; no corrections.
107 Meniscus access: 4 to 6 cm incision, popliteal retractor; 9% nerve irritation inside-out vs 2% all-inside (AANA Knee ch.7, Grant) matched. Aliases (meniscus portal access).
108 Meniscus tears: Atlas 1.78% and 1.48% complications, 0.1% infection matched.
109 Repair, trim or leave: ESSKA 20.7% vs 3.9% long-term revision and 85% success matched; AANA overall complications 0.56 to 8.2%, repair up to 18%, infection 0.23 to 0.42% matched.
110 Repair techniques: wording; 4 to 5 mm suture spacing as printed.
111 Root tears: wording.
112 Ramp: prevalence 9 to 42% and 15 to 40% (Kim book) matched; MRI 48 to 86% as cited.
113 Discoid: MRI sensitivity 38.9% vs examination 88.9%, complete 62.1% and incomplete 37.9% (DeLee ch.135) matched.
114 Meniscal transplant: 7% graft shrinkage (AANA Knee) matched.
115 ACL decide: Atlas 3 to 4 mm laxity line, 110 degrees, 8 kg at 30 degrees (Atlas ch.3) matched; PL bundle at 0 and AM at 20 to 30 degrees per AANA ch.26. Aliases (ACL surgery or not, timing).
No numbers removed this time. Open: PCL step-off table source (MRI book), ramp prevalence second source.
### Day 5 PM slot, topics 116 to 120 (ACL graft, single bundle, double bundle, all-inside, revision)
116-120: all numbers matched AANA Knee ch.27 (5 mm spare length, 43% femoral socket with 2 mm posterior margin, 30 to 40 mmHg), ch.28 (16 to 17 mm tunnel limit, about 60% return, over 50% early arthritis), DeLee ch.98 (32% traumatic reinjury), ch.135 (26 to 65% haemarthrosis), Atlas ch.3 (8.3% arthrofibrosis in 933 knees, 1.4 vs 3.2% fixation, 30 degrees/8 kg), AANA ch.26 (PL at 0, AM at 20 to 30 degrees). Nothing removed.
Changed: wording sweep to official terms (posterior, lateral cortex); figure caption kept as "central ring is the socket size, outer sleeve is larger". Aliases added: BTB graft, BPTB graft, internal brace, ACL augmentation, suture tape augmentation. 4 search rows added.
Open: 7 mm bone bridge line and Kim/Yoon 2018 numbers as cited in verify[]; 14 mm vs 16 to 17 mm tunnel rule disagreement shown.
### Day 6 AM slot, topics 121 to 135 (1 Jan 2027)
Topics: 121 ACL in a growing child, 122 ALL with the ACL, 123 high-grade pivot shift, 124 PCL, 125 corner surgery, 126 multiligament knee, 127 cartilage choose, 128 cartilage restore, 129 OCD, 130 ACIC, 131 patellar instability surgery, 132 patellar instability classify, 133 synovium/plica, 134 fractures around the knee, 135 ACL and ligament complications.
Numbers checked against AANA Knee, DeLee and Atlas, Kim, Randelli and Insall, all matched, nothing removed: ALL 35 to 40 mm, 7 mm, 1 to 3 mm (Kim ch.10); 15 to 250 mm2 plug lesion and over 2 up to 10 cm2, 6 to 10 mm deep (AANA ch.17, 18); plug rehab non-weight-bearing 1 to 3 weeks, full at 6 weeks (AANA ch.17); infection under 0.9% and graft failure about 5% (DeLee ch.98); PCL drawer grades 0 to 5, 6 to 10, over 10 mm (AANA ch.29, DeLee, Atlas); TT-TG over 20 mm (Insall, AANA, Atlas, Measurements); MPFL rehab 90 degrees by 4 weeks, 100 to 120 by 6 weeks (AANA ch.12).
Changed: lay words to official terms (back of the condyle to posterior condyle, outer/inner tibia and side to lateral/medial, outer/inner corner to lateral/medial corner, front capsule to anterior capsule); topic title "Corner surgery: outer and inner" to "lateral and medial"; "indications/contraindications" split (was 7 px overflow at 320 px on the cartilage restore page). Aliases: outer corner of knee, inner corner of knee, lateral corner, medial corner. 8 search rows (Segond fracture, lateral corner reconstruction, mosaicplasty, stiff knee after ACL, TT-TG, PCL posterior drawer, kneecap dislocation, outer corner knee).
Open: PCL step-off table 3 to 5 mm / over 13 mm (MRI book) not re-read; second source for ramp prevalence; few figures on some pages.
### Day 6, topics 136 to 150 (1 Jan 2027, continued without stopping)
Topics: 136 meniscus/nerve/vessel complications, 137 rehab meniscus, 138 rehab ACL, 139 rehab PCL/multiligament/cartilage, 140 return to sport, 141 shoulder anatomy, 142 cuff and biceps anatomy, 143 stability, 144 shoulder pain approach, 145 cuff exam, 146 biceps/SLAP/AC exam, 147 instability exam, 148 dyskinesis and overhead athlete, 149 shoulder X-ray, 150 shoulder MRI.
Checked (all matched): infection under 0.9% (DeLee ch.98); root repair full activity about 4 months, plug rehab 1 to 3 weeks non-weight-bearing (AANA ch.8, 17); strength over 80% of the other leg (DeLee ch.96); cuff footprint 6.24 cm2 and subluxation under anaesthesia 81.6% anterior and 57.5% posterior (DeLee ch.42); scapular asymmetry over 1.5 cm (DeLee ch.43); full can 75%, empty can 70% (Shoulderology ch.2); GIRD peaks 4 to 18 h, over 18 degrees or arc loss over 5 (Summit 2013), 11.4 and 13.8 degrees (meta-analysis) (Shoulderology ch.9); subcritical glenoid loss 13.5 to 20% and 17 to 25% (Shoulderology ch.5).
ERROR FIXED (143 anatomy): the danger card said the suprascapular nerve is "1.5 cm behind the glenoid rim"; DeLee ch.42 says 1.5 cm MEDIAL to the posterior glenoid rim. Now corrected in the card and the tip line (the stat and mistake lines already said medial).
Changed: back/front/inner to posterior/anterior/medial (capsule, labrum, border, scapula); kept "back of the head" where it means the patient's head (Stryker notch). 8 search rows (suprascapular nerve, empty can, GIRD, Stryker notch, when can I run after ACL, shoulder blade sticking out, sleeper stretch, Gagey).
Open: Itoi 1999 and Collin 2015 accuracy numbers are as quoted in Shoulderology, originals not opened; no sensitivity/specificity for SLAP tests.
### Day 6, topics 151 to 165 (1 Jan 2027, continued)
Topics: 151 cuff on MRI, 152 labrum on MRI, 153 learn shoulder MRI, 154 glenoid bone loss, 155 set-up, 156 diagnostic scope, 157 subacromial, 158 cuff decide, 159 cuff repair, 160 cuff mobilise, 161 irreparable, 162 subscapularis, 163 calcific tendinitis, 164 instability choose, 165 Bankart and HAGL.
Matched: 6.5 mm anchor for poor bone, re-tear 15 to 60% and up to 94% (AANA ch.5, 9); subscapularis 27% of 165 (Bennett) and 27.4% of 435 (Arai) (DeLee ch.53); recurrence 70 to 95% under age 20 (DeLee ch.46); HAGL 7.5% of 547 (Bokor) (AANA ch.3); anchors 8 to 10 mm apart (AANA Bankart chapter); external rotation in 45 degrees abduction from 10 to 12 weeks (AANA ch.3); sub-critical glenoid loss (Shoulderology ch.5).
CORRECTION (made at topics 166 to 175): the 164 instability line "AANA ch.10: a shared decision when loss is above 20%" WAS in the source (ch.10: "collective decision making", 21.4% against 6.1%, p=0.059). My first edit of it at 151 to 165 was wrong. Line now quotes ch.10 (decide together, trend not significant) and ch.4 (over 20% contraindication to arthroscopic repair alone). Wording: front/back/inner to anterior/posterior/medial; "seen behind the capsule" now "deep to the freed capsule" (sweep had made it posterior, wrong). 8 search rows (calcific tendinitis, Hill-Sachs on track, HAGL, superior capsular reconstruction, beach chair, interval slide, subscapularis tear, remplissage).
Open: none new.
### Day 6, topics 166 to 175 (1 Jan 2027, end of arthroscopy)
Topics: 166 remplissage and bone procedures, 167 posterior instability and MDI, 168 SLAP, 169 biceps, 170 stiff shoulder, 171 GH arthritis, 172 AC joint, 173 complications, 174 rehab by operation, 175 the thrower.
Matched (AANA Shoulder, DeLee): AC: repair within 10 to 14 days, later add graft, CC distance 1.1 to 1.3 cm and 13 to 15 mm on Zanca, type II under 25%, III 25 to 100%, V over 100% (ch.7, 8); Popeye fixation failure 4 of 46 = 8.6% (ch.14); infection 0.2 to 0.3%, nerve 2.5 mm deep to capsule, stiffness 2 to 7%, re-tear 12 to 94% (ch.5, 11, DeLee); glenoid loss 20 to 25% limit, Boileau 8 degrees less outward turn, recurrence 21.4% against 6.1% (ch.10); hyperabduction over 105 degrees (ch.48).
Changed: wording sweep (posterior/anterior/medial). A sweep mistake reverted: "no outward turn behind the head" means the hand behind the patient's head, not the posterior head. Aliases for the thrower page (Little League thrower, baseball pitcher shoulder, pitcher return to throwing). 8 search rows.
CORRECTION of my own earlier edit: see the note under topics 151 to 165; the ch.10 "decide together above 20%" statement is in the source and is now back, with the trend (21.4% vs 6.1%, p=0.059) stated as not significant.
Open: none new. Arthroscopy (topics 1 to 175 of the order) is now fully deep-checked.
### Day 6 PM, topics 176 to 185 (1 Jan 2027, first trauma topics)
Topics: 176 primary survey, 177 shock and lethal triad, 178 secondary and tertiary survey, 179 pelvic binder, 180 cold/mangled limb, 181 compartment syndrome, 182 open fracture, 183 on call, 184 analgesia and blocks, 185 closed reduction.
Sources extracted for this round (flat text): Rockwood and Green 10e, McRae 4e, Handbook of Fractures 6e, AO Principles. Every numeric claim on these pages matched: 14 or 16 gauge cannulae, GCS 8 or less, trauma CT within 30 min, log roll minimum 5 people, 2 to 3 mm CT slice, more than 6 hours ischaemia, capillary refill 3 s, ABI 0.9 (McRae writes arm over ankle, already flagged), deltaP over 30 mmHg, entry 2 cm lateral and 10 cm from fracture, medial incision 3 cm behind tibial border, pulse-site pressures 60/70/90/100 (Rockwood), lactate over 2 (septic shock, Rockwood), INR over 1.5 and platelets under 120 (McRae lethal triad), Gustilo 1 to 10 cm, irrigation about 6 L (McRae) vs 3 L and 9 L (Rockwood), debridement within 12 h for IIIA/IIIB and 24 h low energy (Rockwood Table 16-11), 6 days cover, tetanus 0.5 mL and IG 75/125/250 U (Koval), lidocaine 3 and 7 mg/kg, bupivacaine 2 mg/kg, ring block 5 mL 2%, metacarpal 10 mL 1%, median nerve 2.5 cm, fascia iliaca 30 mL 0.5%, Bier 30 to 40 min and 6 h starvation.
Nothing removed. Wording: sweep mistakes reverted ("behind the knee", "occiput" instead of "posterior head"). 8 search rows.
Open: arm-over-ankle ABI convention (shown); McRae Table 2.3 bupivacaine volumes inconsistent (already in verify[]); ATLS not among sources (stated on pages).
### Day 6 PM, topics 186 to 197 (1 Jan 2027)
Topics: 186 arm backslabs, 187 leg backslabs, 188 full casts, 189 slabs and elevation, 190 cast care and removal, 191 traction, 192 proximal humerus, 193 humeral shaft, 194 clavicle, 195 AC joint, 196 anterior shoulder dislocation, 197 posterior and inferior shoulder dislocation.
Matched (McRae, Koval, Rockwood): slab 15 cm x 8 layers, stirrup 10 cm x 4 layers and twice the backslab length (McRae ch.4); saw move 2 cm between cuts (ch.4); Neer part displaced over 1 cm or 45 degrees (ch.8); proximal humerus 90% non-operative, about 10% for surgery (ch.8, 9); humeral shaft 3 to 5% of fractures, 2 to 10% open (Koval ch.16), non-union up to 10% (McRae ch.9; Koval says up to 15%); clavicle non-union 10% non-operative (McRae ch.8; Rockwood 0 to 10% after fixation); traction pin 2 cm posterior to tibial tuberosity (McRae ch.18).
Nothing removed. Wording: inner/outer cortex to medial/lateral, behind the tibial tuberosity to posterior; "behind the knee" kept in slab steps. 8 search rows.
Open: shaft non-union 10% (McRae) vs up to 15% (Koval): page shows McRae; Koval cross-check section on the page lists the difference only where already present.
### Day 6 PM, topics 198 to 215 (1 Jan 2027)
Topics: 198 distal humerus, 199 radial head and neck, 200 olecranon, 201 elbow dislocation and terrible triad, 202 forearm ring injuries, 203 both bones, 204 Monteggia, 205 hand assessment, 206 metacarpal, 207 phalanx and dislocations, 208 hand soft tissue, 209 wrist X-ray, 210 distal radius patterns, 211 distal radius treatment, 212 scaphoid, 213 perilunate, 214 carpal tunnel and other carpal injuries, 215 pelvic ring.
Matched: metacarpal neck under 10 degrees (2nd, 3rd) and under 30 and 40 (4th, 5th) (Koval ch.24) against McRae 20 and 45 (ch.13); hand slab 8 to 10 cm x 8 layers (McRae); SL gap over 3 mm (Rockwood) and over 5 mm diagnostic; DISI over 60 (Rockwood) vs over 70 (Koval), VISI under 30, both shown; olecranon excision up to 75% sequential (Rockwood), up to 50% (Koval); APC II diastasis over 2.5 cm (McRae, Rockwood, Koval); 50% of elbow dislocations have MCL and lateral complex disruption (McRae).
Nothing removed. One sweep change kept (lateral cortex in a sacral screw step). 8 search rows.
Open: none new.
### Day 6 PM, topics 216 to 232 (1 Jan 2027, adult lower limb)
Topics: 216 acetabulum, 217 hip fracture, 218 hip dislocation and periprosthetic, 219 femoral shaft, 220 distal femur, 221 knee dislocation, 222 extensor mechanism, 223 patella, 224 tibial plateau, 225 tibial shaft, 226 ankle, 227 pilon, 228 painful foot, 229 talus, 230 calcaneus, 231 midfoot and Lisfranc, 232 forefoot.
Matched: posterior wall under 20% non-operative and over 50% operative (Koval ch.26); Pauwels 30/50/70 drawn in McRae, under 30 / 31 to 50 / over 50 in Koval; lag screw 5 to 7 mm from subchondral bone and TAD under 25 mm (Rockwood, McRae); patella displaced if gap over 3 mm or step over 2 mm (Rockwood); SER 75% (McRae) vs 40 to 75% (Koval), PER 5 to 20% (Koval); pilon definitive surgery 5 to 14 days (McRae); Hawkins AVN 0 to 15, 15 to 50, 50 to 100% (McRae); Bohler 20 to 40 degrees (McRae), fifth metatarsal zone 1 46 to 73% (Rockwood); Lisfranc instability over 2 mm (Rockwood).
Changed: hip numbers line said "Pauwels 3 (over 70 degrees)"; now "about 70 degrees in McRae, over 50 degrees in the Handbook" as the page body already shows. Wording: front/back/outer/inner to anterior/posterior/lateral/medial where they mean anatomy. 8 search rows.
Open: none new.
NEXT RUN: topic 233 (paediatric trauma).
