import { act } from '../components/act.js';
import * as cal from '../lib/calendar.js';
import { L, nm } from '../lib/text.js';
import { fastInfo } from '../lib/today.js';
import { sheet } from '../state.js';

export function fastSheet(k) {
  const x = fastInfo(cal.fromKey(k));
  if (!x) return;
  sheet(
    nm(x.i),
    <div className="stack">
      {x.multi ? (
        <div className="fast">
          <span className="num">
            {x.i.day}
            <small className="small mute">/{x.i.total}</small>
          </span>
          <div className="grow">
            <p>
              {x.i.total - x.i.day > 0
                ? L(`${x.i.total - x.i.day} days left`, `${x.i.total - x.i.day} ቀን ቀርቷል`)
                : L('Last day', 'የመጨረሻ ቀን')}
            </p>
            <div className="bar">
              <i style={{ width: `${(x.i.day / x.i.total) * 100}%` }} />
            </div>
          </div>
        </div>
      ) : null}
      <p>{x.tip}</p>
      {x.multi ? (
        <>
          <button className="btn alt wide" {...act('fasthide', { k: x.key })}>
            {L('Hide this until the next fast', 'እስከሚቀጥለው ጾም ደብቅ')}
          </button>
          <p className="small mute">{L('Your food will still follow the fast.', 'ምግብዎ ግን ጾሙን መከተሉን ይቀጥላል።')}</p>
        </>
      ) : null}
    </div>,
  );
}
