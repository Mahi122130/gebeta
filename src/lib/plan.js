import { DISHES, INJERA, forGoal, EXERCISES, EX } from './data.js';
import { jdn, orthodoxFast, ramadan, sun } from './calendar.js';

export const bmi = p => p.weight / (p.height / 100) ** 2;
export const isKid = p => p.age < 13;
export const isMinor = p => p.age < 18;
const has = (p, h) => (p.health || []).includes(h);
export const underweight = p => !isMinor(p) && bmi(p) < 18.5;
// People who keep regular meal times even on fasting days.
export const gentleFast = p => isMinor(p) || underweight(p) || ['pregnant', 'breastfeeding', 'diabetes', 'heart'].some(h => has(p, h));
export const gentleMove = p => p.age >= 60 || has(p, 'pregnant') || has(p, 'heart');
// Weight loss is only offered when it is safe to offer it.
export const canLose = p => !isMinor(p) && bmi(p) >= 21 && !has(p, 'pregnant') && !has(p, 'breastfeeding');
export const goalsFor = p => isKid(p) ? ['play', 'strong', 'run'] : isMinor(p) ? ['strong', 'run', 'energy'] : [canLose(p) && 'lose', 'strong', !has(p, 'pregnant') && 'gain', 'run', 'energy'].filter(Boolean);
export const themeFor = p => p.age < 13 ? 'anbessa' : p.gender !== 'm' && (has(p, 'pregnant') || has(p, 'breastfeeding')) ? 'enat' : p.age < 18 ? 'wetat' : p.age >= 60 ? 'buna' : p.gender === 'f' ? 'tilet' : p.gender === 'm' ? 'ras' : 'buna';

export function targets(p) {
  const water = isKid(p) ? 6 : 8;
  if (isMinor(p)) return { minor: true, kcal: p.age < 9 ? 1500 : p.age < 13 ? 1850 : p.gender === 'f' ? 2100 : 2400, protein: Math.round(p.weight * 0.95), water, minutes: 60, weekly: 420 };
  const s = p.gender === 'm' ? 5 : p.gender === 'f' ? -161 : -78;
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + s;
  let kcal = bmr * ({ low: 1.3, mid: 1.5, high: 1.7 }[p.activity] || 1.4);
  const goal = goalsFor(p).includes(p.goal) ? p.goal : 'energy';
  if (goal === 'lose') kcal = Math.max(kcal * 0.85, bmr, p.gender === 'm' ? 1500 : 1300);
  if (goal === 'gain' || underweight(p)) kcal += 400;
  if (goal === 'strong') kcal *= 1.04;
  if (has(p, 'pregnant')) kcal += 300;
  if (has(p, 'breastfeeding')) kcal += 450;
  const g = goal === 'strong' || goal === 'gain' ? 1.6 : goal === 'lose' ? 1.3 : p.age >= 60 ? 1.2 : 0.9;
  return { kcal: Math.round(kcal / 10) * 10, protein: Math.round(Math.min(p.weight, 25 * (p.height / 100) ** 2 * 1.1) * g), water, minutes: 30, weekly: 150 };
}

export function dayInfo(p, date, set = {}) {
  const orth = (p.fasting === 'orthodox') && orthodoxFast(date);
  const ram = (p.fasting === 'ramadan') && ramadan(date, set.ramAdj || 0);
  return { fast: !!(orth || ram), kind: orth ? 'orthodox' : ram ? 'ramadan' : null, info: orth || ram || null, gentle: gentleFast(p), vegan: !!orth };
}

export function slots(p, date, set = {}) {
  const f = dayInfo(p, date, set), S = (k, type, time, share) => ({ k, type, time, share });
  if (f.kind === 'ramadan' && !f.gentle) {
    const s = sun(date, set.city);
    return [S('suhoor', 'b', s.fajr - 45, .33), S('iftar', 's', s.set, .15), S('dinner', 'm', s.set + 45, .52)];
  }
  if (f.kind === 'orthodox' && !f.gentle && p.firstMeal > 0)
    return [S('lunch', 'm', p.firstMeal, .42), S('snack', 's', p.firstMeal + 150, .13), S('dinner', 'm', Math.max(p.firstMeal + 300, 1170), .45)];
  if (isKid(p)) return [S('breakfast', 'b', 420, .25), S('snack', 's', 600, .1), S('lunch', 'm', 750, .3), S('snack2', 's', 960, .1), S('dinner', 'm', 1140, .25)];
  return [S('breakfast', 'b', 450, .27), S('lunch', 'm', 765, .34), S('snack', 's', 960, .09), S('dinner', 'm', 1170, .3)];
}

// May this person eat this dish at all? Whole nuts and grains are a choking risk under 9; the safety of telba in pregnancy is not settled.
export const suits = (p, d) => !d.allergens.some(a => (p.avoid || []).includes(a)) && !(p.age < 9 && d.hard) && !(d.r.flax && (has(p, 'pregnant') || has(p, 'breastfeeding')));
export function options(p, date, slot, set = {}) {
  const f = dayInfo(p, date, set);
  const goal = goalsFor(p).includes(p.goal) ? p.goal : ''; return DISHES.filter(d => (slot.type === 'd' ? d.drink : d.type === slot.type) && (!f.vegan || d.fasting) && suits(p, d)).map(d => forGoal(d, goal));
}

const round = (x, s) => Math.round(x / s) * s;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// more = people who need extra protein get a bigger ladle and less injera.
export function portion(p, dish, budget, more = false) {
  if (dish.injera) {
    let serv = isKid(p) ? .75 : more ? 1.5 : 1;
    const inj = clamp(round((budget - dish.n.kcal * serv) / INJERA.kcal, .5), .5, isKid(p) ? 1 : 2);
    if (!isKid(p) && dish.n.kcal * serv + INJERA.kcal * inj < budget - 90) serv = clamp(round((budget - INJERA.kcal * inj) / dish.n.kcal, .5), 1, 2);
    if (more && dish.n.kcal * serv + INJERA.kcal * inj > budget + 120) serv = 1;
    return { serv, inj };
  }
  return { serv: clamp(round(budget / dish.n.kcal, dish.type === 'b' ? .25 : .5), dish.type === 'b' || isKid(p) ? .5 : 1, dish.drink ? (p.goal === 'lose' ? 1 : 2) : dish.type === 'b' ? 2 : 3), inj: 0 };
}
export function amounts(dish, q) {
  const o = {}; for (const k in dish.n) o[k] = dish.n[k] * q.serv + INJERA[k] * q.inj; return o;
}

// The right helping of any recipe for this person, sized like the meal it would replace.
export function sizeFor(p, dish, date, set) {
  const same = menu(p, date, set).filter(m => m.type === dish.type), t = targets(p);
  const budget = same.length ? same.reduce((a, m) => a + m.n.kcal, 0) / same.length : t.kcal * (dish.type === 'm' ? .32 : dish.type === 'b' ? .24 : .12);
  return portion(p, dish, budget);
}

const gcd = (a, b) => b ? gcd(b, a % b) : a;
// Walk through the whole list before repeating, and never land on the same dish every Wednesday or Friday.
function turn(day, perDay, i, len) {
  let k = 1; while (gcd(7 * perDay + k, len) !== 1) k++;
  return (day * perDay + i + Math.floor(day / 7) * k) % len;
}
const density = d => (d.n.protein + (d.injera ? INJERA.protein * .5 : 0)) / (d.n.kcal + (d.injera ? INJERA.kcal * .5 : 0));
export const needsProtein = p => !isMinor(p) && (['strong', 'gain', 'lose'].includes(p.goal) || p.age >= 60);
export const needsCalcium = p => isMinor(p) || p.age >= 50 || ['pregnant', 'breastfeeding'].some(h => has(p, h));
export function menu(p, date, set = {}, swaps = {}) {
  const t = targets(p), day = jdn(date), used = new Set(), out = [], seen = {}; let planned = 0;
  const list = slots(p, date, set), more = needsProtein(p);
  list.forEach((s, i) => {
    const pool = options(p, date, s, set), n = seen[s.type] = (seen[s.type] ?? -1) + 1, perDay = list.filter(x => x.type === s.type).length; let pref = pool;
    if (more && s.type !== 's') pref = [...pool].sort((a, b) => density(b) - density(a)).slice(0, Math.max(5, Math.ceil(pool.length * .7))).sort((a, b) => a.id < b.id ? -1 : 1);
    if (p.goal === 'lose' || p.goal === 'gain') { const fit = pool.filter(d => d.fits.includes(p.goal)); if (fit.length >= 4) pref = p.goal === 'gain' || s.type === 's' ? fit : [...fit].sort((a, b) => density(b) - density(a)).slice(0, Math.max(6, Math.ceil(fit.length * .8))).sort((a, b) => a.id < b.id ? -1 : 1); }
    // On fasting days a snack of beans, seeds or greens closes part of the protein gap.
    if (s.type === 's' && more && dayInfo(p, date, set).vegan) { const best = pref.filter(d => d.n.protein >= 4); if (best.length >= 3) pref = best; }
    if (s.type === 's' && needsCalcium(p) && (s.k === 'snack2' || (perDay === 1 && day % 3))) pref = pool.filter(d => d.n.calcium > 100);
    else if (s.type === 's' && isKid(p)) pref = pool.filter(d => d.n.calcium <= 100);
    // Drinks fill less than food: to lose weight keep only those with fibre or protein, and with diabetes leave out the sweet ones.
    if (s.type === 's') { const best = pref.filter(d => !d.drink || !(more && d.n.protein < 3.5) && !(p.goal === 'lose' && d.n.fibre < 3 && d.n.protein < 4) && !(has(p, 'diabetes') && (d.r.honey || d.r.dates || d.n.fibre < 3 && d.n.protein < 4))); if (best.length) pref = best; }
    if (s.type === 'm' && isKid(p)) pref = pool.filter(d => d.mild);
    if (!pref.length) pref = pool;
    let dish = pool.find(d => d.id === swaps[s.k]);
    if (!dish) {
      const dates = s.k === 'iftar' && pool.find(d => d.id === 'dates'); if (dates) dish = dates;
      else { const at = turn(day, s.type === 's' ? 1 : perDay, s.type === 's' ? 0 : n, pref.length); const order = pref.map((_, j) => pref[(at + j) % pref.length]); dish = order.find(d => !used.has(d.id)) || order[0]; }
    }
    used.add(dish.id);
    const budget = i === list.length - 1 ? clamp(t.kcal - planned, t.kcal * s.share * .75, t.kcal * s.share * 1.35) : t.kcal * s.share;
    const q = portion(p, dish, budget, more), nn = amounts(dish, q); planned += nn.kcal;
    out.push({ ...s, dish, q, n: nn });
  });
  return out;
}

// Every session trains legs, upper body and core, and raises the heart rate. The goal decides what gets more turns.
export const GROUPS = {
  legs: ['squat', 'lunge', 'bridge', 'legraise', 'heel', 'frog', 'chair'],
  push: ['pushup', 'dip', 'wallpush'],
  core: ['plank', 'superman', 'crunch', 'climber', 'kneetouch'],
  cardio: ['jacks', 'boxing', 'highknees', 'eskista'],
};
const ORDER = {
  lower: ['legs', 'legs', 'core', 'legs', 'legs', 'cardio', 'legs', 'legs', 'core'],
  upper: ['push', 'core', 'push', 'core', 'cardio', 'core', 'push', 'core', 'cardio'],
  cardio: ['cardio', 'legs', 'cardio', 'core', 'cardio', 'legs', 'cardio', 'core', 'legs'],
  lose: ['cardio', 'legs', 'core', 'push', 'cardio', 'legs', 'cardio', 'core', 'legs'],
  strong: ['legs', 'push', 'core', 'cardio', 'push', 'legs', 'core', 'legs', 'push'],
  gain: ['legs', 'push', 'core', 'cardio', 'push', 'legs', 'core', 'legs', 'push'],
  run: ['cardio', 'legs', 'core', 'push', 'legs', 'cardio', 'legs', 'core', 'cardio'],
  energy: ['cardio', 'legs', 'push', 'core', 'legs', 'cardio', 'core', 'legs', 'push'],
};
// Too easy for a healthy, active adult or teenager.
const EASY = new Set(['chair', 'wallpush', 'kneetouch']);
export function allowedMoves(p) {
  const no = new Set();
  if (gentleMove(p)) ['impact', 'floor', 'balance'].forEach(t => no.add(t));
  if (has(p, 'knee')) ['knee', 'impact'].forEach(t => no.add(t));
  if (has(p, 'back')) ['back', 'impact'].forEach(t => no.add(t));
  if (!isMinor(p) && bmi(p) >= 32) no.add('impact');
  return EXERCISES.filter(e => !e.tags.some(t => no.has(t)) && (!isKid(p) || e.kid));
}
export const FOCUS = ['full', 'lower', 'cardio', 'upper'];
export function workout(p, date, minutes, focus = 'full') {
  const ok = new Set(allowedMoves(p).map(e => e.id)), f = ids => ids.filter(i => ok.has(i));
  const [work, rest] = isKid(p) ? [30, 20] : gentleMove(p) ? [30, 30] : p.activity === 'low' ? [30, 30] : [40, 20];
  const total = Math.round(minutes * 60 / (work + rest)), short = minutes <= 5, warm = f(short ? ['march'] : ['march', 'armcircle']), cool = f(['sidebend', 'overhead', 'child']).slice(0, short ? 1 : 2);
  const easy = isKid(p) || gentleMove(p) || p.activity === 'low', kinds = short ? 3 : minutes <= 10 ? 5 : minutes <= 20 ? 7 : 9, day = jdn(date), picks = [];
  const lists = Object.fromEntries(Object.entries(GROUPS).map(([g, ids]) => { const a = f(ids), hard = a.filter(i => !EASY.has(i)); const l = easy || !hard.length ? a : hard; return [g, l.map((_, i) => l[(day + i) % l.length])]; }));
  for (const g of Array.from({ length: kinds }, (_, i) => (ORDER[focus] || ORDER[p.goal] || ORDER.energy)[i % 9])) { const x = lists[g].find(i => !picks.includes(i)) || Object.values(lists).flat().find(i => !picks.includes(i)); if (x) picks.push(x); }
  const n = total - warm.length - cool.length;
  const seq = [...warm, ...Array.from({ length: n }, (_, i) => picks[i % picks.length]), ...cool];
  return { work, rest, minutes, seq, unique: [...new Set(seq)].map(i => EX[i]) };
}
export function moveTime(p, date, set) {
  const f = dayInfo(p, date, set);
  if (f.kind === 'ramadan' && !f.gentle) return sun(date, set.city).set + 150;
  if (f.kind === 'orthodox' && !f.gentle && p.firstMeal > 0) return p.firstMeal + 120;
  return isKid(p) ? 1005 : 1050;
}
