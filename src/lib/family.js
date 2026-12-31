// Family gebeta: one pot for everyone, shared out by age and need. Nothing leaves the phone.
import { DISHES, ALLERGEN } from './data.js';
import { targets, portion, menu, dayInfo, suits, isMinor, needsProtein, goalsFor } from './plan.js';
import { jdn } from './calendar.js';
export const MEALS = [['breakfast', 'b', .27], ['lunch', 'm', .34], ['dinner', 'm', .3]];
const KG = [[2, 12, 87], [3, 14, 95], [4, 16, 102], [5, 18, 109], [6, 20, 115], [7, 23, 121], [8, 25, 127], [9, 28, 133], [10, 32, 138], [11, 36, 143], [12, 40, 149], [13, 45, 156], [14, 50, 160], [15, 54, 164], [16, 57, 167], [17, 60, 169]];
// Family members give no height or weight; a typical healthy body for their age is used only to size the share.
export function person(m) {
  const k = KG.find(x => x[0] === m.age), a = m.gender === 'm' ? [66, 170] : m.gender === 'f' ? [57, 159] : [61, 164], [weight, height] = k ? k.slice(1) : a;
  return { ...m, weight, height, activity: 'mid', goal: 'energy', fasting: 'none', firstMeal: 0, health: m.health || [], avoid: m.avoid || [] };
}
const home = (me, fam) => [{ ...me, me: true }, ...fam.map(person)];
const vegan = (me, date, set) => dayInfo(me, date, set).vegan;

export function familyPool(me, fam, date, set, type) {
  const all = home(me, fam), v = vegan(me, date, set);
  return DISHES.filter(d => d.type === type && (!v || d.fasting) && all.every(p => suits(p, d)));
}
// The meal already in my plan is the first choice, so I and the family eat the same thing.
export function familyDay(me, fam, date, set, swaps = {}, own = {}) {
  const mine = menu(me, date, set, swaps), plan = MEALS.map(([k]) => mine.find(x => x.k === k)?.dish.id ?? own[k]), used = new Set(), out = {};
  for (const [k, type] of MEALS) {
    const pool = familyPool(me, fam, date, set, type), m = mine.find(x => x.k === k); if (!pool.length) { out[k] = null; continue; }
    const want = m ? m.dish.id : own[k], day = jdn(date), kids = fam.some(x => x.age < 9);
    let d = pool.find(x => x.id === want);
    if (!d) { const nice = kids ? pool.filter(x => x.mild) : pool, l = nice.length ? nice : pool, at = (day * 3 + (k === 'dinner' ? 1 : 0)) % l.length; d = l.map((_, i) => l[(at + i) % l.length]).find(x => !used.has(x.id) && !plan.includes(x.id)) || l.find(x => !used.has(x.id)) || l[at]; }
    used.add(d.id); out[k] = d;
  }
  return out;
}
const ok = (p, k) => !p.avoid.some(a => ALLERGEN[a]?.includes(k));
function extra(p, meal, v) {
  const has = h => p.health.includes(h), sick = has('diabetes'), milk = !v && ok(p, 'milk'), goal = goalsFor(p).includes(p.goal) ? p.goal : '';
  if (has('pregnant') && meal === 'lunch') return { r: { chickpea: 30, orange: 150 }, why: 'iron' };
  if (has('breastfeeding') && meal === 'lunch') return { r: { orange: 150 }, why: 'iron' };
  if (has('breastfeeding') && meal === 'dinner') return milk ? { r: { milk: 200 }, why: 'milk' } : null;
  if (p.age < 13 && meal === 'breakfast') return milk ? { r: { milk: 200 }, why: 'grow' } : { r: { banana: 100 }, why: 'grow' };
  if (!isMinor(p) && goal === 'gain' && meal === 'breakfast' && ok(p, 'peanut')) return { r: { peanut: 25 }, why: 'gain' };
  if (p.age >= 60 && meal === 'dinner' && milk && !sick) return { r: { yogurt: 150 }, why: 'bone' };
  return null;
}
// Each person's share of one dish, and what goes in the pot.
export function shareOut(me, fam, date, set, meal, d) {
  const [, , part] = MEALS.find(x => x[0] === meal), v = vegan(me, date, set), pot = {}, buy = {}; let serv = 0, inj = 0;
  const people = home(me, fam).map(p => {
    const q = p.age < 6 ? { serv: .5, inj: d.injera ? .5 : 0 } : portion(p, d, targets(p).kcal * part, needsProtein(p));
    serv += q.serv; inj += q.inj; const x = extra(p, meal, v); if (x) for (const [k, g] of Object.entries(x.r)) buy[k] = (buy[k] || 0) + g;
    return { p, q, extra: x, goal: p.me && !isMinor(p) && goalsFor(p).includes(p.goal) ? p.goal : '' };
  });
  for (const [k, g] of Object.entries(d.r)) { pot[k] = g * serv; buy[k] = (buy[k] || 0) + g * serv; }
  if (inj) buy.teff = (buy.teff || 0) + 100 * inj;
  return { people, pot, buy, serv, inj };
}
