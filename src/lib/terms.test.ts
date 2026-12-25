import { describe, expect, it } from 'vitest';
import { TERMS } from '../content/glossary';
import { readableText, termsIn } from './terms';

describe('terms used here', () => {
  it('has a meaning for every key, once', () => {
    const keys = TERMS.map((t) => t.key);
    expect(new Set(keys).size).toBe(keys.length);
    TERMS.forEach((t) => expect(t.meaning.length).toBeGreaterThan(3));
  });
  it('finds a mnemonic and a short form', () => {
    const f = termsIn(['Muscle is judged by the four Cs.', 'Check the ACL and Klein’s line.']).map((t) => t.key);
    expect(f).toEqual(expect.arrayContaining(['four Cs', 'ACL', "Klein's line"]));
  });
  it('ignores author initials in citations', () => {
    expect(termsIn(readableText(['Courtesy: Ostrum RF, McKee MD'])).length).toBe(0);
    expect(termsIn(['Tornetta P III, Ricci WM, Ostrum RF, see.']).map((t) => t.key)).not.toContain('RF');
  });
  it('does not repeat what the page already says', () => {
    expect(termsIn(['The anterior cruciate ligament (ACL) tears.']).map((t) => t.key)).not.toContain('ACL');
  });
});
