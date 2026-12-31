import { render, state } from '../state.js';
import { installed, isIOS } from './remind.js';

// Chrome and Edge offer an install window. It is kept here until the person taps Install.
let offer = null,
  done = false;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  offer = e;
});
addEventListener('appinstalled', () => {
  offer = null;
  done = true;
  state.sheet = null;
  render();
});

export const canInstall = () => !done && !installed();
export const isAndroid = /Android/.test(navigator.userAgent);
export { isIOS };

// True when the browser showed its own install window. If not, the steps are shown instead.
export async function askInstall() {
  if (!offer) return false;
  const e = offer;
  offer = null;
  await e.prompt();
  return true;
}
