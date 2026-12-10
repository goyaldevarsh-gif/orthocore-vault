import { describe, expect, it } from 'vitest';
import { search, suggest } from './search';

const firstTopic = (q: string) => {
  const h = search(q).find((x) => x.kind === 'topic');
  return h && h.kind === 'topic' ? h.topic.id : undefined;
};

describe('search', () => {
  it('finds by title', () => expect(firstTopic('compartment syndrome')).toBe('compartment-syndrome'));
  it('abbreviations', () => {
    expect(firstTopic('ACS')).toBe('compartment-syndrome');
    expect(firstTopic('DCO')).toBe('polytrauma');
    expect(firstTopic('ATLS')).toBe('primary-survey');
    expect(firstTopic('gustilo')).toBe('open-fractures');
    expect(firstTopic('SBAR')).toBe('referral-escalation');
  });
  it('US spelling maps to UK', () => expect(search('hemorrhage').length).toBeGreaterThan(0));
  it('body text search returns a snippet that opens the right section', () => {
    const h = search('binder trochanters').find((x) => x.kind === 'topic');
    expect(h && h.kind === 'topic' && h.topic.id).toBe('pelvic-trauma');
  });
  it('finds calculators', () => {
    expect(search('GCS').some((h) => h.kind === 'tool' && h.tool.id === 'gcs')).toBe(true);
    expect(search('shock index').some((h) => h.kind === 'tool' && h.tool.id === 'shock-index')).toBe(true);
  });
  it('every word must match', () => expect(search('compartment zzzz')).toEqual([]));
  it('empty query', () => expect(search('   ')).toEqual([]));
  it('suggestions', () => expect(suggest('comp').some((s) => s.to === '/topic/compartment-syndrome')).toBe(true));
});

import { findPassages } from './search';
describe('expert AI passages (local)', () => {
  it('finds the antibiotic timing passage for open fractures', () => {
    const p = findPassages('When should antibiotics be given in an open fracture?');
    expect(p[0].topic.id).toBe('open-fractures');
    expect(p.some((x) => /1 hour/.test(x.text))).toBe(true);
  });
  it('finds binder placement', () => {
    expect(findPassages('where to place pelvic binder trochanters')[0].topic.id).toBe('pelvic-trauma');
  });
  it('returns nothing for unrelated questions', () => expect(findPassages('best pizza in town')).toEqual([]));
});
