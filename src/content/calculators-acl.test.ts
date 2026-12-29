import { describe, it, expect } from 'vitest';
import { aclTunnelLength } from './calculators-acl';

describe('ACL tunnel and loop length', () => {
  it('all-inside: tibial socket is what is left plus 5 mm', () => {
    const r = aclTunnelLength({ mode: 1, len: 70, ia: 25, fem: 22 });
    expect(r?.value).toBe('Tibial socket 28 mm');
    expect(r?.tone).toBe('ok');
  });
  it('all-inside: under 20 mm in a socket warns, graft too short is flagged', () => {
    expect(aclTunnelLength({ mode: 1, len: 60, ia: 25, fem: 20 })?.tone).toBe('warn');
    expect(aclTunnelLength({ mode: 1, len: 40, ia: 25, fem: 22 })?.value).toBe('Graft too short');
    expect(aclTunnelLength({ mode: 1, len: 70, ia: 25 })).toBeNull();
  });
  it('button: longest loop leaves 20 mm of graft and needs 7 mm to flip', () => {
    const r = aclTunnelLength({ mode: 2, dist: 35, gin: 20 });
    expect(r?.value).toBe('Max loop 15 mm');
    expect(r?.tone).toBe('ok');
    expect(aclTunnelLength({ mode: 2, dist: 25, gin: 20 })?.tone).toBe('warn');
    expect(aclTunnelLength({ mode: 2, dist: 35, gin: 20, loop: 20 })?.tone).toBe('warn');
    expect(aclTunnelLength({ mode: 2, dist: 35, gin: 20, loop: 12 })?.tone).toBe('ok');
    expect(aclTunnelLength({ mode: 2, dist: 35 })).toBeNull();
  });
});
