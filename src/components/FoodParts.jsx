import * as cal from '../lib/calendar.js';
import { PHOTOS } from '../lib/data.js';
import * as P from '../lib/plan.js';
import { RECIPES, SCIENCE } from '../lib/recipes.js';
import { L, about, nm, pair } from '../lib/text.js';
import { dayNo, goalNow } from '../lib/today.js';
import { now, state } from '../state.js';
import { act, press } from './act.js';
import { Icon } from './Art.jsx';
import { CloudImg } from './CloudImg.jsx';
import { DishPic } from './Common.jsx';

export const FamilyCard = () =>
  P.isKid(state.data.profile) ? null : (
    <button className="opt2 famc" {...act('family')}>
      <span className="thumb">
        <CloudImg src={PHOTOS.platter.src} />
      </span>
      <span className="grow">
        <span className="eyebrow">{L('Optional', 'ከፈለጉ')}</span>
        <b>{L('Family gebeta', 'የቤተሰብ ገበታ')}</b>
        <span className="small mute">
          {state.data.family.length
            ? L(
                `One pot for ${state.data.family.length + 1}, shared by need`,
                `አንድ ድስት ለ${state.data.family.length + 1} ሰው፣ እንደየፍላጎቱ`,
              )
            : L('Cook once for everyone at home', 'ለቤቱ ሁሉ አንድ ጊዜ ያብስሉ')}
        </span>
      </span>
    </button>
  );

export const GOAL = {
  lose: ['Lose weight', 'ክብደት መቀነስ'],
  gain: ['Gain weight', 'ክብደት መጨመር'],
  energy: ['Keep my weight', 'ክብደቴን መጠበቅ'],
  strong: ['Get stronger', 'ጥንካሬ'],
  run: ['Run longer', 'የመሮጥ ጽናት'],
};

export function DrinkRow() {
  const g = goalNow(),
    minor = P.isMinor(state.data.profile),
    all = P.options(state.data.profile, state.day, { type: 'd' }, state.data.set),
    fit = !minor && (g === 'lose' || g === 'gain') ? all.filter((d) => d.fits.includes(g)) : all,
    l = fit.length > 2 ? fit : all,
    at = dayNo(state.day) % l.length,
    show = l.map((_, i) => l[(at + i) % l.length]).slice(0, 5);
  if (!l.length) return '';
  const n = (d) => P.amounts(d, P.sizeFor(state.data.profile, d, state.day, state.data.set));
  return (
    <section className="stack" style={{ gap: '10px' }}>
      <div className="row between">
        <h2>
          {minor
            ? L('Smoothies and juices', 'ጭማቂዎች')
            : g === 'lose'
              ? L('Drinks for weight loss', 'ለክብደት መቀነስ ጭማቂ')
              : g === 'gain'
                ? L('Drinks for weight gain', 'ለክብደት መጨመር ጭማቂ')
                : L('Smoothies and juices', 'ጭማቂዎች')}
        </h2>
        <button className="link" {...act('drinks')}>
          {L('See all', 'ሁሉም')}
        </button>
      </div>
      <div className="drow">
        {show.map((d, i) => (
          <button key={i} className="rec" {...act('recipe', { id: d.id })}>
            <span className="pic">
              <DishPic d={d} />
            </span>
            <span className="rt">
              <b>{nm(d)}</b>
              <span className="small mute">
                {RECIPES[d.id].m} {L('min', 'ደቂቃ')}
                {minor ? '' : ` · ${about(n(d).kcal)} ${L('kcal', 'ካሎሪ')}`}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function GoalPicker() {
  if (P.isMinor(state.data.profile)) return '';
  const g = P.goalsFor(state.data.profile),
    order = ['lose', 'gain', 'energy', 'strong', 'run'].filter((k) => g.includes(k));
  return (
    <section className="stack" style={{ gap: '8px' }}>
      <h3>{L('My goal', 'ግቤ')}</h3>
      <div className="seg">
        {order.map((k, i) => (
          <button key={i} className="chip" {...act('goal', { k })} {...press(goalNow() === k)}>
            {pair(GOAL[k])}
          </button>
        ))}
      </div>
      {g.includes('lose') ? null : (
        <p className="small mute">
          {L(
            'Weight loss is not offered because it would not be safe or useful for you now.',
            'ክብደት መቀነስ አሁን ለእርስዎ አስተማማኝ ወይም ጠቃሚ ስላልሆነ አልቀረበም።',
          )}
        </p>
      )}
    </section>
  );
}

export const FoodSwitch = () => (
  <div className="switch" role="group">
    {[
      ['day', L('My day', 'የዛሬ')],
      ['cook', L('My kitchen', 'ማዕድ ቤቴ')],
      ['recipes', L('Recipes', 'የምግብ አሠራር')],
    ].map(([k, l], i) => (
      <button key={i} {...act('foodtab', { k })} {...press(state.foodTab === k)}>
        {l}
      </button>
    ))}
  </div>
);

export function Science() {
  if (P.isMinor(state.data.profile)) return '';
  const g = goalNow(),
    list =
      state.filter.type === 'd'
        ? SCIENCE.drink[g] || [...SCIENCE.drink.lose, ...SCIENCE.drink.gain]
        : [...(SCIENCE[g] || []), ...(state.data.profile.fasting === 'orthodox' ? SCIENCE.fast : [])];
  if (!list.length) return '';
  return (
    <details className="card sci">
      <summary>{L('Why this plan? The research', 'ለምን ይህ ዕቅድ? ጥናቶቹ')}</summary>
      {list.map(([en, am, src, u], i) => (
        <p key={i}>
          {L(en, am)}{' '}
          <a href={u} target="_blank" rel="noopener">
            {src}
          </a>
        </p>
      ))}
    </details>
  );
}

export function FastingCalendar() {
  if (state.data.profile.fasting === 'none')
    return (
      <section className="card">
        <h3>{L('Fasting calendar', 'የጾም ካላንደር')}</h3>
        <p className="mute">
          {L('Choose Orthodox or Ramadan in settings to see fasting days here.', 'የጾም ቀናትን ለማየት በቅንብር ውስጥ ኦርቶዶክስ ወይም ረመዳን ይምረጡ።')}
        </p>
      </section>
    );
  const e =
      state.calMonth ||
      (() => {
        const x = cal.toEth(now());
        return { y: x.y, m: x.m };
      })(),
    first = cal.ethToDate(e.y, e.m, 1),
    len = cal.ethMonthLen(e.y, e.m),
    tk = cal.key(now());
  const cells = Array.from({ length: len }, (_, i) => {
    const d = cal.addDays(first, i),
      f = P.dayInfo(state.data.profile, d, state.data.set).fast;
    return (
      <span
        key={i}
        className={`${f ? 'f' : ''} ${cal.key(d) === tk ? 'now' : ''}`}
        title={f ? nm(P.dayInfo(state.data.profile, d, state.data.set).info) : undefined}
      >
        {i + 1}
        <small>
          {d.getDate()}/{d.getMonth() + 1}
        </small>
      </span>
    );
  });
  return (
    <section className="card stack" style={{ gap: '12px' }}>
      <div className="row between">
        <button className="ibtn" {...act('cal', { n: -1 })} aria-label={L('Previous month', 'ያለፈው ወር')}>
          <Icon n="back" />
        </button>
        <h2>
          {pair(cal.ETH_MONTHS[e.m - 1])} {e.y}
        </h2>
        <button className="ibtn" {...act('cal', { n: 1 })} aria-label={L('Next month', 'ቀጣይ ወር')}>
          <Icon n="fwd" />
        </button>
      </div>
      <div className="cal">
        {cal.WEEKDAYS.map((w, i) => (
          <span key={i} className="h">
            {L(w[0].slice(0, 2), w[1].slice(0, 1))}
          </span>
        ))}
        {Array.from({ length: first.getDay() }, (_, i) => (
          <span key={i} />
        ))}
        {cells}
      </div>
      <p className="small mute">
        {L(
          'Coloured days are fasting days. Small numbers are the international date.',
          'ባለ ቀለም ቀናት የጾም ቀናት ናቸው። ትንንሾቹ ቁጥሮች የፈረንጅ ቀን ናቸው።',
        )}{' '}
        {state.data.profile.fasting === 'ramadan'
          ? L(
              'Ramadan can move by a day with the moon. Adjust it in settings.',
              'ረመዳን በጨረቃ እይታ በአንድ ቀን ሊለዋወጥ ይችላል። በቅንብር ያስተካክሉ።',
            )
          : ''}
      </p>
    </section>
  );
}
