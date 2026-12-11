import { describe, expect, it } from 'vitest';
import { resolveTheme } from './store';
import { shareText } from '../components/ReadBar';

describe('reading controls', () => {
  it('auto theme follows the system, manual choices win', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('sepia', true)).toBe('sepia');
    expect(resolveTheme('light', true)).toBe('light');
  });
  it('share text carries title and link', () => {
    expect(shareText('Hip fracture', 'https://x/y')).toContain('Hip fracture');
    expect(shareText('Hip fracture', 'https://x/y')).toContain('https://x/y');
  });
});
