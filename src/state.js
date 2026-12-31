import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import * as cal from './lib/calendar.js';
import { SHELVES } from './lib/cook.js';
import { DISH } from './lib/data.js';
import * as Fam from './lib/family.js';
import * as P from './lib/plan.js';
import { L } from './lib/text.js';

export const STORE = 'gebeta';

export const blank = () => ({
  app: 'gebeta',
  v: 1,
  profile: null,
  set: {
    lang: 'am',
    theme: null,
    eth: true,
    big: false,
    rem: { meals: false, move: false, water: false },
    moveAt: null,
    remAsk: false,
    city: 'addis',
    ramAdj: 0,
  },
  family: [],
  days: {},
});

export const num = (x, a, b, d = 0) => (Number.isFinite(+x) && x !== null && x !== '' ? Math.min(b, Math.max(a, +x)) : d);

export const oneOf = (x, list, d) => (list.includes(x) ? x : d);

export const HEALTH = ['pregnant', 'breastfeeding', 'diabetes', 'heart', 'knee', 'back'];

export const AVOID = ['peanut', 'gluten', 'milk', 'egg', 'sesame', 'fish'];

export const cleanMember = (m) => {
  const age = Math.round(num(m.age, 2, 110, 30)),
    gender = oneOf(m.gender, ['f', 'm', 'x'], 'x');
  return {
    name: String(m.name || '')
      .trim()
      .slice(0, 20),
    age,
    gender,
    health: ['pregnant', 'breastfeeding', 'diabetes'].filter(
      (h) => (m.health || []).includes(h) && (h === 'diabetes' || (gender !== 'm' && age >= 15 && age < 56)),
    ),
    avoid: AVOID.filter((h) => (m.avoid || []).includes(h)),
  };
};

// Everything loaded from storage or a backup file passes through here.
export function clean(raw) {
  const s = blank();
  if (!raw || raw.app !== 'gebeta') return null;
  const q = raw.set || {},
    p = raw.profile;
  s.set = {
    lang: oneOf(q.lang, ['am', 'en'], 'am'),
    theme: q.theme === 'buna' ? 'buna' : null,
    rem: { meals: !!q.rem?.meals, move: !!q.rem?.move, water: !!q.rem?.water, buna: !!q.rem?.buna },
    bunaOff: !!q.bunaOff,
    moveAt: Number.isInteger(q.moveAt) && q.moveAt >= 0 && q.moveAt < 1440 ? q.moveAt : null,
    remAsk: !!q.remAsk,
    eth: q.eth !== false,
    big: !!q.big,
    city: q.city in cal.CITIES ? q.city : 'addis',
    ramAdj: Math.round(num(q.ramAdj, -1, 1)),
    installHide: !!q.installHide,
    fastHide: typeof q.fastHide === 'string' ? q.fastHide.slice(0, 60) : '',
    pantry: Array.isArray(q.pantry) ? [...new Set(q.pantry)].filter((k) => SHELVES.some((s) => s[3].includes(k))) : [],
  };
  if (p)
    s.profile = {
      name: String(p.name || '').slice(0, 30),
      age: Math.round(num(p.age, 6, 110, 25)),
      gender: oneOf(p.gender, ['f', 'm', 'x'], 'x'),
      height: num(p.height, 80, 230, 165),
      weight: num(p.weight, 12, 300, 60),
      goal: oneOf(p.goal, ['lose', 'strong', 'gain', 'run', 'energy', 'play'], 'energy'),
      activity: oneOf(p.activity, ['low', 'mid', 'high'], 'low'),
      fasting: oneOf(p.fasting, ['none', 'orthodox', 'ramadan'], 'none'),
      firstMeal: oneOf(+p.firstMeal, [0, 720, 900], 0),
      health: HEALTH.filter((h) => (p.health || []).includes(h)),
      avoid: AVOID.filter((h) => (p.avoid || []).includes(h)),
    };
  if (Array.isArray(raw.family))
    s.family = raw.family
      .filter((m) => m && num(m.age, 0, 110) >= 2)
      .slice(0, 12)
      .map(cleanMember);
  for (const [k, d] of Object.entries(raw.days || {})) {
    if (!/^\d{4}-\d\d-\d\d$/.test(k) || !d) continue;
    const o = {
      meals: {},
      swaps: {},
      moves: [],
      water: Math.round(num(d.water, 0, 20)),
      steps: Math.round(num(d.steps, 0, 100000)),
    };
    for (const [m, v] of Object.entries(d.meals || {}))
      if (SLOT[m] && DISH[v?.id]) o.meals[m] = { id: v.id, kcal: num(v.kcal, 0, 5000), protein: num(v.protein, 0, 400) };
    for (const [m, v] of Object.entries(d.swaps || {})) if (SLOT[m] && DISH[v]) o.swaps[m] = v;
    if (Array.isArray(d.moves))
      o.moves = d.moves
        .slice(0, 50)
        .map((m) => ({
          sec: Math.round(num(m.sec, 0, 36000)),
          sets: Math.round(num(m.sets, 0, 200)),
          kind: oneOf(m.kind, ['workout', 'walk'], 'workout'),
        }));
    if (Array.isArray(d.buna)) o.buna = d.buna.filter((t) => Number.isInteger(t) && t >= 0 && t < 1440).slice(0, 12);
    for (const [k2] of Fam.MEALS) if (DISH[d.fam?.[k2]]) (o.fam ||= {})[k2] = d.fam[k2];
    if (d.weight) o.weight = num(d.weight, 12, 300, 60);
    s.days[k] = o;
  }
  return s;
}

export const SLOT = {
  breakfast: ['Breakfast', 'ቁርስ'],
  lunch: ['Lunch', 'ምሳ'],
  snack: ['Snack', 'መክሰስ'],
  snack2: ['Afternoon snack', 'የከሰዓት መክሰስ'],
  dinner: ['Dinner', 'እራት'],
  suhoor: ['Suhoor', 'ሱሁር'],
  iftar: ['Iftar', 'ኢፍጣር'],
};

export const clockNow = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

export const now = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
};

export const emptyDay = () => ({ meals: {}, swaps: {}, moves: [], water: 0, steps: 0 });

export const log = (d) => state.data.days[cal.key(d)] || emptyDay();

export const edit = (d) => (state.data.days[cal.key(d)] ||= emptyDay());

export const nextType = () => {
  const m = clockNow(),
    l = log(now());
  return (P.slots(state.data.profile, now(), state.data.set).find((x) => !l.meals[x.k] && x.time > m - 100) || { type: 'm' })
    .type;
};

export const freshCook = () => ({ type: nextType(), time: 0, show: false, more: false, msg: '' });

const load = () => {
  try {
    return clean(JSON.parse(localStorage.getItem(STORE))) || blank();
  } catch {
    return blank(); /* first visit or unreadable */
  }
};

// Everything the screens show comes from here. Change it, then call render().
export const state = {
  data: load(), // saved on the phone
  tab: 'today',
  day: now(),
  minutes: 20,
  focus: 'full',
  foodTab: 'day',
  filter: { fast: null, type: '' },
  calMonth: null,
  cook: { type: 'm', time: 0, show: false, more: false, msg: '' },
  recipe: null,
  table: { meal: null },
  member: null,
  setup: null,
  player: null,
  just: null,
  reminders: 'off',
  sheet: null,
  toast: { text: '', show: false },
};

let version = 0;
const listeners = new Set();
const subscribe = (f) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
export const useStore = () => useSyncExternalStore(subscribe, () => version);

// Draws at once, so scrolling and focus right after it act on the new screen.
export function render() {
  flushSync(() => {
    version++;
    listeners.forEach((f) => f());
  });
  state.just = null;
}

let storageOk = true;
export const save = () => {
  try {
    localStorage.setItem(STORE, JSON.stringify(state.data));
    storageOk = true;
  } catch {
    if (storageOk) toast(L('Could not save on this phone. Free some space.', 'በስልኩ ላይ ማስቀመጥ አልተቻለም። ቦታ ያስለቅቁ።'));
    storageOk = false;
  }
};

export function sheet(title, body) {
  state.sheet = { title, body };
  render();
}
export function closeSheet() {
  if (!state.sheet) return;
  state.sheet = null;
  render();
}

let toastTimer;
export function toast(text) {
  state.toast = { text, show: true };
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = { text, show: false };
    render();
  }, 2600);
}
