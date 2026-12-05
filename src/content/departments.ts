import type { Department } from './types';

/** The ten core departments from the brief, plus Implants & Prosthesis. */
export const DEPARTMENTS: Department[] = [
  {
    id: 'casualty', code: 'A', title: 'Casualty & Emergency', icon: 'Siren', phase: 1,
    tagline: 'First-hour decisions · Assessment · Stabilisation',
    planned: ['Head, chest and abdominal trauma for the orthopaedic resident', 'Hand and spine emergencies (detailed)', 'Common fractures — ER approach (region-wise)']
  },
  {
    id: 'ward', code: 'B', title: 'Ward & Patient Management', icon: 'BedDouble', phase: 2,
    tagline: 'Admission · Rounds · Post-op · Discharge',
    planned: ['Admission workup and documentation', 'Pre-operative assessment and optimisation', 'Post-operative management', 'Fluids, antibiotics, VTE prophylaxis', 'Pain and mobilisation', 'Discharge planning']
  },
  {
    id: 'casting', code: 'C', title: 'Plaster, Casts & Braces', icon: 'Bandage', phase: 2,
    tagline: 'Immobilise · Protect · Promote healing',
    planned: ['Upper and lower limb casts: region by region', 'Thomas splint and traction (skin and skeletal)', 'Upper and lower limb casts and slabs', 'Cast complications and removal']
  },
  {
    id: 'opd', code: 'D', title: 'OPD & Clinical Examination', icon: 'Stethoscope', phase: 3,
    tagline: 'History · Examination · Special tests',
    planned: ['Examination of the hip, spine, elbow, wrist and hand, ankle and foot, and paediatric examination', 'Special tests with purpose, position, method and interpretation', 'Gait and deformity assessment', 'Investigation and treatment planning']
  },
  {
    id: 'ot', code: 'E', title: 'OT Preparation & Surgical Skills', icon: 'Scissors', phase: 4,
    tagline: 'Case prep · Positioning · Technique · Closure',
    planned: ['OT checklist, positioning, draping, asepsis', 'Instruments and implant preparation', 'Suturing, drilling, screws, K-wires', 'Plating and nailing basics', 'Post-operative orders']
  },
  {
    id: 'anatomy', code: 'F', title: 'Anatomy & Surgical Approaches', icon: 'Bone', phase: 4,
    tagline: 'Landmarks · Intervals · Structures at risk',
    planned: ['Regional surgical anatomy', 'Common approaches with intervals and structures at risk']
  },
  {
    id: 'biomechanics', code: 'G', title: 'Biomechanics & Fixation Principles', icon: 'Scale', phase: 5,
    tagline: 'Why a fixation is chosen, not only how',
    planned: ['Bone healing and stability', 'Compression, neutralisation, bridging, buttress', 'Nails, working length']
  },
  {
    id: 'imaging', code: 'H', title: 'Imaging & Radiology', icon: 'ScanLine', phase: 6,
    tagline: 'Systematic X-ray, CT and MRI reading',
    planned: ['Systematic X-ray reading', 'Fracture description and classification', 'CT and MRI interpretation', 'Measurement atlas']
  },
  {
    id: 'fracture', code: 'I', title: 'Fracture Management & Planning', icon: 'ClipboardList', phase: 5,
    tagline: 'Assess · Classify · Plan · Fix · Rehabilitate',
    planned: ['Region-wise common fractures with a consistent approach', 'Nonunion, malunion and revision principles']
  },
  {
    id: 'implants', code: 'K', title: 'Implants & Prosthesis', icon: 'Wrench', phase: 5,
    tagline: 'Design · Materials · Selection · Failure',
    planned: ['Implant materials and properties', 'Fracture fixation implants', 'Arthroplasty implants', 'Implant selection and failure analysis', 'Implant atlas']
  },
  {
    id: 'toolkit', code: 'J', title: 'Resident Clinical Toolkit', icon: 'Calculator', phase: 7,
    tagline: 'Scores · Classifications · Calculators',
    planned: ['Trauma scores (ISS, RTS, MESS)', 'Fracture classifications by region', 'Perioperative and medical calculators', 'Measurement atlas and quick reference charts']
  }
];

/** The four-group taxonomy used by the menu and the Library. Departments keep their ids; groups only decide where they are shown. */
export const GROUPS: { id: string; num: string; title: string; icon: string; depts: Department['id'][] }[] = [
  { id: 'emergency', num: '01', title: 'Emergency & Daily Practice', icon: 'Siren', depts: ['casualty', 'ward', 'casting', 'opd'] },
  { id: 'surgical', num: '02', title: 'Surgical Foundations', icon: 'Scissors', depts: ['ot', 'anatomy', 'biomechanics', 'imaging'] },
  { id: 'fracture', num: '03', title: 'Fracture & Reconstruction', icon: 'ClipboardList', depts: ['fracture', 'implants'] },
  { id: 'toolkit', num: '04', title: 'Resident Toolkit', icon: 'Calculator', depts: ['toolkit'] }
];

export const DEPT_MAP = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d])) as Record<Department['id'], Department>;

/** Home dashboard workflow tiles (brief §5). */
export const HOME_TILES: { label: string; to: string; icon: string; dept?: Department['id'] }[] = [
  { label: 'Casualty', to: '/dept/casualty', icon: 'Siren', dept: 'casualty' },
  { label: 'Ward', to: '/dept/ward', icon: 'BedDouble', dept: 'ward' },
  { label: 'OPD', to: '/dept/opd', icon: 'Stethoscope', dept: 'opd' },
  { label: 'OT', to: '/dept/ot', icon: 'Scissors', dept: 'ot' },
  { label: 'Imaging', to: '/dept/imaging', icon: 'ScanLine', dept: 'imaging' },
  { label: 'Fundamentals', to: '/dept/biomechanics', icon: 'Scale', dept: 'biomechanics' },
  { label: 'Quick Tools', to: '/tools', icon: 'Calculator' }
];
