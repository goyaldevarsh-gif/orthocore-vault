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
let started = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());

export const APP_VERSION = `v${__APP_VERSION__} (${__BUILD_ID__}) · built ${__BUILD_DATE__}`;

export function startUpdates() {
  if (started || typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  started = true;
  registerSW({
    immediate: true,
    onNeedRefresh() {
      waiting = true; emit();
      if (Date.now() - visibleSince < 20000) updateNow();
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
    if (waiting) updateNow();
    else if (navigator.onLine) reg?.update().catch(() => {});
  });
}

/** Switches to the waiting version and reloads. Reloads anyway after 4 seconds if the phone does not report the switch. */
export function updateNow() {
  let done = false;
  const reload = () => { if (!done) { done = true; window.location.reload(); } };
  navigator.serviceWorker?.addEventListener('controllerchange', reload, { once: true });
  reg?.waiting?.postMessage({ type: 'SKIP_WAITING' });
  setTimeout(reload, 4000);
}

export type UpdateResult = 'update' | 'latest' | 'slow' | 'offline' | 'unsupported';

export const UPDATE_TEXT: Record<UpdateResult, string> = {
  update: 'New version ready: tap Update now',
  latest: 'You have the latest version',
  slow: 'New version is still downloading. Keep the app open for a minute',
  offline: 'Could not check. Try again when connected',
  unsupported: 'Updates work in the installed or online app'
};

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Which build is on the server. undefined when it cannot be read within 8 seconds. */
async function liveBuild(): Promise<string | undefined> {
  const stop = new AbortController();
  const t = setTimeout(() => stop.abort(), 8000);
  try {
    const r = await fetch('./version.json', { cache: 'no-store', signal: stop.signal });
    return r.ok ? (await r.json()).build : undefined;
  } catch { return undefined; } finally { clearTimeout(t); }
}

/**
 * Manual check. Always answers within about 40 seconds: reg.update() can wait for a
 * download that is already running, so it is started but never waited for.
 */
export async function checkForUpdate(): Promise<UpdateResult> {
  if (!reg) return 'unsupported';
  const isReady = () => {
    if (reg?.waiting && !waiting) { waiting = true; emit(); }
    return waiting;
  };
  if (isReady()) return 'update';
  if (!navigator.onLine) return 'offline';
  const live = await liveBuild();
  if (!live) return 'offline';
  if (live === __BUILD_ID__) return 'latest';
  reg.update().catch(() => {});
  for (let i = 0; i < 60; i++) {
    if (isReady()) return 'update';
    await wait(500);
  }
  return 'slow';
}

export function useUpdateReady() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => waiting);
}
