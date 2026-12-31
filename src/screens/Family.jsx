import { Fragment } from 'react';
import { act, press } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { CloudImg } from '../components/CloudImg.jsx';
import { DishPic, Header } from '../components/Common.jsx';
import { PHOTOS } from '../lib/data.js';
import * as Fam from '../lib/family.js';
import * as P from '../lib/plan.js';
import { RECIPES } from '../lib/recipes.js';
import { L, mName, nm, pair, portionText, slotName } from '../lib/text.js';
import { famDay, famMeal } from '../lib/today.js';
import { now, state } from '../state.js';

export const FWHY = {
  iron: ['vitamin C helps the body take iron', 'ቫይታሚን ሲ ሰውነት ብረት እንዲያገኝ ይረዳል'],
  milk: ['extra energy and calcium for breastfeeding', 'ለማጥባት ተጨማሪ ጉልበትና ካልሲየም'],
  grow: ['for growing', 'ለእድገት'],
  gain: ['for your weight gain goal', 'ለክብደት መጨመር ግብዎ'],
  bone: ['protein and calcium for muscles and bones', 'ለጡንቻና ለአጥንት ፕሮቲንና ካልሲየም'],
};

export const FAMT = {
  orange: ['1 orange', '1 ብርቱካን'],
  chickpea: ['1 handful of boiled chickpeas', '1 እፍኝ የተቀቀለ ሽምብራ'],
  milk: ['1 glass of boiled milk', '1 ብርጭቆ የተፈላ ወተት'],
  yogurt: ['1 small glass of ergo', '1 ትንሽ ብርጭቆ እርጎ'],
  banana: ['1 small banana', '1 ትንሽ ሙዝ'],
  peanut: ['1 handful of peanuts', '1 እፍኝ ኦቾሎኒ'],
};

export function Family() {
  const page = (body) => (
    <>
      <Header title={L('Food', 'ምግብ')} />
      <div className="stack">
        <button className="link" {...act('foodtab', { k: 'day' })}>
          <Icon n="back" />
          {L('My day', 'የዛሬ')}
        </button>
        {body}
      </div>
    </>
  );
  const head = (t, s) => (
    <div className="hero short">
      <span className="wph" style={{ '--at': '50% 50%' }}>
        <CloudImg src={PHOTOS.platter.src} />
      </span>
      <div className="ht">
        <p className="eyebrow">{L('Family gebeta', 'የቤተሰብ ገበታ')}</p>
        <h2>{t}</h2>
        {s ? <p>{s}</p> : null}
      </div>
    </div>
  );
  if (!state.data.family.length)
    return page(
      <div className="luxe">
        {head(L('One pot for the whole family', 'አንድ ድስት ለመላው ቤተሰብ'))}
        <div className="card over stack">
          <p>
            {L(
              'Add the people you cook for. Gebeta finds one dish that suits everyone, tells you how much to cook, and shows each person’s share.',
              'የሚያበስሉላቸውን ሰዎች ይጨምሩ። ገበታ ለሁሉም የሚስማማ አንድ ምግብ ይመርጣል፣ ምን ያህል እንደሚያበስሉና የእያንዳንዱን ድርሻ ያሳያል።',
            )}
          </p>
          <button className="btn wide" {...act('member', { i: -1 })}>
            {L('Add a family member', 'የቤተሰብ አባል ጨምር')}
          </button>
          <p className="small mute">
            {L('Only age and allergies are needed. It stays on this phone.', 'የሚያስፈልገው ዕድሜና አለርጂ ብቻ ነው። በዚህ ስልክ ላይ ብቻ ይቆያል።')}
          </p>
        </div>
      </div>,
    );
  const meal = famMeal(),
    all = famDay(now()),
    d = all[meal],
    chips = (
      <div className="seg">
        {Fam.MEALS.map(([k], i) => (
          <button key={i} className="chip" {...act('fammeal', { k })} {...press(k === meal)}>
            {slotName(k)}
          </button>
        ))}
      </div>
    );
  const who2 = (
    <section className="stack" style={{ gap: '9px' }}>
      <h3>{L('At our table', 'በገበታችን ላይ')}</h3>
      <div className="seg">
        <span className="chip me">{L('Me', 'እኔ')}</span>
        {state.data.family.map((m, i) => (
          <button key={i} className="chip" {...act('member', { i })}>
            {mName(m, i)}
          </button>
        ))}
        {state.data.family.length < 12 ? (
          <button className="chip" {...act('member', { i: -1 })}>
            + {L('Add', 'ጨምር')}
          </button>
        ) : null}
      </div>
    </section>
  );
  if (!d)
    return page(
      <>
        {who2}
        {chips}
        <div className="card">
          <h2>{L('No single dish suits everyone', 'ለሁሉም የሚስማማ አንድ ምግብ የለም')}</h2>
          <p>
            {L(
              'Too many foods are left out for this meal. Try another meal, or cook separately for one person.',
              'ለዚህ ሰዓት የተከለከሉ ምግቦች በጣም ብዙ ናቸው። ሌላ ሰዓት ይምረጡ ወይም ለአንድ ሰው ለብቻ ያብስሉ።',
            )}
          </p>
        </div>
      </>,
    );
  const s = Fam.shareOut(state.data.profile, state.data.family, now(), state.data.set, meal, d),
    kids = s.people.filter((x) => x.p.age < 9),
    small = s.people.some((x) => x.p.age < 5),
    avoid = [...new Set([state.data.profile, ...state.data.family].flatMap((p) => p.avoid))],
    have = new Set(state.data.set.pantry);
  const N = {
    peanut: L('peanut', 'ኦቾሎኒ'),
    gluten: L('wheat or barley', 'ስንዴና ገብስ'),
    milk: L('milk', 'ወተት'),
    egg: L('egg', 'እንቁላል'),
    sesame: L('sesame', 'ሰሊጥ'),
    fish: L('fish', 'ዓሣ'),
  };
  const why = [
    P.dayInfo(state.data.profile, now(), state.data.set).vegan && L('fasting food', 'የጾም ምግብ'),
    ...avoid.map((a) => L(`no ${N[a]}`, `${N[a]} የሌለው`)),
  ]
    .filter(Boolean)
    .join(L(', ', '፣ '));
  const row = (x, i) => {
    const notes = [
      x.extra &&
        `${L('Plus', 'በተጨማሪ')}: ${Object.keys(x.extra.r)
          .map((k) => pair(FAMT[k]))
          .join(L(' and ', 'ና '))} (${pair(FWHY[x.extra.why])})`,
      x.goal === 'lose' && L('Sized for your weight loss goal', 'ለክብደት መቀነስ ግብዎ የተመጠነ'),
      !x.extra && x.goal === 'gain' && L('A bigger share for your weight gain goal', 'ለክብደት መጨመር ግብዎ ከፍ ያለ ድርሻ'),
      x.p.age >= 60 && x.q.serv > 1 && L('More of the wot for protein', 'ለፕሮቲን ወጡ በዛ ይላል'),
      x.p.health.includes('diabetes') &&
        L('Eat the wot and vegetables first, then the injera', 'መጀመሪያ ወጡንና አትክልቱን፣ ከዚያ እንጀራውን ይብሉ'),
      x.p.age < 5 && L('Mash it or cut it small, no bones, and sit with them', 'አድቅቀው ወይም በትንሹ ቆርጠው፣ ያለ አጥንት፣ አብረው ተቀምጠው ያብሉ'),
    ].filter(Boolean);
    return (
      <div className="shr">
        <div className="row between">
          <b>{x.p.me ? L('Me', 'እኔ') : mName(x.p, i - 1)}</b>
          <span>{portionText(d, x.q)}</span>
        </div>
        {notes.map((n, i) => (
          <p key={i} className="small mute">
            {n}
          </p>
        ))}
      </div>
    );
  };
  return page(
    <>
      {who2}
      {chips}
      <section className="bestcard">
        <div className="bpic">
          <DishPic d={d} />
        </div>
        <div className="card over stack" style={{ gap: '12px' }}>
          <p className="eyebrow">{L(`One pot for ${s.people.length}`, `አንድ ድስት ለ${s.people.length} ሰው`)}</p>
          <h1>{nm(d)}</h1>
          <p className="mute">
            {RECIPES[d.id].m} {L('min', 'ደቂቃ')}
            {why ? ` · ${why}` : ''}
          </p>
          <button className="btn wide" {...act('famcook')}>
            {L('Cook it', 'አብስል')}
          </button>
          <button className="btn alt wide" {...act('famnext')}>
            {L('Another dish', 'ሌላ ምግብ')}
          </button>
        </div>
      </section>
      {kids.length && d.r.berbere ? (
        <p className="note">
          {L(
            'Take out the young children’s share before you add the berbere, or use very little.',
            'በርበሬ ከመጨመርዎ በፊት የትንንሽ ልጆችን ድርሻ ይቀንሱ፣ ወይም በጣም ትንሽ ያድርጉ።',
          )}
        </p>
      ) : null}
      <section className="card">
        <h2>{L('Each person’s share', 'የእያንዳንዱ ድርሻ')}</h2>
        {s.people.map((x, i) => (
          <Fragment key={i}>{row(x, i)}</Fragment>
        ))}
        <p className="small mute">
          {L(
            'A starting point, by age and need. Let children stop when they are full, and give more if they ask.',
            'በዕድሜና በፍላጎት የተመጠነ መነሻ ነው። ልጆች ሲጠግቡ ያቁሙ፣ ከጠየቁም ይጨምሩላቸው።',
          )}
          {small
            ? ' ' +
              L(
                'Children under 2 need their own feeding advice from a health worker.',
                'ከ2 ዓመት በታች ያሉ ልጆች የጤና ባለሙያ ምክር ያስፈልጋቸዋል።',
              )
            : ''}
        </p>
      </section>
      <button className="btn alt wide" {...act('famshop', { n: 1 })}>
        {L('Family shopping list', 'የቤተሰብ የግዢ ዝርዝር')}
      </button>
    </>,
  );
}
