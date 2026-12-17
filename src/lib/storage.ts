import { useSyncExternalStore } from 'react';

/** Tiny persistent store on localStorage with React subscription. All data stays on the device. */
const PREFIX = 'ocv.';
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, unknown>();

export function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let v = fallback;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw !== null) v = JSON.parse(raw) as T;
  } catch { /* corrupted or unavailable storage → fallback */ }
  cache.set(key, v);
  return v;
}

export function write<T>(key: string, value: T) {
  cache.set(key, value);
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* quota / private mode */ }
  listeners.get(key)?.forEach((l) => l());
}

export function useStored<T>(key: string, fallback: T): [T, (v: T | ((p: T) => T)) => void] {
  const value = useSyncExternalStore(
    (cb) => {
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(cb);
      return () => listeners.get(key)!.delete(cb);
    },
    () => read(key, fallback)
  );
  const set = (v: T | ((p: T) => T)) => write(key, typeof v === 'function' ? (v as (p: T) => T)(read(key, fallback)) : v);
  return [value, set];
}

/* ---------- Domain helpers ---------- */

export interface Recent { id: string; at: number }

export function pushRecent(key: string, id: string, max = 20) {
  const list = read<Recent[]>(key, []).filter((r) => r.id !== id);
  write(key, [{ id, at: Date.now() }, ...list].slice(0, max));
}

export const KEYS = {
  prefs: 'prefs',
  bookmarks: 'bookmarks',
  notes: 'notes',
  recentTopics: 'recent.topics',
  recentSearches: 'recent.searches',
  recentTools: 'recent.tools',
  favTools: 'fav.tools',
  read: 'progress.read',
  position: 'position',
  checklist: (id: string) => `checklist.${id}`,
  contentsOpen: 'contents.open'
} as const;

/** Light tap feedback where the device supports it. Never required for anything. */
export function haptic(ms = 8) {
  try { if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(ms); } catch { /* unsupported */ }
}
