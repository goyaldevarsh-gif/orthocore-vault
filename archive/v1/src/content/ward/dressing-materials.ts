import type { Topic, Section } from '../types';
import { DRAFT } from '../review';

/** One dressing = one card: what it is, what it is for, how to put it on, what goes wrong. */
function item(id: string, title: string, what: string, useFor: string[], apply: string[], pitfalls: string[], pearl?: string): Section {
  return {
    id, kind: 'management', title,
    quick: [
      { t: 'p', text: what },
      { t: 'list', items: useFor },
      { t: 'steps', title: 'How to apply', items: apply.map((a) => ({ title: a })) },
      { t: 'mistakes', items: pitfalls },
      ...(pearl ? [{ t: 'pearl' as const, text: pearl }] : [])
    ],
    refs: ['woundcare2011']
  };
}

export const dressingMaterials: Topic = {
  id: 'dressing-materials',
  dept: 'ward',
  title: 'Dressings Explained: One by One',
  summary: 'Each common dressing on one card: what it is, what it is for, how to put it on, and the mistakes that cause trouble.',
  aliases: ['dressing types', 'gauze', 'paraffin gauze', 'tulle', 'non adherent', 'hydrocolloid', 'hydrogel', 'alginate', 'foam', 'transparent film', 'silver dressing', 'negative pressure', 'NPWT', 'VAC', 'secondary dressing', 'primary dressing', 'skin barrier', 'steri strip'],
  tags: ['ward', 'wound care', 'dressing'],
  order: 4,
  review: {
    ...DRAFT,
    checkpoints: [
      'Application steps and change intervals for alginate, foam, hydrocolloid, hydrogel, moist saline gauze and transparent film are paraphrased from Wound Care Made Incredibly Visual, 2nd ed., Ch. 4 pp. 47 to 49. Follow your unit protocol and the manufacturer instructions.',
      'Cards for dry gauze, non-adherent contact layers, antimicrobial (silver, iodine) dressings, negative pressure therapy and compression are standard nursing and surgical practice, not paraphrased from a single cited page: consultant or wound-care nurse to confirm and add local product names.',
      'No dressing is a substitute for debridement, infection control, offloading or treating the cause.'
    ]
  },
  references: ['woundcare2011'],
  related: ['wound-dressing-selection', 'dressing-trolley', 'open-fractures'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'How to Think About Any Dressing',
      quick: [
        { t: 'list', items: [
          'Primary layer touches the wound; secondary layer covers and holds it. A dressing that is not what you think it is (wrong side up, no secondary layer) fails.',
          'A good dressing keeps the wound moist (not wet), absorbs drainage, conforms to the wound and is comfortable. Dry gauze on a granulating wound does the opposite.',
          'Choose by wound colour, drainage, depth, infection and the skin around it. See Choosing a Dressing.'
        ] },
        { t: 'link', topic: 'wound-dressing-selection', label: 'Choosing a dressing: wound colour and moisture' }
      ],
      refs: ['woundcare2011']
    },
    item('gauze-dry', 'Dry Sterile Gauze',
      'Woven cotton pad. Cheap and absorbent, but it sticks to the wound as it dries, and tears new tissue when removed.',
      ['Outer (secondary) absorbent layer over another dressing.', 'Closed, clean, dry incisions in the first days (per surgeon).', 'Cleaning and drying the wound with a gentle pat.'],
      ['Open the pack without touching the pad.', 'Place over the wound, wider than it on all sides.', 'Fix with tape or netting without tension.', 'Change when soiled, wet or per surgeon.'],
      ['Putting dry gauze directly on a granulating or draining wound (sticks, bleeds, painful).', 'Pulling it off dry: soak with saline first.', 'Leaving wet gauze in place: it macerates skin and breeds bacteria.']),
    item('non-adherent', 'Non-Adherent Contact Layer (Paraffin Gauze, Silicone)',
      'A thin mesh that sits on the wound and does not stick, with absorbent gauze on top. The mesh lets drainage pass into the secondary layer.',
      ['Skin grafts, donor sites, burns, fragile skin, split-thickness wounds.', 'Wounds where each dressing change must not tear new tissue.', 'Held with stretch gauze or netting when the skin is fragile.'],
      ['Cut to the size of the wound or a little larger.', 'Lay flat on the wound without wrinkles.', 'Cover with an absorbent pad (gauze or foam).', 'Fix with a bandage or netting rather than tape on fragile skin.'],
      ['Using it alone on a draining wound: it has no absorbency.', 'Paraffin-based tulle can clog with dried exudate if left too long.', 'Wrong side up on silicone meshes.']),
    item('saline-gauze', 'Moist Saline Gauze',
      'Gauze dampened with normal saline, wrung out, moulded into the wound; the classic wet-to-moist dressing.',
      ['Deep or cavity wounds that must be kept moist.', 'Wounds awaiting debridement or reconstruction.', 'Yellow (sloughy) wounds when a moisture-retentive dressing is not available.'],
      ['Moisten the gauze in normal saline and wring out the excess.', 'Mould it gently into the wound; guide it between opposing wound surfaces without packing tightly.', 'Protect the surrounding skin with a barrier or sealant.', 'Cover with dry gauze and fix; change often enough to keep it moist.'],
      ['Packing tightly: pressure damages the granulating bed.', 'Letting it dry out on the wound.', 'Wet gauze on intact skin around the wound (maceration).'],
      'The cavity should be filled loosely but completely, so no dead space remains.'),
    item('hydrogel', 'Hydrogel',
      'A water-rich gel (tube, sheet or impregnated gauze) that adds moisture and helps loosen dead tissue.',
      ['Dry or sloughy wounds that need moisture.', 'Painful wounds (it is soothing).', 'Light necrotic tissue to soften; dry eschar needs doctor-guided debridement.'],
      ['Apply a moderate amount of gel to the wound bed (or fill a cavity with the impregnated gauze).', 'Cover with a secondary dressing (gauze, film or foam).', 'Sheets: cut to overlap the wound by about 2.5 cm and apply like a hydrocolloid.', 'Change daily or as needed to keep the bed moist.'],
      ['Using it on a heavily draining wound (swamps it).', 'Gel smeared on healthy skin edges (macerates).', 'Leaving it on until it dries into a crust.']),
    item('hydrocolloid', 'Hydrocolloid',
      'An adhesive wafer that forms a gel over the wound when it takes up exudate; occlusive and waterproof.',
      ['Clean, shallow, low-to-moderate drainage wounds (granulating).', 'Protecting the skin and promoting moist healing; used as a skin barrier.', 'Not for infected or heavily draining wounds.'],
      ['Choose a clean, dry, pre-sized wafer or cut it to overlap the wound by about 2.5 cm.', 'Remove the release paper and apply, smoothing wrinkles, without stretching.', 'Hold it with your hand for a moment (body heat moulds it).', 'If taping the edges, use a skin sealant first; no tension.', 'Change every 2 to 7 days, or at once if painful, lifting or leaking.'],
      ['Using it on infected wounds or sinuses (traps bacteria).', 'Stretching it, so the edges lift and leak.', 'Forgetting the typical odour and yellow gel on removal, which is normal and is not pus.']),
    item('alginate', 'Alginate (Seaweed-Derived)',
      'A highly absorbent fibre dressing that turns into a gel; for heavily draining wounds and cavities.',
      ['Heavy exudate, deep wounds and cavities.', 'Some bleeding wounds (haemostatic effect).', 'Not for dry wounds.'],
      ['Apply to the wound surface (loosely in a cavity).', 'Cover with gauze or film as ordered and secure with tape or netting.', 'Heavy drainage: change once or twice daily for 3 to 5 days, then every 2 to 4 days as drainage falls.', 'Stop when drainage stops or the bed looks dry.'],
      ['Using it on a dry wound (sticks and dries it).', 'Cutting it larger than the wound (macerates edges).', 'Leaving it so long that fibres are left behind.']),
    item('foam', 'Foam',
      'A soft absorbent pad, often with a non-adherent wound side and a waterproof outer layer.',
      ['Light to heavy drainage on shallow and some deep wounds.', 'Pressure areas and cushioning.', 'Cavity forms exist for deeper wounds.'],
      ['Lay gently over the wound.', 'Secure with tape, netting or gauze if not self-adhesive.', 'Change when the foam no longer absorbs exudate.'],
      ['Using a dry or nearly dry wound under foam (it needs exudate).', 'Wrinkles or tight tape causing pressure injury.']),
    item('film', 'Transparent Film',
      'A thin, clear, waterproof membrane that lets water vapour through but keeps bacteria out; you can see the wound through it.',
      ['Over a clean, closed incision or a superficial wound; holds other dressings in place.', 'IV sites and skin protection.', 'Not for heavily draining or infected wounds.'],
      ['Choose a film to overlap the wound by 2.5 to 5 cm.', 'Lay it on gently without wrinkling or stretching, to avoid shear.', 'Press the edges firmly.', 'Change every 3 to 5 days depending on drainage, or when the seal fails.'],
      ['Stretching the film tightly (shear and skin tears).', 'Peeling it off rapidly: lift edges and stretch parallel to the skin.', 'Using it on a heavily weeping wound (pools).']),
    item('antimicrobial', 'Antimicrobial Dressings (Silver, Iodine)',
      'Dressings carrying silver or iodine to lower bacterial load on a colonised or locally infected wound.',
      ['Locally infected or heavily colonised wounds, short term, with proper infection management.', 'Burns and chronic wounds as per wound-care team.'],
      ['Follow the manufacturer: some need moistening with water or saline, never with saline for some silver types.', 'Apply, cover and secure as for the carrier type (foam, alginate, gauze).', 'Review after a limited period; stop when infection is controlled.'],
      ['Using for weeks without review.', 'Treating spreading cellulitis or sepsis with a dressing instead of antibiotics and debridement.', 'Using iodine on a patient with iodine allergy or thyroid disease without checking.']),
    item('npwt', 'Negative Pressure Wound Therapy (NPWT, "VAC")',
      'A foam or gauze filler sealed with an adhesive drape and connected to a pump that applies controlled suction.',
      ['Large, deep or open wounds, open fractures after debridement, diabetic wounds, pre-graft.', 'Reduces oedema and draws the wound edges together.'],
      ['Debride the wound and control bleeding first.', 'Cut the foam to fit the wound, filling dead space without overpacking; protect edges and exposed tendons or vessels with a non-adherent layer.', 'Seal with drape, make a hole for the pad, connect to the pump and set the pressure as prescribed.', 'Check seal and canister; change per protocol.'],
      ['Using it over untreated infection, necrotic tissue or exposed vessels.', 'Leaving foam behind in the wound (count pieces in and out).', 'Losing the seal (alarm ignored) and not checking for bleeding.'],
      'Record the number of foam pieces placed and removed at every change.'),
    item('pressure-bandage', 'Padding and Pressure Bandage (Robert Jones, Elastic)',
      'Layers of soft padding with firm crepe or elastic bandage that apply even pressure and immobilise the part.',
      ['Reducing swelling after trauma and surgery.', 'Venous disease (only after arterial assessment).', 'Temporary support before a cast or splint.'],
      ['Check pulses and sensation first.', 'Pad from the toes (or fingers) upward, with even padding over bony points.', 'Apply bandage with 50% overlap, even tension, leaving toes or fingers visible.', 'Recheck colour, warmth, sensation and capillary refill within an hour and during the first day.'],
      ['Tight bandage causing compartment syndrome or pressure injury.', 'Ignoring toe or finger colour and pain.', 'Compression on a limb with poor arterial supply.']),
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A patient has a deep, heavily draining cavity wound after drainage of an abscess. Which dressing fits best as the primary layer?', options: ['Dry gauze', 'Alginate (loosely filled, with a secondary layer)', 'Transparent film', 'Hydrogel sheet'], answer: 1, explain: 'Alginate absorbs heavy exudate and conforms to cavities; change interval follows the drainage.' },
          { q: 'A hydrocolloid on a heel pressure injury is lifting at the edge and leaking on day 2. What do you do?', options: ['Tape it down more tightly', 'Change it now: it has failed, and it should also be changed immediately if painful', 'Leave it for 7 days', 'Add a second wafer on top'], answer: 1, explain: 'Hydrocolloid is changed immediately when it no longer adheres or leaks.' },
          { q: 'You are applying a transparent film over a clean closed incision. What is correct?', options: ['Stretch it tight so it cannot wrinkle', 'Lay it on without stretching and press the edges, overlapping 2.5 to 5 cm', 'Cut it smaller than the wound', 'Apply wet'], answer: 1, explain: 'Stretching creates shear forces and skin damage.' },
          { q: 'During NPWT dressing change you removed three foam pieces; the chart says four were placed. What is the safe action?', options: ['Ignore, one piece will absorb', 'Stop and find the missing foam before closing; record counts', 'Apply a larger dressing', 'Use gauze instead'], answer: 1, explain: 'Retained foam is a recognised complication; count in and out.' },
          { q: 'After a Robert Jones bandage the toes are cold with delayed capillary refill and increasing pain. What now?', options: ['Wait until morning', 'Loosen or remove the bandage and reassess for compartment syndrome', 'Add more padding', 'Elevate only'], answer: 1, explain: 'Pain with poor perfusion after compression is an emergency until proven otherwise.' }
        ] }
      ]
    }
  ]
};
