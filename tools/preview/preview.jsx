import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/styles/app.css';
import './preview.css';
import { Bowl, Coach } from '../../src/components/Art.jsx';
import { addDays } from '../../src/lib/calendar.js';
import { DISHES, EXERCISES, INJERA, PHOTOS } from '../../src/lib/data.js';
import { tibeb } from '../../src/lib/drawing.js';
import * as P from '../../src/lib/plan.js';
import { PEOPLE } from './people.js';

const FASTS = [['1', 'Orthodox fast'], ['2', 'Ramadan'], ['0', 'Normal day']], LANGS = [['en', 'English'], ['am', 'አማርኛ']];
const round10 = (n) => Math.round(n / 10) * 10;

function Choice({ options, value, onPick }) {
  return <div className="seg">{options.map(([v, l]) => <button key={v} className="chip" aria-pressed={v === value} onClick={() => onPick(v)}>{l}</button>)}</div>;
}

function Phones() {
  const [fast, setFast] = useState('0'), [lang, setLang] = useState('en');
  return (
    <section>
      <h1>Every design, live</h1>
      <p className="lead">These are real copies of the app. Tap inside them, change tabs and start a workout.</p>
      <div className="tools"><Choice options={FASTS} value={fast} onPick={setFast} /><Choice options={LANGS} value={lang} onPick={setLang} /></div>
      <div className="phones">
        {PEOPLE.map((x, i) => (
          <div className="phone" key={x.t}><h2>{x.t}</h2><p className="mute">{x.d}</p><iframe title={x.t} src={`http://localhost:${5601 + i}/demo?fast=${fast}&lang=${lang}`} /></div>
        ))}
      </div>
    </section>
  );
}

// The average day over 30 days of the app's own menus.
function average(person) {
  const sum = {}, dishes = new Set();
  for (let d = 0; d < 30; d++) for (const m of P.menu(person, addDays(new Date(2027, 2, 10), d), {})) {
    dishes.add(m.dish.id); for (const k in m.n) sum[k] = (sum[k] || 0) + m.n[k] / 30;
  }
  return { ...sum, dishes: dishes.size };
}
const Need = ({ value, need, unit }) => <td className="n"><span className={value < need * 0.9 ? 'low' : 'ok'}>{Math.round(value)}</span> / {need} {unit}</td>;
function Needs() {
  const rows = PEOPLE.flatMap((x) => ['none', 'orthodox'].map((fasting) => { const p = { ...x.p, fasting }; return { x, fasting, t: P.targets(p), s: average(p) }; }));
  return (
    <section>
      <h2>Do the plans meet daily needs?</h2>
      <p className="lead">Average day over 30 days, worked out from the app’s own menus. Red means below 90% of the usual daily need.</p>
      <div className="scroll"><table>
        <thead><tr><th>Person</th><th>Days</th>{['Energy', 'Protein', 'Iron', 'Calcium', 'Fibre', 'Different dishes'].map((h) => <th className="n" key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map(({ x, fasting, t, s }) => (
          <tr key={x.t + fasting}>
            <td>{fasting === 'none' && <b>{x.t}</b>}</td><td>{fasting === 'none' ? 'Normal' : 'Fasting'}</td>
            <Need value={s.kcal} need={t.kcal} unit="kcal" /><Need value={s.protein} need={t.protein} unit="g" /><Need value={s.iron} need={x.need[0]} unit="mg" />
            <Need value={s.calcium} need={x.need[1]} unit="mg" /><Need value={s.fibre} need={x.need[2]} unit="g" /><td className="n">{s.dishes}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </section>
  );
}

const MEAL = { b: 'Breakfast', m: 'Lunch, dinner', s: 'Snack' };
const goodFor = (n) => [n.protein >= 15 && 'protein', n.iron >= 6 && 'iron', n.calcium >= 200 && 'calcium', n.fibre >= 8 && 'fibre'].filter(Boolean).join(', ') || 'quick energy';
function Foods() {
  return (
    <section>
      <h2>All foods</h2><p className="lead">One standard serving. Main dishes include 1 injera. Values are estimates from ingredients.</p>
      <div className="scroll"><table>
        <thead><tr><th /><th>Food</th><th>When</th><th>Fasting</th>{['Energy', 'Protein', 'Iron', 'Calcium'].map((h) => <th className="n" key={h}>{h}</th>)}<th>Good for</th></tr></thead>
        <tbody>{DISHES.map((d) => {
          const n = Object.fromEntries(Object.entries(d.n).map(([k, v]) => [k, v + (d.injera ? INJERA[k] : 0)]));
          return (
            <tr key={d.id}>
              <td><span className="thumb"><Bowl d={d} />{d.photo && <img className="ok" loading="lazy" src={PHOTOS[d.photo].src} alt="" onError={(e) => { e.target.hidden = true; }} />}</span></td>
              <td><b>{d.en}</b><br />{d.am}</td><td>{d.drink ? 'Drink' : MEAL[d.type]}</td><td>{d.fasting ? 'Yes' : 'No'}</td>
              <td className="n">{round10(n.kcal)}</td><td className="n">{Math.round(n.protein)} g</td><td className="n">{n.iron.toFixed(1)} mg</td><td className="n">{round10(n.calcium)} mg</td><td>{goodFor(n)}</td>
            </tr>
          );
        })}</tbody>
      </table></div>
    </section>
  );
}

const GROUP = { legs: 'Legs and hips', push: 'Chest, arms, shoulders', core: 'Core and back', cardio: 'Heart and stamina' };
function Exercises() {
  const can = PEOPLE.map((x) => new Set(P.allowedMoves(x.p).map((e) => e.id)));
  return (
    <section>
      <h2>All exercises</h2><p className="lead">Each session mixes legs, upper body, core and heart work, with a warm-up and stretches.</p>
      <div className="exs">{EXERCISES.map((e, i) => {
        const group = Object.keys(P.GROUPS).find((k) => P.GROUPS[k].includes(e.id)), who = PEOPLE.filter((_, j) => can[j].has(e.id));
        return (
          <div className="card" key={e.id}>
            <Coach id={e.id} look={i % 2 ? 'ras' : 'tilet'} /><h3>{e.en}</h3><p className="small mute">{e.am}</p>
            <p className="small"><b>{GROUP[group] || 'Warm-up or stretch'}</b></p><p className="small">{e.cueEn}</p>
            <p className="small mute">For: {who.length === PEOPLE.length ? 'everyone' : who.map((x) => x.t).join('; ')}</p>
          </div>
        );
      })}</div>
    </section>
  );
}

document.documentElement.style.setProperty('--tibeb', tibeb('#1E6B3C', '#C98F12', '#A8481F', '#FBFDF9'));
createRoot(document.getElementById('root')).render(<><div className="tibeb" /><div className="wrap"><Phones /><Needs /><Foods /><Exercises /></div></>);
