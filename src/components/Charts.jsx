import { Fragment } from 'react';
import * as cal from '../lib/calendar.js';
import { L, ethDate } from '../lib/text.js';
import { state } from '../state.js';

export function Bars({ vals, goal, label }) {
  const W = 340,
    H = 150,
    top = Math.max(goal, ...vals.map((v) => v.v), 1),
    y = (v) => 118 - (v / top) * 96;
  return (
    <svg
      className="chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${label}: ${vals.map((v) => `${v.l} ${v.v}`).join(', ')}`}
    >
      <line x1="0" x2={W} y1={y(goal)} y2={y(goal)} className="goal" />
      {vals.map((v, i) => (
        <Fragment key={i}>
          <rect
            x={i * 48 + 8}
            width="32"
            rx="4"
            y={v.v ? y(v.v) : 115}
            height={v.v ? 118 - y(v.v) : 3}
            className={v.v ? (v.now ? 'bar2' : 'bar1') : 'bar0'}
          />
          {v.v ? (
            <text x={i * 48 + 24} y={y(v.v) - 5} textAnchor="middle" className="v">
              {v.v}
            </text>
          ) : null}
          <text x={i * 48 + 24} y="138" textAnchor="middle">
            {v.l}
          </text>
        </Fragment>
      ))}
    </svg>
  );
}

export function WeightChart() {
  const pts = Object.entries(state.data.days)
    .filter(([, d]) => d.weight)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .slice(-30)
    .map(([k, d]) => ({ t: +cal.fromKey(k), w: d.weight, k }));
  if (pts.length < 2)
    return (
      <p className="mute">
        {pts.length
          ? L(
              `${pts[0].w} kg saved. The line appears after a second weigh-in on another day.`,
              `${pts[0].w} ኪግ ተመዝግቧል። በሌላ ቀን ሲመዝኑ መስመሩ ይታያል።`,
            )
          : L('No weigh-ins yet. Once a week is enough.', 'እስካሁን አልተመዘኑም። በሳምንት አንዴ ይበቃል።')}
      </p>
    );
  const lo = Math.min(...pts.map((p) => p.w)) - 1,
    hi = Math.max(...pts.map((p) => p.w)) + 1,
    X = (p) => 38 + ((p.t - pts[0].t) / (pts.at(-1).t - pts[0].t)) * 286,
    Y = (p) => 118 - ((p.w - lo) / (hi - lo)) * 100;
  return (
    <svg
      className="chart"
      viewBox="0 0 340 150"
      role="img"
      aria-label={`${L('Weight', 'ክብደት')}: ${pts.map((p) => p.w).join(', ')}`}
    >
      <text x="0" y="22">
        {hi.toFixed(0)}
      </text>
      <text x="0" y="120">
        {lo.toFixed(0)}
      </text>
      <polyline className="line" points={pts.map((p) => `${X(p).toFixed(1)},${Y(p).toFixed(1)}`).join(' ')} />
      {pts.map((p, i) => (
        <circle key={i} className="pt" r="4" cx={X(p).toFixed(1)} cy={Y(p).toFixed(1)} />
      ))}
      <text x="38" y="142">
        {ethDate(cal.fromKey(pts[0].k)).split(',')[0]}
      </text>
      <text x="324" y="142" textAnchor="end">
        {pts.at(-1).w} {L('kg', 'ኪግ')}
      </text>
    </svg>
  );
}
