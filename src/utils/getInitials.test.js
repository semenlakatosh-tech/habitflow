import { describe, expect, it } from 'vitest';
import { getInitials } from './getInitials.js';

describe('getInitials', () => {
  it('повертає перші літери імені та прізвища', () => {
    expect(getInitials('Семен Лакатош')).toBe('СЛ');
  });

  it('бере не більше двох літер і робить їх великими', () => {
    expect(getInitials('семен іванович лакатош')).toBe('СІ');
  });

  it('працює з одним словом і зайвими пробілами', () => {
    expect(getInitials('  test ')).toBe('T');
  });
});
