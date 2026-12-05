import { read, useStored, write } from './storage';

export type Grade = 'JR1' | 'JR2' | 'JR3' | 'SR' | 'Consultant' | 'Other';
export const GRADES: { id: Grade; label: string }[] = [
  { id: 'JR1', label: 'JR1 · first-year resident' },
  { id: 'JR2', label: 'JR2 · second-year resident' },
  { id: 'JR3', label: 'JR3 · third-year resident' },
  { id: 'SR', label: 'Senior resident' },
  { id: 'Consultant', label: 'Consultant / faculty' },
  { id: 'Other', label: 'Other (student, intern, PT, nurse)' }
];

export interface Profile {
  name: string;
  grade: Grade | null;
  institution: string;
  /** How the doctor chose to use the app: signed in (team features) or on this device only. */
  access: 'signed-in' | 'device' | null;
  done: boolean;
}
const KEY = 'profile';
export const EMPTY_PROFILE: Profile = { name: '', grade: null, institution: '', access: null, done: false };

export const readProfile = () => read<Profile>(KEY, EMPTY_PROFILE);
export const useProfile = () => useStored<Profile>(KEY, EMPTY_PROFILE);
export const saveProfile = (p: Partial<Profile>) => write(KEY, { ...readProfile(), ...p });

/** "Dr Asha" style greeting name; empty if none given. */
export function displayName(p: Profile) {
  const n = p.name.trim();
  if (!n) return '';
  return /^dr\.?\s/i.test(n) ? n : `Dr ${n}`;
}

/* Most-viewed counter for Home (local only). */
const VIEWS = 'views';
export function countView(id: string) {
  const v = read<Record<string, number>>(VIEWS, {});
  write(VIEWS, { ...v, [id]: (v[id] ?? 0) + 1 });
}
export const useViews = () => useStored<Record<string, number>>(VIEWS, {});
