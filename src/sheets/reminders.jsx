import { act, press } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { pickMoveTime } from '../forms.js';
import * as B from '../lib/buna.js';
import * as P from '../lib/plan.js';
import { L, clock, span } from '../lib/text.js';
import { nextReminder, remText, remindersOn } from '../reminders.js';
import { now, sheet, state, useStore } from '../state.js';

// Follows the connection while the sheet is open.
export function ReminderState() {
  useStore();
  const next = nextReminder();
  return (
    <>
      <p className="note" id="remstate">
        {next ? <b>{next}</b> : null}
        {next ? <br /> : null}
        {remText()}
      </p>
      {remindersOn() ? null : (
        <button className="btn" {...act('notifyme')}>
          <Icon n="bell" />
          {L('Notify me', 'አስታውሰኝ')}
        </button>
      )}
    </>
  );
}

export function remindSheet() {
  const r = state.data.set.rem,
    d = now(),
    row = (k, l, s) => (
      <button className="choice" {...act('remtoggle', { k })} {...press(r[k])}>
        <span className="grow">
          {l}
          <small>{s}</small>
        </span>
        {r[k] ? <Icon n="check" /> : null}
      </button>
    );
  const meals = P.menu(state.data.profile, d, state.data.set)
    .filter((m) => m.type !== 's' || m.k === 'iftar')
    .map((m) => clock(m.time))
    .join(L(', ', '፣ '));
  sheet(
    L('Reminders', 'ማስታወሻዎች'),
    <div className="stack">
      {row('meals', L('Meals', 'ምግብ'), meals)}
      {row(
        'move',
        P.isKid(state.data.profile) ? L('Play time', 'የጨዋታ ሰዓት') : L('Time to move', 'የእንቅስቃሴ ሰዓት'),
        clock(state.data.set.moveAt ?? P.moveTime(state.data.profile, d, state.data.set)),
      )}
      {row('water', L('Water', 'ውሃ'), L('Never before a fast ends', 'ጾም ከመፈታቱ በፊት በፍጹም አይልክም'))}
      {B.bunaFor(state.data.profile)
        ? row(
            'buna',
            L('Buna time', 'የቡና ሰዓት'),
            ((w) => (w ? span(w) : ''))(B.bunaTimes(state.data.profile, d, state.data.set).good[0]),
          )
        : null}
      {r.move ? (
        <label className="field">
          {L('When do you want to move?', 'መቼ መንቀሳቀስ ይፈልጋሉ?')}
          <select data-change="moveAt" onChange={pickMoveTime} defaultValue={state.data.set.moveAt ?? ''}>
            <option value="">{L('Best time for the day', 'ለቀኑ የሚስማማ ሰዓት')}</option>
            {Array.from({ length: 35 }, (_, i) => 300 + i * 30).map((m, i) => (
              <option key={i} value={m}>
                {clock(m)}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <ReminderState />
    </div>,
  );
}
