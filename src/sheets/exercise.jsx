import { Demo } from '../components/Common.jsx';
import { EX } from '../lib/data.js';
import { L, exName } from '../lib/text.js';
import { sheet } from '../state.js';

export function exSheet(id) {
  const e = EX[id];
  sheet(
    exName(e),
    <div className="stack">
      <div className="stage">
        <Demo id={id} moving={true} />
      </div>
      <p>{L(e.cueEn, e.cueAm)}</p>
    </div>,
  );
}
