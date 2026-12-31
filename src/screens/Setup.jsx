import { Fragment } from 'react';
import { act, press } from '../components/act.js';
import { Icon, Plate } from '../components/Art.jsx';
import { InstallButton, MadeBy } from '../components/Common.jsx';
import { onSetupInput } from '../forms.js';
import * as P from '../lib/plan.js';
import { L, clock, pair } from '../lib/text.js';
import { setupSteps } from '../setup.js';
import { state } from '../state.js';

export function Setup() {
  const f = state.setup.f,
    steps = setupSteps(),
    id = steps[state.setup.i],
    ch = (k, v, l, s = '') => (
      <button className="choice" {...act('ans', { k, v })} {...press(String(f[k]) === String(v))}>
        <span className="grow">
          {l}
          {s ? <small>{s}</small> : null}
        </span>
      </button>
    );
  const multi = (k, v, l) => (
    <button className="choice" {...act('multi', { k, v })} {...press(f[k].includes(v))}>
      <span className="grow">{l}</span>
      {f[k].includes(v) ? <Icon n="check" /> : null}
    </button>
  );
  const input = (k, l, extra = {}) => (
    <label className="field">
      {l}
      <input data-f={k} onInput={onSetupInput} type="number" inputMode="decimal" defaultValue={f[k] ?? ''} {...extra} />
    </label>
  );
  const G = {
    lose: ['Lose weight slowly', 'ቀስ በቀስ ክብደት መቀነስ'],
    strong: ['Get stronger', 'ጥንካሬ መጨመር'],
    gain: ['Gain healthy weight', 'ጤናማ ክብደት መጨመር'],
    run: ['Run and last longer', 'የመሮጥ ብቃትና ጽናት'],
    energy: ['Feel fit and energetic', 'ንቁና ጤናማ መሆን'],
    play: ['Play and have fun', 'መጫወትና መደሰት'],
  };
  const V = {
    hello: () => (
      <>
        <div style={{ maxWidth: '280px', margin: '0 auto', width: '100%' }}>
          <Plate
            meals={['#B5381B', '#3F6B2E', '#E2A92E', '#9C2F4F', '#C9792B'].map((c, i) => ({
              k: 'x' + i,
              type: i % 2 ? 's' : 'm',
              done: true,
              color: c,
              name: '',
            }))}
            water={6}
            waterGoal={8}
            move={0.7}
            moveLabel=""
            label=""
            still={true}
          />
        </div>
        <h1>{L('Food and movement that fit your life', 'ለሕይወትዎ የሚስማማ ምግብና እንቅስቃሴ')}</h1>
        <p>
          {L(
            'Free, with no limits and no account. Your details stay on this phone.',
            'በነጻ፣ ያለ ገደብ፣ ያለ ምዝገባ። መረጃዎ በዚህ ስልክ ላይ ብቻ ይቆያል።',
          )}
        </p>
        <div className="two">
          <button className="choice" {...act('lang', { v: 'am' })} {...press(state.data.set.lang === 'am')}>
            አማርኛ
          </button>
          <button className="choice" {...act('lang', { v: 'en' })} {...press(state.data.set.lang === 'en')}>
            English
          </button>
        </div>
        <InstallButton className="btn alt wide" />
        <MadeBy />
      </>
    ),
    who: () => (
      <>
        <h1>{L('Who is this for?', 'ለማን ነው?')}</h1>
        <label className="field">
          {L('First name (optional)', 'ስም (ካልፈለጉ ይዝለሉ)')}
          <input data-f="name" onInput={onSetupInput} maxLength="30" autoComplete="given-name" defaultValue={f.name || ''} />
        </label>
        {input('age', L('Age', 'ዕድሜ'), { min: 6, max: 110 })}
        <div id="adultbox">
          <AdultBox f={f} />
        </div>
        <h3>{L('Gender', 'ጾታ')}</h3>
        <div className="stack" style={{ gap: '8px' }}>
          {ch('gender', 'f', L('Female', 'ሴት'))}
          {ch('gender', 'm', L('Male', 'ወንድ'))}
          {ch('gender', 'x', L('Prefer not to say', 'መናገር አልፈልግም'))}
        </div>
      </>
    ),
    body: () => (
      <>
        <h1>{L('Height and weight', 'ቁመትና ክብደት')}</h1>
        <p className="mute">{L('Used to size portions. An honest guess is fine.', 'የምግብ መጠንን ለማስላት ነው። ግምት ይበቃል።')}</p>
        <div className="two">
          {input('height', L('Height (cm)', 'ቁመት (ሴሜ)'), { min: 80, max: 230 })}
          {input('weight', L('Weight (kg)', 'ክብደት (ኪግ)'), { min: 12, max: 300, step: 0.1 })}
        </div>
        {f.age >= 18 ? (
          <>
            <h3>{L('A normal day for you', 'የዘወትር ቀንዎ')}</h3>
            {ch('activity', 'low', L('Mostly sitting', 'አብዛኛውን መቀመጥ'))}
            {ch('activity', 'mid', L('On my feet, some walking', 'መቆምና መራመድ'))}
            {ch('activity', 'high', L('Physical work or daily sport', 'የጉልበት ሥራ ወይም የዕለት ስፖርት'))}
          </>
        ) : null}
      </>
    ),
    health: () => (
      <>
        <h1>{L('Anything we should be careful with?', 'ልንጠነቀቅለት የሚገባ ነገር አለ?')}</h1>
        <p className="mute">{L('Choose all that apply, or continue.', 'የሚመለከትዎን ሁሉ ይምረጡ፣ ወይም ይቀጥሉ።')}</p>
        {f.gender !== 'm' && f.age >= 15 ? (
          <>
            {multi('health', 'pregnant', L('Pregnant', 'ነፍሰ ጡር'))}
            {multi('health', 'breastfeeding', L('Breastfeeding', 'የምታጠባ'))}
          </>
        ) : null}
        {multi('health', 'diabetes', L('Diabetes', 'ስኳር ሕመም'))}
        {multi('health', 'heart', L('Heart problem or high blood pressure', 'የልብ ሕመም ወይም የደም ግፊት'))}
        {multi('health', 'knee', L('Knee pain', 'የጉልበት ሕመም'))}
        {multi('health', 'back', L('Back pain', 'የጀርባ ሕመም'))}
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
            <button key={i} className="chip" {...act('multi', { k: 'avoid', v })} {...press(f.avoid.includes(v))}>
              {l}
            </button>
          ))}
        </div>
      </>
    ),
    goal: () => {
      const g = P.goalsFor(f),
        hide = !P.isMinor(f) && !g.includes('lose');
      return (
        <>
          <h1>{L('What do you want to achieve?', 'ምን ማሳካት ይፈልጋሉ?')}</h1>
          {g.map((k, i) => (
            <Fragment key={i}>{ch('goal', k, pair(G[k]))}</Fragment>
          ))}
          {hide ? (
            <p className="small mute">
              {L(
                'Weight loss is not shown because it would not be safe or useful for you now.',
                'ክብደት መቀነስ አሁን ለእርስዎ አስተማማኝ ወይም ጠቃሚ ስላልሆነ አልቀረበም።',
              )}
            </p>
          ) : null}
        </>
      );
    },
    fast: () => (
      <>
        <h1>{L('Do you fast?', 'ይጾማሉ?')}</h1>
        {ch('fasting', 'none', L('No', 'አልጾምም'))}
        {ch(
          'fasting',
          'orthodox',
          L('Orthodox fasts', 'የኦርቶዶክስ ጾም'),
          L('Wednesday, Friday and the long fasts', 'ረቡዕ፣ ዓርብና ዐቢይ አጽዋማት'),
        )}
        {ch('fasting', 'ramadan', L('Ramadan', 'ረመዳን'), L('Meals at suhoor and iftar', 'ምግብ በሱሁርና በኢፍጣር'))}
        {f.fasting === 'orthodox' && !P.gentleFast(f) ? (
          <>
            <h3>{L('First meal on fasting days', 'በጾም ቀን የመጀመሪያ ምግብ')}</h3>
            <div className="seg">
              {[
                [0, L('Morning', 'ጠዋት')],
                [720, clock(720)],
                [900, clock(900)],
              ].map(([v, l], i) => (
                <button key={i} className="chip" {...act('ans', { k: 'firstMeal', v })} {...press(+f.firstMeal === v)}>
                  {l}
                </button>
              ))}
            </div>
          </>
        ) : null}
        {f.fasting !== 'none' && P.gentleFast(f) ? (
          <p className="note">
            {L(
              'Fasting days will be marked, but no meals are skipped, for health reasons.',
              'የጾም ቀናት ይታያሉ፣ ግን ለጤና ሲባል ምንም ምግብ አይዘለልም።',
            )}
          </p>
        ) : null}
      </>
    ),
  };
  return (
    <div className="setup">
      <div>
        <div className="tibeb" style={{ margin: '0 -20px' }} />
        <div className="steps" aria-label={`${state.setup.i + 1} / ${steps.length}`}>
          {steps.map((_, i) => (
            <i key={i} className={i <= state.setup.i ? 'on' : ''} />
          ))}
        </div>
      </div>
      <div className="body">{V[id]()}</div>
      <div>
        <p className="err" role="alert">
          {state.setup.err || ''}
        </p>
        <div className="row">
          {state.setup.i || state.data.profile ? (
            <button className="btn alt" {...act('prev')}>
              {L('Back', 'ተመለስ')}
            </button>
          ) : null}
          <button className="btn grow" {...act('next')}>
            {state.setup.i === steps.length - 1 ? L('Show my plan', 'ዕቅዴን አሳይ') : L('Continue', 'ቀጥል')}
          </button>
        </div>
      </div>
    </div>
  );
}

export const AdultBox = ({ f }) =>
  f.age >= 6 && f.age < 18 ? (
    <button className="choice" {...act('adult')} {...press(f.adult)}>
      <span className="grow">{L('A parent or guardian is setting this up with me', 'ወላጅ ወይም አሳዳጊ አብሮኝ እየሞላ ነው')}</span>
      {f.adult ? <Icon n="check" /> : null}
    </button>
  ) : null;
