// Buna time: when coffee or tea sits well away from iron-rich meals and from sleep.
// Coffee an hour before a meal did not lower iron uptake, an hour after it did (Morck 1983), so 2 hours are left after a meal.
// Caffeine even 6 hours before bed cut sleep (Drake 2013), so the last cup is 6 hours before a usual 22:30 bedtime.
import { slots, dayInfo, isMinor } from './plan.js';
export const BEFORE = 60, AFTER = 120, FIRST = 390, LAST = 990;
export const bunaFor = p => !!p && !isMinor(p);

export function bunaTimes(p, date, set = {}) {
  const f = dayInfo(p, date, set), all = slots(p, date, set), closed = f.fast && !f.gentle, day = all.filter(s => s.k !== 'suhoor');
  const start = closed && (f.kind === 'ramadan' || p.firstMeal > 0) ? Math.max(FIRST, day[0].time) : FIRST;
  const zones = day.filter(s => s.type !== 's').map(s => ({ k: s.k, meal: s.time, from: s.time - BEFORE, to: s.time + AFTER })).sort((a, b) => a.from - b.from);
  const gaps = end => { const out = []; let t = start; for (const z of [...zones, { from: end, to: end }]) { const to = Math.min(z.from, end); if (to - t >= 20) out.push({ from: t, to }); t = Math.max(t, z.to); } return out; };
  let good = gaps(LAST).filter(w => w.from > FIRST), late = false;
  // On late fasting days no time is good for both iron and sleep; offer the first one that protects iron and say so.
  if (!good.length) { late = true; good = gaps(1380).slice(0, 1); }
  return { good, zones, start, late };
}
// How one cup did: good, meal (too near a meal), late (near sleep) or early (before the fast ends).
export function judge(t, plan) {
  if (t < plan.start && plan.start > FIRST) return { r: 'early' };
  const z = plan.zones.find(x => t > x.from && t < x.to); if (z) return { r: 'meal', k: z.k };
  return { r: t > LAST ? 'late' : 'good' };
}
// Small cups a day that keep a careful distance from the usual caffeine limits.
export const cupLimit = p => ['pregnant', 'breastfeeding', 'heart'].some(h => (p.health || []).includes(h)) ? 2 : 4;
