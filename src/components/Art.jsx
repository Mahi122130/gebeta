// Everything drawn by code: the gebeta plate, the coach, the lion and the icons. Works offline.
import { useEffect, useRef } from 'react';
import { arc, coachSVG, cos, f1, sin } from '../lib/drawing.js';
import { act } from './act.js';

// A lumpy mound of wot, different for each seed.
function Mound({ x, y, r, color, seed = 1, cls = '' }) {
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * 6.283,
      k = r * (0.9 + 0.16 * Math.abs(sin(seed * 3.1 + i * 2.3)));
    return [x + k * cos(a), y + k * sin(a)];
  });
  let d = '';
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % 9],
      m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    d +=
      (i ? '' : `M${f1((pts[8][0] + p[0]) / 2)} ${f1((pts[8][1] + p[1]) / 2)}`) +
      `Q${f1(p[0])} ${f1(p[1])} ${f1(m[0])} ${f1(m[1])}`;
  });
  const bits = Array.from({ length: 7 }, (_, i) => {
    const a = i * 2.4 + seed,
      k = r * (0.2 + 0.09 * i);
    return (
      <circle
        key={i}
        cx={f1(x + k * cos(a))}
        cy={f1(y + k * sin(a))}
        r={f1(r * 0.09)}
        fill={i % 2 ? '#fff' : '#000'}
        opacity=".18"
      />
    );
  });
  return (
    <g className={cls}>
      <path d={d} fill={color} />
      <path d={d} fill="none" stroke="#000" strokeOpacity=".16" strokeWidth="2" />
      {bits}
    </g>
  );
}

// The plate. Woven rim fills with water; mounds appear when meals are eaten; the centre is movement.
export function Plate({ meals, water, waterGoal, move, moveLabel, label, still }) {
  const rim = [];
  const rows = [
      [138, 146],
      [129, 137],
      [120, 128],
    ],
    seg = 48;
  rows.forEach(([a, b], ri) => {
    for (let i = 0; i < seg; i++) {
      const t0 = -Math.PI / 2 + (i / seg) * 6.2832,
        t1 = t0 + (6.2832 / seg) * 0.88;
      const on = i / seg < water / waterGoal,
        motif = (i + ri) % 4 === 0 || (ri === 1 && i % 4 === 1);
      rim.push(
        <path key={`${ri}-${i}`} d={arc(a, b, t0, t1)} className={on ? (motif ? 'w-b' : 'w-a') : motif ? 'w-d' : 'w-c'} />,
      );
    }
  });
  const eyes = [];
  for (let i = 0; i < 150; i++) {
    const a = i * 2.39996,
      r = 9 * Math.sqrt(i);
    eyes.push(<circle key={i} cx={f1(150 + r * cos(a))} cy={f1(150 + r * sin(a))} r={1 + ((i * 7) % 3) * 0.45} />);
  }
  // On the welcome screen the plate is only a picture.
  const button = (name, data) => (still ? {} : { ...act(name, data), role: 'button', tabIndex: 0 });
  const n = meals.length,
    R = 70;
  const ms = meals.map((m, i) => {
    const a = -Math.PI / 2 + ((i + (n % 2 ? 0 : 0.5)) / n) * 6.2832,
      x = 150 + R * cos(a),
      y = 150 + R * sin(a),
      r = m.type === 's' ? 22 : 31;
    return (
      <g
        key={i}
        className={`pm ${m.done ? 'done' : ''}`}
        {...button('eat', { slot: m.k })}
        aria-pressed={m.done}
        aria-label={m.name}
      >
        <circle cx={f1(x)} cy={f1(y)} r={r + 5} fill="transparent" />
        {m.done ? (
          <Mound x={x} y={y} r={r} color={m.color} seed={i + 1} cls="pop" />
        ) : (
          <>
            <circle cx={f1(x)} cy={f1(y)} r={r} className="ghost" />
            <path d={`M${f1(x - 7)} ${f1(y)}h14M${f1(x)} ${f1(y - 7)}v14`} className="ghost-plus" />
          </>
        )}
      </g>
    );
  });
  const len = 2 * Math.PI * 27;
  return (
    <svg className="plate" viewBox="0 0 300 300" role="group" aria-label={label}>
      <circle cx="150" cy="150" r="149" className="p-edge" />
      {rim}
      <circle cx="150" cy="150" r="117" className="injera" />
      <g className="eyes">{eyes}</g>
      {ms}
      <g {...button('tab', { tab: 'move' })} aria-label={moveLabel}>
        <circle cx="150" cy="150" r="31" className="hub" />
        <circle cx="150" cy="150" r="27" className="hub-t" />
        <circle
          cx="150"
          cy="150"
          r="27"
          className="hub-p"
          strokeDasharray={`${f1(len * Math.min(1, move))} ${f1(len)}`}
          transform="rotate(-90 150 150)"
        />
        <path d="M143 157l6-10-5-3-5 4m10-4l5 5h5m-10-1l3 9-4 7m1-24a2.5 2.5 0 1 0 .1 0" className="hub-i" />
      </g>
    </svg>
  );
}

// Bowl drawing for foods without a photo.
export const Bowl = ({ d, cls = '' }) => (
  <svg className={cls} viewBox="0 0 120 90" aria-hidden="true">
    <rect width="120" height="90" className="b-bg" />
    <ellipse cx="60" cy="50" rx="46" ry="33" className="b-rim" />
    <ellipse cx="60" cy="49" rx="39" ry="27" fill="#D9C6A3" />
    <g transform="translate(0 14) scale(1 .72)">
      <Mound x={60} y={49} r={d.type === 's' ? 21 : 27} color={d.color} seed={d.id.length + d.id.charCodeAt(0)} />
    </g>
  </svg>
);
export function Lion({ mood = 'hi' }) {
  const mane = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.2832;
    mane.push(
      <circle key={i} cx={f1(100 + 56 * cos(a))} cy={f1(92 + 54 * sin(a))} r="19" fill={i % 2 ? '#C4501B' : '#DE6B1F'} />,
    );
  }
  const eye =
    mood === 'party' ? (
      <path d="M72 86q8-11 16 0M112 86q8-11 16 0" fill="none" stroke="#3A1B0C" strokeWidth="5" strokeLinecap="round" />
    ) : (
      <g className="blink">
        <circle cx="80" cy="84" r="7.5" fill="#3A1B0C" />
        <circle cx="120" cy="84" r="7.5" fill="#3A1B0C" />
        <circle cx="82.5" cy="81" r="2.5" fill="#fff" />
        <circle cx="122.5" cy="81" r="2.5" fill="#fff" />
      </g>
    );
  return (
    <svg className={`lion ${mood}`} viewBox="0 0 200 190" aria-hidden="true">
      <path d="M52 190c0-46 20-60 48-60s48 14 48 60z" fill="#F6B73C" />
      <path d="M62 158q38 20 76 0l3 13q-41 21-82 0z" fill="#0B8457" />
      <path d="M61 165q39 20 78 0l1.5 6q-41 20-81 0z" fill="#FFD23F" />
      {mane}
      <circle cx="58" cy="48" r="14" fill="#F6B73C" />
      <circle cx="142" cy="48" r="14" fill="#F6B73C" />
      <circle cx="100" cy="92" r="50" fill="#FFCB57" />
      {eye}
      <ellipse cx="100" cy="112" rx="24" ry="18" fill="#FFE9BD" />
      <path d="M91 102h18l-9 10z" fill="#7A2E12" />
      <path d="M100 112v5m-12 0q6 8 12 0q6 8 12 0" fill="none" stroke="#7A2E12" strokeWidth="3.5" strokeLinecap="round" />
      {mood === 'party' ? <path d="M90 121q10 14 20 0z" fill="#C9302C" /> : null}
    </svg>
  );
}
const ICONS = {
  install: 'M12 4v11M7.5 10.5L12 15l4.500-4.500M5 20h14',
  today: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  food: 'M4 11h16a8 8 0 0 1-5 7.4V20H9v-1.6A8 8 0 0 1 4 11zm4-3c0-2 2-2 2-4m4 4c0-2 2-2 2-4',
  move: 'M14 4.500a1.5 1.5 0 1 0 .1 0M7 11l4-3 3 2 1 3h4M12 9l-2 6 4 2v5M10 15l-2 3H4',
  progress: 'M4 20V11m5.3 9V5m5.4 15v-7M20 20V8',
  bell: 'M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4',
  clock: 'M12 6a7.5 7.5 0 1 0 .1 0M12 9.5V14l3 1.5M9.5 3h5',
  gear: 'M4 7h10m4 0h2M4 17h2m4 0h10M16 4.500a2.5 2.5 0 1 0 .1 0M8 14.500a2.5 2.5 0 1 0 .1 0',
  swap: 'M4 8h13l-3-3m6 11H7l3 3',
  check: 'M5 12.500l4.5 4.500L19 7.5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  x: 'M6 6l12 12M18 6L6 18',
  play: 'M8 5l11 7-11 7z',
  pause: 'M8 5v14M16 5v14',
  next: 'M6 5l9 7-9 7zM18 5v14',
  back: 'M15 5l-7 7 7 7',
  fwd: 'M9 5l7 7-7 7',
  drop: 'M12 3s6.5 7 6.5 11.500a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z',
  flame: 'M12 3c1 4 5 5.5 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1.5 2 2 2 .5-3-1-5 1-8.500z',
};
export const Icon = ({ n, c = '' }) => (
  <svg className={`ic ${c}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONS[n]} />
  </svg>
);
export const Jebena = () => (
  <svg className="jeb" viewBox="0 0 72 72" aria-hidden="true">
    <path d="M31 6h10l2 5-4 4v9c11 4 17 13 17 23 0 11-9 19-20 19S16 58 16 47c0-10 6-19 17-23v-9l-4-4z" fill="#3B1F12" />
    <path d="M39 21c13-3 20 6 17 17" fill="none" stroke="#3B1F12" strokeWidth="5" strokeLinecap="round" />
    <path d="M21 34 8 25" stroke="#3B1F12" strokeWidth="6" strokeLinecap="round" />
    <path d="M20 50c9 5 23 5 32 0" fill="none" stroke="#D9A441" strokeWidth="3" strokeDasharray="3 4" />
    <path
      className="stm"
      d="M4 18c3-4-2-6 1-10M12 16c3-4-2-6 1-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity=".55"
    />
  </svg>
);
export const Cini = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path className="in" d="M7 9h18c0 9-3 14-6 15h-6C10 23 7 18 7 9z" />
    <path
      d="M7 9h18c0 9-3 14-6 15h-6C10 23 7 18 7 9zM10 28h12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export const Ring = ({ x }) => (
  <svg className="ring" viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="18" />
    <circle
      cx="22"
      cy="22"
      r="18"
      className="on"
      pathLength="100"
      strokeDasharray={`${Math.round(Math.min(1, x) * 100)} 100`}
      transform="rotate(-90 22 22)"
    />
  </svg>
);
export const Badge = ({ d }) => (
  <span className="lockb" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  </span>
);
// The coach moves all the time, so one shared loop draws every coach on the screen without re-rendering React.
const figures = new Map(),
  calm = matchMedia('(prefers-reduced-motion: reduce)'),
  SLOW = ['overhead', 'sidebend', 'child', 'plank'];
let frame = 0,
  last = 0;
function draw(time) {
  if (time - last > 33) {
    last = time;
    figures.forEach(({ id, look }, el) => {
      const t = calm.matches ? Math.floor(time / 2000) % 2 : (1 - cos((time / (SLOW.includes(id) ? 3200 : 1300)) * 6.2832)) / 2;
      el.innerHTML = coachSVG(id, look, t);
    });
  }
  frame = figures.size ? requestAnimationFrame(draw) : 0;
}
export function Coach({ id, look }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.innerHTML = coachSVG(id, look);
    figures.set(el, { id, look });
    frame ||= requestAnimationFrame(draw);
    return () => figures.delete(el);
  }, [id, look]);
  return <svg ref={ref} className="fig" viewBox="0 -8 200 200" data-coach={id} data-look={look} aria-hidden="true" />;
}
