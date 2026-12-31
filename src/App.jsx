import { useEffect, useRef } from 'react';
import { act } from './components/act.js';
import { Icon } from './components/Art.jsx';
import { kidLook } from './lib/look.js';
import { L } from './lib/text.js';
import { Food } from './screens/Food.jsx';
import { Move } from './screens/Move.jsx';
import { PlayerView } from './screens/Player.jsx';
import { Progress } from './screens/Progress.jsx';
import { Setup } from './screens/Setup.jsx';
import { Today } from './screens/Today.jsx';
import { closeSheet, state, useStore } from './state.js';

const SCREENS = { today: Today, food: Food, move: Move, progress: Progress };

export function App() {
  useStore();
  const { setup, player, sheet: open, toast: note } = state;
  return (
    <>
      <div id="app">{setup ? <Setup /> : <Main />}</div>
      <Layer>{player ? <PlayerView /> : open ? <Sheet key={open.title} {...open} /> : null}</Layer>
      <div id="toast" role="status" aria-live="polite" className={note.show ? 'show' : ''}>
        {note.text}
      </div>
    </>
  );
}

function Main() {
  const Screen = SCREENS[state.tab];
  const tabs = [
    ['today', L('Today', 'ዛሬ')],
    ['food', L('Food', 'ምግብ')],
    ['move', kidLook() ? L('Play', 'ጨዋታ') : L('Move', 'እንቅስቃሴ')],
    ['progress', L('Progress', 'እድገት')],
  ];
  return (
    <>
      <main className="shell">
        <Screen key={state.tab} />
      </main>
      <nav className="tabs" aria-label={L('Main', 'ዋና')}>
        {tabs.map(([k, l]) => (
          <button key={k} {...act('tab', { tab: k })} aria-current={state.tab === k ? 'page' : undefined}>
            <Icon n={k} />
            <span>{l}</span>
          </button>
        ))}
      </nav>
    </>
  );
}

// Holds the open sheet or workout: Escape closes a sheet, Tab stays inside, and focus goes back when it closes.
function Layer({ children }) {
  const ref = useRef(null),
    opener = useRef(null),
    open = !!children;
  if (open && !opener.current) opener.current = document.activeElement;
  useEffect(() => {
    if (open) return;
    if (opener.current?.isConnected) opener.current.focus();
    opener.current = null;
  }, [open]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && state.sheet) closeSheet();
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[data-act]')) {
        e.preventDefault();
        e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
      if (e.key !== 'Tab' || !(state.sheet || state.player)) return;
      const f = [...ref.current.querySelectorAll('button,a,input,select')],
        a = document.activeElement,
        go = (n) => {
          e.preventDefault();
          n?.focus();
        };
      if (!ref.current.contains(a)) go(f[0]);
      else if (e.shiftKey && a === f[0]) go(f.at(-1));
      else if (!e.shiftKey && a === f.at(-1)) go(f[0]);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div id="layer" ref={ref}>
      {children}
    </div>
  );
}

function Sheet({ title, body }) {
  const close = useRef(null);
  useEffect(() => {
    close.current.focus();
  }, []);
  return (
    <div className="scrim" {...act('scrim')}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="bar0x">
          <h2>{title}</h2>
          <button ref={close} className="ibtn" {...act('close')} aria-label={L('Close', 'ዝጋ')}>
            <Icon n="x" />
          </button>
        </div>
        {body}
      </div>
    </div>
  );
}
