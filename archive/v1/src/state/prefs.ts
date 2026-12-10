import { useEffect } from 'react';
import { useStored, KEYS } from '../lib/storage';

export type Mode = 'quick' | 'detailed';
export interface Prefs {
  mode: Mode;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  headingSize: 'sm' | 'md' | 'lg';
  lineSpacing: 'tight' | 'normal' | 'relaxed';
  density: 'comfortable' | 'compact';
  theme: 'light' | 'dark' | 'system';
  images: 'show' | 'tap';
  contrast: 'normal' | 'high';
  refs: 'show' | 'hide';
}

export const DEFAULT_PREFS: Prefs = {
  mode: 'quick', fontSize: 'md', headingSize: 'md', lineSpacing: 'normal', density: 'comfortable', theme: 'system', images: 'show', contrast: 'normal', refs: 'show'
};

export function usePrefs(): [Prefs, (patch: Partial<Prefs>) => void] {
  const [stored, set] = useStored<Partial<Prefs>>(KEYS.prefs, {});
  const prefs = { ...DEFAULT_PREFS, ...stored };
  return [prefs, (patch) => set((p) => ({ ...p, ...patch }))];
}

/** Applies preferences as data attributes on <html> so CSS follows them everywhere. */
export function useApplyPrefs() {
  const [p] = usePrefs();
  useEffect(() => {
    const el = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = p.theme === 'dark' || (p.theme === 'system' && mq.matches);
      el.dataset.theme = dark ? 'dark' : 'light';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B1724' : '#102A43');
    };
    apply();
    el.dataset.fs = p.fontSize;
    el.dataset.hs = p.headingSize;
    el.dataset.ls = p.lineSpacing;
    el.dataset.density = p.density;
    el.dataset.contrast = p.contrast;
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [p.theme, p.fontSize, p.headingSize, p.lineSpacing, p.density, p.contrast]);
}
