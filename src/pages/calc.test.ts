import { describe, expect, it } from 'vitest';
import { resultText } from './Calc';

describe('resultText', () => {
  it('formats a result for a case note', () => {
    expect(resultText('MESS', { value: '8', headline: 'High risk', lines: ['Consider amputation discussion'] }))
      .toBe('MESS: 8\nHigh risk\n- Consider amputation discussion');
  });
});
