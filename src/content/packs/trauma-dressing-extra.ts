import { dodont, facts, link, pack, quickFig, sequence } from './kit';

export const traumaDressingExtra = pack({
  id: "trauma-dressing-extra-guide", title: "Dressing Basics: Objectives, Layers, Antiseptics, Trays and Pus Culture", place: 'traumaCasts', updated: '2027-01-01',
  summary: "Draft notes for the objectives and layers of a dressing, Savlon, Dettol, surgical spirit, Cidex, cut-open tray and pus culture tube",
  aliases: ["objectives of dressing", "layers of dressing", "savlon", "dettol", "surgical spirit", "cidex", "cut open tray", "pus culture tube", "collawound", "collagen dressing", "air mattress", "ripple mattress"],
  badges: ['Draft, source to confirm'],
  basis: 'Written from general orthopaedic clinical knowledge on 1 Jan 2027 because no opened book or guideline gave steps for these items. Source to confirm: every line is flagged. No doses, sizes, weights or angles are given. Consultant to verify before clinical use',
  tagline: "A dressing has three layers: a contact layer, an absorbent layer and a fixing layer. Choose the antiseptic for the job.",
  stats: [['Draft', 'Clinical-knowledge page, source to confirm', 'info', "Clinical knowledge, source to confirm."]],
  look: [["Ward dressings, cut-open (I and D) trays, pus cultures and pressure care.", "Clinical knowledge, source to confirm."]],
  act: [["Clean hands, clean or sterile technique as needed, contact layer, absorbent layer, fix. Send pus for culture before antibiotics where possible.", "Clinical knowledge, source to confirm."]],
  flags: [["Do not use spirit or strong antiseptics on an open wound bed. They damage tissue.", "Clinical knowledge, source to confirm."]],
  numbers: ['No numbers given: source to confirm'],
  key: [["The dressing serves the wound: protect, absorb, keep moist or dry as needed, and allow inspection.", "Clinical knowledge, source to confirm."]],
  glance: [
    sequence("Dressing in order", "Hand hygiene", "Clean the wound", "Contact layer", "Absorbent layer", "Fixing layer", "Note the date and what was used"),
    dodont(["Label the culture tube with site and time", "Clean from clean to dirty", "Record the dressing"], ["Put spirit in an open wound", "Reuse a tray", "Leave wet gauze on"])
  ],
  mistakes: [
    ["Antiseptic into an open wound", "Tissue toxicity slows healing.", "Use it on the skin around the wound and saline in the wound."],
    ["Pus culture after antibiotics", "Lower yield.", "Send before starting antibiotics where possible."],
    ["Using a non-sterile tray", "Infection.", "Sterilise the tray and the instruments as per protocol."]
  ],
  from: 'General orthopaedic clinical knowledge, draft.',
  refs: ['clinical-draft-1jan', 'mcrae4-ch4'],
  verify: ['Source to confirm: written from clinical knowledge, not from an opened source. Compare with your unit protocol and a textbook before use.', 'The figure is a related sourced figure, not a picture of every item on this page.'],
  parts: [
    { id: "objectives", title: "Objectives and layers", refs: ['clinical-draft-1jan'], blocks: [
      quickFig('wcmiv-dress-salinegauze', 'Related figure: moist saline gauze dressing.', 'Courtesy: Wound Care Made Incredibly Visual!, 2nd ed. (Lippincott Williams & Wilkins, 2012), Moist saline gauze, p. 49.'),
      facts(
        ["Objectives: protect the wound, absorb exudate, keep the wound at the right moisture, support healing, allow inspection and give comfort.", "Clinical knowledge, source to confirm."],
        ["Layers: a contact layer against the wound, an absorbent layer above it, and a fixing layer such as bandage or tape.", "Clinical knowledge, source to confirm."],
        ["Dressing choice by wound type is on the dressings page and is linked, not repeated.", "Clinical knowledge, source to confirm."]
      ),
      link("/topic/wound-dressings", "Dressings")
    ] },
    { id: "agents", title: "Antiseptics and trays", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Savlon and Dettol are household antiseptic solutions used on intact skin or for cleaning around a wound, not inside a deep wound bed. Follow unit protocol for dilution.", "Clinical knowledge, source to confirm."],
        ["Surgical spirit cleans intact skin. It is not for an open wound.", "Clinical knowledge, source to confirm."],
        ["Cidex is a high-level disinfectant for instruments, not for the patient. Follow the manufacturer time and safety rules.", "Clinical knowledge, source to confirm."],
        ["A cut-open tray holds the sterile items for incision and drainage: scalpel, forceps, scissors, gauze and a drain or pack, as unit protocol lists.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "culture", title: "Pus culture tube", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Collect pus or a deep swab in the culture tube or bottle, label with patient, site and time, and send it to the lab soon after.", "Clinical knowledge, source to confirm."],
        ["Send before starting antibiotics where possible, and write the suspected organism or condition on the form.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "devices", title: "Collagen dressing and air mattress", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Collagen dressing (for example Collawound) is used on some slow-healing wounds. Use only as your unit and the product leaflet advise.", "Clinical knowledge, source to confirm."],
        ["An air or alternating-pressure mattress reduces pressure on high-risk skin. It supports pressure ulcer prevention but does not replace turning. The pressure ulcer page has the detail.", "Clinical knowledge, source to confirm."]
      ),
      link("/topic/pressure-ulcers", "Pressure ulcers")
    ] }
  ]
});
