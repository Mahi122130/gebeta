import { bunaFor } from './lib/buna.js';
import * as cal from './lib/calendar.js';
import * as P from './lib/plan.js';
import * as R from './lib/remind.js';
import { L, clock, nm, pair, portionText } from './lib/text.js';
import { remindSheet } from './sheets/reminders.jsx';
import { SLOT, now, render, save, state } from './state.js';

export const remWords = () => ({
  meal: (k) =>
    k === 'suhoor'
      ? L('Suhoor time', 'የሱሁር ሰዓት')
      : k === 'iftar'
        ? L('Iftar time', 'የኢፍጣር ሰዓት')
        : L(`${SLOT[k][0]} time`, `የ${SLOT[k][1]} ሰዓት`),
  food: (m) => `${nm(m.dish)}: ${portionText(m.dish, m.q)}`,
  move: P.isKid(state.data.profile) ? L('Time to play', 'የጨዋታ ሰዓት') : L('Time to move', 'የእንቅስቃሴ ሰዓት'),
  moveBody: L('Ten minutes is a good start.', 'አሥር ደቂቃ ጥሩ ጅማሬ ነው።'),
  water: L('Water break', 'የውሃ ሰዓት'),
  waterBody: L('Have a glass of water.', 'አንድ ብርጭቆ ውሃ ይጠጡ።'),
  buna: L('Good time for buna', 'ለቡና ጥሩ ሰዓት ነው'),
  bunaBody: (w) =>
    L(`From now until ${clock(w.to)}, coffee is well away from your meals.`, `ከአሁን እስከ ${clock(w.to)} ቡና ከምግብ ሰዓትዎ የራቀ ነው።`),
});

export const remList = (from) =>
  state.data.profile && R.wanted(state.data.set) ? R.build(state.data.profile, state.data.set, state.data.days, remWords(), from) : [];

let syncT,
  checked = Date.now(),
  running = null,
  again = false;

// One sync at a time. If something changes meanwhile, it runs once more, so the newest plan always wins.
export function syncNow() {
  clearTimeout(syncT);
  again = true;
  running ||= (async () => {
    while (again) {
      again = false;
      if (state.reminders !== 'closed') state.reminders = 'wait';
      render();
      state.reminders = await R.sync(remList());
    }
    running = null;
    render();
  })();
  return running;
}

// Back online or back in the app: try again if the last try did not work.
export const retrySync = () => {
  if (state.reminders === 'open') syncSoon();
};

export function syncSoon() {
  clearTimeout(syncT);
  if (R.supported() && Notification.permission === 'granted') syncT = setTimeout(syncNow, 1500);
}

export function remText() {
  if (R.isIOS && !R.installed())
    return L(
      'On iPhone, first add Gebeta to your Home Screen (Share, then Add to Home Screen). Then open it from there and turn reminders on.',
      'በአይፎን መጀመሪያ ገበታን ወደ መነሻ ገጽ ያክሉ (Share፣ ከዚያ Add to Home Screen)። ከዚያ በመክፈት ማስታወሻ ያብሩ።',
    );
  if (!R.supported())
    return L('This browser cannot show reminders. Try Chrome on Android.', 'ይህ አሳሽ ማስታወሻ ማሳየት አይችልም። በአንድሮይድ Chrome ይሞክሩ።');
  if (Notification.permission === 'denied')
    return L(
      'Notifications are blocked for Gebeta. Allow them in your phone’s settings, then try again.',
      'የገበታ ማሳወቂያ ታግዷል። በስልክዎ ቅንብር ይፍቀዱና እንደገና ይሞክሩ።',
    );
  if (!R.wanted(state.data.set)) return L('Choose what you want to be reminded about.', 'ምን እንድናስታውስዎ ይምረጡ።');
  if (Notification.permission === 'default')
    return L(
      'Tap Notify me and allow notifications, so reminders can reach you.',
      'ማስታወሻ እንዲደርስዎ አስታውሰኝ የሚለውን ይንኩና ማሳወቂያ ይፍቀዱ።',
    );
  if (state.reminders === 'wait' || state.reminders === 'off')
    return L('Connecting. The first time can take a minute.', 'በመገናኘት ላይ። ለመጀመሪያ ጊዜ አንድ ደቂቃ ሊወስድ ይችላል።');
  return state.reminders === 'closed'
    ? L(
        'Reminders are on, even when Gebeta is closed. Open the app at least once a month to keep them going.',
        'ገበታ ቢዘጋም ማስታወሻ ይደርስዎታል። እንዳይቋረጥ ቢያንስ በወር አንዴ ይክፈቱት።',
      )
    : L(
        'Reminders work only while Gebeta is open. Check your internet, then open the app again.',
        'ማስታወሻ የሚሠራው ገበታ ክፍት ሲሆን ብቻ ነው። ኢንተርኔትዎን አረጋግጠው እንደገና ይክፈቱ።',
      );
}

// Phones only allow the permission question straight after a tap.
export async function askPermission() {
  if (!R.supported() || (R.isIOS && !R.installed())) return false;
  return (Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission) === 'granted';
}

export async function toggleReminder(k) {
  const on = !state.data.set.rem[k];
  if (on && !(await askPermission())) return remindSheet();
  state.data.set.rem[k] = on;
  state.data.set.remAsk = true;
  save();
  render();
  remindSheet();
  await syncNow();
}

// The Notify me button. Keeps the person's own choices; if nothing is chosen yet, everything that suits them is turned on.
export async function notifyMe() {
  if (!(await askPermission())) return remindSheet();
  const { set, profile } = state.data;
  if (!R.wanted(set)) set.rem = { meals: true, move: true, water: true, buna: bunaFor(profile) && !set.bunaOff };
  set.remAsk = true;
  save();
  render();
  remindSheet();
  await syncNow();
}
export const remindersOn = () => R.supported() && Notification.permission === 'granted' && R.wanted(state.data.set);

// "Next: Lunch time, 12:45 PM"
export function nextReminder() {
  const next = remindersOn() && remList()[0];
  if (!next) return '';
  const d = new Date(next.t),
    today = cal.key(d) === cal.key(now()),
    day = today ? '' : `${pair(cal.WEEKDAYS[d.getDay()])}, `;
  return `${L('Next', 'ቀጣይ')}: ${next.title}, ${day}${clock(d.getHours() * 60 + d.getMinutes())}`;
}

// While the app is open without internet or the online helper, it reminds by itself.
export function openReminders() {
  const t = Date.now(),
    from = Math.max(checked, t - 120000);
  checked = t;
  if ((state.reminders === 'closed' && navigator.onLine) || !R.supported() || Notification.permission !== 'granted') return;
  remList(from)
    .filter((x) => x.t <= t)
    .forEach(R.show);
}
