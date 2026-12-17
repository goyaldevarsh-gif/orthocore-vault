/**
 * Tappable regions on credited figures. Positions are percentages of the picture and were placed by
 * looking at the figure itself. Each meaning is copied from the figure's own caption or legend; nothing
 * is added. A figure with no clear panel or printed label is left without hotspots.
 *
 * `panel`: a lettered panel of the figure. `label`: a value printed on the figure itself.
 */
export interface Hotspot { x: number; y: number; w: number; h: number; tag: string; title: string; text: string; kind?: 'panel' | 'label' }

export const HOTSPOTS: Record<string, Hotspot[]> = {
  'figures/apley-30-5-garden.webp': [
    { x: 0, y: 0, w: 24, h: 100, tag: 'a', title: 'Garden I', text: 'Incomplete or valgus impacted.' },
    { x: 25, y: 0, w: 24, h: 100, tag: 'b', title: 'Garden II', text: 'Complete, undisplaced.' },
    { x: 50, y: 0, w: 24, h: 100, tag: 'c', title: 'Garden III', text: 'Partly displaced.' },
    { x: 75, y: 0, w: 25, h: 100, tag: 'd', title: 'Garden IV', text: 'Fully displaced.' }
  ],
  'figures/apley-32-5-weber.webp': [
    { x: 0, y: 0, w: 24, h: 100, tag: 'a', title: 'Weber A', text: 'The fibular fracture is below the syndesmosis.' },
    { x: 25, y: 0, w: 24, h: 100, tag: 'b', title: 'Weber B', text: 'The fibular fracture is at the syndesmosis.' },
    { x: 50, y: 0, w: 24, h: 100, tag: 'c', title: 'Weber C', text: 'The fibular fracture is above the syndesmosis, with syndesmotic disruption.' },
    { x: 75, y: 0, w: 25, h: 100, tag: 'd', title: 'Weber C variant', text: 'The ligament avulses a piece of tibia.' }
  ],
  'figures/apley-25-7-supracondylar.webp': [
    { x: 0, y: 0, w: 25, h: 100, tag: 'a', title: 'Undisplaced', text: 'Lateral X-ray of the mildest pattern.' },
    { x: 26, y: 0, w: 24, h: 100, tag: 'b', title: 'Posteriorly angulated', text: 'Angulated backwards but still in contact.' },
    { x: 51, y: 0, w: 24, h: 100, tag: 'c', title: 'Completely displaced', text: 'Displaced posteriorly, no contact.' },
    { x: 76, y: 0, w: 24, h: 100, tag: 'd', title: 'Anterior angulation', text: 'Rare.' }
  ],
  'figures/apley-30-8-occult-hip-imaging.webp': [
    { x: 2, y: 0, w: 26, h: 100, tag: 'a', title: 'Plain X-ray', text: 'Looks normal two weeks after a fall.' },
    { x: 29, y: 0, w: 31, h: 100, tag: 'b', title: 'Bone scan', text: 'Shows a hot area at the base of the neck.' },
    { x: 61, y: 0, w: 39, h: 100, tag: 'c', title: 'MRI', text: 'Shows the fracture.' }
  ],
  'figures/apley-24-12-hill-sachs-bankart.webp': [
    { x: 0, y: 0, w: 33, h: 100, tag: 'a', title: 'X-ray: Hill–Sachs sign', text: 'The classic X-ray sign is a depression in the posterosuperior head.' },
    { x: 34, y: 0, w: 33, h: 100, tag: 'b', title: 'MRI', text: 'Shows a Hill–Sachs and a Bankart lesion of the glenoid rim.' },
    { x: 68, y: 0, w: 32, h: 100, tag: 'c', title: 'MRI', text: 'Shows a Hill–Sachs and a Bankart lesion of the glenoid rim.' }
  ],
  'figures/apley-26-1-drf-normal-angles.webp': [
    { x: 38, y: 22, w: 13, h: 16, tag: '23°', title: 'Radial inclination', text: 'About 23° on the PA view.', kind: 'label' },
    { x: 4, y: 29, w: 15, h: 15, tag: '12 mm', title: 'Radial height', text: 'About 12 mm on the PA view.', kind: 'label' },
    { x: 66, y: 68, w: 14, h: 14, tag: '11°', title: 'Volar tilt', text: 'About 11° on the lateral view.', kind: 'label' }
  ],
  'figures/apley-30-14-it-patterns.webp': [
    { x: 0, y: 10, w: 56, h: 90, tag: 'a', title: 'Kyle type 2', text: 'The line runs down from lateral to medial with a lesser trochanter fracture and varus. Unstable.' },
    { x: 57, y: 10, w: 43, h: 90, tag: 'b', title: 'Type 4, reverse oblique', text: 'The line runs down from medial to lateral. Even more unstable.' }
  ]
};
