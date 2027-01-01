import { dodont, facts, pack, quickFig, sequence } from './kit';
import { MCRAE_FIG } from '../courtesy';

export const traumaStrappingExtra = pack({
  id: "trauma-strapping-extra-guide", title: "Strapping and Bandaging: Chest, Ball Bandage, Crepe and Cramer Wire", place: 'traumaCasts', updated: '2027-01-01',
  summary: "Draft notes for chest strapping, ball bandaging, crepe bandage rules, Gamgee, tincture benzoin and a Cramer wire splint",
  aliases: ["chest strapping", "ball bandaging", "gamgee", "tincture benzoin", "cramer wire splint", "ladder splint", "crepe bandage", "bandaging rules"],
  badges: ['Draft, source to confirm'],
  basis: 'Written from general orthopaedic clinical knowledge on 1 Jan 2027 because no opened book or guideline gave steps for these items. Source to confirm: every line is flagged. No doses, sizes, weights or angles are given. Consultant to verify before clinical use',
  tagline: "Bandage rules: distal to proximal, even pressure, half overlap, leave fingers or toes visible.",
  stats: [['Draft', 'Clinical-knowledge page, source to confirm', 'info', "Clinical knowledge, source to confirm."]],
  look: [["Rib pain, a hand or foot wound dressing that needs a ball bandage, or a temporary limb splint in the ward or casualty.", "Clinical knowledge, source to confirm."]],
  act: [["Bandage from distal to proximal, half overlap, even pressure. Keep the tips of fingers or toes visible to check circulation.", "Clinical knowledge, source to confirm."]],
  flags: [["Tight bandage or strapping can cause ischaemia or hide compartment syndrome. Chest strapping can restrict breathing, so many units avoid it.", "Clinical knowledge, source to confirm."]],
  numbers: ['No numbers given: source to confirm'],
  key: [["Check the tips after every bandage. If in doubt, take it off and reapply.", "Clinical knowledge, source to confirm."]],
  glance: [
    sequence("Bandage in order", "Clean and dress the wound", "Padding over bony points", "Start at the distal end", "Half overlap each turn", "Even pressure", "Check the tips"),
    dodont(["Half overlap", "Leave fingers or toes visible", "Check circulation"], ["Apply tight", "Bandage from proximal to distal", "Forget to recheck"])
  ],
  mistakes: [
    ["Bandage too tight", "Ischaemia and swelling below it.", "Check the tips and refill after every bandage."],
    ["Chest strapping on an elderly patient", "Restricted breathing and chest infection.", "Follow unit protocol and prefer analgesia and breathing exercises."],
    ["Ladder splint without padding", "Pressure sores and skin damage.", "Pad the wire and the limb."]
  ],
  from: 'General orthopaedic clinical knowledge, draft.',
  refs: ['clinical-draft-1jan', 'mcrae4-ch4'],
  verify: ['Source to confirm: written from clinical knowledge, not from an opened source. Compare with your unit protocol and a textbook before use.', 'The figure is a related sourced figure, not a picture of every item on this page.'],
  parts: [
    { id: "rules", title: "Bandage rules, Gamgee and benzoin", refs: ['clinical-draft-1jan'], blocks: [
      quickFig('tr-sling-broad', 'Related figure: broad arm sling, the base for arm and chest strapping.', MCRAE_FIG(4, 'Closed management of fractures', '4.21', '77')),
      facts(
        ["Start distally and work proximally with half overlap and even pressure.", "Clinical knowledge, source to confirm."],
        ["Gamgee is a layer of cotton wool wrapped in gauze. It is used as padding under a bandage or splint.", "Clinical knowledge, source to confirm."],
        ["Tincture of benzoin is painted on the skin to make adhesive tape stick better. Do not put it on broken skin.", "Clinical knowledge, source to confirm."],
        ["Crepe bandage gives light support. It is not a splint.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "ball", title: "Ball bandage", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["A ball bandage wraps a hand or foot dressing in a rounded, even layer of cotton wool and bandage.", "Clinical knowledge, source to confirm."],
        ["Use it to hold a dressing in place and cushion the part. Keep the tips visible.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "chest", title: "Chest strapping", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Historically used for rib fractures. Current practice usually prefers good analgesia and breathing exercises because strapping restricts breathing.", "Clinical knowledge, source to confirm."],
        ["If a unit still uses it, follow its local protocol.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "cramer", title: "Cramer wire splint", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["A bendable ladder wire splint used for temporary splinting of a finger, hand or forearm.", "Clinical knowledge, source to confirm."],
        ["Pad it, shape it to the part, and bandage it in place. Check the tips after.", "Clinical knowledge, source to confirm."]
      )
    ] }
  ]
});
