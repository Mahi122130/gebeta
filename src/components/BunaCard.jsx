import * as B from '../lib/buna.js';
import { L, pair, slotName } from '../lib/text.js';
import { bunaState } from '../lib/today.js';
import { log, state } from '../state.js';
import { act, press } from './act.js';
import { Cini, Jebena } from './Art.jsx';

export const ROUND = [
  ['Abol', 'አቦል'],
  ['Tona', 'ቶና'],
  ['Bereka', 'በረካ'],
];

export function BunaCard({ d }) {
  if (!B.bunaFor(state.data.profile) || state.data.set.bunaOff) return '';
  const s = bunaState(d),
    cups = log(d).buna || [],
    lim = B.cupLimit(state.data.profile),
    n = Math.max(3, cups.length + 1),
    last = cups.length ? B.judge(cups.at(-1), s.p) : null;
  const said = !last
    ? ''
    : cups.length > lim
      ? L(
          `That is ${cups.length} cups. For you, ${lim} small cups a day is a careful limit.`,
          `${cups.length} ሲኒ ሆኗል። ለእርስዎ በቀን ${lim} ትንሽ ሲኒ ጥንቃቄ የተሞላበት ገደብ ነው።`,
        )
      : last.r === 'good'
        ? L('Well timed, away from your meals.', 'ጥሩ ሰዓት ነው፣ ከምግብ የራቀ።')
        : last.r === 'meal'
          ? L(
              `Close to ${slotName(last.k).toLowerCase()}. Eat an orange, tomato or green pepper with that meal; vitamin C helps your body take iron.`,
              `ለ${slotName(last.k)} ቅርብ ነበር። ከምግቡ ጋር ብርቱካን፣ ቲማቲም ወይም ቃሪያ ይብሉ፤ ቫይታሚን ሲ ሰውነት ብረት እንዲያገኝ ይረዳል።`,
            )
          : last.r === 'late'
            ? L(
                'Late for coffee. If you sleep badly tonight, try an earlier cup tomorrow.',
                'ለቡና የዘገየ ሰዓት ነው። ዛሬ እንቅልፍ ካጡ ነገ ቀደም ብለው ይጠጡ።',
              )
            : '';
  return (
    <section className="card bunac stack" style={{ gap: '12px' }}>
      <div className="row" style={{ gap: '14px', alignItems: 'flex-start' }}>
        <Jebena />
        <div className="grow">
          <p className="eyebrow">{L('Buna time', 'የቡና ሰዓት')}</p>
          <h3>{s.big}</h3>
          <p className="small mute">{s.line}</p>
        </div>
      </div>
      <div className="cinis">
        {Array.from({ length: Math.min(n, 8) }, (_, i) => (
          <button
            key={i}
            className={`cini ${i < cups.length ? 'on' : ''}`}
            {...act('buna', { n: i })}
            {...press(i < cups.length)}
            aria-label={`${L('Cup', 'ሲኒ')} ${i + 1}`}
          >
            <Cini />
            <span className="small">{ROUND[i] ? pair(ROUND[i]) : i + 1}</span>
          </button>
        ))}
      </div>
      <p className="small" role="status">
        {said || L('Tap a cup when you drink coffee or tea.', 'ቡና ወይም ሻይ ሲጠጡ ሲኒውን ይንኩ።')}
      </p>
      <button className="link" {...act('bunawhy')}>
        {L('Why does the time matter?', 'ሰዓቱ ለምን ይጠቅማል?')}
      </button>
    </section>
  );
}
