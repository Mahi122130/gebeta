import { clockNow, log, now, state } from '../state.js';
import * as B from './buna.js';
import * as cal from './calendar.js';
import { DISH } from './data.js';
import * as Fam from './family.js';
import * as P from './plan.js';
import { L, clock, nm, slotName, span } from './text.js';

export const menuFor = (d) => P.menu(state.data.profile, d, state.data.set, log(d).swaps);

export function mealsWithState(d) {
  const l = log(d);
  return menuFor(d).map((m) => {
    const e = l.meals[m.k];
    const dish = e ? DISH[e.id] : m.dish;
    return { ...m, dish, done: !!e, name: `${slotName(m.k)}: ${nm(dish)}`, color: dish.color };
  });
}

export function fastInfo(d) {
  const f = P.dayInfo(state.data.profile, d, state.data.set);
  if (!f.fast) return null;
  const i = f.info,
    multi = i.total > 1;
  let tip =
    f.kind === 'ramadan'
      ? L('Meals move to suhoor and iftar.', 'ምግቦች ወደ ሱሁርና ኢፍጣር ተዛውረዋል።')
      : L('Every dish today is free of animal foods.', 'የዛሬ ምግቦች በሙሉ የጾም ናቸው።');
  if (f.gentle)
    tip = P.isMinor(state.data.profile)
      ? L('Growing bodies need every meal, so meal times stay normal.', 'በእድገት ላይ ያሉ ልጆች ሁሉም ምግብ ስለሚያስፈልጋቸው የምግብ ሰዓት አልተቀየረም።')
      : L(
          'For your health, meal times stay normal. Ask your doctor before skipping meals.',
          'ለጤናዎ ሲባል የምግብ ሰዓት አልተቀየረም። ምግብ ከመዝለልዎ በፊት ሐኪምዎን ያማክሩ።',
        );
  return { f, i, multi, tip, key: i.en + cal.key(cal.addDays(d, 1 - i.day)) };
}

export const dayNo = (d) => Math.floor((d - d.getTimezoneOffset() * 60000) / 864e5);

export function bunaState(d) {
  const p = B.bunaTimes(state.data.profile, d, state.data.set),
    m = clockNow(),
    on = p.good.find((w) => m >= w.from && m < w.to),
    next = p.good.find((w) => w.from > m),
    j = B.judge(m, p);
  const name = (k) => slotName(k).toLowerCase();
  if (on)
    return {
      p,
      ok: true,
      big: L(`Good time now, until ${clock(on.to)}`, `አሁን ጥሩ ሰዓት ነው፣ እስከ ${clock(on.to)}`),
      line: p.late
        ? L(
            'It is away from your meals. Take one small cup only, as it is close to bedtime.',
            'ከምግብ ሰዓትዎ የራቀ ነው። ለመኝታ ስለቀረበ አንድ ትንሽ ሲኒ ብቻ ይጠጡ።',
          )
        : L(
            'Far enough from your meals, so your body can take more iron from your food.',
            'ከምግብ ሰዓትዎ የራቀ ስለሆነ ሰውነትዎ የምግቡን ብረት ያገኛል።',
          ),
    };
  const why =
    j.r === 'early'
      ? L('You are still fasting.', 'ገና ጾም ላይ ነዎት።')
      : j.r === 'meal'
        ? L(
            `Now it is too close to ${name(j.k)}. Coffee or tea would take away part of the iron in your food.`,
            `አሁን ለ${name(j.k)} በጣም ቅርብ ነው። ቡና ወይም ሻይ ከምግቡ ብረት ከፊሉን ይወስዳል።`,
          )
        : j.r === 'late'
          ? L('Coffee now can make your sleep shorter.', 'አሁን ቡና መጠጣት እንቅልፍዎን ሊያሳጥር ይችላል።')
          : L('Wait a little.', 'ትንሽ ይጠብቁ።');
  if (next) return { p, big: L(`Best time: ${span(next)}`, `ምርጥ ሰዓት፦ ${span(next)}`), line: why };
  const t = cal.addDays(d, 1),
    w = B.bunaTimes(state.data.profile, t, state.data.set).good[0];
  return { p, big: L(`Next good time: tomorrow, ${clock(w.from)}`, `ቀጣይ ጥሩ ሰዓት፦ ነገ ${clock(w.from)}`), line: why };
}

export const famDay = (d) => Fam.familyDay(state.data.profile, state.data.family, d, state.data.set, log(d).swaps, log(d).fam);

export const famMeal = () =>
  state.table.meal ||
  (() => {
    const m = clockNow();
    return m < 600 ? 'breakfast' : m < 900 ? 'lunch' : 'dinner';
  })();

export const goalNow = () => {
  const g = P.goalsFor(state.data.profile);
  return g.includes(state.data.profile.goal) ? state.data.profile.goal : 'energy';
};

export const active = (d) => {
  const l = state.data.days[cal.key(d)];
  return !!l && (Object.keys(l.meals).length > 0 || l.moves.length > 0);
};

export function streak() {
  let d = now(),
    n = 0;
  if (!active(d)) d = cal.addDays(d, -1);
  while (active(d)) {
    n++;
    d = cal.addDays(d, -1);
  }
  return n;
}
