import { Bars, WeightChart } from '../components/Charts.jsx';
import { Header } from '../components/Common.jsx';
import { saveWeight } from '../forms.js';
import * as cal from '../lib/calendar.js';
import * as P from '../lib/plan.js';
import { L, about, mins, secs } from '../lib/text.js';
import { streak } from '../lib/today.js';
import { log, now, state } from '../state.js';

export function Progress() {
  const t = P.targets(state.data.profile),
    week = Array.from({ length: 7 }, (_, i) => cal.addDays(now(), i - 6)),
    lab = (d) => L(cal.WEEKDAYS[d.getDay()][0].slice(0, 3), cal.WEEKDAYS[d.getDay()][1].slice(0, 2));
  const all = Object.values(state.data.days),
    totalMin = Math.floor(all.reduce((a, d) => a + secs(d), 0) / 60),
    meals = all.reduce((a, d) => a + Object.keys(d.meals).length, 0),
    wk = Math.floor(week.reduce((a, d) => a + secs(log(d)), 0) / 60);
  const tk = cal.key(now()),
    v = (f) => week.map((d) => ({ l: lab(d), v: f(log(d)), now: cal.key(d) === tk })),
    l = log(now()),
    minor = P.isMinor(state.data.profile),
    eaten = Object.values(l.meals).reduce((a, m) => ({ k: a.k + m.kcal, p: a.p + m.protein }), { k: 0, p: 0 }),
    n = streak();
  const steps = all.some((d) => d.steps);
  return (
    <>
      <Header title={L('Progress', 'እድገት')} />
      <div className="stack">
        {!meals && !totalMin ? (
          <p className="note">
            {L(
              'Nothing logged yet. Mark a meal or finish a short session, and your real numbers start here.',
              'እስካሁን የተመዘገበ ነገር የለም። ምግብ ሲበሉ ምልክት ያድርጉ ወይም አጭር እንቅስቃሴ ይጨርሱ፣ ቁጥሮችዎ እዚህ ይታያሉ።',
            )}
          </p>
        ) : null}
        <div className="big3">
          <div>
            <div className="num">{n}</div>
            <div className="small mute">{L(n === 1 ? 'day in a row' : 'days in a row', 'ተከታታይ ቀናት')}</div>
          </div>
          <div>
            <div className="num">{totalMin}</div>
            <div className="small mute">{L('active minutes in total', 'ጠቅላላ የእንቅስቃሴ ደቂቃ')}</div>
          </div>
          <div>
            <div className="num">{meals}</div>
            <div className="small mute">{L('meals marked', 'የተመዘገቡ ምግቦች')}</div>
          </div>
        </div>
        <div className="cols stack">
          <section className="card">
            <h3>{L('Active minutes, last 7 days', 'የእንቅስቃሴ ደቂቃ፣ 7 ቀናት')}</h3>
            <Bars vals={v(mins)} goal={t.minutes} label={L('Active minutes', 'የእንቅስቃሴ ደቂቃ')} />
            <p className="small mute">
              {L(
                `${wk} minutes this week. The World Health Organization suggests at least ${t.weekly}.`,
                `በዚህ ሳምንት ${wk} ደቂቃ። የዓለም ጤና ድርጅት ቢያንስ ${t.weekly} ይመክራል።`,
              )}
            </p>
          </section>
          <section className="card">
            <h3>{L('Glasses of water, last 7 days', 'የውሃ ብርጭቆ፣ 7 ቀናት')}</h3>
            <Bars vals={v((d) => d.water)} goal={t.water} label={L('Water', 'ውሃ')} />
          </section>
          {steps ? (
            <section className="card">
              <h3>{L('Steps, last 7 days', 'እርምጃ፣ 7 ቀናት')}</h3>
              <Bars vals={v((d) => d.steps)} goal={7000} label={L('Steps', 'እርምጃ')} />
            </section>
          ) : null}
          {minor ? null : (
            <>
              <section className="card stack" style={{ gap: '12px' }}>
                <h3>{L('Eaten today', 'ዛሬ የተበላ')}</h3>
                <p>
                  {L(
                    `About ${about(eaten.k)} of ${about(t.kcal)} kcal, and ${Math.round(eaten.p)} of ${t.protein} g protein.`,
                    `ወደ ${about(eaten.k)} ከ${about(t.kcal)} ካሎሪ፣ እና ${Math.round(eaten.p)} ከ${t.protein} ግ ፕሮቲን።`,
                  )}
                </p>
              </section>
              <section className="card stack" style={{ gap: '12px' }}>
                <h3>{L('Weight', 'ክብደት')}</h3>
                <WeightChart />
                <form className="row" onSubmit={saveWeight}>
                  <label className="field grow">
                    <span className="small">{L('Weight today (kg)', 'የዛሬ ክብደት (ኪግ)')}</span>
                    <input
                      name="w"
                      type="number"
                      inputMode="decimal"
                      step="0.1"
                      min="25"
                      max="300"
                      required
                      defaultValue={l.weight || ''}
                    />
                  </label>
                  <button className="btn" style={{ alignSelf: 'end' }}>
                    {L('Save', 'አስቀምጥ')}
                  </button>
                </form>
              </section>
            </>
          )}
        </div>
      </div>
    </>
  );
}
