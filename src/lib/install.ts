import { useSyncExternalStore } from 'react';

/** Install helpers: is the app already installed, and (Android Chrome) the one-tap install prompt. */
interface PromptEvent extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
let deferred: PromptEvent | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());

export function startInstallWatch() {
  if (typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e as PromptEvent; emit(); });
  window.addEventListener('appinstalled', () => { deferred = null; emit(); });
}

export const isInstalled = () => typeof window !== 'undefined' && (matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true);
export const isIos = () => typeof navigator !== 'undefined' && (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
export const canPromptInstall = () => deferred !== null;
export const useCanPrompt = () => useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => deferred !== null);
export async function promptInstall() { if (!deferred) return; const d = deferred; await d.prompt(); await d.userChoice; deferred = null; emit(); }
