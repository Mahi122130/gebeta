import { actions } from '../actions.js';
import { state } from '../state.js';

// Props for anything that can be pressed: <button {...act('eat', { slot })}>
export function act(name, data = {}) {
  const props = { 'data-act': name },
    values = { act: name };
  for (const [k, v] of Object.entries(data)) props[`data-${k}`] = values[k] = String(v);
  props.onClick = (e) => {
    const inSheet = !!e.currentTarget.closest('#layer');
    actions[name](values, e.currentTarget, e);
    if (!inSheet && !state.sheet && !state.player && !document.activeElement?.closest('#app')) refocus(values);
  };
  return props;
}
// If the pressed button is gone after the change, keep keyboard focus on its twin.
function refocus(values) {
  const q = Object.entries(values)
    .map(([k, v]) => `[data-${k}="${CSS.escape(v)}"]`)
    .join('');
  document.querySelector('#app button' + q)?.focus({ preventScroll: true });
}
export const press = (on) => ({ 'aria-pressed': !!on });
