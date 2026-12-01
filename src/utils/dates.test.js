import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { addDays, getLongestStreak, getStreak, toDateKey } from './dates.js';

describe('dates', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 1, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('перетворює дату у формат РРРР-ММ-ДД', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('додає і віднімає дні', () => {
    expect(toDateKey(addDays(new Date(2026, 11, 1), -1))).toBe('2026-11-30');
    expect(toDateKey(addDays(new Date(2026, 11, 31), 1))).toBe('2027-01-01');
  });

  it('рахує серію, якщо сьогодні звичку виконано', () => {
    expect(getStreak(['2026-11-29', '2026-11-30', '2026-12-01'])).toBe(3);
  });

  it('рахує серію від учора, якщо сьогодні ще не виконано', () => {
    expect(getStreak(['2026-11-29', '2026-11-30'])).toBe(2);
  });

  it('повертає 0, якщо вчора і сьогодні не виконано', () => {
    expect(getStreak(['2026-11-20'])).toBe(0);
    expect(getStreak([])).toBe(0);
  });

  it('знаходить найдовшу серію з пропусками', () => {
    expect(
      getLongestStreak([
        '2026-11-01',
        '2026-11-02',
        '2026-11-04',
        '2026-11-05',
        '2026-11-06',
      ]),
    ).toBe(3);
    expect(getLongestStreak([])).toBe(0);
  });
});
