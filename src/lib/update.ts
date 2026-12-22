import { useSyncExternalStore } from 'react';
import { registerSW } from 'virtual:pwa-register';

/**
 * App updates. The service worker downloads a new version in the background; the app
 * then shows "New version ready" and the doctor taps to reload. We look for updates
 * on launch, every hour while open, and whenever the app comes back to the foreground.
 * If the new version arrives within 20 seconds of opening or returning to the app (nothing is being
 * read yet), it is applied at once, so nobody keeps reading an old version by not tapping the bar.
 */
let waiting = false;
let visibleSince = Date.now();
let reg: ServiceWorkerRegistration | undefined;
let apply: ((reload?: boolean) => Promise<void>) | undefined;
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());

export const APP_VERSION = `v${__APP_VERSION__} (${__BUILD_ID__}) · built ${__BUILD_DATE__}`;

export function startUpdates() {
  if (apply || typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  apply = registerSW({
    immediate: true,
    onNeedRefresh() {
      waiting = true; emit();
      if (Date.now() - visibleSince < 20000) apply?.(true);
    },
    onRegisteredSW(_url, r) {
      reg = r;
      if (!r) return;
      setInterval(() => { if (navigator.onLine) r.update().catch(() => {}); }, 60 * 60 * 1000);
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    visibleSince = Date.now();
    if (waiting) apply?.(true);
    else if (navigator.onLine) reg?.update().catch(() => {});
  });
}

export const updateNow = () => apply?.(true);

/** Manual check from the menu: 'update' | 'latest' | 'offline' | 'unsupported'. */
export async function checkForUpdate(): Promise<'update' | 'latest' | 'offline' | 'unsupported'> {
  if (!reg) return 'unsupported';
  if (!navigator.onLine) return 'offline';
  try { await reg.update(); } catch { return 'offline'; }
  await new Promise((r) => setTimeout(r, 2500));
  return waiting ? 'update' : 'latest';
}

export function useUpdateReady() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => waiting);
}
