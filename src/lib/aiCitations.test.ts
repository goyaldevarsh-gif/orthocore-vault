import { describe, expect, it } from 'vitest';
import { checkCitations } from './aiCitations';

const ctx = 'Give 1 g cefazolin within 60 minutes of incision [AAOS 2020]. Tourniquet 250 mmHg.';
const allowed = ['AAOS 2020'];

describe('checkCitations', () => {
  it('keeps cited lines whose numbers are in the context', () => {
    const r = checkCitations('- Give 1 g cefazolin within 60 minutes. [AAOS 2020]\nCheck against the cited source and your local protocol.', allowed, ctx);
    expect(r.removed).toBe(0);
    expect(r.text).toContain('cefazolin');
  });
  it('removes uncited lines', () => {
    const r = checkCitations('- Give 1 g cefazolin.\n- Give 1 g cefazolin. [AAOS 2020]', allowed, ctx);
    expect(r.removed).toBe(1);
    expect(r.text.split('\n')).toHaveLength(1);
  });
  it('removes lines citing a source that was not provided', () => {
    expect(checkCitations('- Use 250 mmHg. [Campbell 2021]', allowed, ctx).removed).toBe(1);
    expect(checkCitations('- Use 250 mmHg. [AAOS 2020; Made Up 1999]', allowed, ctx).removed).toBe(1);
  });
  it('removes lines with a number that is not in the topic text', () => {
    expect(checkCitations('- Give 2 g cefazolin. [AAOS 2020]', allowed, ctx).removed).toBe(1);
    expect(checkCitations('- Tourniquet 300 mmHg. [AAOS 2020]', allowed, ctx).removed).toBe(1);
  });
  it('does not match a number inside a longer number', () => {
    expect(checkCitations('- Give 6 minutes. [AAOS 2020]', allowed, ctx).removed).toBe(1);
  });
  it('passes the "does not cover" reply untouched', () => {
    const r = checkCitations('OrthoCore does not cover this yet.', allowed, ctx);
    expect(r.removed).toBe(0);
    expect(r.text).toBe('OrthoCore does not cover this yet.');
  });
});
