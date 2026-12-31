import * as cal from '../lib/calendar.js';
import { PHOTOS } from '../lib/data.js';
import { who } from '../lib/look.js';
import { cardPhoto, poses } from '../lib/people.js';
import * as P from '../lib/plan.js';
import { canInstall } from '../lib/install.js';
import * as R from '../lib/remind.js';
import { L, clock, ethDate, focusName, nm, pair, portionText, slotName } from '../lib/text.js';
import { dayNo, fastInfo } from '../lib/today.js';
import { log, now, state } from '../state.js';
import { act, press } from './act.js';
import { Bowl, Coach, Icon } from './Art.jsx';
import { CloudImg } from './CloudImg.jsx';

export const MadeBy = () => (
  <p className="made">
    {L('Made by ', 'የተሠራው በ')}
    <b>{L('Mahelet Yared', 'ማህሌት ያሬድ')}</b>
  </p>
);

export const Glass = ({ d }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect className="b-bg" width="100" height="100" fill="#EFE7DA" />
    <path d="M35 30h30l-4 48q-1 5-6 5H45q-5 0-6-5z" fill={d.color} />
    <path d="M33 18h34l-6 60q-1 6-7 6h-8q-6 0-7-6z" fill="rgba(255,255,255,.28)" stroke="rgba(60,40,30,.35)" strokeWidth="2" />
  </svg>
);

export const DishPic = ({ d }) => (
  <>
    {d.drink ? <Glass d={d} /> : <Bowl d={d} />}
    {d.photo ? <CloudImg src={PHOTOS[d.photo].src} at={PHOTOS[d.photo].at} /> : null}
  </>
);

// One small line. Tap it for the details.
export function FastBanner({ d }) {
  const x = fastInfo(d);
  if (!x || (x.multi && state.data.set.fastHide === x.key)) return '';
  return (
    <button className="fastpill" {...act('fast', { d: cal.key(d) })}>
      <Icon n="today" />
      <span>{nm(x.i)}</span>
      {x.multi ? (
        <b>
          {x.i.day}/{x.i.total}
        </b>
      ) : null}
    </button>
  );
}

export function MealRow({ m, d, ticks = true }) {
  const e = log(d).meals[m.k];
  return (
    <div className="meal">
      <button className="thumb" {...act('dish', { slot: m.k })} aria-label={`${L('Details', 'ዝርዝር')}: ${nm(m.dish)}`}>
        <DishPic d={m.dish} />
      </button>
      <div className="grow">
        <div className="t">
          {slotName(m.k)}, {clock(m.time)}
        </div>
        <h3>{nm(m.dish)}</h3>
        {e ? null : (
          <>
            <div className="q">{portionText(m.dish, m.q)}</div>
            <button className="link" {...act('swap', { slot: m.k })}>
              <Icon n="swap" />
              {L('Change', 'ቀይር')}
            </button>
          </>
        )}
      </div>
      {ticks ? (
        <button
          className="tick"
          {...act('eat', { slot: m.k })}
          {...press(m.done)}
          aria-label={`${L('I ate this', 'በልቻለሁ')}: ${nm(m.dish)}`}
        >
          <Icon n="check" />
        </button>
      ) : null}
    </div>
  );
}

export function WaterCard({ l, t }) {
  return (
    <section>
      <div className="row between">
        <h2>{L('Water', 'ውሃ')}</h2>
        <span className="mute">
          {l.water} / {t.water} {L('glasses', 'ብርጭቆ')}
        </span>
      </div>
      <div className="cups">
        {Array.from({ length: Math.max(t.water, l.water) }, (_, i) => (
          <button
            key={i}
            className={`cup ${i < l.water ? 'on' : ''}`}
            {...act('water', { n: i + 1 })}
            {...press(i < l.water)}
            aria-label={`${L('Glass', 'ብርጭቆ')} ${i + 1}`}
          >
            <Icon n="drop" />
          </button>
        ))}
      </div>
    </section>
  );
}

export const Header = ({ title }) => (
  <>
    <div className="tibeb" />
    <header className="top">
      <div className="grow brand">{title}</div>
      {state.data.profile ? (
        <button className="ibtn" {...act('remind')} aria-label={L('Reminders', 'ማስታወሻዎች')}>
          <Icon n="bell" />
        </button>
      ) : null}
      <button className="ibtn" {...act('settings')} aria-label={L('Settings', 'ቅንብር')}>
        <Icon n="gear" />
      </button>
    </header>
  </>
);

// Real people from 13 up, drawings for children. The drawing stays underneath in case a photo cannot load.
export function Demo({ id, moving }) {
  const pics = P.isKid(state.data.profile) ? [] : poses(id, state.data.profile);
  if (!pics.length) return <Coach id={id} look={who()} />;
  const show = moving ? pics : pics.slice(-1);
  return (
    <span className={`demo${show.length > 1 ? ' two' : ''}`}>
      <Coach id={id} look={who()} />
      {show.map((x, i) => (
        <CloudImg key={i} src={x} />
      ))}
    </span>
  );
}

export const CardArt = ({ f, w }) => {
  if (P.isKid(state.data.profile)) return <Coach id={w.unique[2]?.id || 'march'} look={who()} />;
  const c = cardPhoto(state.data.profile, f, dayNo(now()));
  return (
    <span className="wph" style={{ '--at': c.at }}>
      <CloudImg src={c.src} />
    </span>
  );
};

export const WorkCard = ({ f, i }) => {
  const w = P.workout(state.data.profile, now(), state.minutes, f);
  return (
    <button
      className={`wk g${i + 1}${P.isKid(state.data.profile) ? '' : ' ph'}`}
      {...act('focus', { f })}
      {...(state.tab === 'move' ? press(state.focus === f) : {})}
    >
      <span className="wt">
        <span className="wm">
          <Icon n="clock" />
          {state.minutes} {L('min', 'ደቂቃ')}
        </span>
        <b>{focusName(f)}</b>
      </span>
      <CardArt f={f} w={w} />
    </button>
  );
};

export const WorkRow = ({ d }) => (
  <section className="stack" style={{ gap: '10px' }}>
    <div className="row between">
      <h2>{P.isKid(state.data.profile) ? L('Let’s play', 'እንጫወት') : L('Today’s workout', 'የዛሬ እንቅስቃሴ')}</h2>
      <span className="mute small">
        {L('Best at', 'ጥሩ ሰዓት')} {clock(state.data.set.moveAt ?? P.moveTime(state.data.profile, d, state.data.set))}
      </span>
    </div>
    <div className="hs">
      {P.FOCUS.map((f, i) => (
        <WorkCard key={i} f={f} i={i} />
      ))}
    </div>
  </section>
);

export const WeekStrip = ({ to }) => (
  <div className="week">
    {Array.from({ length: 7 }, (_, i) => cal.addDays(now(), i)).map((d, i) => {
      const f = P.dayInfo(state.data.profile, d, state.data.set).fast;
      return (
        <button
          key={i}
          className={f ? 'f' : ''}
          {...act(to, { d: cal.key(d) })}
          {...press(cal.key(d) === cal.key(to === 'day' ? state.day : now()))}
          aria-label={`${pair(cal.WEEKDAYS[d.getDay()])} ${ethDate(d)}${f ? L(', fasting', '፣ ጾም') : ''}`}
        >
          <small>{L(cal.WEEKDAYS[d.getDay()][0].slice(0, 3), cal.WEEKDAYS[d.getDay()][1].slice(0, 2))}</small>
          <span className="dn">{cal.toEth(d).d}</span>
          <i className="dot" />
        </button>
      );
    })}
  </div>
);

// The top of Today shows only one thing to do now.
export const Hero = ({ src, at, small, title, line, buttons }) => (
  <section className="hero">
    <span className="wph" style={{ '--at': at }}>
      <CloudImg src={src} />
    </span>
    <div className="ht">
      <p className="eyebrow">{small}</p>
      <h2>{title}</h2>
      {line ? <p>{line}</p> : null}
      <div className="row hb">{buttons}</div>
    </div>
  </section>
);

export const InstallButton = ({ className = 'btn alt' }) =>
  canInstall() ? (
    <button className={className} {...act('install')}>
      <Icon n="install" />
      {L('Install app', 'መተግበሪያውን ጫን')}
    </button>
  ) : null;

// One question at a time: first installing, then reminders.
export const Suggestion = () => (canInstall() && !state.data.set.installHide ? <InstallCard /> : <ReminderCard />);

const InstallCard = () => (
  <section className="card stack" style={{ gap: '10px' }}>
    <h3>{L('Put Gebeta on your phone', 'ገበታን በስልክዎ ላይ ይጫኑ')}</h3>
    <p className="mute">
      {L('Free, opens like any app, and works without internet.', 'በነጻ፣ እንደ ማንኛውም መተግበሪያ ይከፈታል፣ ያለ ኢንተርኔትም ይሠራል።')}
    </p>
    <div className="seg">
      <InstallButton className="btn" />
      <button className="btn alt" {...act('installlater')}>
        {L('Not now', 'አሁን አይደለም')}
      </button>
    </div>
  </section>
);

export const ReminderCard = () =>
  state.data.set.remAsk || R.wanted(state.data.set) ? null : (
    <section className="card stack" style={{ gap: '10px' }}>
      <h3>{L('Want a nudge at the right time?', 'በሰዓቱ እናስታውስዎ?')}</h3>
      <p className="mute">{L('Free reminders for meals, movement and water.', 'ለምግብ፣ ለእንቅስቃሴና ለውሃ ነጻ ማስታወሻ።')}</p>
      <div className="seg">
        <button className="btn" {...act('remind')}>
          <Icon n="bell" />
          {L('Set reminders', 'ማስታወሻ አብራ')}
        </button>
        <button className="btn alt" {...act('remlater')}>
          {L('Not now', 'አሁን አይደለም')}
        </button>
      </div>
    </section>
  );
