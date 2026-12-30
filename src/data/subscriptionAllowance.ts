export const plans = { Classic: 50, Signature: 100, Premium: 200 } as const;
export type Plan = keyof typeof plans;
// UTC month anniversaries, clamped to the last day of the target month.
export function anniversary(start: Date, months: number): Date {
  const d = new Date(start.getTime());
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(d.getTime());
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  d.setUTCDate(Math.min(day, last.getUTCDate()));
  return d;
}
export function balance(plan: Plan, start: Date, now: Date, redeemed: number) {
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(now.getTime()) ||
      !Number.isSafeInteger(redeemed) || redeemed < 0 || !Object.prototype.hasOwnProperty.call(plans, plan)) {
    throw new Error('Invalid subscription balance input');
  }
  const end = anniversary(start, 12);
  const quarter = [0, 3, 6, 9].filter(m => now >= anniversary(start, m)).length;
  const active = quarter > 0 && now < end;
  const earned = active ? quarter * plans[plan] : 0;
  return { active, quarter: active ? quarter : 0, earned, redeemed,
    remaining: Math.max(0, earned - redeemed),
    next: active && quarter < 4 ? anniversary(start, quarter * 3) : null, end };
}
