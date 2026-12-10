import { useSyncExternalStore } from 'react';

/** Tiny localStorage-backed stores: bookmarks, recently viewed, preferences. All on-device. */
const KEY = 'ocv2';
type State = {
  saved: string[];
  recent: { id: string; at: number; section?: string }[];
  mode: 'quick' | 'detailed';
  theme: 'light' | 'dark' | 'system';
  newsSeen?: string;
};
const DEFAULT: State = { saved: [], recent: [], mode: 'quick', theme: 'system' };

function load(): State {
  try { return { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULT; }
}
let state: State = typeof localStorage === 'undefined' ? DEFAULT : load();
const subs = new Set<() => void>();
function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  subs.forEach((s) => s());
}

export function useStore<T>(pick: (s: State) => T): T {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => pick(state));
}

export const isSaved = (id: string) => state.saved.includes(id);
export const toggleSaved = (id: string) =>
  set({ saved: state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [id, ...state.saved] });
export const markViewed = (id: string, section?: string) =>
  set({ recent: [{ id, at: Date.now(), section }, ...state.recent.filter((r) => r.id !== id)].slice(0, 20) });
export const clearRecent = () => set({ recent: [] });
export const setMode = (mode: State['mode']) => set({ mode });
export const setTheme = (theme: State['theme']) => { set({ theme }); applyTheme(); };

export function applyTheme() {
  const t = state.theme;
  const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

export const markNewsSeen = (id: string) => { if (state.newsSeen !== id) set({ newsSeen: id }); };
