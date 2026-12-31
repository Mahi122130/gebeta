import { act } from './components/act.js';
import { Lion } from './components/Art.jsx';
import { beep, keepAwake, letSleep } from './lib/device.js';
import { kidLook } from './lib/look.js';
import * as P from './lib/plan.js';
import { L, mmss } from './lib/text.js';
import { edit, now, render, save, sheet, state } from './state.js';

export function startPlayer(kind) {
  const w = kind === 'walk' ? null : P.workout(state.data.profile, now(), state.minutes, state.focus);
  state.player = {
    kind,
    w,
    i: 0,
    phase: 'ready',
    left: kind === 'walk' ? 0 : 5,
    sec: 0,
    sets: 0,
    last: Date.now(),
    paused: false,
    day: now(),
    beeped: 0,
  };
  if (kind === 'walk') state.player.phase = 'walk';
  beep(520);
  keepAwake();
  state.sheet = null;
  render();
}

export function nextPhase(natural) {
  const p = state.player;
  if (p.phase === 'work') {
    if (natural) p.sets++;
    if (p.i >= p.w.seq.length - 1) return finishPlayer();
    p.i++;
    p.phase = 'rest';
    p.left = p.w.rest;
    beep(520);
  } else {
    p.phase = 'work';
    p.left = p.w.work;
    beep(880, 0.3);
  }
  render();
}

export function finishPlayer() {
  const p = state.player,
    sec = Math.round(p.sec);
  state.player = null;
  letSleep();
  if (sec >= 10) {
    edit(p.day).moves.push({ sec, sets: p.sets, kind: p.kind === 'walk' ? 'walk' : 'workout' });
    save();
    beep(990, 0.4);
  }
  render();
  if (sec < 10) return;
  sheet(
    L('Well done', 'ጎበዝ'),
    <div className="stack" style={{ textAlign: 'center' }}>
      {kidLook() ? (
        <div style={{ width: '170px', margin: 'auto' }}>
          <Lion mood="party" />
        </div>
      ) : null}
      <div className="num" style={{ fontSize: '4rem' }}>
        {mmss(sec)}
      </div>
      <p>
        {p.kind === 'walk'
          ? L('minutes of walking, saved to today.', 'ደቂቃ የእግር ጉዞ ተመዝግቧል።')
          : L(`active time and ${p.sets} full sets, saved to today.`, `የእንቅስቃሴ ጊዜ እና ${p.sets} ሙሉ ዙር ተመዝግቧል።`)}
      </p>
      <button className="btn" {...act('close')}>
        {L('Done', 'እሺ')}
      </button>
    </div>,
  );
}

// Runs five times a second while a session is open. The clock on the screen reads state.player by itself.
export function stepPlayer() {
  const p = state.player;
  if (!p) return;
  const t = Date.now(),
    dt = (t - p.last) / 1000;
  p.last = t;
  if (p.paused) return;
  if (p.phase === 'walk') {
    p.sec += dt;
    return;
  }
  // Phones pause timers in the background; long gaps are not counted as exercise.
  if (dt > 5) {
    p.paused = true;
    render();
    return;
  }
  if (p.phase !== 'ready') p.sec += Math.min(dt, Math.max(0, p.left));
  p.left -= dt;
  const s = Math.ceil(p.left);
  if (s <= 3 && s > 0 && p.beeped !== s) {
    p.beeped = s;
    beep(440);
  }
  if (p.left <= 0) {
    p.beeped = 0;
    nextPhase(true);
  }
}
