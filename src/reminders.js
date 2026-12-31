import * as P from './lib/plan.js';
import * as R from './lib/remind.js';
import { L, clock, nm, portionText } from './lib/text.js';
import { remindSheet } from './sheets/reminders.jsx';
import { SLOT, render, save, state, toast } from './state.js';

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

export const remList = () =>
  state.data.profile && R.wanted(state.data.set) ? R.build(state.data.profile, state.data.set, state.data.days, remWords()) : [];

let syncT,
  extra = [],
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
      extra = extra.filter((x) => x.t > Date.now());
      state.reminders = await R.sync([...extra, ...remList()].sort((a, b) => a.t - b.t));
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
  if (!R.wanted(state.data.set) && !extra.length) return L('Choose what you want to be reminded about.', 'ምን እንድናስታውስዎ ይምረጡ።');
  if (Notification.permission === 'default')
    return L(
      'Tap the test button below and allow notifications, so reminders can reach you.',
      'ማስታወሻ እንዲደርስዎ ከታች ያለውን የሙከራ ቁልፍ ይንኩና ማሳወቂያ ይፍቀዱ።',
    );
  if (state.reminders === 'wait')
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

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
export async function testReminder() {
  if (!(await askPermission())) return remindSheet();
  if (state.reminders !== 'closed') {
    // Connect first. A slow network gets 30 seconds, then the test comes from the open app instead.
    extra = [{ t: Date.now() + 600000, k: 'test', title: '', body: '', go: 'today' }];
    toast(L('Connecting. The first time can take a minute.', 'በመገናኘት ላይ። ለመጀመሪያ ጊዜ አንድ ደቂቃ ሊወስድ ይችላል።'));
    await Promise.race([syncNow(), wait(30000)]);
  }
  extra = [
    { t: Date.now() + 15000, k: 'test', title: 'Gebeta ገበታ', body: L('Reminders are working.', 'ማስታወሻ እየሠራ ነው።'), go: 'today' },
  ];
  const sent = syncNow();
  if (state.reminders === 'closed') await sent;
  toast(
    state.reminders === 'closed'
      ? L('Coming in 15 seconds. You can close the app.', 'በ15 ሰከንድ ውስጥ ይደርሳል። መተግበሪያውን መዝጋት ይችላሉ።')
      : L('Coming in 15 seconds. Keep Gebeta open.', 'በ15 ሰከንድ ውስጥ ይደርሳል። ገበታን ክፍት አድርገው ይጠብቁ።'),
  );
}

// While the app is open without the online helper, it reminds by itself.
export function openReminders() {
  const t = Date.now(),
    from = Math.max(checked, t - 120000);
  checked = t;
  if (state.reminders === 'closed' || !R.supported() || Notification.permission !== 'granted') return;
  [...extra, ...remList()].filter((x) => x.t > from && x.t <= t).forEach(R.show);
}
