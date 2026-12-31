import { kName, readWords, shelves } from './lib/cook.js';
import { L, pair } from './lib/text.js';
import { syncSoon } from './reminders.js';
import { memberSheet } from './sheets/family.jsx';
import { remindSheet } from './sheets/reminders.jsx';
import { edit, now, num, render, save, state, toast } from './state.js';

// What happens when someone types or picks in a form.
const number = (v) => (v === '' ? null : +v);
export function onSetupInput(e) {
  const k = e.target.dataset.f,
    f = state.setup.f;
  f[k] = k === 'name' ? e.target.value.trim() : number(e.target.value);
  state.setup.err = '';
  render();
}
export function onMemberInput(e) {
  const k = e.target.dataset.ff;
  state.member[k] = k === 'name' ? e.target.value : number(e.target.value);
  if (k === 'age') memberSheet();
}
export function pickCity(e) {
  state.data.set.city = e.target.value;
  save();
  syncSoon();
  render();
}
export function pickMoveTime(e) {
  state.data.set.moveAt = number(e.target.value);
  save();
  syncSoon();
  remindSheet();
}
export function saveWeight(e) {
  e.preventDefault();
  const f = e.currentTarget;
  const w = num(f.w.value, 25, 300, 0);
  if (!w) return;
  edit(now()).weight = w;
  state.data.profile.weight = w;
  save();
  render();
  toast(L('Weight saved', 'ክብደት ተመዝግቧል'));
}
export function saveSteps(e) {
  e.preventDefault();
  const f = e.currentTarget;
  edit(now()).steps = Math.round(num(f.steps.value, 0, 100000));
  save();
  render();
  toast(L('Steps saved', 'እርምጃ ተመዝግቧል'));
}
export function addWords(e) {
  e.preventDefault();
  const f = e.currentTarget;
  const r = readWords(f.words.value),
    ok = shelves(state.data.profile, state.day, state.data.set).flatMap((x) => x[3]),
    add = r.found.filter((k) => ok.includes(k)),
    no = r.found.filter((k) => !ok.includes(k));
  state.data.set.pantry = [...new Set([...state.data.set.pantry, ...add])];
  state.cook.msg = [
    add.length ? `${L('Added', 'ተጨምሯል')}: ${add.map((k) => pair(kName(k))).join(', ')}.` : '',
    no.length ? `${L('Left out for today', 'ለዛሬ አልተጨመረም')}: ${no.map((k) => pair(kName(k))).join(', ')}.` : '',
    r.unknown.length ? `${L('Not in Gebeta yet', 'ገበታ ውስጥ ገና የለም')}: ${r.unknown.slice(0, 5).join(', ')}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
  save();
  render();
  f.reset();
  f.words.focus({ preventScroll: true });
}
