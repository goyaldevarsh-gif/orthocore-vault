import { facts, how, link, p, pack, quickFig, warn, dodont, sequence } from './kit';
import { MCRAE_FIG } from '../courtesy';

export const traumaGutterSplint = pack({
  id: 'ortho-ulnar-gutter-guide', title: 'Ulnar Gutter Splint: Steps for 4th and 5th Metacarpal and Finger Fractures', place: 'traumaCasts', updated: '2026-12-31',
  summary: 'Indications, equipment, positioning, step-by-step application, aftercare and the fight bite warning for an ulnar gutter splint',
  aliases: ['ulnar gutter splint', 'gutter splint', 'boxer fracture splint', 'fifth metacarpal splint', 'little finger splint', 'ring finger splint', 'radial gutter splint', 'hand splint', 'fight bite', 'metacarpal neck splint'],
  badges: ['MSD Manual', 'McRae ch. 13'],
  basis: 'MSD Manual Professional (ulnar gutter splint), opened 31 Dec 2026, plus McRae 4e Fig 13.11 for the hand position. Source to confirm: web source, not a textbook. The radial gutter splint is not described in any opened source and is not written here',
  tagline: 'MCP joints at 70 to 90° flexion, IP joints slightly flexed, wrist 10 to 20° extension, thumb, index and middle left free. Check for a fight bite first.',
  stats: [
    ['70 to 90°', 'MCP flexion of 4th and 5th fingers', 'op', 'MSD Manual.'],
    ['10 to 20°', 'Wrist extension', 'info', 'MSD Manual.'],
    ['8 to 10', 'Layers of splinting material', 'info', 'MSD Manual.']
  ],
  look: [['4th or 5th metacarpal fractures, angulated or unstable proximal and middle phalanx fractures of the 4th and 5th fingers, distal ulna fractures.', 'MSD Manual.']],
  act: [
    ['Pad between the 4th and 5th fingers, then wrap around both.', 'MSD Manual.'],
    ['U-shaped splint around the dorsal and volar sides of the 4th and 5th fingers, hand and wrist.', 'MSD Manual.'],
    ['Hold the position until the material hardens.', 'MSD Manual.']
  ],
  flags: [['A laceration over an MCP joint after a punch may be a fight bite from a tooth. It needs urgent orthopaedic consultation and infection precautions.', 'MSD Manual.']],
  numbers: ['MCP 70 to 90°, IP slight flexion', 'Wrist 10 to 20° extension', '5 cm padding, 7.5 cm splint, 5 cm elastic'],
  key: [
    ['Keep the thumb, index and middle fingers out of the splint.', 'MSD Manual.'],
    ['The splint runs from the DIP joints of the 4th and 5th fingers to mid-forearm on the ulnar side and ends just below the elbow.', 'MSD Manual.'],
    ['Do not wrap the padding or the elastic bandage too tightly.', 'MSD Manual.']
  ],
  glance: [
    sequence('Ulnar gutter splint in order', 'Check for a fight bite wound', 'Stockinette from MCP to mid-forearm', 'Pad between the 4th and 5th fingers', 'Pad hand and forearm, half overlap', '8 to 10 layers of splint, wet, laid in a U', 'Wrap with elastic bandage', 'Hold the position until hard', 'Check circulation and movement'),
    dodont(['Hold MCP at 70 to 90° while it sets', 'Smooth with palms', 'Check capillary refill and sensation'], ['Include the thumb, index or middle fingers', 'Wrap too tight', 'Miss a tooth wound over the knuckle'])
  ],
  mistakes: [
    ['Missing a fight bite', 'A tooth wound over the MCP joint infects the joint.', 'Look at every knuckle laceration after a punch (MSD Manual).'],
    ['Splinting the MCP joints straight', 'The collateral ligaments stiffen.', 'Hold 70 to 90° flexion while the material sets (MSD Manual).'],
    ['Padding or bandage too tight', 'Pressure sores, nerve damage, compartment syndrome.', 'Firm, not tight (MSD Manual).']
  ],
  from: 'MSD Manual; McRae 4e ch. 13.',
  refs: ['merck-ulnar-gutter', 'mcrae4-ch13'],
  verify: ['Source to confirm: web source, no book source found. Radial gutter splint steps were not found in an opened source and are not written.', 'The figure is McRae 13.11, the position of safety for the hand, used here for the MCP flexion position. It is not a gutter splint figure.'],
  parts: [
    { id: 'steps', title: 'Step by step', refs: ['merck-ulnar-gutter', 'mcrae4-ch13'], blocks: [
      quickFig('mcrae-13-11-position-of-safety', 'Position of safety of the hand: MCP joints flexed, IP joints straight, wrist extended. The gutter splint holds a similar position for the 4th and 5th fingers.', MCRAE_FIG(13, 'Hand', '13.11', '286')),
      facts(['Equipment: stockinette from MCP to mid-forearm, 5 cm roll padding, 7.5 cm plaster or fibreglass splinting material, 5 cm elastic bandage, shears, lukewarm water, towels, gloves.', 'MSD Manual.']),
      how(
        ['Stockinette', 'From mid-forearm to the metacarpals.', 'MSD Manual.'],
        ['Pad between the fingers', 'Place padding between the 4th and 5th fingers, then wrap around both.', 'MSD Manual.'],
        ['Pad the rest', 'From the MCP joint to mid-forearm, slightly past the splint area, half overlap. Smooth and tear away excess.', 'MSD Manual.'],
        ['Measure the splint', 'From the 4th and 5th DIP joints along the ulnar side to mid-forearm, slightly shorter than the padding, ending just below the elbow.', 'MSD Manual.'],
        ['Build the layers', '8 to 10 layers of plaster by folding, or one cut piece of prefabricated material.', 'MSD Manual.'],
        ['Wet', 'Lukewarm water. Squeeze without wringing plaster and blot with a towel.', 'MSD Manual.'],
        ['Lay it on', 'From the 5th finger DIP along the ulnar side to the forearm, then fold in a U around the dorsal and volar surfaces of the 4th and 5th fingers, hand and wrist.', 'MSD Manual.'],
        ['Edges', 'Fold the extra stockinette and padding back over the splint edges.', 'MSD Manual.'],
        ['Bandage', 'Elastic bandage from distal to proximal, half overlap. Smooth with palms.', 'MSD Manual.'],
        ['Hold', '4th and 5th MCP 70 to 90° flexion, PIP and DIP slightly flexed, wrist neutral to 10 to 20° extension, until hard.', 'MSD Manual.'],
        ['Check', 'Capillary refill, sensation, finger flexion and extension.', 'MSD Manual.']
      ),
      warn('Warm water sets plaster faster. Use cooler water at first to give more working time (MSD Manual).')
    ] },
    { id: 'after', title: 'Aftercare and warnings', refs: ['merck-ulnar-gutter'], blocks: [
      facts(
        ['Keep the splint dry and arrange follow-up.', 'MSD Manual.'],
        ['Return for worse pain, numbness or tingling, or colour change in the fingers. Also if pain is not controlled by oral medicine at home.', 'MSD Manual.'],
        ['Complications: thermal injury from the setting material, pressure sores, neurapraxia, ischaemia, compartment syndrome partly from wrapping too tight.', 'MSD Manual.'],
        ['Larger patients may need 7.5 cm padding for the forearm part.', 'MSD Manual.']
      ),
      p('Position of safety and the volar and thumb slabs are on the hand and finder pages, so they are linked and not repeated.'),
      link('/finder', 'Splint, cast and brace finder'),
      link('/topic/trauma-metacarpal-guide', 'Metacarpal fractures')
    ] }
  ]
});
