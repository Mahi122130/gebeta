import { act } from '../components/act.js';
import { FastBanner, Header, MealRow, WeekStrip } from '../components/Common.jsx';
import { DrinkRow, FamilyCard, FastingCalendar, FoodSwitch, GoalPicker } from '../components/FoodParts.jsx';
import * as cal from '../lib/calendar.js';
import * as P from '../lib/plan.js';
import { L, about, ethDate, pair } from '../lib/text.js';
import { mealsWithState } from '../lib/today.js';
import { now, state } from '../state.js';
import { Family } from './Family.jsx';
import { Kitchen } from './Kitchen.jsx';
import { Recipes } from './Recipes.jsx';

export function Food() {
  if (state.foodTab === 'recipes') return <Recipes />;
  if (state.foodTab === 'cook') return <Kitchen />;
  if (state.foodTab === 'family') return <Family />;
  const base = now(),
    ms = mealsWithState(state.day),
    t = P.targets(state.data.profile),
    isToday = cal.key(state.day) === cal.key(base),
    sum = ms.reduce((a, m) => ({ kcal: a.kcal + m.n.kcal, protein: a.protein + m.n.protein }), { kcal: 0, protein: 0 });
  return (
    <>
      <Header title={L('Food', 'ምግብ')} />
      <div className="cols stack">
        <div className="stack">
          <FoodSwitch />
          <WeekStrip to="day" />
          <GoalPicker />
          <FastBanner d={state.day} />
          <section>
            <h2>{isToday ? L('Today', 'ዛሬ') : `${pair(cal.WEEKDAYS[state.day.getDay()])}, ${ethDate(state.day)}`}</h2>
            <div className="meals">
              {ms.map((m, i) => (
                <MealRow key={i} m={m} d={state.day} ticks={isToday} />
              ))}
            </div>
          </section>
          {t.minor ? (
            <p className="note">
              {L(
                'Serve until comfortably full. Children do not need to count calories.',
                'እስኪጠግቡ ድረስ ያቅርቡ። ልጆች ካሎሪ መቁጠር አያስፈልጋቸውም።',
              )}
            </p>
          ) : (
            <div className="note">
              {L(
                `This day is about ${about(sum.kcal)} kcal and ${Math.round(sum.protein / 5) * 5} g protein. Your body needs about ${about(t.kcal)} kcal and ${t.protein} g.`,
                `የዚህ ቀን ምግብ ወደ ${about(sum.kcal)} ካሎሪ እና ${Math.round(sum.protein / 5) * 5} ግ ፕሮቲን ነው። ሰውነትዎ ወደ ${about(t.kcal)} ካሎሪ እና ${t.protein} ግ ያስፈልገዋል።`,
              )}
            </div>
          )}
          {P.dayInfo(state.data.profile, state.day, state.data.set).info?.total > 14 &&
          P.dayInfo(state.data.profile, state.day, state.data.set).vegan ? (
            <p className="note">
              {L(
                'Fasting foods contain almost no vitamin B12. During long fasts, ask a health worker about a supplement, especially for children, in pregnancy, when breastfeeding or over 60.',
                'የጾም ምግቦች ቫይታሚን B12 የላቸውም ማለት ይቻላል። በረጅም ጾም ወቅት፣ በተለይ ለልጆች፣ ለነፍሰ ጡርና ለሚያጠቡ እናቶች እንዲሁም ከ60 ዓመት በላይ ለሆኑ፣ ስለ ተጨማሪ ቫይታሚን የጤና ባለሙያ ያማክሩ።',
              )}
            </p>
          ) : null}
          <DrinkRow />
          <FamilyCard />
          <button className="btn alt wide" {...act('shop')}>
            {L('Shopping list for 7 days', 'የ7 ቀን የግዢ ዝርዝር')}
          </button>
        </div>
        <div className="stack">
          <FastingCalendar />
        </div>
      </div>
    </>
  );
}
