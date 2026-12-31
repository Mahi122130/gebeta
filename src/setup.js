import { applyLook } from './lib/look.js';
import * as P from './lib/plan.js';
import * as R from './lib/remind.js';
import { L } from './lib/text.js';
import { syncSoon } from './reminders.js';
import { blank, clean, now, render, save, state } from './state.js';

export const FIELDS = { age: [6, 110], height: [80, 230], weight: [12, 300] };

export const setupSteps = () => ['hello', 'who', 'body', 'health', 'goal', 'fast'];

export function checkStep(id) {
  const f = state.setup.f,
    bad = (k) => !(f[k] >= FIELDS[k][0] && f[k] <= FIELDS[k][1]);
  if (id === 'who') {
    if (f.age && f.age < 6)
      return L(
        'Gebeta is for ages 6 and up. For younger children, ask a health worker.',
        'ገበታ ከ6 ዓመት በላይ ላሉ ነው። ለትንንሽ ልጆች የጤና ባለሙያ ያማክሩ።',
      );
    if (bad('age')) return L('Enter an age between 6 and 110.', 'ከ6 እስከ 110 ያለ ዕድሜ ያስገቡ።');
    f.age = Math.floor(f.age);
    if (f.age < 18 && !f.adult)
      return L(
        'Please do this part with a parent or guardian, then tick the box.',
        'እባክዎ ይህን ከወላጅ ወይም አሳዳጊ ጋር ይሙሉ፣ ከዚያ ምልክት ያድርጉ።',
      );
    if (!f.gender) return L('Choose one of the gender options.', 'ከጾታ አማራጮች አንዱን ይምረጡ።');
  }
  if (id === 'body') {
    if (bad('height')) return L('Enter height in centimetres, like 165.', 'ቁመት በሴንቲሜትር ያስገቡ፣ ለምሳሌ 165።');
    if (bad('weight')) return L('Enter weight in kilograms, like 60.', 'ክብደት በኪሎግራም ያስገቡ፣ ለምሳሌ 60።');
    const b = P.bmi(f);
    if (b < 9 || b > 80) return L('Height and weight do not match. Please check them.', 'ቁመትና ክብደት አይጣጣሙም። እባክዎ ያረጋግጡ።');
    if (f.age >= 18 && !f.activity) return L('Choose what a normal day looks like.', 'የዘወትር ቀንዎን ይምረጡ።');
  }
  if (id === 'goal' && !P.goalsFor(f).includes(f.goal)) return L('Choose a goal.', 'ግብ ይምረጡ።');
  return '';
}

export function startSetup() {
  const p = state.data.profile;
  state.setup = {
    i: p ? 1 : 0,
    err: '',
    f: p
      ? { ...p, health: [...p.health], avoid: [...p.avoid], adult: p.age < 18, theme: state.data.set.theme }
      : { name: '', health: [], avoid: [], fasting: 'none', firstMeal: 0, theme: null },
  };
}

// One phone, one person: a second person would mix up the first one's progress, so ask before anything changes.
export const same = (s) =>
  String(s || '')
    .trim()
    .toLowerCase();

export function otherPerson(f) {
  const p = state.data.profile;
  if (!p || state.setup.known) return false;
  if (same(p.name) && same(f.name) && same(p.name) !== same(f.name)) return true;
  return Math.abs(f.age - p.age) > 5 || (f.gender !== p.gender && f.gender !== 'x' && p.gender !== 'x');
}

export function finishSetup() {
  const f = state.setup.f;
  if (state.setup.fresh) {
    const { lang, eth, big } = state.data.set;
    state.data = blank();
    Object.assign(state.data.set, { lang, eth, big });
    R.sync([]);
  }
  if (f.gender === 'm' || f.age < 15) f.health = f.health.filter((h) => h !== 'pregnant' && h !== 'breastfeeding');
  if (P.gentleFast(f)) f.firstMeal = 0;
  state.data.profile = clean({ app: 'gebeta', profile: f }).profile;
  state.setup = null;
  state.tab = 'today';
  state.day = now();
  save();
  navigator.storage?.persist?.();
  applyLook();
  render();
  scrollTo(0, 0);
  syncSoon();
}
