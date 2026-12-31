import { act, press } from '../components/act.js';
import { DishPic, Header } from '../components/Common.jsx';
import { FoodSwitch, GoalPicker, Science } from '../components/FoodParts.jsx';
import { DISHES, forGoal } from '../lib/data.js';
import * as P from '../lib/plan.js';
import { RECIPES } from '../lib/recipes.js';
import { L, about, nm } from '../lib/text.js';
import { goalNow } from '../lib/today.js';
import { state } from '../state.js';

export function Recipes() {
  const g = goalNow(),
    minor = P.isMinor(state.data.profile),
    byGoal = !minor && (g === 'lose' || g === 'gain'),
    fast = state.filter.fast ?? (P.dayInfo(state.data.profile, state.day, state.data.set).vegan ? '1' : ''),
    isType = (d) => (state.filter.type === 'd' ? d.drink : !state.filter.type || d.type === state.filter.type);
  const list = DISHES.filter(
    (d) =>
      (!byGoal || d.fits.includes(g)) &&
      (fast === '' || d.fasting === (fast === '1')) &&
      isType(d) &&
      P.suits(state.data.profile, d),
  )
    .map((d) => forGoal(d, minor ? '' : g))
    .sort((a, b) => (b.fit === g) - (a.fit === g));
  const chips = (k, v, o) => (
    <div className="seg">
      {o.map(([x, l], i) => (
        <button key={i} className="chip" {...act('rf', { k, v: x })} {...press(v === x)}>
          {l}
        </button>
      ))}
    </div>
  );
  return (
    <>
      <Header title={L('Food', 'ምግብ')} />
      <div className="stack">
        <FoodSwitch />
        <GoalPicker />
        <Science />
        {chips('fast', fast, [
          ['1', L('Fasting', 'የጾም')],
          ['0', L('Not fasting', 'የፍስክ')],
          ['', L('All', 'ሁሉም')],
        ])}
        {chips('type', state.filter.type, [
          ['', L('All', 'ሁሉም')],
          ['b', L('Breakfast', 'ቁርስ')],
          ['m', L('Lunch and dinner', 'ምሳና እራት')],
          ['s', L('Snack', 'መክሰስ')],
          ['d', L('Smoothies and juices', 'ጭማቂዎች')],
        ])}
        <p className="mute small" role="status">
          {list.length} {L('recipes', 'የምግብ አሠራሮች')}
          {byGoal ? L(` for your goal`, ` ለግብዎ`) : ''}
        </p>
        <div className="recs">
          {list.map((d, i) => {
            const n = P.amounts(d, P.sizeFor(state.data.profile, d, state.day, state.data.set));
            return (
              <button key={i} className="rec" {...act('recipe', { id: d.id })}>
                <span className="pic">
                  <DishPic d={d} />
                </span>
                <span className="rt">
                  <b>{nm(d)}</b>
                  <span className="small mute">
                    {RECIPES[d.id].m} {L('min', 'ደቂቃ')}
                    {minor
                      ? ''
                      : ` · ${about(n.kcal)} ${L('kcal', 'ካሎሪ')} · ${Math.round(n.protein)} ${L('g protein', 'ግ ፕሮቲን')}`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
