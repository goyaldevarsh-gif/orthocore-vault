import { read, useStored, write } from './storage';

export interface Profile {
  name: string;
  institution: string;
  /** How the doctor chose to use the app: signed in (team features) or on this device only. */
  access: 'signed-in' | 'device' | null;
  done: boolean;
}
const KEY = 'profile';
export const EMPTY_PROFILE: Profile = { name: '', institution: '', access: null, done: false };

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
