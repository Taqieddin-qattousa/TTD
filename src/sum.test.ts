import { describe, it, expect } from 'vitest';
import { sum_list_elements } from './sum';

describe('sum_list_elements', () => {
  it('returns 0 for an empty array', () => {
    expect(sum_list_elements([])).toBe(0);
  });

  it('returns the sum for a list of positive numbers', () => {
    expect(sum_list_elements([1, 2, 3, 4,10])).toBe(20);
  });

});
