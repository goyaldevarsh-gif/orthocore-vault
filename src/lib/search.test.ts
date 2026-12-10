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
