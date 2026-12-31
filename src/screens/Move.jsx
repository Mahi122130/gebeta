import { act, press } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { Demo, Header, WorkCard } from '../components/Common.jsx';
import { saveSteps } from '../forms.js';
import * as P from '../lib/plan.js';
import { L, exName, focusName, mins } from '../lib/text.js';
import { log, now, state } from '../state.js';

export function Move() {
  const w = P.workout(state.data.profile, now(), state.minutes, state.focus),
    l = log(now()),
    t = P.targets(state.data.profile),
    h = state.data.profile.health,
    kid = P.isKid(state.data.profile);
  const warn = h.some((x) => ['pregnant', 'heart', 'diabetes'].includes(x)) || state.data.profile.age >= 60;
  return (
    <>
      <Header title={kid ? L('Play', 'ጨዋታ') : L('Move', 'እንቅስቃሴ')} />
      <div className="cols stack">
        <div className="stack">
          <div className="seg" role="group" aria-label={L('Minutes', 'ደቂቃ')}>
            {[5, 10, 20, 30].map((n, i) => (
              <button key={i} className="chip" {...act('min', { n })} {...press(state.minutes === n)}>
                {n} {L('min', 'ደቂቃ')}
              </button>
            ))}
          </div>
          <div className="wks">
            {P.FOCUS.map((f, i) => (
              <WorkCard key={i} f={f} i={i} />
            ))}
          </div>
          <button className="btn wide" {...act('start')}>
            <Icon n="play" />
            {L(
              `Start ${focusName(state.focus).toLowerCase()}, ${state.minutes} min`,
              `${focusName(state.focus)} ጀምር፣ ${state.minutes} ደቂቃ`,
            )}
          </button>
          {warn ? (
            <p className="note">
              {L(
                'Check with your doctor before you begin. Stop if you feel pain, dizziness or chest tightness.',
                'ከመጀመርዎ በፊት ሐኪምዎን ያማክሩ። ሕመም፣ ማዞር ወይም የደረት መጨናነቅ ከተሰማዎ ያቁሙ።',
              )}
            </p>
          ) : null}
          <section className="card stack" style={{ gap: '10px' }}>
            <h3>{L('Walk', 'የእግር ጉዞ')}</h3>
            <p className="mute small">
              {L(
                'Start the timer and go. It keeps counting while Gebeta stays open.',
                'ሰዓቱን አስጀምረው ይራመዱ። ገበታ ክፍት እስከሆነ ድረስ ይቆጥራል።',
              )}
            </p>
            <button className="btn alt" {...act('walk')}>
              {L('Start a walk', 'ጉዞ ጀምር')}
            </button>
            <form className="row" onSubmit={saveSteps}>
              <label className="field grow">
                <span className="small">
                  {L('Steps today, if your phone or watch counts them', 'የዛሬ እርምጃ፣ ስልክዎ ወይም ሰዓትዎ ከቆጠረ')}
                </span>
                <input name="steps" inputMode="numeric" type="number" min="0" max="100000" defaultValue={l.steps || ''} />
              </label>
              <button className="btn alt" style={{ alignSelf: 'end' }}>
                {L('Save', 'አስቀምጥ')}
              </button>
            </form>
          </section>
        </div>
        <section className="stack">
          <div className="row between">
            <h2>{L('In this session', 'በዚህ ክፍለ ጊዜ')}</h2>
            <span className="mute">
              {mins(l)} / {t.minutes} {L('min', 'ደቂቃ')}
            </span>
          </div>
          <div className="movegrid">
            {w.unique.map((e, i) => (
              <button key={i} className="mv" {...act('ex', { id: e.id })}>
                <Demo id={e.id} />
                {exName(e)}
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
