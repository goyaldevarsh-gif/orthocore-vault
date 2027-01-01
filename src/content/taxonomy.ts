import type { Category, Topic } from './types';

export const CATEGORIES: Category[] = [
  // Trauma: anatomical first
  { id: 'upper-limb', area: 'trauma', title: 'Upper Limb', subtitle: 'Shoulder to hand', icon: 'Hand', regions: ['Shoulder & Arm', 'Elbow', 'Forearm', 'Wrist & Hand'] },
  { id: 'lower-limb', area: 'trauma', title: 'Lower Limb', subtitle: 'Hip to foot', icon: 'Footprints', regions: ['Hip & Femur', 'Knee', 'Tibia', 'Ankle & Foot'] },
  { id: 'pelvis', area: 'trauma', title: 'Pelvis & Acetabulum', subtitle: 'Pelvic trauma', icon: 'Shield', regions: ['Pelvis'] },
  { id: 'spine-trauma', area: 'trauma', title: 'Spine Trauma', subtitle: 'Cervical to sacral', icon: 'AlignVerticalSpaceAround', regions: ['Spine'] },
  // Trauma: other categories
  { id: 'essentials', area: 'trauma', title: 'Practical Essentials', subtitle: 'Casts · Traction · Dressings · Nails', icon: 'Layers', secondary: true, regions: ['Casts & Splints', 'Traction', 'Wounds & Dressings', 'Implants'] },
  { id: 'polytrauma', area: 'trauma', title: 'Polytrauma & Emergency', subtitle: 'Initial assessment, damage control', icon: 'Siren', secondary: true, regions: ['Emergency'] },
  { id: 'ward', area: 'trauma', title: 'Ward & Perioperative Care', subtitle: 'Ward round · VTE · Wounds · Pressure care', icon: 'Stethoscope', secondary: true, regions: ['Ward'] },
  { id: 'open-fractures', area: 'trauma', title: 'Open Fractures', subtitle: 'Classification, antibiotics, fixation', icon: 'Bandage', secondary: true, regions: ['Open fractures'] },
  { id: 'complications', area: 'trauma', title: 'Complications', subtitle: 'Non-union, malunion, infection', icon: 'TriangleAlert', secondary: true, regions: ['Complications'] },
  { id: 'paeds-trauma', area: 'trauma', title: 'Paediatric Trauma', subtitle: 'Physeal and paediatric fractures', icon: 'Baby', secondary: true, regions: ['Paediatric'] },
  { id: 'periprosthetic', area: 'trauma', title: 'Periprosthetic Fractures', subtitle: 'Fractures around implants', icon: 'Bolt', secondary: true, regions: ['Periprosthetic'] },
  // Cold: subspecialties
  { id: 'sports', area: 'cold', title: 'Arthroscopy & Sports Medicine', subtitle: 'ACL · PCL · Meniscus · Shoulder · Cartilage', icon: 'Activity', regions: ['Knee', 'Shoulder', 'Cartilage'] },
  { id: 'hip-arthroplasty', area: 'cold', title: 'Hip Arthroplasty', subtitle: 'Osteoarthritis and replacement · Avascular necrosis', icon: 'CircleDot', regions: ['Hip'] },
  { id: 'trauma-track', area: 'cold', title: 'Trauma', subtitle: 'Casualty · Splints · Fractures · Children · Spine', icon: 'Siren', regions: ['Trauma'] },
  { id: 'sports-medicine-track', area: 'cold', title: 'Sports Medicine', subtitle: 'Muscle · Tendon · Ligament · Bone stress · Return to play', icon: 'Medal', regions: ['Sports'] },
  { id: 'metabolic-track', area: 'cold', title: 'Metabolic Bone and Rheumatology', subtitle: 'Osteoporosis · Rickets · Gout · RA · Spondyloarthropathy', icon: 'Bone', regions: ['Metabolic'] },
  { id: 'infection-track', area: 'cold', title: 'Infection', subtitle: 'Septic arthritis · Osteomyelitis · TB · Antibiotics · Debridement', icon: 'Bug', regions: ['Infection'] },
  { id: 'drug-library', area: 'cold', title: 'Drug Library', subtitle: 'Pain drugs · Bone drugs · Rheumatology · Injections', icon: 'Pill', regions: ['Drugs'] },
  { id: 'radiology-track', area: 'cold', title: 'Radiology and Imaging', subtitle: 'X-ray · CT · MRI · Ultrasound · Measurements', icon: 'ScanLine', regions: ['Radiology'] },
  { id: 'oncology-track', area: 'cold', title: 'Oncology', subtitle: 'Bone tumours · Staging · Biopsy · Sarcoma · Metastases', icon: 'Microscope', regions: ['Oncology'] },
  { id: 'opd-track', area: 'cold', title: 'OPD Common Conditions', subtitle: 'Back · Neck · Shoulder · Child’s hip', icon: 'Stethoscope', regions: ['Opd'] },
  { id: 'paeds-track', area: 'cold', title: 'Paediatric Orthopaedics', subtitle: 'Hip · Limb length · Deformity · Gait', icon: 'Baby', regions: ['Paeds'] },
  { id: 'rehab-track', area: 'cold', title: 'Rehabilitation', subtitle: 'Phases · Orders · Gait · Exercises', icon: 'Accessibility', regions: ['Rehab'] },
  { id: 'arthroscopy', area: 'cold', title: 'Arthroscopy', subtitle: 'Knee and shoulder scopy · Equipment · Techniques', icon: 'Microscope', regions: ['Arthroscopy', 'Knee', 'Shoulder'] },
  { id: 'knee-arthroplasty', area: 'cold', title: 'Knee Arthroplasty', subtitle: 'Osteoarthritis · Total knee replacement', icon: 'Disc', regions: ['Knee', 'Shoulder'] },
  { id: 'shoulder-elbow', area: 'cold', title: 'Shoulder & Elbow', subtitle: 'Rotator cuff · Instability · Arthroplasty', icon: 'PersonStanding', regions: ['Shoulder', 'Elbow'] },
  { id: 'spine', area: 'cold', title: 'Spine', subtitle: 'Degenerative · Deformity · Infection', icon: 'AlignVerticalSpaceAround', regions: ['Spine'] },
  { id: 'hand-wrist', area: 'cold', title: 'Hand & Wrist', subtitle: 'Tendon · Nerve · Arthritis', icon: 'Hand', regions: ['Hand & Wrist'] },
  { id: 'foot-ankle', area: 'cold', title: 'Foot & Ankle', subtitle: 'Ligament · Deformity · Arthritis', icon: 'Footprints', regions: ['Foot & Ankle'] },
  { id: 'paeds', area: 'cold', title: 'Paediatric Orthopaedics', subtitle: 'DDH · CTEV · Deformity', icon: 'Baby', regions: ['Paediatric'] },
  { id: 'oncology', area: 'cold', title: 'Musculoskeletal Oncology', subtitle: 'Bone and soft tissue tumours', icon: 'Microscope', regions: ['Oncology'] }
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

/** Planned topics: titles only, so the hierarchy is navigable from day one. */
type Stub = [id: string, title: string, category: string, region: string, aliases?: string[]];
const STUBS: Stub[] = [
  ['clavicle-fracture', 'Clavicle Fracture', 'upper-limb', 'Shoulder & Arm'],
  ['proximal-humerus-fracture', 'Proximal Humerus Fracture', 'upper-limb', 'Shoulder & Arm'],
  ['humeral-shaft-fracture', 'Humeral Shaft Fracture', 'upper-limb', 'Shoulder & Arm'],
  ['distal-humerus-fracture', 'Distal Humerus Fracture', 'upper-limb', 'Elbow'],
  ['forearm-shaft-fracture', 'Forearm Shaft Fractures', 'upper-limb', 'Forearm', ['Monteggia', 'Galeazzi']],
  ['scaphoid-fracture', 'Scaphoid Fracture', 'upper-limb', 'Wrist & Hand'],
  ['neck-of-femur-fracture', 'Neck of Femur Fracture (NOF)', 'lower-limb', 'Hip & Femur', ['NOF', 'hip fracture']],
  ['femoral-shaft-fracture', 'Femoral Shaft Fracture', 'lower-limb', 'Hip & Femur'],
  ['tibial-plateau-fracture', 'Tibial Plateau Fracture', 'lower-limb', 'Knee'],
  ['patella-fracture', 'Patella Fracture', 'lower-limb', 'Knee'],
  ['tibial-shaft-fracture', 'Tibial Shaft Fracture', 'lower-limb', 'Tibia'],
  ['ankle-fracture', 'Ankle Fracture', 'lower-limb', 'Ankle & Foot'],
  ['pelvic-ring-injury', 'Pelvic Ring Injury', 'pelvis', 'Pelvis'],
  ['cervical-spine-injury', 'Cervical Spine Injury', 'spine-trauma', 'Spine'],
  ['thoracolumbar-fracture', 'Thoracolumbar Fracture', 'spine-trauma', 'Spine'],
  ['primary-survey', 'Primary Survey & Damage Control', 'polytrauma', 'Emergency', ['ATLS']],
  ['compartment-syndrome', 'Acute Compartment Syndrome', 'polytrauma', 'Emergency'],
  ['open-fracture-management', 'Open Fracture Management', 'open-fractures', 'Open fractures', ['Gustilo']],
  ['nonunion', 'Non-union & Malunion', 'complications', 'Complications'],
  ['fracture-related-infection', 'Fracture-Related Infection', 'complications', 'Complications', ['FRI']],
  ['supracondylar-humerus-child', 'Supracondylar Humerus Fracture (Child)', 'paeds-trauma', 'Paediatric'],
  ['periprosthetic-hip', 'Periprosthetic Femoral Fracture', 'periprosthetic', 'Periprosthetic', ['Vancouver']],
  ['meniscal-tear', 'Meniscal Tear', 'sports', 'Knee'],
  ['pcl-injury', 'PCL Injury', 'sports', 'Knee'],
  ['patellar-instability', 'Patellar Instability', 'sports', 'Knee'],
  ['shoulder-instability', 'Shoulder Instability', 'sports', 'Shoulder', ['Bankart']],
  ['cartilage-defects', 'Cartilage Defects', 'sports', 'Cartilage'],
  ['revision-tha', 'Revision Hip Arthroplasty', 'hip-arthroplasty', 'Hip'],
  ['primary-tka', 'Primary Total Knee Arthroplasty', 'knee-arthroplasty', 'Knee', ['TKA', 'TKR']],
  ['uka', 'Unicompartmental Knee Arthroplasty', 'knee-arthroplasty', 'Knee', ['UKA']],
  ['rotator-cuff-tear', 'Rotator Cuff Tear', 'shoulder-elbow', 'Shoulder'],
  ['frozen-shoulder', 'Frozen Shoulder', 'shoulder-elbow', 'Shoulder', ['adhesive capsulitis']],
  ['tennis-elbow', 'Lateral Epicondylitis', 'shoulder-elbow', 'Elbow', ['tennis elbow']],
  ['lumbar-disc-herniation', 'Lumbar Disc Herniation', 'spine', 'Spine', ['PIVD', 'sciatica']],
  ['carpal-tunnel', 'Carpal Tunnel Syndrome', 'hand-wrist', 'Hand & Wrist'],
  ['flexor-tendon-injury', 'Flexor Tendon Injury', 'hand-wrist', 'Hand & Wrist'],
  ['hallux-valgus', 'Hallux Valgus', 'foot-ankle', 'Foot & Ankle'],
  ['ankle-instability', 'Chronic Ankle Instability', 'foot-ankle', 'Foot & Ankle'],
  ['bone-tumour-approach', 'Approach to a Bone Tumour', 'oncology', 'Oncology'],
  ['giant-cell-tumour', 'Giant Cell Tumour of Bone', 'oncology', 'Oncology', ['GCT']]
];

export const STUB_TOPICS: Topic[] = STUBS.map(([id, title, category, region, aliases]) => {
  const c = CATEGORY_MAP[category];
  return {
    id, title, category, region, aliases, area: c.area, status: 'stub',
    crumb: `${c.area === 'trauma' ? 'Trauma' : 'Cold Orthopaedics'} / ${c.title} / ${region}`,
    summary: 'Planned topic'
  };
});
