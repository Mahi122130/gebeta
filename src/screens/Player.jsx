import { useEffect, useRef, useState } from 'react';
import { act } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { Demo } from '../components/Common.jsx';
import { EX } from '../lib/data.js';
import { L, exName, mmss } from '../lib/text.js';
import { state } from '../state.js';

// The seconds change by themselves, without drawing the whole screen again.
function PlayerClock() {
  const read = () => {
    const p = state.player;
    return !p ? '' : p.phase === 'walk' ? mmss(p.sec) : Math.max(0, Math.ceil(p.left));
  };
  const [, setTime] = useState(read);
  useEffect(() => {
    const t = setInterval(() => setTime(read()), 100);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="num clock" id="clock">
      {read()}
    </div>
  );
}

export function PlayerView() {
  const p = state.player,
    go = useRef(null);
  const walk = p.phase === 'walk',
    e = walk ? EX.march : EX[p.w.seq[p.i]],
    calm = p.phase !== 'work' && !walk;
  const status = walk
    ? L('Walking', 'በጉዞ ላይ')
    : p.phase === 'ready'
      ? L('Get ready', 'ይዘጋጁ')
      : p.phase === 'rest'
        ? L('Rest. Next:', 'እረፍት። ቀጣዩ፦')
        : `${p.i + 1} / ${p.w.seq.length}`;
  useEffect(() => {
    go.current.focus();
  }, [p.phase, p.i, p.paused]);
  return (
    <div className={`player ${calm ? 'rest' : ''}`} role="dialog" aria-modal="true" aria-label={L('Workout', 'እንቅስቃሴ')}>
      <div className="row">
        <div className="ticks">
          {walk
            ? null
            : p.w.seq.map((_, i) => <i key={i} className={i < p.i || (i === p.i && p.phase === 'work') ? 'on' : ''} />)}
        </div>
        <button className="btn alt" {...act('finish')}>
          {L('Finish', 'ጨርስ')}
        </button>
      </div>
      <div className="mid">
        <Demo id={e.id} moving={true} />
        <div>
          <p className="mute">{status}</p>
          <h1>{walk ? L('Keep a steady pace', 'በተረጋጋ ፍጥነት ይራመዱ') : exName(e)}</h1>
          <PlayerClock />
          <p>{walk ? '' : L(e.cueEn, e.cueAm)}</p>
        </div>
      </div>
      <div className="ctl">
        <button ref={go} className="go ibtn" {...act('pause')} aria-label={p.paused ? L('Continue', 'ቀጥል') : L('Pause', 'አቁም')}>
          <Icon n={p.paused ? 'play' : 'pause'} />
        </button>
        {walk ? null : (
          <button className="ibtn" {...act('skip')} aria-label={L('Skip', 'ዝለል')}>
            <Icon n="next" />
          </button>
        )}
      </div>
    </div>
  );
}
