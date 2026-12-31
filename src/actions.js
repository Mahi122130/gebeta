import * as cal from './lib/calendar.js';
import { BASICS, shelves } from './lib/cook.js';
import { keepAwake } from './lib/device.js';
import * as Fam from './lib/family.js';
import { applyLook } from './lib/look.js';
import * as R from './lib/remind.js';
import { L } from './lib/text.js';
import { famDay, famMeal, menuFor } from './lib/today.js';
import { finishPlayer, nextPhase, startPlayer } from './player.jsx';
import { notifyMe, syncSoon, toggleReminder } from './reminders.js';
import { checkStep, finishSetup, otherPerson, setupSteps, startSetup } from './setup.js';
import { bunaSheet } from './sheets/buna.jsx';
import { exSheet } from './sheets/exercise.jsx';
import { famShop, memberSheet } from './sheets/family.jsx';
import { fastSheet } from './sheets/fasting.jsx';
import { installApp } from './sheets/install.jsx';
import { newOwnerSheet, ownerSheet } from './sheets/owner.jsx';
import { dishSheet, openRecipe, recipeSheet, shopSheet, swapSheet } from './sheets/recipe.jsx';
import { remindSheet } from './sheets/reminders.jsx';
import { settingsSheet } from './sheets/settings.jsx';
import {
  STORE,
  blank,
  clean,
  cleanMember,
  clockNow,
  closeSheet,
  edit,
  freshCook,
  now,
  render,
  save,
  state,
  toast,
} from './state.js';

export const actions = {
  ownback: () => {
    state.setup = null;
    closeSheet();
    applyLook();
    render();
    scrollTo(0, 0);
  },
  ownnew: newOwnerSheet,
  ownsame: () => {
    state.setup.known = true;
    closeSheet();
    actions.next();
  },
  ownreset: () => {
    const { name, age, gender, adult } = state.setup.f;
    state.setup.f = { name, age, gender, adult, health: [], avoid: [], fasting: 'none', firstMeal: 0, theme: null };
    state.setup.known = state.setup.fresh = true;
    closeSheet();
    actions.next();
  },
  buna: (d) => {
    const l = edit(now()),
      c = (l.buna ||= []);
    if (+d.n < c.length) c.pop();
    else {
      c.push(clockNow());
      navigator.vibrate?.(15);
    }
    save();
    render();
  },
  bunawhy: bunaSheet,
  bunahide: () => {
    state.data.set.bunaOff = true;
    state.data.set.rem.buna = false;
    save();
    syncSoon();
    closeSheet();
    render();
    toast(L('Hidden. You can show it again in settings.', 'ተደብቋል። በቅንብር እንደገና ማሳየት ይችላሉ።'));
  },
  drinks: () => {
    state.foodTab = 'recipes';
    state.filter = { fast: null, type: 'd' };
    render();
    scrollTo(0, 0);
  },
  family: () => {
    state.foodTab = 'family';
    state.day = now();
    render();
    scrollTo(0, 0);
  },
  fammeal: (d) => {
    state.table.meal = d.k;
    render();
  },
  famnext: () => {
    const k = famMeal(),
      day = famDay(now()),
      type = Fam.MEALS.find((x) => x[0] === k)[1],
      other = Fam.MEALS.filter((x) => x[0] !== k).map((x) => day[x[0]]),
      pool = Fam.familyPool(state.data.profile, state.data.family, now(), state.data.set, type).filter((x) => !other.includes(x));
    if (pool.length < 2) return toast(L('No other dish suits everyone.', 'ለሁሉም የሚስማማ ሌላ ምግብ የለም።'));
    const id = pool[(pool.indexOf(day[k]) + 1) % pool.length].id,
      l = edit(now());
    if (menuFor(now()).some((m) => m.k === k)) l.swaps[k] = id;
    else (l.fam ||= {})[k] = id;
    save();
    syncSoon();
    render();
  },
  famcook: () => {
    const k = famMeal(),
      d = famDay(now())[k],
      s = Fam.shareOut(state.data.profile, state.data.family, now(), state.data.set, k, d);
    state.recipe = { d, q: { serv: s.serv, inj: s.inj }, people: 1, slot: null, fam: s.people.length };
    recipeSheet();
  },
  famshop: (d) => famShop(+d.n),
  member: (d) => {
    const i = +d.i,
      m = state.data.family[i];
    state.member = m
      ? { ...m, health: [...m.health], avoid: [...m.avoid], i, err: '' }
      : { i: -1, name: '', age: null, gender: 'x', health: [], avoid: [], err: '' };
    memberSheet();
  },
  fmset: (d) => {
    const v = state.member[d.k];
    if (Array.isArray(v)) {
      const i = v.indexOf(d.v);
      i < 0 ? v.push(d.v) : v.splice(i, 1);
    } else state.member[d.k] = v === d.v ? 'x' : d.v;
    memberSheet();
  },
  fmsave: () => {
    const a = state.member.age;
    if (!Number.isFinite(a) || a < 0 || a > 110) {
      state.member.err = L('Enter an age from 2 to 110.', 'ከ2 እስከ 110 ያለ ዕድሜ ያስገቡ።');
      return memberSheet();
    }
    if (a < 2) {
      state.member.err = L(
        'Children under 2 need breast milk and special soft food, so they are not added here. Ask a health worker.',
        'ከ2 ዓመት በታች ያሉ ልጆች የእናት ጡት ወተትና ልዩ ለስላሳ ምግብ ስለሚያስፈልጋቸው እዚህ አይጨመሩም። የጤና ባለሙያ ይጠይቁ።',
      );
      return memberSheet();
    }
    const m = cleanMember(state.member);
    if (state.member.i < 0) state.data.family.push(m);
    else state.data.family[state.member.i] = m;
    state.member = null;
    save();
    closeSheet();
    render();
  },
  fmdel: () => {
    state.data.family.splice(state.member.i, 1);
    state.member = null;
    save();
    closeSheet();
    render();
  },
  tab: (d) => {
    state.tab = d.tab;
    state.day = now();
    state.foodTab = 'day';
    state.filter = { fast: null, type: '' };
    render();
    scrollTo(0, 0);
  },
  eat: (d) => {
    const dt = now(),
      l = edit(dt);
    if (l.meals[d.slot]) delete l.meals[d.slot];
    else {
      const m = menuFor(dt).find((x) => x.k === d.slot);
      if (!m) return;
      l.meals[d.slot] = { id: m.dish.id, kcal: Math.round(m.n.kcal), protein: Math.round(m.n.protein) };
      state.just = d.slot;
      navigator.vibrate?.(15);
    }
    save();
    render();
  },
  water: (d) => {
    const l = edit(now());
    l.water = l.water === +d.n ? +d.n - 1 : +d.n;
    save();
    render();
  },
  kitchen: () => {
    state.tab = 'food';
    state.foodTab = 'cook';
    state.day = now();
    state.cook = freshCook();
    render();
    scrollTo(0, 0);
  },
  have: (d) => {
    const a = state.data.set.pantry,
      i = a.indexOf(d.k);
    i < 0 ? a.push(d.k) : a.splice(i, 1);
    save();
    render();
  },
  basics: () => {
    const s = shelves(state.data.profile, state.day, state.data.set).flatMap((x) => x[3]);
    state.data.set.pantry = [...new Set([...state.data.set.pantry, ...BASICS.filter((k) => s.includes(k))])];
    save();
    render();
  },
  emptykitchen: () => {
    state.data.set.pantry = [];
    save();
    render();
  },
  ck: (d) => {
    state.cook[d.k] = d.k === 'time' ? +d.v : d.v;
    state.cook.more = false;
    render();
  },
  findfood: () => {
    state.cook.show = true;
    state.cook.more = false;
    render();
    scrollTo(0, 0);
  },
  editkitchen: () => {
    state.cook.show = false;
    render();
    scrollTo(0, 0);
  },
  morefood: () => {
    state.cook.more = true;
    render();
  },
  five: () => {
    state.minutes = 5;
    state.focus = 'full';
    startPlayer('workout');
  },
  todaydish: (d) => {
    state.day = now();
    dishSheet(d.slot);
  },
  focus: (d) => {
    state.focus = d.f;
    const from = state.tab;
    state.tab = 'move';
    render();
    if (from !== 'move') scrollTo(0, 0);
  },
  foodtab: (d) => {
    state.foodTab = d.k;
    if (d.k === 'cook') {
      state.day = now();
      state.cook = freshCook();
    }
    render();
    scrollTo(0, 0);
  },
  rf: (d) => {
    state.filter[d.k] = d.v;
    render();
  },
  goal: (d) => {
    state.data.profile.goal = d.k;
    save();
    syncSoon();
    render();
    toast(L('Your plan has changed', 'ዕቅድዎ ተቀይሯል'));
  },
  recipe: (d) => openRecipe(d.id),
  people: (d) => {
    state.recipe.people = +d.n;
    recipeSheet();
  },
  dayfood: (d) => {
    state.day = cal.fromKey(d.d);
    state.foodTab = 'day';
    state.tab = 'food';
    render();
    scrollTo(0, 0);
  },
  day: (d) => {
    state.day = cal.fromKey(d.d);
    render();
  },
  cal: (d) => {
    const e = state.calMonth || cal.toEth(now());
    let m = e.m + +d.n,
      y = e.y;
    if (m > 13) {
      m = 1;
      y++;
    }
    if (m < 1) {
      m = 13;
      y--;
    }
    state.calMonth = { y, m };
    render();
  },
  dish: (d) => dishSheet(d.slot),
  swap: (d) => swapSheet(d.slot),
  shop: shopSheet,
  pick: (d) => {
    edit(state.day).swaps[d.slot] = d.id;
    save();
    syncSoon();
    closeSheet();
    if (state.foodTab === 'cook' && state.tab === 'food') {
      state.tab = 'today';
      state.foodTab = 'day';
      scrollTo(0, 0);
    }
    render();
    toast(L('Changed', 'ተቀይሯል'));
  },
  min: (d) => {
    state.minutes = +d.n;
    render();
  },
  start: () => startPlayer('workout'),
  walk: () => startPlayer('walk'),
  ex: (d) => exSheet(d.id),
  fast: (d) => fastSheet(d.d),
  fasthide: (d) => {
    state.data.set.fastHide = d.k;
    save();
    closeSheet();
    render();
  },
  pause: () => {
    state.player.paused = !state.player.paused;
    state.player.last = Date.now();
    if (!state.player.paused) keepAwake();
    render();
  },
  skip: () => nextPhase(false),
  finish: finishPlayer,
  settings: settingsSheet,
  close: closeSheet,
  scrim: (d, el, e) => {
    if (e.target === el) closeSheet();
  },
  set: (d) => {
    state.data.set[d.k] = d.v === 'true' ? true : d.v === 'false' ? false : d.k === 'ramAdj' ? +d.v : d.v || null;
    save();
    syncSoon();
    applyLook();
    render();
    settingsSheet();
  },
  remind: remindSheet,
  remtoggle: (d) => toggleReminder(d.k),
  notifyme: notifyMe,
  install: installApp,
  installlater: () => {
    state.data.set.installHide = true;
    save();
    render();
  },
  remlater: () => {
    state.data.set.remAsk = true;
    save();
    render();
  },
  redo: () => {
    state.sheet = null;
    startSetup();
    render();
    scrollTo(0, 0);
  },
  export: () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state.data)], { type: 'application/json' }));
    a.download = `gebeta-${cal.key(now())}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  import: () => {
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = '.json,application/json';
    i.onchange = async () => {
      let c = null;
      try {
        c = clean(JSON.parse(await i.files[0].text()));
      } catch {
        /* handled below */
      }
      if (!c?.profile) return toast(L('That is not a Gebeta backup file.', 'ይህ የገበታ መጠባበቂያ ፋይል አይደለም።'));
      if (!confirm(L('Replace what is on this phone with this copy?', 'በዚህ ስልክ ያለውን በዚህ ቅጂ ይተካ?'))) return;
      state.data = c;
      save();
      syncSoon();
      applyLook();
      closeSheet();
      render();
      toast(L('Restored', 'ተመልሷል'));
    };
    i.click();
  },
  erase: () => {
    if (
      !confirm(
        L(
          'Delete your details and all progress from this phone? This cannot be undone.',
          'መረጃዎና እድገትዎ በሙሉ ከዚህ ስልክ ይሰረዝ? መመለስ አይቻልም።',
        ),
      )
    )
      return;
    const lang = state.data.set.lang;
    state.data = blank();
    state.data.set.lang = lang;
    localStorage.removeItem(STORE);
    R.sync([]);
    state.sheet = null;
    startSetup();
    applyLook();
    render();
  },
  lang: (d) => {
    state.data.set.lang = d.v;
    state.data.set.eth = d.v === 'am';
    save();
    applyLook();
    render();
  },
  ans: (d) => {
    state.setup.f[d.k] = d.v;
    state.setup.err = '';
    if (d.k === 'firstMeal') state.setup.f.firstMeal = +d.v;
    render();
  },
  multi: (d) => {
    const a = state.setup.f[d.k],
      i = a.indexOf(d.v);
    i < 0 ? a.push(d.v) : a.splice(i, 1);
    render();
  },
  adult: () => {
    state.setup.f.adult = !state.setup.f.adult;
    state.setup.err = '';
    render();
  },
  prev: () => {
    state.setup.err = '';
    if (state.setup.i === 0 || (state.data.profile && state.setup.i === 1)) {
      if (state.data.profile) {
        state.setup = null;
        applyLook();
      }
    } else state.setup.i--;
    if (state.setup) applyLook();
    render();
    scrollTo(0, 0);
  },
  next: () => {
    const st = setupSteps();
    state.setup.err = checkStep(st[state.setup.i]);
    if (state.setup.err) return render();
    if (st[state.setup.i] === 'who' && otherPerson(state.setup.f)) return ownerSheet();
    if (state.setup.i === st.length - 1) return finishSetup();
    state.setup.i++;
    applyLook();
    render();
    scrollTo(0, 0);
  },
};
