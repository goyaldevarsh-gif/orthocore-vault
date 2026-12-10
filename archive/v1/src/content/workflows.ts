import type { DeptId } from './types';

export interface WorkflowStep { label: string; topics: string[]; note?: string }
export interface Workflow { id: string; title: string; dept: DeptId; phase: number; steps: WorkflowStep[] }

/** Workflow shortcuts (brief §5): interconnected pathways through the topics. */
export const WORKFLOWS: Workflow[] = [
  {
    id: 'casualty', title: 'Casualty pathway', dept: 'casualty', phase: 1,
    steps: [
      { label: 'Assessment', topics: ['primary-survey', 'secondary-survey', 'closed-fracture-assessment'] },
      { label: 'Stabilisation', topics: ['primary-survey', 'polytrauma', 'pelvic-trauma'] },
      { label: 'Limb threats', topics: ['open-fractures', 'compartment-syndrome', 'neurovascular-assessment', 'crush-injury'] },
      { label: 'Imaging', topics: ['closed-fracture-assessment', 'spinal-injury'], note: 'Full imaging department: phase 6' },
      { label: 'Classification', topics: ['open-fractures', 'pelvic-trauma'], note: 'Classification toolkit: phase 7' },
      { label: 'Management', topics: ['dislocations', 'reduction-manoeuvres', 'open-fractures', 'polytrauma'] },
      { label: 'Immobilisation', topics: ['emergency-immobilisation'], note: 'Plaster & casts department: phase 2' },
      { label: 'Referral / Admission', topics: ['referral-escalation'] }
    ]
  },
  { id: 'ward', title: 'Ward pathway', dept: 'ward', phase: 2, steps: ['Admission', 'Investigations', 'Pre-op preparation', 'Daily rounds', 'Post-op management', 'Discharge'].map((label) => ({ label, topics: label === 'Daily rounds' ? ['dressing-trolley'] : [] })) },
  { id: 'opd', title: 'OPD pathway', dept: 'opd', phase: 3, steps: ['History', 'Examination', 'Imaging', 'Differential diagnosis', 'Management', 'Follow-up'].map((label) => ({ label, topics: label === 'History' || label === 'Examination' ? ['msk-exam-approach', 'shoulder-examination', 'knee-examination'] : [] })) },
  { id: 'ot', title: 'OT pathway', dept: 'ot', phase: 4, steps: ['Case preparation', 'Anatomy', 'Approach', 'Positioning', 'Procedure', 'Fixation', 'Closure', 'Post-op orders'].map((label) => ({ label, topics: [] })) }
];
