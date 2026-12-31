import { act, press } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { CloudImg } from '../components/CloudImg.jsx';
import { DishPic, Header } from '../components/Common.jsx';
import { FoodSwitch } from '../components/FoodParts.jsx';
import { addWords } from '../forms.js';
import { findDishes, kName, shelves } from '../lib/cook.js';
import { px } from '../lib/people.js';
import * as P from '../lib/plan.js';
import { RECIPES } from '../lib/recipes.js';
import { L, about, nm, pair } from '../lib/text.js';
import { state } from '../state.js';

export const TYPES = () => [
  ['b', L('Breakfast', 'ቁርስ')],
  ['m', L('Lunch or dinner', 'ምሳ ወይም እራት')],
  ['s', L('Snack', 'መክሰስ')],
  ['d', L('Smoothie or juice', 'ጭማቂ')],
];

export function KitStatus({ x }) {
  const names = (a) => a.map((k) => pair(kName(k)).toLowerCase()).join(', '),
    sw = Object.entries(x.swap)
      .map(([a, b]) => L(`${names([b])} instead of ${names([a])}`, `በ${names([a])} ፋንታ ${names([b])}`))
      .join(', ');
  return (
    <>
      {x.buy.length ? (
        <b className="need">
          {L('You need', 'የሚጎድለው')}: {names(x.buy)}
        </b>
      ) : (
        <b className="have">
          <Icon n="check" />
          {sw ? L('You can make it', 'መሥራት ይችላሉ') : L('You have everything', 'ሁሉም አለዎት')}
        </b>
      )}
      {sw ? (
        <span>
          {L('Use', 'ይጠቀሙ')} {sw}
        </span>
      ) : null}
      {x.injera ? <span>{L('Serve with injera', 'ከእንጀራ ጋር ይቀርባል')}</span> : null}
      {x.soak ? <span>{L('Needs soaking overnight', 'ሌሊቱን መዘፍዘፍ አለበት')}</span> : null}
    </>
  );
}

export function Kitchen() {
  const all = shelves(state.data.profile, state.day, state.data.set),
    ok = new Set(all.flatMap((x) => x[3])),
    have = state.data.set.pantry.filter((k) => ok.has(k)),
    vegan = P.dayInfo(state.data.profile, state.day, state.data.set).vegan,
    minor = P.isMinor(state.data.profile);
  const chips = (k, v, o) => (
    <div className="seg">
      {o.map(([x, l], i) => (
        <button key={i} className="chip" {...act('ck', { k, v: x })} {...press(v === x)}>
          {l}
        </button>
      ))}
    </div>
  );
  const page = (body) => (
    <>
      <Header title={L('Food', 'ምግብ')} />
      <div className="stack">
        <FoodSwitch />
        {body}
      </div>
    </>
  );
  if (!state.cook.show)
    return page(
      <div className="luxe">
        <div className="hero short">
          <span className="wph" style={{ '--at': '50% 62%' }}>
            <CloudImg src={px(34907999)} />
          </span>
          <div className="ht">
            <p className="eyebrow">{L('My kitchen', 'ማዕድ ቤቴ')}</p>
            <h2>{L('What do you have at home?', 'ቤት ውስጥ ምን አለዎት?')}</h2>
          </div>
        </div>
        <div className="card over stack">
          <form onSubmit={addWords} className="row" style={{ gap: '8px' }}>
            <input
              className="say"
              name="words"
              autoComplete="off"
              maxLength="200"
              aria-label={L('Type your ingredients', 'ግብዓቶችን ይጻፉ')}
              placeholder={L('onion, shiro, potato', 'ሽንኩርት፣ ሽሮ፣ ድንች')}
            />
            <button className="btn">{L('Add', 'ጨምር')}</button>
          </form>
          <p className="small" role="status">
            {state.cook.msg || L('Type them, or tap below. Gebeta remembers them.', 'ይጻፉ ወይም ከታች ይንኩ። ገበታ ያስታውሳቸዋል።')}
          </p>
          <div className="seg">
            <button className="chip" {...act('basics')}>
              {L('Add the basics', 'መሠረታዊዎቹን ጨምር')}
            </button>
            {have.length ? (
              <button className="chip" {...act('emptykitchen')}>
                {L('Clear all', 'ሁሉንም አጥፋ')}
              </button>
            ) : null}
          </div>
          {vegan ? (
            <p className="note">
              {L('Today is a fasting day, so meat, eggs and milk are left out.', 'ዛሬ የጾም ቀን ስለሆነ ሥጋ፣ እንቁላልና ወተት አልተካተቱም።')}
            </p>
          ) : null}
          {all.map(([, en, am, list], n0) => (
            <section key={n0} className="stack" style={{ gap: '9px' }}>
              <h3>{L(en, am)}</h3>
              <div className="seg">
                {list.map((k, i) => (
                  <button key={i} className="chip ing" {...act('have', { k })} {...press(have.includes(k))}>
                    {pair(kName(k))}
                  </button>
                ))}
              </div>
            </section>
          ))}
          <section className="stack" style={{ gap: '9px' }}>
            <h3>{L('Which meal?', 'ለየትኛው ምግብ?')}</h3>
            {chips('type', state.cook.type, TYPES())}
          </section>
          <section className="stack" style={{ gap: '9px' }}>
            <h3>{L('How much time?', 'ምን ያህል ጊዜ አለዎት?')}</h3>
            {chips('time', state.cook.time, [
              [15, L('15 min', '15 ደቂቃ')],
              [30, L('30 min', '30 ደቂቃ')],
              [60, L('60 min', '60 ደቂቃ')],
              [0, L('Any', 'ማንኛውም')],
            ])}
          </section>
        </div>
        <div className="stick">
          <button className="btn wide" {...act('findfood')} disabled={!have.length}>
            {have.length
              ? L(`Find my food (${have.length} ingredients)`, `ምግብ ፈልግልኝ (${have.length} ግብዓቶች)`)
              : L('Choose what you have first', 'መጀመሪያ ያለዎትን ይምረጡ')}
          </button>
        </div>
      </div>,
    );
  const res = findDishes(state.data.profile, state.day, state.data.set, have, state.cook.type, state.cook.time),
    near = res.filter((x) => x.buy.length <= 2),
    list = near.length ? near : res.slice(0, 3),
    best = list[0],
    rest = list.slice(1),
    show = state.cook.more ? rest : rest.slice(0, 3);
  const facts = (x) => {
    const n = P.amounts(x.d, P.sizeFor(state.data.profile, x.d, state.day, state.data.set));
    return `${RECIPES[x.d.id].m} ${L('min', 'ደቂቃ')}${minor ? '' : ` · ${about(n.kcal)} ${L('kcal', 'ካሎሪ')} · ${Math.round(n.protein)} ${L('g protein', 'ግ ፕሮቲን')}`}`;
  };
  const back = (
      <button className="btn alt wide" {...act('editkitchen')}>
        {L('Change my ingredients', 'ግብዓቶችን ቀይር')}
      </button>
    ),
    filt = chips('type', state.cook.type, TYPES());
  if (!best)
    return page(
      <>
        {filt}
        <div className="card stack">
          <h2>{L('Nothing fits yet', 'እስካሁን የሚስማማ የለም')}</h2>
          <p>
            {state.cook.time
              ? L('Try more time, or add another ingredient.', 'ተጨማሪ ጊዜ ይምረጡ ወይም ሌላ ግብዓት ይጨምሩ።')
              : L('Add another ingredient, or choose another meal.', 'ሌላ ግብዓት ይጨምሩ ወይም ሌላ ምግብ ይምረጡ።')}
          </p>
          {state.cook.time ? (
            <button className="btn" {...act('ck', { k: 'time', v: 0 })}>
              {L('Any amount of time', 'ማንኛውም ጊዜ')}
            </button>
          ) : null}
        </div>
        {back}
      </>,
    );
  return page(
    <>
      {filt}
      <section className="bestcard">
        <div className="bpic">
          <DishPic d={best.d} />
        </div>
        <div className="card over stack" style={{ gap: '12px' }}>
          <p className="eyebrow">
            {best.buy.length ? L('Closest to what you have', 'ካለዎት ጋር በጣም የሚቀርበው') : L('Best for you now', 'አሁን ለእርስዎ የሚሻለው')}
          </p>
          <h1>{nm(best.d)}</h1>
          <p className="mute">{facts(best)}</p>
          <div className="kit">
            <KitStatus x={best} />
          </div>
          <button className="btn wide" {...act('recipe', { id: best.d.id })}>
            {best.d.drink ? L('Make this', 'ይህን ላዘጋጅ') : L('Cook this', 'ይህን ልሥራ')}
          </button>
        </div>
      </section>
      {show.length ? (
        <section>
          <h2>{L('Or one of these', 'ወይም ከእነዚህ አንዱ')}</h2>
          <div className="stack" style={{ gap: '10px', marginTop: '10px' }}>
            {show.map((x, i) => (
              <button key={i} className="opt2" {...act('recipe', { id: x.d.id })}>
                <span className="thumb">
                  <DishPic d={x.d} />
                </span>
                <span className="grow">
                  <b>{nm(x.d)}</b>
                  <span className="small mute">{facts(x)}</span>
                  <span className="kit small">
                    <KitStatus x={x} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}
      {!state.cook.more && rest.length > 3 ? (
        <button className="btn alt wide" {...act('morefood')}>
          {L(`See ${rest.length - 3} more`, `ተጨማሪ ${rest.length - 3} ይመልከቱ`)}
        </button>
      ) : null}
      {back}
    </>,
  );
}
