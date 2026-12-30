import { describe, expect, it } from 'vitest';
import { anniversary, balance } from './subscriptionAllowance';
const start = new Date('2027-01-31T00:00:00Z');
describe('annual flower allowances', () => {
  it('releases only current and previous quarters and rolls unused stems', () => {
    expect(balance('Classic', start, start, 20).remaining).toBe(30);
    expect(balance('Classic', start, anniversary(start, 3), 20).remaining).toBe(80);
    expect(balance('Classic', start, anniversary(start, 9), 20).remaining).toBe(180);
  });
  it('supports all plans and expires the balance at renewal', () => {
    expect(balance('Signature', start, anniversary(start, 9), 0).remaining).toBe(400);
    expect(balance('Premium', start, anniversary(start, 9), 0).remaining).toBe(800);
    expect(balance('Premium', start, anniversary(start, 12), 0).remaining).toBe(0);
    expect(balance('Classic', start, new Date('2027-01-30'), 0).remaining).toBe(0);
  });
  it('clamps anniversaries and does not allow negative available balances', () => {
    expect(anniversary(start, 3).toISOString()).toBe('2027-04-30T00:00:00.000Z');
    expect(balance('Classic', start, start, 50).remaining).toBe(0);
    expect(() => balance('Classic', start, start, -1)).toThrow();
  });
});
