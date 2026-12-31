import { Fragment } from 'react';
import { act, press } from '../components/act.js';
import { onMemberInput } from '../forms.js';
import * as cal from '../lib/calendar.js';
import * as Fam from '../lib/family.js';
import { ING } from '../lib/ingredients.js';
import { L, nm, pair, slotName } from '../lib/text.js';
import { famDay, famMeal } from '../lib/today.js';
import { now, sheet, state } from '../state.js';

export const PregnancyChips = ({ f }) =>
  f.gender === 'f' && f.age >= 15 && f.age < 56 ? (
    <div className="seg">
      {[
        ['pregnant', L('Pregnant', 'ነፍሰ ጡር')],
        ['breastfeeding', L('Breastfeeding', 'የምታጠባ')],
      ].map(([v, l], i) => (
        <button key={i} className="chip" {...act('fmset', { k: 'health', v })} {...press(f.health.includes(v))}>
          {l}
        </button>
      ))}
    </div>
  ) : null;

export function memberSheet() {
  const f = state.member,
    c = (k, v, l) => (
      <button className="chip" {...act('fmset', { k, v })} {...press(Array.isArray(f[k]) ? f[k].includes(v) : f[k] === v)}>
        {l}
      </button>
    );
  sheet(
    f.i < 0 ? L('Add a family member', 'የቤተሰብ አባል ጨምር') : L('Family member', 'የቤተሰብ አባል'),
    <div className="stack">
      <label className="field">
        {L('Name (optional)', 'ስም (ካልፈለጉ ይዝለሉ)')}
        <input data-ff="name" onInput={onMemberInput} maxLength="20" autoComplete="off" defaultValue={f.name} />
      </label>
      <label className="field">
        {L('Age', 'ዕድሜ')}
        <input
          data-ff="age"
          onInput={onMemberInput}
          type="number"
          inputMode="numeric"
          min="2"
          max="110"
          defaultValue={f.age ?? ''}
        />
      </label>
      <section className="stack" style={{ gap: '9px' }}>
        <h3>{L('Gender', 'ጾታ')}</h3>
        <div className="seg">
          {c('gender', 'f', L('Female', 'ሴት'))}
          {c('gender', 'm', L('Male', 'ወንድ'))}
        </div>
        <div id="fmpreg">
          <PregnancyChips f={f} />
        </div>
        <div className="seg">{c('health', 'diabetes', L('Diabetes', 'ስኳር ሕመም'))}</div>
      </section>
      <section className="stack" style={{ gap: '9px' }}>
        <h3>{L('Foods to leave out', 'የማይበሉ ምግቦች')}</h3>
        <div className="seg">
          {[
            ['peanut', L('Peanut', 'ኦቾሎኒ')],
            ['gluten', L('Wheat and barley', 'ስንዴና ገብስ')],
            ['milk', L('Milk and butter', 'ወተትና ቅቤ')],
            ['egg', L('Egg', 'እንቁላል')],
            ['sesame', L('Sesame', 'ሰሊጥ')],
            ['fish', L('Fish', 'ዓሣ')],
          ].map(([v, l], i) => (
            <Fragment key={i}>{c('avoid', v, l)}</Fragment>
          ))}
        </div>
      </section>
      <p className="err" role="alert">
        {f.err || ''}
      </p>
      <button className="btn wide" {...act('fmsave')}>
        {L('Save', 'አስቀምጥ')}
      </button>
      {f.i >= 0 ? (
        <button className="btn alt wide" {...act('fmdel')}>
          {L('Remove from the family table', 'ከቤተሰብ ገበታ አስወግድ')}
        </button>
      ) : null}
    </div>,
  );
}

export function famShop(n) {
  const g = {},
    list = [];
  for (let i = 0; i < n; i++) {
    const d = cal.addDays(now(), i),
      day = famDay(d);
    for (const [k] of Fam.MEALS)
      if (day[k] && (n > 1 || k === famMeal())) {
        list.push([d, k, day[k]]);
        for (const [x, v] of Object.entries(
          Fam.shareOut(state.data.profile, state.data.family, d, state.data.set, k, day[k]).buy,
        ))
          g[x] = (g[x] || 0) + v;
      }
  }
  const w = (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)} ${L('kg', 'ኪግ')}` : `${Math.ceil(v / 10) * 10} ${L('g', 'ግ')}`),
    have = new Set(state.data.set.pantry);
  sheet(
    L('Family shopping list', 'የቤተሰብ የግዢ ዝርዝር'),
    <div className="stack">
      <div className="seg">
        {[
          [1, L('This meal', 'ይህ ምግብ')],
          [7, L('7 days', '7 ቀናት')],
        ].map(([v, l], i) => (
          <button key={i} className="chip" {...act('famshop', { n: v })} {...press(n === v)}>
            {l}
          </button>
        ))}
      </div>
      <p className="mute">
        {n === 1 ? nm(list[0][2]) + ', ' : L('Breakfast, lunch and dinner, ', 'ቁርስ፣ ምሳና እራት፣ ')}
        {L(
          `for ${state.data.family.length + 1} people. Extras are included.`,
          `ለ${state.data.family.length + 1} ሰው። ተጨማሪዎቹ ተካተዋል።`,
        )}
      </p>
      <div>
        {Object.entries(g)
          .sort((a, b) => b[1] - a[1])
          .map(([k, v], i) => (
            <div key={i} className="kv">
              <span>
                {L(ING[k][0], ING[k][1])}
                {have.has(k) ? (
                  <>
                    {' '}
                    <em className="tag">{L('in your kitchen', 'ቤት አለ')}</em>
                  </>
                ) : null}
              </span>
              <b>{w(v)}</b>
            </div>
          ))}
      </div>
      {n > 1 ? (
        <details className="sci">
          <summary>{L('What we will cook', 'የምናበስለው')}</summary>
          {list.map(([d, k, x], i) => (
            <p key={i} className="small">
              {pair(cal.WEEKDAYS[d.getDay()])}, {slotName(k)}: {nm(x)}
            </p>
          ))}
        </details>
      ) : null}
    </div>,
  );
}
