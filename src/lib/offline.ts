/**
 * Saves figures for offline use, quietly, after the app has opened. This is kept out of
 * the app update on purpose: a weak connection may delay a picture, never a new version.
 * Figures already saved are skipped, so a stopped download carries on at the next launch.
 */
const CACHE = 'figures';
const START_AFTER = 10_000;
const AT_ONCE = 3;
const MAX_FAILS = 5;

async function saveFigures() {
  const res = await fetch('./figures.json', { cache: 'no-cache' });
  if (!res.ok) return;
  const wanted: string[] = (await res.json()).map((f: string) => new URL(f, document.baseURI).href);
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const keep = new Set(wanted);
  await Promise.all([...have].filter((u) => !keep.has(u)).map((u) => cache.delete(u)));

  const queue = wanted.filter((u) => !have.has(u));
  let fails = 0;
  const worker = async () => {
    while (queue.length && fails < MAX_FAILS && navigator.onLine) {
      const url = queue.shift()!;
      try {
        const r = await fetch(url);
        if (r.ok) await cache.put(url, r); else fails++;
      } catch { fails++; }
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
}

export function startOfflineFigures() {
  if (!import.meta.env.PROD || typeof caches === 'undefined' || !('serviceWorker' in navigator)) return;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saveData) return;
  setTimeout(() => { saveFigures().catch(() => {}); }, START_AFTER);
}
