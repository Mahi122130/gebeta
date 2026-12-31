import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import * as cal from './lib/calendar.js';
import { keepAwake } from './lib/device.js';
import { applyLook } from './lib/look.js';
import { preloadPhotos } from './lib/preload.js';
import { startServiceWorker } from './lib/service.js';
import { stepPlayer } from './player.jsx';
import { openReminders, syncSoon, retrySync } from './reminders.js';
import { startSetup } from './setup.js';
import { now, render, state } from './state.js';
import './styles/app.css';

const TABS = ['today', 'food', 'move', 'progress'];
if (!state.data.profile) startSetup();
// A reminder can open the app on a certain page: /?go=food
const go = new URLSearchParams(location.search).get('go');
if (go) {
  history.replaceState(null, '', location.pathname);
  if (!state.setup && TABS.includes(go)) state.tab = go;
}

applyLook();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
syncSoon();
startServiceWorker((tab) => {
  if (TABS.includes(tab) && !state.setup && !state.player) {
    state.tab = tab;
    state.sheet = null;
    render();
  }
});
preloadPhotos();

// A new day starts a new plan.
let today = cal.key(now());
const newDay = () => {
  const k = cal.key(now());
  if (k === today) return;
  today = k;
  state.day = now();
  syncSoon();
  if (!state.setup && !state.player && !state.sheet) render();
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (state.player && !state.player.paused) keepAwake();
  newDay();
  retrySync();
});
addEventListener('online', retrySync);
setInterval(stepPlayer, 200);
setInterval(newDay, 30000);
setInterval(openReminders, 5000);
