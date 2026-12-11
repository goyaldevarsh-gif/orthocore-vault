import { describe, expect, it } from 'vitest';
import { search } from './search';

describe('search', () => {
  it('finds a condition by alias', () => {
    expect(search('colles')[0].id).toBe('distal-radius-fracture');
    expect(search('acl')[0].id).toBe('acl-injury');
  });
  it('finds by prefix and multiple words', () => {
    expect(search('dist rad').some((h) => h.id === 'distal-radius-fracture')).toBe(true);
  });
  it('groups guidelines', () => {
    expect(search('boast').some((h) => h.group === 'Guidelines')).toBe(true);
  });
  it('returns nothing for empty query', () => {
    expect(search('  ')).toEqual([]);
  });
});

describe('search: real-world queries', () => {
  const top = (q: string, n = 3) => search(q).slice(0, n).map((h) => h.id);
  it.each([
    ['nof', 'neck-of-femur-fracture'], ['dhs', 'neck-of-femur-fracture'], ['tka', 'primary-tka'], ['tkr', 'primary-tka'],
    ['ctev', 'ctev'], ['dvt', 'vte-prophylaxis'], ['pop slab', 'casts-and-slabs'], ['compound fracture', 'open-fracture-management'],
    ['bedsore', 'pressure-ulcers'], ['vac', 'npwt'], ['rta', 'primary-survey'], ['cs', 'compartment-syndrome'],
    ['fever', 'postop-fever'], ['sciatica', 'lumbar-disc-herniation']
  ])('%s finds %s in the top results', (q, id) => {
    expect(top(q, 5)).toContain(id);
  });
  it('forgives typos', () => {
    expect(top('scaphiod')).toContain('scaphoid-fracture');
    expect(top('compartmnt syndrome')).toContain('compartment-syndrome');
    expect(top('supracondyler')).toContain('supracondylar-humerus-child');
    expect(top('pelvic fractur')).toContain('pelvic-ring-injury');
  });
  it('finds splints for an injury', () => {
    expect(search('boxer').some((h) => h.to.startsWith('/finder/'))).toBe(true);
    expect(search('thumb spica').some((h) => h.to.startsWith('/finder/'))).toBe(true);
  });
});
