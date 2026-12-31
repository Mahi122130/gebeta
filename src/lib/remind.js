// Reminders. The words stay on the phone; the online helper only learns the times.
import { menu, moveTime, dayInfo } from './plan.js';
import { bunaFor, bunaTimes } from './buna.js';
import { addDays, key } from './calendar.js';
const BOX = 'rem-store', DAYS = 30;
export const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const supported = () => 'Notification' in window && 'serviceWorker' in navigator;
export const wanted = set => !!(set.rem && (set.rem.meals || set.rem.move || set.rem.water || set.rem.buna));

export function build(p, set, days, T, from = Date.now()) {
  const out = [], base = new Date(from), hi = p.name ? `${p.name}, ` : '';
  for (let i = 0; i < DAYS; i++) {
    const d = addDays(base, i), at = m => +new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, Math.round(m)), log = days[key(d)];
    const meals = menu(p, d, set, log?.swaps || {}), f = dayInfo(p, d, set), add = (m, k, title, body, go) => { const t = at(m); if (t > from) out.push({ t, k, title, body, go }); };
    if (set.rem.meals) for (const m of meals) if (m.type !== 's' || m.k === 'iftar') add(m.time, m.k, hi + T.meal(m.k), T.food(m), 'today');
    if (set.rem.move) add(set.moveAt ?? moveTime(p, d, set), 'move', hi + T.move, T.moveBody, 'move');
    if (set.rem.buna && !set.bunaOff && bunaFor(p)) { const w = bunaTimes(p, d, set).good[0]; if (w) add(w.from, 'buna', hi + T.buna, T.bunaBody(w), 'today'); }
    if (set.rem.water) {
      // Never remind someone to drink before their fast ends.
      const late = !f.gentle && (f.kind === 'ramadan' ? meals.find(m => m.k === 'iftar').time : f.kind === 'orthodox' && p.firstMeal) || 0;
      for (const m of late ? [late + 100] : [630, 900]) add(m, 'water', hi + T.water, T.waterBody, 'today');
    }
  }
  return out.sort((a, b) => a.t - b.t);
}
// Reminders from the last 2.5 hours stay, so one that arrives late still knows its words.
export async function store(list) {
  try {
    const box = await caches.open(BOX), t = Date.now(), old = list.length ? await (await box.match('/__reminders'))?.json() || [] : [];
    await box.put('/__reminders', new Response(JSON.stringify([...old.filter(x => x.t <= t && x.t > t - 9000000), ...list])));
  } catch { /* private mode */ }
}
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function subscription(create) {
  const reg = await navigator.serviceWorker.ready; if (!reg.pushManager) return null;
  let s = await reg.pushManager.getSubscription(); if (!create) return s;
  const r = await fetch('api/key'); if (!r.ok) return null;
  const { key: k } = await r.json(), same = s && (() => { const a = new Uint8Array(s.options.applicationServerKey || []), b = bytes(k); return a.length === b.length && a.every((x, i) => x === b[i]); })();
  if (s && !same) { await s.unsubscribe(); s = null; }
  return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(k) });
}
// Returns 'closed' (works with the app closed), 'open' (only while open) or 'off'.
export async function sync(list) {
  await store(list);
  if (!supported() || Notification.permission !== 'granted') return 'off';
  if (import.meta.env.DEV) return list.length ? 'open' : 'off'; // the development server has no service worker
  try {
    // Some networks never answer; give up after 90 seconds and remind from inside the app.
    const s = await Promise.race([subscription(list.length > 0), new Promise((_, no) => setTimeout(no, 90000))]); if (!s) return list.length ? 'open' : 'off';
    const r = await fetch('api/remind', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: s.endpoint, times: list.map(x => x.t) }) });
    if (!list.length) { await s.unsubscribe(); return 'off'; }
    return r.ok ? 'closed' : 'open';
  } catch { return list.length ? 'open' : 'off'; }
}
export async function show(x) {
  const options = { body: x.body, tag: x.k, icon: 'icons/icon-192.png', data: { go: x.go } };
  try { const reg = await navigator.serviceWorker.getRegistration(); if (reg?.active) await reg.showNotification(x.title, options); else new Notification(x.title, options); } catch { /* not allowed */ }
}
