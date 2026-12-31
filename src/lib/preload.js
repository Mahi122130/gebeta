import { want } from '../components/CloudImg.jsx';
import { now, state } from '../state.js';
import { PHOTOS } from './data.js';
import { poses } from './people.js';
import * as P from './plan.js';
import { updating } from './service.js';
import { menuFor } from './today.js';

// Fetch photos early, so they are ready when a page is opened. Skipped when the phone is saving data.
export function preloadPhotos() {
  const later = (ms, f) => {
    const run = () =>
      setTimeout(() => {
        if (state.data.profile && !state.setup && !navigator.connection?.saveData) f();
      }, ms);
    if (document.readyState === 'complete') run();
    else addEventListener('load', run);
  };
  later(300, () => {
    for (const m of menuFor(now())) if (m.dish.photo) want(PHOTOS[m.dish.photo].src);
  });
  later(1200, () => {
    const p = state.data.profile;
    if (P.isKid(p)) return;
    for (const last of [true, false])
      for (const e of P.workout(p, now(), state.minutes, 'full').unique)
        poses(e.id, p).forEach((src, i, a) => {
          if ((i === a.length - 1) === last) want(src);
        });
  });
  // Wikimedia can be slow, so its dish photos (about 1 MB in all) come one by one and are then kept.
  later(5000, async () => {
    for (const { src } of Object.values(PHOTOS))
      if (!updating && src.includes('wikimedia'))
        await want(src)
          .decode()
          .catch(() => {});
  });
}
