import { state } from '../state.js';
import * as P from './plan.js';
import { tibeb } from './drawing.js';

// One look per person, chosen from age and gender. During setup it changes as soon as both are known.
export const theme = () =>
  state.setup
    ? state.setup.i > 1 && state.setup.f.age
      ? P.themeFor(state.setup.f)
      : 'buna'
    : state.data.set.theme || (state.data.profile ? P.themeFor(state.data.profile) : 'buna');

// The coach follows the look, and the person where the look is shared.
export const who = () => {
  const t = theme(),
    g = state.data.profile?.gender;
  return t === 'wetat'
    ? g === 'f'
      ? 'tilet'
      : 'ras'
    : t === 'buna' && g === 'm'
      ? 'buna-m'
      : t === 'anbessa' && g === 'f'
        ? 'anbessa-f'
        : t;
};

export const kidLook = () => theme() === 'anbessa';

export function applyLook() {
  const h = document.documentElement,
    t = theme(),
    setup = state.setup;
  h.dataset.theme = t;
  h.dataset.g = (setup ? setup.f.gender : state.data.profile?.gender) || 'x';
  h.lang = state.data.set.lang;
  h.classList.toggle('big', state.data.set.big);
  const c = getComputedStyle(h),
    v = (n) => c.getPropertyValue(n).trim();
  const BORDER = {
    anbessa: ['#0B8457', '#FFC21A', '#C93A10', '#ffffff'],
    tilet: ['#4E2470', '#E3A008', '#B2397F', '#fff'],
    ras: ['#133E3C', '#F08A24', '#B0481A', 'rgba(255,255,255,.58)'],
    buna: ['#165F5A', '#E0A21A', '#A8406F', '#fff'],
  };
  BORDER.wetat = BORDER.ras;
  h.style.setProperty('--tibeb', tibeb(...(BORDER[t] || [v('--pri'), v('--gold'), v('--sec'), v('--card')])));
  document.querySelector('meta[name=theme-color]').content = v('--bg');
}
