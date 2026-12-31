import { SLOT, state } from '../state.js';
import * as cal from './calendar.js';
import * as P from './plan.js';

export const L = (en, am) => (state.data.set.lang === 'am' ? am : en);

export const nm = (o) => L(o.en, o.am);

export const pair = (a) => L(a[0], a[1]);

export const exName = (e) => (P.isKid(state.data.profile) && e.kid ? pair(e.kid) : nm(e));

export function clock(m) {
  m = ((Math.round(m) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60),
    mm = String(m % 60).padStart(2, '0');
  if (state.data.set.eth) {
    const part =
        h < 6 ? L('at night', 'ከሌሊቱ') : h < 12 ? L('morning', 'ከጠዋቱ') : h < 18 ? L('afternoon', 'ከቀኑ') : L('evening', 'ከምሽቱ'),
      t = `${(h + 6) % 12 || 12}:${mm}`;
    return L(`${t} ${part}`, `${part} ${t}`);
  }
  return `${h % 12 || 12}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
}

export const ethDate = (d) => {
  const e = cal.toEth(d);
  return `${pair(cal.ETH_MONTHS[e.m - 1])} ${e.d}, ${e.y}`;
};

export const frac = (n) => {
  const w = Math.floor(n),
    f = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[n - w] || '';
  return (w || !f ? w : '') + f;
};

export function portionText(d, q) {
  const unit = pair(d.unit),
    plural = state.data.set.lang === 'en' && q.serv > 1 ? (/s$/.test(unit) ? 'es' : 's') : '',
    a = `${frac(q.serv)} ${unit}${plural}`;
  return q.inj ? `${frac(q.inj)} ${L('injera', 'እንጀራ')} + ${a}` : a;
}

export const about = (n) => Math.round(n / 10) * 10;

export const slotName = (k) => pair(SLOT[k]);

export const secs = (d) => d.moves.reduce((a, m) => a + m.sec, 0);

export const mins = (d) => Math.floor(secs(d) / 60);

export const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const FOCUS = {
  full: [
    ['Full body', 'ሙሉ ሰውነት'],
    ['Big adventure', 'ትልቁ ጀብዱ'],
  ],
  lower: [
    ['Legs and hips', 'እግርና ዳሌ'],
    ['Strong legs', 'ጠንካራ እግር'],
  ],
  cardio: [
    ['Heart and stamina', 'ልብና ጽናት'],
    ['Fast feet', 'ፈጣን እግር'],
  ],
  upper: [
    ['Arms and core', 'ክንድና ሆድ'],
    ['Strong arms', 'ጠንካራ ክንድ'],
  ],
};

export const focusName = (f) => pair(FOCUS[f][P.isKid(state.data.profile) ? 1 : 0]);

export const span = (w) => `${clock(w.from)} ${L('to', 'እስከ')} ${clock(w.to)}`;

export const mName = (m, i) =>
  m.name || (m.age < 13 ? L(`Child, ${m.age}`, `ልጅ፣ ${m.age}`) : L(`Person ${i + 1}`, `ሰው ${i + 1}`));

export const SPOON = { oil: 4.5, niter: 4.5, honey: 7, berbere: 2.3, lemon: 5, flax: 3.4, ginger: 2 };

export function measure(k, g) {
  const base = `${Math.round(g)} ${L('g', 'ግ')}`;
  if (!SPOON[k]) return base;
  const t = Math.max(0.5, Math.round((g / SPOON[k]) * 2) / 2);
  return t >= 6
    ? `${base} (${frac(Math.round((t / 3) * 2) / 2)} ${L('tbsp', 'የሾርባ ማንኪያ')})`
    : `${base} (${frac(t)} ${L('tsp', 'የሻይ ማንኪያ')})`;
}

export const owner = () => state.data.profile.name || L('someone else', 'የሌላ ሰው');
