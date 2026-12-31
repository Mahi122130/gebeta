import { act, press } from '../components/act.js';
import { Icon, Lion, Plate, Ring } from '../components/Art.jsx';
import { BunaCard } from '../components/BunaCard.jsx';
import {
  DishPic,
  FastBanner,
  Header,
  Hero,
  MealRow,
  ReminderCard,
  WaterCard,
  WeekStrip,
  WorkRow,
} from '../components/Common.jsx';
import * as cal from '../lib/calendar.js';
import { PHOTOS } from '../lib/data.js';
import { theme } from '../lib/look.js';
import { cardPhoto, px } from '../lib/people.js';
import * as P from '../lib/plan.js';
import { RECIPES } from '../lib/recipes.js';
import { L, clock, ethDate, mins, nm, pair, slotName } from '../lib/text.js';
import { dayNo, mealsWithState } from '../lib/today.js';
import { clockNow, log, now, state } from '../state.js';

// What today's menu gives an expecting or breastfeeding mother.
export function Insights({ ms }) {
  const g = (k) => ms.reduce((a, m) => a + m.n[k], 0),
    preg = state.data.profile.health.includes('pregnant'),
    t = P.targets(state.data.profile);
  return (
    <section className="stack" style={{ gap: '10px' }}>
      <h2>{L('In today’s food', 'በዛሬ ምግብ ውስጥ')}</h2>
      <div className="hs">
        {[
          [L('Iron', 'ብረት'), g('iron'), preg ? 27 : 10, L('mg', 'ሚግ')],
          [L('Calcium', 'ካልሲየም'), g('calcium'), 1000, L('mg', 'ሚግ')],
          [L('Protein', 'ፕሮቲን'), g('protein'), t.protein, L('g', 'ግ')],
        ].map(([n, v, w, u], i) => (
          <div key={i} className={`ins g${i + 1}`}>
            <b>{n}</b>
            <span className="num">
              {Math.round(v)}
              <small> {u}</small>
            </span>
            <span className="small">
              {L('of about', 'ከ')} {w} {u}
            </span>
          </div>
        ))}
      </div>
      <p className="small mute">
        {preg
          ? L(
              'Food alone is often not enough in pregnancy. Take the iron and folic acid your health centre gives you.',
              'በእርግዝና ጊዜ ምግብ ብቻውን ብዙ ጊዜ አይበቃም። ጤና ጣቢያ የሚሰጥዎትን ብረትና ፎሊክ አሲድ ይውሰዱ።',
            )
          : L('Drink when you are thirsty, and eat an extra small meal.', 'ሲጠማዎ ይጠጡ፣ አንድ ተጨማሪ ትንሽ ምግብ ይብሉ።')}
      </p>
    </section>
  );
}

export function NextStep({ d, ms, mv }) {
  const m = clockNow(),
    f = P.dayInfo(state.data.profile, d, state.data.set),
    days = Object.keys(state.data.days)
      .filter((k) => k < cal.key(d) && (Object.keys(state.data.days[k].meals).length || state.data.days[k].moves.length))
      .sort();
  const away = days.length && days.at(-1) < cal.key(cal.addDays(d, -2)),
    left = ms.filter((x) => !x.done && x.time > m - 100),
    meal = left[0],
    moveOk = !mv && !(f.fast && !f.gentle && m < P.moveTime(state.data.profile, d, state.data.set)) && m >= 330 && m < 1320;
  const five = (small, title, line) => {
    const c = cardPhoto(state.data.profile, 'full', dayNo(d));
    return (
      <Hero
        src={c.src}
        at={c.at}
        small={small}
        title={title}
        line={line}
        buttons={
          <button className="btn lux" {...act('five')}>
            <Icon n="play" />
            {L('Start 5 minutes', '5 ደቂቃ ጀምር')}
          </button>
        }
      />
    );
  };
  if (away && moveOk) return five(L('Welcome back', 'እንኳን ደህና ተመለሱ'), L('Start again with 5 minutes', 'በ5 ደቂቃ እንደገና ይጀምሩ'), '');
  if (meal && (meal.time - m <= 90 || !moveOk)) {
    const x = meal.dish,
      ph = x.photo && PHOTOS[x.photo];
    return (
      <Hero
        src={ph ? ph.src : px(4252142)}
        at={ph?.at || '50% 50%'}
        small={`${away ? L('Welcome back. ', 'እንኳን ደህና ተመለሱ። ') : ''}${L('Next', 'ቀጣይ')}: ${slotName(meal.k)}, ${clock(meal.time)}`}
        title={nm(x)}
        line={`${RECIPES[x.id].m} ${L('min to make', 'ደቂቃ ይፈጃል')}`}
        buttons={
          <>
            <button className="btn lux" {...act('todaydish', { slot: meal.k })}>
              {L('Show me how', 'አሠራሩን አሳየኝ')}
            </button>
            <button className="btn ghost" {...act('kitchen')}>
              {L('Use what I have', 'ባለኝ ነገር ልሥራ')}
            </button>
          </>
        }
      />
    );
  }
  if (moveOk)
    return five(
      L('A small start', 'ትንሽ ጅማሬ'),
      L('Move for 5 minutes', 'ለ5 ደቂቃ ይንቀሳቀሱ'),
      L('Short is fine. You can stop or go on after.', 'አጭር ቢሆንም ይበቃል። ከዚያ ማቆም ወይም መቀጠል ይችላሉ።'),
    );
  return '';
}

export function Today() {
  const d = now(),
    l = log(d),
    t = P.targets(state.data.profile),
    ms = mealsWithState(d),
    done = ms.filter((m) => m.done).length,
    mv = mins(l),
    name = state.data.profile.name,
    th = theme(),
    j = state.just ? 'just' : '';
  const pl = (
    <Plate
      meals={ms.map((m) => ({ k: m.k, type: m.type, done: m.done, color: m.color, name: m.name }))}
      water={l.water}
      waterGoal={t.water}
      move={mv / t.minutes}
      moveLabel={L('Movement', 'እንቅስቃሴ')}
      label={L('Your gebeta today', 'የዛሬ ገበታዎ')}
    />
  );
  const date = (
      <p className="mute">
        {pair(cal.WEEKDAYS[d.getDay()])}, {ethDate(d)}
      </p>
    ),
    next = ms.find((m) => !m.done),
    full = !next;
  const say = full
    ? L('Your gebeta is full. Well done!', 'ገበታዎ ሞልቷል። ጎበዝ!')
    : done === 0
      ? L('Tap the plate when you eat, and watch it fill.', 'ሲበሉ ገበታውን ይንኩ፣ ሲሞላ ያዩታል።')
      : L(`Next: ${nm(next.dish)}`, `ቀጣዩ፦ ${nm(next.dish)}`);
  const mealsBox = (
    <section>
      <h2>{L('Today’s food', 'የዛሬ ምግብ')}</h2>
      <div className="meals">
        {ms.map((m, i) => (
          <MealRow key={i} m={m} d={d} />
        ))}
      </div>
    </section>
  );
  const hello = name ? (
      L(
        <>
          Selam, <b>{name}</b>
        </>,
        <>
          ሰላም፣ <b>{name}</b>
        </>,
      )
    ) : (
      <b>{L('Selam', 'ሰላም')}</b>
    ),
    top = <Header title={L('Gebeta', 'ገበታ')} />;
  if (th === 'anbessa') {
    const kidSay = full
      ? L('Roar! Your plate is full!', 'አገሳለሁ! ገበታችን ሞልቷል!')
      : `${name ? L(`Selam ${name}!`, `ሰላም ${name}!`) : L('Selam!', 'ሰላም!')} ${L('Can we fill the plate today?', 'ዛሬ ገበታውን እንሙላ?')}`;
    return (
      <>
        {top}
        <div className="stack">
          <div className="orb kidorb">
            <div className="lionbox">
              <Lion mood={full ? 'party' : 'hi'} />
            </div>
            <h1>{kidSay}</h1>
          </div>
          <FastBanner d={d} />
          <ReminderCard />
          <div className="cols stack">
            <div className="stack">
              <h2>{L('Missions', 'ተልዕኮዎች')}</h2>
              <div className="missions">
                {ms.map((m, i) => (
                  <button key={i} className="mission" {...act('eat', { slot: m.k })} {...press(m.done)}>
                    <span className="pic">
                      <DishPic d={m.dish} />
                    </span>
                    <span className="small mute">{slotName(m.k)}</span>
                    {nm(m.dish)}
                  </button>
                ))}
              </div>
              <button className="btn alt wide" {...act('tab', { tab: 'food' })}>
                {L('Change a food', 'ምግብ ቀይር')}
              </button>
              <WorkRow d={d} />
            </div>
            <div className={`stack ${j}`}>
              {pl}
              <WaterCard l={l} t={t} />
            </div>
          </div>
        </div>
      </>
    );
  }
  if (th === 'wetat') {
    const lvl = (ic, n, v, g, u, k = g) => (
      <div className="lvl">
        <span className="row between">
          <b className="row">
            <Icon n={ic} />
            {n}
          </b>
          <span>
            {v} / {g} {u}
          </span>
        </span>
        <span className="bars" aria-hidden="true">
          {Array.from({ length: k }, (_, i) => (
            <i key={i} className={v / g >= (i + 1) / k - 0.001 ? 'on' : ''} />
          ))}
        </span>
      </div>
    );
    return (
      <>
        {top}
        <div className="stack">
          <div>
            {date}
            <h1 className="bigs">
              {hello}
              <br />
              {full && mv >= t.minutes ? L('You did it!', 'ተሳክቷል!') : L('Let’s go!', 'እንጀምር!')}
            </h1>
          </div>
          <FastBanner d={d} />
          <NextStep d={d} ms={ms} mv={mv} />
          <div className="cols stack">
            <div className="stack">
              <section className="levels">
                <h2>{L('Today’s energy', 'የዛሬ ጉልበት')}</h2>
                {lvl('food', L('Food', 'ምግብ'), done, ms.length, '')}
                {lvl('move', L('Move', 'እንቅስቃሴ'), mv, t.minutes, L('min', 'ደቂቃ'), 6)}
                {lvl('drop', L('Water', 'ውሃ'), l.water, t.water, '')}
              </section>
              <WorkRow d={d} />
              <div className={`hero-c ${j}`}>
                {pl}
                <p>{say}</p>
              </div>
              <WaterCard l={l} t={t} />
              <BunaCard d={d} />
              <ReminderCard />
            </div>
            {mealsBox}
          </div>
        </div>
      </>
    );
  }
  if (th === 'ras') {
    const stat = (n, v, g, u) => (
      <div className="stat">
        <span className="small">{n}</span>
        <span className="num">
          {v}
          <small> / {g}</small>
        </span>
        <span className="row between">
          <span className="pill">{u}</span>
          <Ring x={v / g} />
        </span>
      </div>
    );
    return (
      <>
        {top}
        <div className="stack">
          <div>
            <h1 className="lite">
              {hello}
              <br />
              {L('here is your day', 'የዛሬ ቀንዎ ይኸውና')}
            </h1>
            {date}
          </div>
          <FastBanner d={d} />
          <NextStep d={d} ms={ms} mv={mv} />
          <ReminderCard />
          <div className="cols stack">
            <div className="stack">
              <div className="stats3">
                {stat(L('Meals', 'ምግብ'), done, ms.length, full ? L('Full', 'ሙሉ') : L('Today', 'ዛሬ'))}
                {stat(L('Active', 'እንቅስቃሴ'), mv, t.minutes, L('min', 'ደቂቃ'))}
                {stat(L('Water', 'ውሃ'), l.water, t.water, L('glasses', 'ብርጭቆ'))}
              </div>
              <div className={`card platecard ${j}`}>
                {pl}
                <p>{say}</p>
              </div>
              <WorkRow d={d} />
              <WaterCard l={l} t={t} />
              <BunaCard d={d} />
            </div>
            {mealsBox}
          </div>
        </div>
      </>
    );
  }
  if (th === 'enat')
    return (
      <>
        {top}
        <div className="stack">
          <WeekStrip to="dayfood" />
          <div className="cols stack">
            <div className="stack">
              <div className={`orb ${j}`}>
                <h1>{hello}</h1>
                {date}
                {pl}
                <p>{say}</p>
              </div>
              <FastBanner d={d} />
              <NextStep d={d} ms={ms} mv={mv} />
              <ReminderCard />
              <Insights ms={ms} />
              <WorkRow d={d} />
              <WaterCard l={l} t={t} />
              <BunaCard d={d} />
            </div>
            {mealsBox}
          </div>
        </div>
      </>
    );
  if (th === 'buna')
    return (
      <>
        {top}
        <div className="stack">
          <div>
            <h1>{hello}</h1>
            {date}
          </div>
          <WeekStrip to="dayfood" />
          <FastBanner d={d} />
          <NextStep d={d} ms={ms} mv={mv} />
          <ReminderCard />
          <div className="cols stack">
            <div className={`stack hero-c ${j}`}>
              {pl}
              <p>{say}</p>
              <div style={{ textAlign: 'start' }} className="stack">
                <WorkRow d={d} />
                <WaterCard l={l} t={t} />
                <BunaCard d={d} />
              </div>
            </div>
            {mealsBox}
          </div>
        </div>
      </>
    );
  return (
    <>
      {top}
      <div className="stack">
        <div>
          {date}
          <h1>{hello}</h1>
        </div>
        <FastBanner d={d} />
        <NextStep d={d} ms={ms} mv={mv} />
        <ReminderCard />
        <div className="cols stack">
          <div className={`stack hero-c ${j}`}>
            {pl}
            <p>{say}</p>
            <div style={{ textAlign: 'start' }} className="stack">
              <WorkRow d={d} />
              <WaterCard l={l} t={t} />
              <BunaCard d={d} />
            </div>
          </div>
          {mealsBox}
        </div>
      </div>
    </>
  );
}
