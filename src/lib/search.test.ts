import { describe, expect, it } from 'vitest';
import { didYouMean, search, searchWithMeta } from './search';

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
    ['nof', 'neck-of-femur-fracture'], ['dhs', 'neck-of-femur-fracture'], 
    ['dvt', 'vte-prophylaxis'], ['pop slab', 'casts-and-slabs'], ['compound fracture', 'open-fracture-management'],
    ['rta', 'primary-survey'], ['cs', 'compartment-syndrome'],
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

describe('search: launch scope', () => {
  it('does not surface hidden or planned topics', () => {
    const ids = new Set(['ctev', 'pressure-ulcers', 'npwt', 'primary-tka', 'spinal-tb']);
    for (const q of ['ctev', 'clubfoot', 'bedsore', 'vac', 'tka', 'pott']) expect(search(q).some((h) => ids.has(h.id))).toBe(false);
  });
});

describe('search: catchy search', () => {
  const top = (q: string, n = 5) => search(q).slice(0, n).map((h) => h.id);
  it('understands Hinglish and symptom words', () => {
    expect(top('kamar dard')).toEqual(expect.arrayContaining(['lumbar-disc-herniation']));
    expect(top('wrist pain')).toEqual(expect.arrayContaining(['distal-radius-fracture', 'scaphoid-fracture']));
    expect(top('ghutne me dard', 8)).toContain('knee-osteoarthritis');
    expect(top('plaster', 1)).toContain('casts-and-slabs');
    expect(top('bachche ki haddi', 8).length).toBeGreaterThan(0);
  });
  it('jumps to a section inside a topic', () => {
    const h = search('hip fracture complications');
    expect(h.some((x) => x.group === 'Inside topics' && x.to.includes('neck-of-femur-fracture') && x.to.endsWith('s=complications'))).toBe(true);
  });
  it('does not list sections when only the topic is named', () => {
    expect(search('scaphoid fracture').some((h) => h.group === 'Inside topics' && h.sub.startsWith('Scaphoid'))).toBe(false);
  });
  it('finds pages such as Tools and the Trauma area', () => {
    expect(search('tools')[0].group).toBe('Browse');
  });
  it('suggests a spelling, handles swapped letters', () => {
    expect(didYouMean('ankel')).toBe('ankle');
    expect(top('ankel')).toContain('ankle-fracture');
    expect(didYouMean('scaphoid')).toBeNull();
  });
  it('shows closest matches when no result has every word', () => {
    const r = searchWithMeta('scaphoid zzzword');
    expect(r.partial).toBe(true);
    expect(r.hits.some((h) => h.id === 'scaphoid-fracture')).toBe(true);
    expect(searchWithMeta('xray wrist').hits.length).toBeGreaterThan(0);
  });
  it('is quick enough to run on every keystroke', () => {
    search('warm');
    const t = performance.now();
    for (const q of ['kamar dard', 'open fracture antibiotic', 'knee', 'gustilo']) search(q);
    expect(performance.now() - t).toBeLessThan(400);
  });
});
