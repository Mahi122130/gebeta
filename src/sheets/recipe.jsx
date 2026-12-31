import { Fragment } from 'react';
import { act, press } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { DishPic } from '../components/Common.jsx';
import * as cal from '../lib/calendar.js';
import { findDishes, kName } from '../lib/cook.js';
import { DISH, PHOTOS, forGoal } from '../lib/data.js';
import { ING } from '../lib/ingredients.js';
import * as P from '../lib/plan.js';
import { RECIPES } from '../lib/recipes.js';
import { L, about, frac, measure, nm, pair, portionText, slotName } from '../lib/text.js';
import { goalNow, mealsWithState, menuFor } from '../lib/today.js';
import { clockNow, log, now, sheet, state } from '../state.js';

export function dishSheet(slot) {
  const m = mealsWithState(state.day).find((x) => x.k === slot);
  state.recipe = { d: m.dish, q: m.q, people: 1, slot };
  recipeSheet();
}

export function openRecipe(id) {
  const d = forGoal(DISH[id], P.isMinor(state.data.profile) ? '' : goalNow());
  state.recipe = { d, q: P.sizeFor(state.data.profile, d, state.day, state.data.set), people: 1, slot: null };
  if (state.foodTab === 'cook')
    state.recipe.kit = findDishes(state.data.profile, state.day, state.data.set, state.data.set.pantry, d.type).find(
      (x) => x.d.id === id,
    );
  recipeSheet();
}

export const KitTag = ({ k }) => {
  const t = state.recipe.kit;
  return !t ? null : t.swap[k] ? (
    <>
      {' '}
      <em className="tag">
        {L('use', 'ይጠቀሙ')} {pair(kName(t.swap[k])).toLowerCase()}
      </em>
    </>
  ) : t.buy.includes(k) ? (
    <>
      {' '}
      <em className="tag buy">{L('to buy', 'የሚገዛ')}</em>
    </>
  ) : t.skip.includes(k) ? (
    <>
      {' '}
      <em className="tag">{L('can leave out', 'ቢቀርም ይሆናል')}</em>
    </>
  ) : null;
};

export function recipeSheet() {
  const { d, q, people, slot } = state.recipe,
    n = P.amounts(d, q),
    rec = RECIPES[d.id],
    ph = d.photo && PHOTOS[d.photo],
    minor = P.isMinor(state.data.profile) || state.recipe.fam,
    kv = (a, b) => (
      <div className="kv">
        <span>{a}</span>
        <b>{b}</b>
      </div>
    );
  const open =
    slot || state.recipe.fam
      ? []
      : P.slots(state.data.profile, state.day, state.data.set).filter(
          (x) =>
            x.type === d.type &&
            !log(state.day).meals[x.k] &&
            P.options(state.data.profile, state.day, x, state.data.set).some((o) => o.id === d.id),
        );
  const fit = (cal.key(state.day) === cal.key(now()) && open.find((x) => x.time > clockNow() - 90)) || open.at(-1);
  sheet(
    nm(d),
    <div className="stack">
      <div className="shot">
        <DishPic d={d} />
      </div>
      {ph ? (
        <p className="small mute">
          {d.like ? L('Photo of a similar dish', 'የተመሳሳይ ምግብ ፎቶ') : L('Photo', 'ፎቶ')}:{' '}
          <a href={ph.page} target="_blank" rel="noopener">
            {ph.by}
          </a>
          , {ph.lic}
        </p>
      ) : null}
      <div className="facts">
        <span>
          <Icon n="clock" />
          {rec.m} {L('min', 'ደቂቃ')}
        </span>
        {minor ? null : (
          <span>
            {about(n.kcal)} {L('kcal', 'ካሎሪ')}
          </span>
        )}
        {state.recipe.fam ? null : (
          <span>
            {Math.round(n.protein)} {L('g protein', 'ግ ፕሮቲን')}
          </span>
        )}
        <span>{d.fasting ? L('Fasting', 'የጾም') : L('Not fasting', 'የፍስክ')}</span>
      </div>
      <p>
        <b>{portionText(d, q)}</b>{' '}
        {state.recipe.fam
          ? L(`in all, for ${state.recipe.fam} people`, `በአጠቃላይ፣ ለ${state.recipe.fam} ሰው`)
          : L('for you', 'ለእርስዎ')}
      </p>
      {d.tuned ? (
        <p className="note">
          {d.tuned === 'lose'
            ? L(
                'Made for weight loss: less oil and more vegetables than the usual recipe.',
                'ለክብደት መቀነስ የተዘጋጀ፦ ከተለመደው ያነሰ ዘይትና የበዛ አትክልት።',
              )
            : L(
                'Made for weight gain: more oil, and more beans where the dish has them.',
                'ለክብደት መጨመር የተዘጋጀ፦ ከተለመደው የበለጠ ዘይት፣ ጥራጥሬ ባለበትም የበዛ ጥራጥሬ።',
              )}
        </p>
      ) : null}
      {rec.soak ? (
        <p className="note">{L('Plan ahead: soak overnight and boil first.', 'አስቀድመው ያዘጋጁ፦ ሌሊቱን ዘፍዝፈው መጀመሪያ ይቀቅሉ።')}</p>
      ) : null}
      {P.isKid(state.data.profile) ? (
        <p className="note">
          {L(
            'Cook with a grown-up. They use the knife and the hot stove.',
            'ምግብ የሚሠራው ከትልቅ ሰው ጋር ነው። ቢላዋና የጋለ ምድጃ የትልቅ ሰው ሥራ ናቸው።',
          )}
        </p>
      ) : null}
      <section className="stack" style={{ gap: '8px' }}>
        <div className="row between">
          <h3>{L('Ingredients', 'ግብዓቶች')}</h3>
          <div
            className="seg row"
            style={{ flexWrap: 'nowrap' }}
            role="group"
            aria-label={L('People', 'ሰው')}
            hidden={!!state.recipe.fam}
          >
            {[1, 2, 4].map((x, i) => (
              <button key={i} className="chip mini" {...act('people', { n: x })} {...press(people === x)}>
                {x}
              </button>
            ))}
            <span className="small mute">{L(people > 1 ? 'people' : 'person', 'ሰው')}</span>
          </div>
        </div>
        <div>
          {Object.entries(d.r).map(([k, v], i) => (
            <Fragment key={i}>
              {kv(
                <>
                  {d.drink && k === 'barleyflour'
                    ? L('Roasted barley flour (besso)', 'የተቆላ የገብስ ዱቄት (በሶ)')
                    : L(ING[k][0], ING[k][1])}
                  <KitTag k={k} />
                </>,
                measure(k, v * q.serv * people),
              )}
            </Fragment>
          ))}
          {q.inj ? kv(L('Injera, ready made', 'የተዘጋጀ እንጀራ'), frac(q.inj * people)) : null}
          {d.type === 's' ? null : kv(L('Iodised salt', 'አዮዲን ያለው ጨው'), L('a pinch', 'ቁንጥር'))}
        </div>
        <p className="small mute">
          {d.drink
            ? L('Fruit is weighed without peel or stone. Use clean water.', 'ፍራፍሬው ያለ ልጣጭና ፍሬ የተመዘነ ነው። ንጹህ ውሃ ይጠቀሙ።')
            : L('Raw weight, before cooking.', 'ከመብሰሉ በፊት ያለ ክብደት።')}
        </p>
      </section>
      <section>
        <h3>{L('How to make it', 'አሠራር')}</h3>
        <ol className="steps2">
          {(state.data.set.lang === 'am' ? rec.am : rec.en).map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ol>
      </section>
      {d.drink && state.data.profile.health.includes('diabetes') ? (
        <p className="note">
          {L(
            'With diabetes, whole fruit is better than a drink. If you have this, take half a glass with a meal and watch your blood sugar.',
            'ስኳር ሕመም ካለብዎ ከጭማቂ ይልቅ ሙሉ ፍራፍሬ ይሻላል። ከጠጡ ግማሽ ብርጭቆ ከምግብ ጋር ይሁን፣ የደም ስኳርዎንም ይከታተሉ።',
          )}
        </p>
      ) : null}
      <section hidden={!!state.recipe.fam}>
        <h3>{L('What one person gets, about', 'ለአንድ ሰው በግምት')}</h3>
        {kv(L('Fibre', 'ፋይበር'), `${Math.round(n.fibre)} ${L('g', 'ግ')}`)}
        {kv(L('Iron', 'ብረት'), `${n.iron.toFixed(1)} ${L('mg', 'ሚግ')}`)}
        {kv(L('Calcium', 'ካልሲየም'), `${about(n.calcium)} ${L('mg', 'ሚግ')}`)}
      </section>
      {d.fasting && d.r.honey ? (
        <p className="note">{L('Some people leave out honey when fasting.', 'አንዳንድ ሰዎች በጾም ማር አይጠቀሙም።')}</p>
      ) : null}
      {fit ? (
        <div className="stick low">
          <button className="btn wide" {...act('pick', { slot: fit.k, id: d.id })}>
            {L('Use this for', 'ይህን ተጠቀም ለ')}
            {L(' ', '')}
            {slotName(fit.k)}
          </button>
        </div>
      ) : null}
      <p className="small mute">
        {L(
          'Calculated from USDA values for each ingredient. Your own cooking will differ a little.',
          'ከእያንዳንዱ ግብዓት የUSDA መረጃ የተሰላ። የእርስዎ አሠራር በትንሹ ሊለያይ ይችላል።',
        )}
      </p>
    </div>,
  );
}

export function swapSheet(slot) {
  const m = mealsWithState(state.day).find((x) => x.k === slot),
    pool = P.options(state.data.profile, state.day, m, state.data.set)
      .filter((d) => d !== m.dish)
      .sort((a, b) => a.cost - b.cost);
  const cost = [, L('Low cost', 'ርካሽ'), L('Medium cost', 'መካከለኛ ዋጋ'), L('Higher cost', 'ውድ')];
  sheet(
    L('Choose another', 'ሌላ ይምረጡ'),
    pool.map((d, i) => (
      <button key={i} className="opt" {...act('pick', { slot, id: d.id })}>
        <span className="thumb">
          <DishPic d={d} />
        </span>
        <span>
          <b>{nm(d)}</b>
          <br />
          <span className="small mute">
            {cost[d.cost]}
            {d.fasting ? L(', fasting food', '፣ የጾም') : ''}
          </span>
        </span>
      </button>
    )),
  );
}

export function shopSheet() {
  const g = {};
  for (let i = 0; i < 7; i++)
    for (const m of menuFor(cal.addDays(now(), i))) {
      for (const [k, v] of Object.entries(m.dish.r)) g[k] = (g[k] || 0) + v * m.q.serv;
      if (m.q.inj) g.teff = (g.teff || 0) + 100 * m.q.inj;
    }
  const w = (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)} ${L('kg', 'ኪግ')}` : `${Math.ceil(v / 10) * 10} ${L('g', 'ግ')}`);
  sheet(
    L('Shopping for 7 days', 'የ7 ቀን ግዢ'),
    <>
      <p className="mute">{L('For one person, from today’s plan.', 'ለአንድ ሰው፣ ከዛሬ ጀምሮ።')}</p>
      {Object.entries(g)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v], i) => (
          <div key={i} className="kv">
            <span>{L(ING[k][0], ING[k][1])}</span>
            <b>{w(v)}</b>
          </div>
        ))}
    </>,
  );
}
